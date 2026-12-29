"""Portable inference for the fixed-geometry comparison benchmark."""

from functools import lru_cache
import json
from pathlib import Path
from typing import Annotated, Literal

import numpy as np
from pydantic import BaseModel, ConfigDict, Field, model_validator

ARTIFACT = Path(__file__).resolve().parents[1] / "data" / "matcher.json"
AXIS, BINS, RADIUS, TIME = 2, 64, 3200, 2000
UNIT = "Msun/kpc^2"
CLASSES = (0, 1, 5)
GEOMETRY = {
    "axis": AXIS, "bins": BINS, "radius": RADIUS, "time": TIME,
    "unit": UNIT, "frame": "barycentric_x_merger_axis", "quantity": "dark_matter_surface_density",
}
SPEC = {"count": 640, "dt": 2, "smoothing": 260, "speed": 1000, "impact": 0, "ratio": 1}
FEATURE_NAMES = (
    "log field mass", "mass fraction within 200 kpc", "mass fraction within 350 kpc",
    "mass fraction within 550 kpc", "mass fraction within 850 kpc",
    "mass fraction within 1,300 kpc", "mass fraction within 1,900 kpc",
    "projected rms x", "projected rms y", "absolute axis correlation",
    "mean smoothed mass concentration", "peak smoothed mass concentration",
)
centers = (np.arange(BINS) + .5) * (2 * RADIUS / BINS) - RADIUS
x_grid, y_grid = np.meshgrid(centers, centers)
r_grid = np.hypot(x_grid, y_grid)
radial_masks = [r_grid <= r for r in (200, 350, 550, 850, 1300, 1900)]
density_value = Annotated[float, Field(ge=0, le=1e15)]


class ReferenceMap(BaseModel):
    """Projection in C row order (columns +x and rows +y) with explicit provenance."""

    model_config = ConfigDict(allow_inf_nan=False, extra="forbid")
    schema_version: Literal[1]
    source: str = Field(min_length=1, max_length=240)
    source_kind: Literal["simulation"]
    frame: Literal["barycentric_x_merger_axis"]
    quantity: Literal["dark_matter_surface_density"]
    axis: Literal[2]
    bins: Literal[64]
    radius: Literal[3200]
    time: Literal[2000]
    unit: Literal["Msun/kpc^2"]
    values: list[density_value] = Field(min_length=BINS**2, max_length=BINS**2)

    @model_validator(mode="after")
    def check_mass(self):
        if not self.source.strip():
            raise ValueError("Identify the source simulation or data release.")
        if not any(self.values):
            raise ValueError("The reference map must contain positive surface mass density.")
        return self


def simulate_projection(seed, sigma):
    from .engine import Simulation, advance, default
    config = default()
    for name, value in SPEC.items():
        setattr(config, name, value)
    config.seed, config.sigma = seed, sigma
    simulation = Simulation(config)
    try:
        if not advance(simulation.handle, int(TIME / config.dt)):
            raise RuntimeError("The C engine did not reach the benchmark time.")
        return simulation.density(AXIS, BINS, RADIUS)
    finally:
        simulation.close()


def packet(values, source):
    return {"schema_version": 1, "source_kind": "simulation", "source": source,
            **GEOMETRY, "values": np.asarray(values).ravel().tolist()}


def smooth_maps(maps):
    """Block-average 2×2 pixels for the RMSE baseline. Σ keeps its original units."""
    maps = np.asarray(maps, dtype=float).reshape(-1, BINS, BINS)
    return maps.reshape(-1, BINS // 2, 2, BINS // 2, 2).mean(axis=(2, 4))


def features(values):
    surface = np.asarray(values, dtype=float).reshape(BINS, BINS)
    total = surface.sum()
    normalized = surface / total
    mean_x, mean_y = (normalized * x_grid).sum(), (normalized * y_grid).sum()
    dx, dy = x_grid - mean_x, y_grid - mean_y
    width_x = np.sqrt((normalized * dx**2).sum())
    width_y = np.sqrt((normalized * dy**2).sum())
    corr = abs((normalized * dx * dy).sum()) / max(1, width_x * width_y)
    blocks = smooth_maps(normalized)[0] * 4
    return np.array([
        np.log10(total * (2 * RADIUS / BINS)**2),
        *(normalized[mask].sum() for mask in radial_masks),
        width_x / RADIUS, width_y / RADIUS, corr, np.square(blocks).sum(), blocks.max(),
    ])


def model_scores(normalized, coefficients, intercepts):
    logits = normalized @ np.asarray(coefficients).T + np.asarray(intercepts)
    weights = np.exp(logits - np.max(logits, axis=-1, keepdims=True))
    return weights / weights.sum(axis=-1, keepdims=True)


def baseline_rmse(values, representatives):
    reference = smooth_maps(values)[0]
    return np.sqrt(np.mean((smooth_maps(representatives) - reference)**2, axis=(1, 2)))


@lru_cache(maxsize=1)
def load_artifact():
    with ARTIFACT.open(encoding="utf-8") as handle:
        model = json.load(handle)
    if model["version"] != 1 or model["geometry"] != GEOMETRY or tuple(model["classes"]) != CLASSES:
        raise ValueError("Matcher artifact does not match this build. Rebuild with python -m backend.train_matcher.")
    return model


def match(reference: ReferenceMap, model):
    raw_features = features(reference.values)
    config = model["fit"]
    normalized = (raw_features - config["mean"]) / config["scale"]
    distance = float(np.linalg.norm(np.asarray(config["training_points"]) - normalized, axis=1).min())
    within = distance <= config["distance_limit"]
    scores = model_scores(normalized, config["coefficients"], config["intercepts"]) if within else [None] * len(CLASSES)
    errors = baseline_rmse(reference.values, model["templates"])
    rank = np.argsort(errors, kind="stable")
    rows = [{
        "sigma": sigma,
        "score": None if score is None else float(score),
        "rmse": float(errors[i]),
        "rmse_rank": int(np.flatnonzero(rank == i)[0]) + 1,
        "map": model["templates"][i],
    } for i, (sigma, score) in enumerate(zip(CLASSES, scores))]
    rows.sort(key=lambda entry: -entry["score"] if within else entry["rmse"])
    return {"reference": reference.model_dump(), "candidates": rows, "in_domain": within,
            "feature_distance": distance, "distance_limit": config["distance_limit"]}
