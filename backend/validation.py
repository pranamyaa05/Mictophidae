"""Numerical screening independent of astronomical fit quality."""

from hashlib import sha256
from pathlib import Path
import subprocess

import numpy as np

from .engine import LIBRARY, ROOT
from .trajectory import config_metadata

# Screening thresholds for this idealized Plummer workflow, not published constraints.
LIMITS = {"mass_fraction": 1e-10, "momentum_fraction": .01, "energy_fraction": .01,
          "optical_depth": .10, "map_timestep_difference": .15, "separation_timestep_difference": .15}


def digest(path):
    with Path(path).open("rb") as handle:
        checksum = sha256()
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            checksum.update(chunk)
    return checksum.hexdigest()


def engine_checks():
    """Run the independently compiled C reference checks for the current shared library."""
    report = subprocess.run([str(ROOT / "build" / "dm_tests")], check=True,
                            capture_output=True, text=True, timeout=45).stdout
    return {"analysis": report, "library_sha256": digest(LIBRARY),
            "test_binary_sha256": digest(ROOT / "build" / "dm_tests")}


def differences(coarse, fine):
    if not fine or len(coarse) != len(fine):
        return None
    maps, separations = [], []
    shape = coarse[0]["surface"].shape
    y, x = np.indices(shape)
    radius = np.hypot(y - (shape[0] - 1) / 2, x - (shape[1] - 1) / 2)
    aperture = np.floor(radius).astype(int).ravel()
    separation_scale = max(100, fine[0]["separation"])
    for first, second in zip(coarse, fine):
        if first["time"] != second["time"]:
            raise ValueError("Convergence snapshots must share times.")
        a, b = first["surface"], second["surface"]
        enclosed_a = np.cumsum(np.bincount(aperture, weights=a.ravel()))
        enclosed_b = np.cumsum(np.bincount(aperture, weights=b.ravel()))
        maps.append(float(np.max(np.abs(enclosed_a - enclosed_b)) / max(1, enclosed_b[-1])))
        separations.append(abs(first["separation"] - second["separation"]) / separation_scale)
    return max(maps), max(separations)


def validate_run(config, frames, audit, *, convergence=None, checks=None, provenance=None):
    initial = audit[0]
    configuration = config_metadata(config)
    finite = (all(row["finite"] and all(np.isfinite(value) for value in row.values()) for row in audit)
              and all(np.isfinite(frame["surface"]).all() and (frame["surface"] >= 0).all() for frame in frames))
    expected_mass = configuration["primary"] * (1 if configuration["preset"] == 1 else 1 + configuration["ratio"])
    measured = {
        "mass_fraction": max(abs(row["mass"]/expected_mass - 1) for row in audit),
        "momentum_fraction": max(row["momentum"]/expected_mass for row in audit),
        "energy_fraction": max(abs(row["energy_drift"]) for row in audit),
        "optical_depth": max(row["optical_depth"] for row in audit),
    }
    if convergence is not None:
        measured.update(zip(("map_timestep_difference", "separation_timestep_difference"), convergence))
    failed = [name for name, value in measured.items() if not np.isfinite(value) or value > LIMITS[name]]
    measured = {name: value if np.isfinite(value) else None for name, value in measured.items()}
    if not finite:
        failed.append("nonfinite_particle_or_map")
    if initial["mass"] <= 0 or any(not np.isfinite(value) for value in configuration.values()):
        failed.append("invalid_configuration")
    pending = [] if convergence is not None else ["matched finer-time-step run"]
    if checks is None:
        pending.append("linked independent C reference checks")
    if not provenance:
        pending.append("source provenance")
    status = "failed" if failed else "provisional" if pending else "passed"
    return {
        "status": status, "training_eligible": status == "passed",
        "failed": failed, "pending": pending, "measurements": measured, "limits": LIMITS,
        "units": {"mass": "1e12 Msun", "coordinates": "kpc", "time": "Myr",
                  "surface_density": "Msun/kpc^2", "velocity_internal": "kpc/Myr"},
        "scope": {
            "checkpoint_diagnostics": "probes sampled in time",
            "isolated_stability_and_pair_scattering": "C reference suite verified" if checks else "separate C tests not linked",
            "published_numerical_reproduction": "not evaluated",
            "scattering_convergence": "single-realization radial mass and separation sensitivity; pointwise and ensemble convergence not evaluated",
        },
    }
