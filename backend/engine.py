"""ctypes ABI for core/dm.h. A Simulation owns exactly one C allocation."""
from ctypes import (
    CDLL, POINTER, Structure, byref, c_double, c_float, c_size_t, c_uint,
    c_uint64, c_void_p, string_at,
)
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
LIBRARY = ROOT / "build" / (
    "libdm.dylib" if sys.platform == "darwin"
    else "libdm.dll" if sys.platform == "win32"
    else "libdm.so"
)
lib = CDLL(str(LIBRARY))


class Config(Structure):
    _fields_ = (
        [(name, c_uint) for name in "count preset direct leaf depth adaptive".split()]
        + [("seed", c_uint64)]
        + [(name, c_double) for name in (
            "primary ratio scale separation speed impact dt softening theta sigma smoothing link min_dt eta"
        ).split()]
    )


class Stats(Structure):
    _fields_ = (
        [(name, c_double) for name in (
            "time separation energy kinetic potential momentum angular drift virial "
            "max_pair_probability max_particle_optical_depth"
        ).split()]
        + [(name, c_uint64) for name in (
            "step scatter nodes opened accepted pushes pops interactions cells collisions "
            "candidates pairs groups largest depth"
        ).split()]
        + [("tree_ms", c_double), ("force_ms", c_double), ("last_dt", c_double)]
        + [("heap_builds", c_uint64), ("heap_peeks", c_uint64)]
    )


class Group(Structure):
    _fields_ = [("mass", c_double), ("center", c_double * 3), ("count", c_uint)]


def bind(name, result, *args):
    function = getattr(lib, name)
    function.restype = result
    function.argtypes = args
    return function


default = bind("dm_default", Config)
create = bind("dm_create", c_void_p, POINTER(Config))
release = bind("dm_free", None, c_void_p)
advance = bind("dm_advance", c_uint, c_void_p, c_uint)
measure = bind("dm_measure", Stats, c_void_p)
snapshot = bind("dm_snapshot", None, c_void_p, POINTER(c_float))
boxes = bind("dm_boxes", c_size_t, c_void_p, c_uint, POINTER(c_float), c_size_t)
groups = bind("dm_groups", c_size_t, c_void_p, POINTER(Group), c_size_t)
mass_map = bind("dm_mass_map", c_uint, c_void_p, c_uint, c_uint, c_double, POINTER(c_double))
position = bind("dm_position", POINTER(c_double), c_void_p, c_uint)
velocity = bind("dm_velocity", POINTER(c_double), c_void_p, c_uint)
acceleration = bind("dm_acceleration", POINTER(c_double), c_void_p, c_uint)
mass = bind("dm_mass", POINTER(c_double), c_void_p)
profile_mass = bind("dm_profile_mass", c_double, c_uint, c_double, c_double, c_double, c_double)
profile_density = bind("dm_profile_density", c_double, c_uint, c_double, c_double, c_double, c_double)


class Simulation:
    def __init__(self, config):
        self.handle = create(byref(config))
        if not self.handle:
            raise ValueError("The C engine rejected the configuration or could not allocate it.")
        self.config = config
        self.coords = (c_float * (4 * config.count))()
        self.cells = (c_float * (4 * 4681))()

    def close(self):
        if self.handle:
            release(self.handle)
            self.handle = None

    def frame(self, steps, include_boxes, octree_depth=3):
        if steps and not advance(self.handle, steps):
            raise RuntimeError("The C engine could not advance.")
        stats = measure(self.handle)
        snapshot(self.handle, self.coords)
        depth = max(1, min(4, octree_depth))
        nboxes = boxes(self.handle, depth, self.cells, 4681) if include_boxes else 0
        metrics = {name: getattr(stats, name) for name, _ in Stats._fields_}
        return metrics, string_at(self.coords, len(self.coords) * 4), string_at(self.cells, 16 * nboxes)

    def density(self, plane, bins, radius):
        data = (c_double * (bins * bins))()
        if not mass_map(self.handle, plane, bins, radius, data):
            raise ValueError("Invalid projection parameters.")
        return list(data)

    def group_summary(self):
        data = (Group * self.config.count)()
        count = groups(self.handle, data, len(data))
        ranked = sorted(data[:count], key=lambda item: -item.count)[:30]
        return [{"count": item.count, "mass": item.mass * 1e12, "center": list(item.center)} for item in ranked]
