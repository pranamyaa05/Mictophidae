"""Evaluate fixed-geometry map classifiers on numerically screened C runs."""

import argparse
from collections import Counter
import json
from pathlib import Path
from time import perf_counter

import numpy as np

from .engine import ROOT
from .matcher import CLASSES, TIME, baseline_rmse, features, load_artifact, model_scores
from .validation import digest

DATASET = ROOT / "data" / "validated-plummer-v1"
REPORT = ROOT / "data" / "research-benchmark.json"


def cohort(directory=DATASET):
    manifest = json.loads((directory / "manifest.json").read_text())
    if digest(directory / "maps.npz") != manifest["maps_sha256"]:
        raise ValueError("Simulation maps do not match their validation manifest.")
    with np.load(directory / "maps.npz", allow_pickle=False) as arrays:
        maps = arrays["maps"][:, manifest["geometry"]["times_myr"].index(TIME)]
    subsets = []
    for split in ("train", "test"):
        selected = [(i, entry) for i, entry in enumerate(manifest["runs"])
                    if entry["split"] == split and entry["validation"]["training_eligible"]]
        indices, rows = zip(*selected)
        matrices = maps[list(indices)]
        subsets.append((np.stack([features(values) for values in matrices]),
                        np.array([CLASSES.index(row["sigma"]) for row in rows]),
                        np.array([row["seed"] for row in rows]), matrices))
    if set(subsets[0][2]) & set(subsets[1][2]):
        raise ValueError("The training and testing groups contain the same initial seeds.")
    if any(set(split[1]) != set(range(len(CLASSES))) for split in subsets):
        raise ValueError("Numerical screening left at least one class missing from a split.")
    return manifest, *subsets


def fit_tabpfn(checkpoint, train, labels):
    import torch
    from tabpfn import TabPFNClassifier
    torch.set_num_threads(2)
    return TabPFNClassifier(model_path=checkpoint, device="cpu", n_estimators=4, random_state=42).fit(train, labels)


def report_prediction(labels, prediction, seeds, elapsed, probabilities=None, fit_time=None):
    correct = prediction == labels
    groups = [correct[seeds == seed] for seed in sorted(set(seeds))]
    rng = np.random.default_rng(81042)
    draws = rng.integers(len(groups), size=(2000,len(groups)))
    boot = [np.concatenate([groups[i] for i in row]).mean() for row in draws]
    report = {"correct": int(correct.sum()), "examples": len(correct),
              "accuracy": float(correct.mean()), "classification_error": float(1-correct.mean()),
              "group_bootstrap_95": np.quantile(boot,[.025,.975]).tolist(),
              "inference_ms": elapsed * 1000}
    if probabilities is not None:
        report["brier"] = float(np.mean(np.sum((probabilities-np.eye(len(CLASSES))[labels])**2,axis=1)))
    if fit_time is not None:
        report["fit_ms"] = fit_time * 1000
    return report


def evaluate(checkpoint, directory, destination):
    from sklearn.linear_model import LogisticRegression
    from sklearn.pipeline import make_pipeline
    from sklearn.preprocessing import StandardScaler

    manifest, (train, y_train, train_seeds, maps_train), (test, y_test, test_seeds, maps_test) = cohort(directory)
    results = {}
    started = perf_counter()
    centroids = np.stack([maps_train[y_train == c].mean(axis=0) for c in range(len(CLASSES))])
    direct_fit = perf_counter()-started
    started = perf_counter()
    predicted = np.array([baseline_rmse(values,centroids).argmin() for values in maps_test])
    results["Direct map RMSE"] = report_prediction(y_test,predicted,test_seeds,perf_counter()-started,fit_time=direct_fit)

    old = load_artifact()["fit"]
    started = perf_counter()
    scores = model_scores((test-old["mean"])/old["scale"],old["coefficients"],old["intercepts"])
    results["Existing matcher"] = report_prediction(y_test,scores.argmax(axis=1),test_seeds,perf_counter()-started,scores)

    started = perf_counter()
    baseline = make_pipeline(StandardScaler(),LogisticRegression(max_iter=1000)).fit(train,y_train)
    elapsed = perf_counter()-started
    started = perf_counter()
    scores = baseline.predict_proba(test)
    results["Logistic regression"] = report_prediction(y_test,scores.argmax(axis=1),test_seeds,perf_counter()-started,scores,elapsed)

    model = {"status":"unavailable","reason":"No local checkpoint supplied"}
    if checkpoint is not None:
        try:
            started = perf_counter()
            tabpfn = fit_tabpfn(checkpoint,train,y_train)
            elapsed = perf_counter()-started
            started = perf_counter()
            scores = tabpfn.predict_proba(test)
            results["TabPFN v2 CPU"] = report_prediction(y_test,scores.argmax(axis=1),test_seeds,perf_counter()-started,scores,elapsed)
            model = {"status":"measured","checkpoint_sha256":digest(checkpoint), "estimators":4}
        except (ImportError, OSError, ValueError, RuntimeError) as exc:
            model = {"status":"unavailable","reason":str(exc)}

    output = {"version":1, "dataset":manifest["version"], "maps_sha256":manifest["maps_sha256"],
              "train_seeds":len(set(train_seeds)), "test_seeds":len(set(test_seeds)),
              "train_examples":dict(Counter(str(CLASSES[i]) for i in y_train)),
              "test_examples":dict(Counter(str(CLASSES[i]) for i in y_test)),
              "simulation_runs_screened":len(manifest["runs"]), "simulation_runs_used":len(train)+len(test),
              "snapshot_myr":TIME, "scope":"Fixed-geometry simulated maps only", "results":results,"tabpfn":model}
    destination.write_text(json.dumps(output,indent=2,allow_nan=False)+'\n',encoding="utf-8")
    print(json.dumps(output,indent=2),flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--checkpoint",type=Path)
    parser.add_argument("--data",type=Path,default=DATASET)
    parser.add_argument("--report",type=Path,default=REPORT)
    options=parser.parse_args()
    evaluate(options.checkpoint,options.data,options.report)
