"""Simulate, screen, train, and optionally steer new runs toward a public lensing map.

python -m backend.learn --runs 100 [--fits path/to/kappa.fits]
Runs are appended to data/learned/runs.jsonl, so each call adds to the last.
"""
import argparse, json
from types import SimpleNamespace

import numpy as np
from sklearn.ensemble import ExtraTreesRegressor

from .engine import ROOT
from .trajectory import settings, trace, MAP_BINS
from .validation import validate_run

FOLDER = ROOT / "data" / "learned"
RUNS, REPORT = FOLDER / "runs.jsonl", FOLDER / "report.json"
RANGES = {"sigma": (0, 5), "halo_mass": (.5, 1.5), "impact": (0, 600), "ratio": (.3, 1), "speed": (700, 2000)}
TARGETS = ["log10_central_density", "log10_scatter", "separation_kpc", "log10_projected_mass"]
TIME, RADIUS, TEST_RUNS, SMOOTHING = 2000, 550, 24, 75


def simulate(index, params):
    config = settings(params["sigma"], params["halo_mass"], params["impact"],
                      ratio=params["ratio"], speed=params["speed"], seed=10000 + index)
    frames, audit, _ = trace(config, [TIME], RADIUS)
    frame = frames[-1]
    status = validate_run(config, frames, audit, provenance="learn.py")["status"]
    targets = [np.log10(frame["central_density"] + 1), np.log10(frame["scatter"] + 1),
               frame["separation"], np.log10(frame["projected_mass"] + 1)]
    return {"index": index, "params": params, "status": status,
            "targets": [float(v) for v in targets], "surface": frame["surface"].ravel().tolist()}


def public_scorer(path):
    """Return a function giving the convergence RMSE between a run and the public map."""
    from astropy import units as u
    from astropy.constants import G, c
    from astropy.cosmology import FlatLambdaCDM
    from .public_data import read_convergence, convergence_grid, smooth
    with open(path, "rb") as handle:
        _, pixels, wcs = read_convergence(SimpleNamespace(filename=str(path), file=handle, size=None))
    center = wcs.pixel_to_world((pixels.shape[1] - 1) / 2, (pixels.shape[0] - 1) / 2).icrs
    distance = FlatLambdaCDM(H0=70, Om0=.3).angular_diameter_distance(.308).to(u.kpc)
    critical = (c**2 / (4 * np.pi * G * distance)).to_value(u.Msun / u.kpc**2)  # Dls/Ds = 1
    observed = convergence_grid(pixels, wcs, center, distance.value, RADIUS, 0)
    mask, width = np.isfinite(observed), SMOOTHING / (2 * RADIUS / MAP_BINS)
    if mask.sum() < 2:
        raise ValueError("The public map does not cover the field.")
    observed = smooth(observed, mask, width)

    def score(run):
        predicted = smooth(np.reshape(run["surface"], (MAP_BINS, MAP_BINS)) / critical, mask, width)
        return float(np.sqrt(np.mean((predicted - observed)[mask]**2)))
    return score


def choose(index, done, score):
    rng = np.random.default_rng(index)
    params = {k: float(rng.uniform(*r)) for k, r in RANGES.items()}
    if index >= TEST_RUNS and index % 6 == 0:
        params["sigma"] = 0.0  # make sure CDM itself is sampled
    # Test runs stay uniform. Every other training run explores near the best public-map matches.
    good = [r for r in done if r["status"] != "failed"]
    if score and index >= TEST_RUNS and index % 2 and len(good) >= 10:
        parent = sorted(good, key=score)[rng.integers(5)]["params"]
        params = {k: float(np.clip(parent[k] + rng.normal(0, .1 * (hi - lo)), lo, hi))
                  for k, (lo, hi) in RANGES.items()}
    return params


def matrix(runs):
    return (np.array([[r["params"][k] for k in RANGES] for r in runs]),
            np.array([r["targets"] for r in runs]))


def fit(runs):
    return ExtraTreesRegressor(n_estimators=300, random_state=0).fit(*matrix(runs))


def predict(model, x):
    estimate = model.predict(x)
    estimate[np.asarray(x)[:, 0] == 0, 1] = 0  # sigma = 0 means no scattering
    return estimate


def train(done, score):
    good = [r for r in done if r["status"] != "failed"]
    test = [r for r in good if r["index"] < TEST_RUNS]
    training = [r for r in good if r["index"] >= TEST_RUNS]
    if len(test) < 5 or len(training) < 10:
        return {"message": "Not enough runs yet", "runs": len(good)}
    x, y = matrix(test)
    mean_guess = matrix(training)[1].mean(axis=0)
    curve = []
    for n in sorted({max(10, len(training) // 4), max(10, len(training) // 2), len(training)}):
        error = np.abs(predict(fit(training[:n]), x) - y).mean(axis=0)
        curve.append({"training_runs": n, "mean_abs_error": dict(zip(TARGETS, error.round(4).tolist()))})
    model = fit(training)
    base = {"halo_mass": 1, "impact": 0, "ratio": 1, "speed": 1000}
    examples = [{"params": {**base, "sigma": s},
                 "estimate": dict(zip(TARGETS, predict(model, [[{**base, "sigma": s}[k] for k in RANGES]])[0].round(3).tolist()))}
                for s in (0, 1, 5)]
    report = {"source": "estimates learned from idealized simulations, not measurements of real clusters",
              "snapshot_myr": TIME, "training_runs": len(training), "test_runs": len(test), "learning_curve": curve,
              "guess_the_average_error": dict(zip(TARGETS, np.abs(mean_guess - y).mean(axis=0).round(4).tolist())),
              "examples": examples}
    if score:
        best = min(good, key=score)
        report["closest_to_public_map"] = {"params": best["params"], "kappa_rmse": round(score(best), 4)}
    return report


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--runs", type=int, default=100, help="new simulations to add")
    parser.add_argument("--fits", help="public convergence map")
    args = parser.parse_args()
    FOLDER.mkdir(parents=True, exist_ok=True)
    score = public_scorer(args.fits) if args.fits else None
    done = [json.loads(line) for line in RUNS.read_text().splitlines()] if RUNS.exists() else []
    for _ in range(args.runs):
        index = done[-1]["index"] + 1 if done else 0
        run = simulate(index, choose(index, done, score))
        with RUNS.open("a") as handle:
            handle.write(json.dumps(run) + "\n")
        done.append(run)
        print(f"run {index}: {run['status']}", flush=True)
    report = train(done, score)
    REPORT.write_text(json.dumps(report, indent=2))
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
