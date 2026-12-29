"""Reproduce the benchmark model from C engine simulations."""

import argparse
from concurrent.futures import ProcessPoolExecutor
import json
from pathlib import Path

import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler

from .matcher import (
    ARTIFACT, CLASSES, FEATURE_NAMES, GEOMETRY, SPEC,
    baseline_rmse, features, model_scores, packet, simulate_projection,
)

TRAIN_SEEDS = tuple(range(1101, 1137))
TEST_SEEDS = tuple(range(2101, 2119))


def generate(task):
    seed, label = task
    return seed, label, simulate_projection(seed, CLASSES[label])


def train(workers, artifact):
    tasks = [(seed, label) for seed in TRAIN_SEEDS + TEST_SEEDS for label in range(len(CLASSES))]
    print(f"Generating {len(tasks)} runs through the C library.", flush=True)
    with ProcessPoolExecutor(max_workers=workers) as pool:
        runs = list(pool.map(generate, tasks, chunksize=1))
    seeds, labels, maps = map(np.asarray, zip(*runs))
    train_mask = np.isin(seeds, TRAIN_SEEDS)
    train_maps = maps[train_mask]
    test_maps = maps[~train_mask]
    train_labels, test_labels = labels[train_mask], labels[~train_mask]
    train_features = np.stack([features(values) for values in train_maps])
    test_features = np.stack([features(values) for values in test_maps])
    scaler = StandardScaler().fit(train_features)
    predictors = scaler.transform(train_features)
    test_predictors = scaler.transform(test_features)
    fit = LogisticRegression(C=.5, max_iter=1000).fit(predictors, train_labels)
    # Exclude variants of the same initial realization when setting the distance cutoff.
    distance = np.linalg.norm(predictors[None, :, :] - predictors[:, None, :], axis=2)
    train_seeds = seeds[train_mask]
    distance[train_seeds[None, :] == train_seeds[:, None]] = np.inf
    distance_limit = float(np.quantile(distance.min(axis=1), .99))
    test_distances = np.linalg.norm(test_predictors[:, None, :] - predictors[None, :, :], axis=2).min(axis=1)
    in_domain = test_distances <= distance_limit
    templates = np.stack([train_maps[train_labels == i].mean(axis=0) for i in range(len(CLASSES))])
    ai_top = model_scores(test_predictors, fit.coef_, fit.intercept_).argmax(axis=1)
    rmse_top = np.array([baseline_rmse(values, templates).argmin() for values in test_maps])
    benchmark = {
        "train_runs": int(train_mask.sum()), "test_runs": int((~train_mask).sum()),
        "train_seeds": len(TRAIN_SEEDS), "test_seeds": len(TEST_SEEDS),
        "ai_correct": int((ai_top == test_labels).sum()),
        "rmse_correct": int((rmse_top == test_labels).sum()),
        "accepted": int(in_domain.sum()),
        "accepted_correct": int(((ai_top == test_labels) & in_domain).sum()),
        "accepted_rmse_correct": int(((rmse_top == test_labels) & in_domain).sum()),
        "ai_only_correct": int(((ai_top == test_labels) & (rmse_top != test_labels)).sum()),
        "rmse_only_correct": int(((rmse_top == test_labels) & (ai_top != test_labels)).sum()),
        "accuracy_by_class": [
            {"sigma": sigma, "count": int((test_labels == i).sum()),
             "ai_correct": int(((test_labels == i) & (ai_top == i)).sum()),
             "rmse_correct": int(((test_labels == i) & (rmse_top == i)).sum())}
            for i, sigma in enumerate(CLASSES)
        ],
    }
    demos = [
        {"case": i + 1, "sigma": CLASSES[label], "map": packet(values, f"Dark Matter Lab C engine · held-out seed {seed}, case {i + 1}")}
        for i, (seed, label, values) in enumerate(row for row in runs if row[0] == TEST_SEEDS[0])
    ]
    output = {
        "version": 1, "geometry": GEOMETRY, "classes": CLASSES, "spec": SPEC,
        "features": FEATURE_NAMES, "benchmark": benchmark, "templates": templates.tolist(),
        "fit": {"mean": scaler.mean_.tolist(), "scale": scaler.scale_.tolist(),
                "coefficients": fit.coef_.tolist(), "intercepts": fit.intercept_.tolist(),
                "training_points": predictors.tolist(), "distance_limit": distance_limit},
        "demos": demos,
    }
    artifact.parent.mkdir(parents=True, exist_ok=True)
    temporary = artifact.with_suffix(".tmp")
    temporary.write_text(json.dumps(output, separators=(",", ":"), allow_nan=False) + "\n", encoding="utf-8")
    temporary.replace(artifact)
    print(json.dumps(benchmark, indent=2), flush=True)
    print(f"Wrote {artifact}", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--workers", type=int, choices=range(1, 9), default=4)
    parser.add_argument("--artifact", type=Path, default=ARTIFACT)
    options = parser.parse_args()
    train(options.workers, options.artifact)
