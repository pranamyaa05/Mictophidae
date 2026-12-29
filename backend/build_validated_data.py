"""Create a versioned, simulation-only dataset with numerical screening."""

import argparse
from concurrent.futures import ProcessPoolExecutor
import json
from pathlib import Path
from time import perf_counter

import numpy as np

from .engine import ROOT
from .matcher import BINS, CLASSES, RADIUS, TIME
from .trajectory import config_metadata, settings, trace
from .validation import digest, differences, engine_checks, validate_run

TRAIN_SEEDS = tuple(range(5101, 5117))
TEST_SEEDS = tuple(range(6101, 6109))
TIMES = (1400, 1600, 1800, TIME)
VERSION = "validated-plummer-v1"


def simulate_one(task):
    seed, sigma, checks = task
    config = settings(sigma, 1, 0, seed=seed, count=640, kernel=260)
    refined = settings(sigma, 1, 0, seed=seed, count=640, kernel=260, dt=config.dt / 2)
    frames, audit, _ = trace(config, TIMES, RADIUS, bins=BINS)
    fine, _, _ = trace(refined, TIMES, RADIUS, bins=BINS)
    report = validate_run(config, frames, audit, convergence=differences(frames, fine),
                          checks=checks, provenance=VERSION)
    return {
        "seed": seed, "sigma": sigma, "split": "train" if seed in TRAIN_SEEDS else "test",
        "configuration": config_metadata(config), "validation": report,
        "frames": [{key: value for key, value in frame.items() if key != "surface"} for frame in frames],
    }, np.stack([frame["surface"].ravel() for frame in frames])


def generate(directory, workers):
    suite = engine_checks()
    tasks = [(seed, sigma, suite) for seed in TRAIN_SEEDS + TEST_SEEDS for sigma in CLASSES]
    print(f"Running {len(tasks)} paired C simulations at 2 and 1 Myr.", flush=True)
    started = perf_counter()
    with ProcessPoolExecutor(max_workers=workers) as pool:
        results = list(pool.map(simulate_one, tasks, chunksize=1))
    directory.mkdir(parents=True, exist_ok=True)
    manifest = {"version": VERSION, "seconds": perf_counter()-started, "engine_checks": suite,
                "geometry": {"projection_axis": 2, "radius_kpc": RADIUS, "bins": BINS,
                             "unit": "Msun/kpc^2", "times_myr": TIMES},
                "runs": [entry for entry, _ in results]}
    stack = np.stack([maps for _, maps in results])
    temp_maps = directory / "maps.tmp.npz"
    np.savez_compressed(temp_maps, maps=stack)
    manifest["maps_sha256"] = digest(temp_maps)
    temp_manifest = directory / "manifest.tmp"
    temp_manifest.write_text(json.dumps(manifest, indent=2, allow_nan=False) + "\n", encoding="utf-8")
    temp_maps.replace(directory / "maps.npz")
    temp_manifest.replace(directory / "manifest.json")
    for split in ("train", "test"):
        count = {str(sigma): sum(entry["split"]==split and entry["sigma"]==sigma and entry["validation"]["training_eligible"]
                                 for entry, _ in results) for sigma in CLASSES}
        print(f"{split} eligible by sigma: {count}", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=ROOT/"data"/VERSION)
    parser.add_argument("--workers", type=int, choices=range(1, 9), default=4)
    args = parser.parse_args()
    generate(args.output, args.workers)
