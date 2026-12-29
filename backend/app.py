from contextlib import asynccontextmanager

from io import BytesIO
from threading import Lock
import json
from typing import Literal
from collections import OrderedDict
import math
import struct
import uuid

from fastapi import FastAPI, HTTPException, Query
from fastapi.responses import Response
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field, ConfigDict, model_validator

from .engine import ROOT, acceleration, default, mass, measure, position, velocity, profile_mass, profile_density
from .simulation_export import RecordedSimulation
from .public_data import router as public_data_router
from .research import router as research_router
from .matcher import AXIS, BINS, RADIUS, SPEC, TIME, ReferenceMap, load_artifact, match, packet, simulate_projection


class Settings(BaseModel):
    model_config = ConfigDict(allow_inf_nan=False, extra="forbid")
    count: int = Field(3200, ge=128, le=16000)
    preset: Literal["collision", "isolated"] = "collision"
    solver: Literal["tree", "direct"] = "tree"
    seed: int = Field(42, ge=0, le=2**32 - 1)
    primary: float = Field(1000, ge=.001, le=1e6)
    ratio: float = Field(1, ge=.1, le=1)
    scale: float = Field(420, ge=1, le=1e5)
    separation: float = Field(4000, ge=0, le=1e6)
    speed: float = Field(1000, ge=0, le=5e4)
    impact: float = Field(0, ge=0, le=1e6)
    dt: float = Field(4, ge=.001, le=40)
    softening: float = Field(35, ge=.001, le=1e4)
    theta: float = Field(.5, ge=0, le=1.5)
    sigma: float = Field(0, ge=0, le=5)
    smoothing: float = Field(120, ge=.01, le=1e5)
    link: float = Field(125, ge=.01, le=1e5)
    leaf: int = Field(8, ge=1, le=128)
    depth: int = Field(20, ge=1, le=24)
    adaptive: bool = False
    min_dt: float = Field(.25, ge=.001, le=40)
    eta: float = Field(.08, ge=.001, le=1)

    @model_validator(mode="after")
    def check_scheduler(self):
        if self.adaptive and (self.sigma or self.min_dt > self.dt):
            raise ValueError("Adaptive scheduling requires CDM and a minimum time step at or below the maximum.")
        return self

    def native(self):
        config = default()
        for key, value in self.model_dump(exclude={"preset", "solver"}).items():
            setattr(config, key, value)
        config.preset = self.preset == "isolated"
        config.direct = self.solver == "direct"
        return config


lock = Lock()
sessions: OrderedDict[str, tuple[RecordedSimulation, Settings]] = OrderedDict()


@asynccontextmanager
async def lifespan(_app):
    yield
    with lock:
        for simulation, _ in sessions.values():
            simulation.close()
        sessions.clear()


app = FastAPI(title="myctophidae", lifespan=lifespan)
app.include_router(public_data_router)
app.include_router(research_router)


def session(run_id):
    if run_id not in sessions:
        raise HTTPException(404, "This run has expired. Start a new run.")
    sessions.move_to_end(run_id)
    return sessions[run_id]


@app.post("/api/runs", status_code=201)
def new_run(settings: Settings):
    try:
        simulation = RecordedSimulation(settings.native())
    except ValueError as exc:
        raise HTTPException(422, str(exc)) from exc
    with lock:
        if len(sessions) >= 12:
            _, (old, _) = sessions.popitem(last=False)
            old.close()
        run_id = uuid.uuid4().hex
        sessions[run_id] = simulation, settings
    return {"id": run_id}


@app.delete("/api/runs/{run_id}", status_code=204)
def remove_run(run_id: str):
    with lock:
        record = sessions.pop(run_id, None)
        if record:
            record[0].close()
    return Response(status_code=204)


@app.post("/api/runs/{run_id}/frame")
def get_frame(run_id: str, steps: int = Query(0, ge=0, le=12), show_boxes: bool = False,
              octree_depth: int = Query(3, ge=1, le=4)):
    with lock:
        simulation, settings = session(run_id)
        try:
            metrics, particles, box_data = simulation.frame(steps, show_boxes, octree_depth)
        except RuntimeError as exc:
            simulation.close()
            del sessions[run_id]
            raise HTTPException(500, str(exc)) from exc
    header = json.dumps({"count": settings.count, "boxes": len(box_data) // 16, "stats": metrics}).encode()
    header += b" " * (-len(header) % 4)
    return Response(struct.pack("<I", len(header)) + header + particles + box_data,
                    media_type="application/octet-stream")


@app.get("/api/runs/{run_id}/density")
def get_density(run_id: str, axis: int = Query(2, ge=0, le=2),
                bins: int = Query(128, ge=8, le=256), radius: float = Query(4500, gt=0, le=1e6)):
    with lock:
        simulation, settings = session(run_id)
        stats = measure(simulation.handle)
        values = simulation.density(axis, bins, radius)
    return {"axis": axis, "bins": bins, "radius": radius, "step": stats.step,
            "time": stats.time, "settings": settings.model_dump(), "values": values, "unit": "Msun/kpc^2"}


@app.get("/api/runs/{run_id}/groups")
def get_groups(run_id: str):
    with lock:
        simulation, _ = session(run_id)
        return simulation.group_summary()


@app.get("/api/runs/{run_id}/particle/{particle_id}")
def get_particle(run_id: str, particle_id: int):
    from ctypes import POINTER, c_ubyte, c_void_p
    from .engine import bind
    halo = bind("dm_halo", POINTER(c_ubyte), c_void_p)
    with lock:
        simulation, settings = session(run_id)
        if particle_id < 0 or particle_id >= settings.count:
            raise HTTPException(404, "Particle ID out of range.")
        h = simulation.handle
        stats = measure(h)
        inv_kms = 1.0 / 0.001022712165
        return {
            "id": particle_id,
            "halo_id": int(halo(h)[particle_id]),
            "mass_msun": float(mass(h)[particle_id] * 1e12),
            "position_kpc": [float(position(h, a)[particle_id]) for a in range(3)],
            "velocity_km_s": [float(velocity(h, a)[particle_id] * inv_kms) for a in range(3)],
            "acceleration_kpc_myr2": [float(acceleration(h, a)[particle_id]) for a in range(3)],
            "time_myr": float(stats.time),
            "step": int(stats.step),
        }


@app.get("/api/runs/{run_id}/simulation.json")
def download_simulation(run_id: str):
    with lock:
        simulation, _ = session(run_id)
        try:
            bundle = simulation.export()
        except ValueError as exc:
            raise HTTPException(422, str(exc)) from exc
    model = "sidm" if bundle.tracks[0].sigma else "cdm"
    return Response(bundle.model_dump_json(), media_type="application/json",
                    headers={"Content-Disposition": f'attachment; filename="simulation-{model}.json"',
                             "Cache-Control": "no-store"})


@app.get("/api/runs/{run_id}/snapshot.h5")
def export_snapshot(run_id: str):
    import h5py
    import numpy as np
    from .engine import bind, POINTER, c_void_p
    from ctypes import c_ubyte
    halo = bind("dm_halo", POINTER(c_ubyte), c_void_p)
    buffer = BytesIO()
    with lock, h5py.File(buffer, "w") as file:
        simulation, settings = session(run_id)
        handle, n = simulation.handle, settings.count
        data = file.create_group("particles")
        data.create_dataset("id", data=np.arange(n, dtype=np.uint32), compression="gzip")
        data.create_dataset("halo_id", data=np.ctypeslib.as_array(halo(handle), (n,)), compression="gzip")
        data.create_dataset("mass_msun", data=np.ctypeslib.as_array(mass(handle), (n,)) * 1e12, compression="gzip")
        for field, getter, factor in [
            ("position_kpc", position, 1), ("velocity_km_s", velocity, 1 / .001022712165)
        ]:
            values = np.column_stack([np.ctypeslib.as_array(getter(handle, axis), (n,)) for axis in range(3)])
            data.create_dataset(field, data=values * factor, compression="gzip")
        file.attrs["config_json"] = settings.model_dump_json()
        file.attrs["time_myr"] = measure(handle).time
        file.attrs["provenance"] = "Idealized Plummer halo simulation generated by the Dark Matter Lab C17 engine"
    return Response(buffer.getvalue(), media_type="application/x-hdf5",
                    headers={"Content-Disposition": 'attachment; filename="dark-matter-snapshot.h5"'})


@app.get("/api/profile")
def calculate_profile(profile: int = Query(1, ge=0, le=4), radius: float = Query(420, gt=0, le=1e6),
                      scale: float = Query(420, gt=0, le=1e6), rho: float = Query(3.2e6, ge=0, le=1e20),
                      alpha: float = Query(.18, ge=.05, le=1)):
    values = profile_density(profile, radius, scale, rho, alpha), profile_mass(profile, radius, scale, rho, alpha)
    if not all(map(math.isfinite, values)):
        raise HTTPException(422, "Results are outside the supported numerical range.")
    return {"density": values[0], "mass": values[1]}


@app.get("/api/validation")
def validation():
    report = ROOT / "build" / "validation.txt"
    if not report.is_file():
        raise HTTPException(404, "Run ./build.sh to generate the local validation results.")
    return {"report": report.read_text()}


def comparison_model():
    try:
        return load_artifact()
    except (OSError, ValueError) as error:
        raise HTTPException(503, "The comparison model is unavailable. Run python -m backend.train_matcher.") from error


@app.get("/api/matcher")
def matcher_info():
    model = comparison_model()
    return {key: model[key] for key in ("geometry", "classes", "spec", "features", "benchmark")}


@app.post("/api/matcher/compare")
def compare_reference(reference: ReferenceMap):
    return match(reference, comparison_model())


@app.get("/api/matcher/demo/{case}")
def compare_demo(case: int):
    model = comparison_model()
    for entry in model["demos"]:
        if entry["case"] == case:
            result = match(ReferenceMap.model_validate(entry["map"]), model)
            return {**result, "known_sigma": entry["sigma"]}
    raise HTTPException(404, "Unknown held-out example.")


@app.post("/api/matcher/generate")
def compare_generated(sigma: float = Query(1, ge=0, le=5), seed: int = Query(3101, ge=3000, le=2**32 - 1)):
    model = comparison_model()
    try:
        values = simulate_projection(seed, sigma)
    except (RuntimeError, ValueError) as error:
        raise HTTPException(500, "Could not generate the benchmark snapshot in the C engine.") from error
    reference = ReferenceMap.model_validate(packet(values, f"Dark Matter Lab · new C engine run · seed {seed}"))
    return {**match(reference, model), "known_sigma": sigma}


@app.get("/api/matcher/runs/{run_id}/reference")
def export_matcher_reference(run_id: str):
    with lock:
        simulation, settings = session(run_id)
        stats = measure(simulation.handle)
        if abs(stats.time - TIME) > 1e-6:
            raise HTTPException(422, f"Use a snapshot at {TIME:,} Myr. This run is at {stats.time:g} Myr.")
        required = {"preset": "collision", "primary": 1000, "scale": 420, "separation": 4000, "solver": "tree",
                    "adaptive": False, "theta": .5, "softening": 35, "leaf": 8, "depth": 20, **SPEC}
        differences = [key for key, value in required.items() if getattr(settings, key) != value]
        if differences:
            raise HTTPException(422, "This run differs from the benchmark in: " + ", ".join(differences) + ".")
        values = simulation.density(AXIS, BINS, RADIUS)
    source = f"Dark Matter Lab · live C run · seed {settings.seed} · {TIME:,} Myr"
    return packet(values, source)


DIST = ROOT / "frontend" / "dist"
if DIST.is_dir():
    app.mount("/", StaticFiles(directory=DIST, html=True), name="frontend")
