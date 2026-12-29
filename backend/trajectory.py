"""Record C-engine histories and derive projected scientific observables."""

import numpy as np

from .engine import Simulation, advance, default, mass, measure, position, velocity

PARTICLES, DT, SEED, KERNEL = 1600, 2, 42, 220
CORE_RADIUS = 150
CHECKPOINT = 20
MAP_BINS = 40


def settings(sigma, halo_mass, impact, *, seed=SEED, count=PARTICLES, dt=DT,
             ratio=1, speed=1000, separation=4000, kernel=KERNEL, direct=0):
    config = default()
    config.seed, config.count, config.dt, config.smoothing = seed, count, dt, kernel
    config.primary, config.sigma, config.impact = halo_mass * 1000, sigma, impact
    config.ratio, config.speed, config.separation, config.direct = ratio, speed, separation, direct
    return config


def config_metadata(config):
    return {field: getattr(config, field) for field, _ in config._fields_}


def c_arrays(run):
    shape = (run.config.count,)
    masses = np.ctypeslib.as_array(mass(run.handle), shape)
    positions = np.vstack([np.ctypeslib.as_array(position(run.handle, dim), shape) for dim in range(3)])
    velocities = np.vstack([np.ctypeslib.as_array(velocity(run.handle, dim), shape) for dim in range(3)])
    return masses, positions, velocities


def project(run, masses, xyz, radius, inclination, bins):
    if inclination == 0:
        return np.asarray(run.density(2, bins, radius)).reshape(bins, bins)
    angle = np.deg2rad(inclination)
    x_on_sky = xyz[0] * np.cos(angle) - xyz[2] * np.sin(angle)
    surface, _, _ = np.histogram2d(xyz[1], x_on_sky, bins=bins,
                                   range=[[-radius, radius]] * 2, weights=masses)
    return surface * 1e12 / (2 * radius / bins)**2


def checkpoint(stats, masses, xyz, velocity_xyz):
    return {
        "time": stats.time, "separation": stats.separation, "mass": float(masses.sum()),
        "momentum": stats.momentum, "energy": stats.energy, "energy_drift": stats.drift,
        "optical_depth": stats.max_particle_optical_depth, "scatter": stats.scatter,
        "finite": bool(np.isfinite(masses).all() and np.isfinite(xyz).all() and np.isfinite(velocity_xyz).all()),
    }


def snapshot(run, stats, masses, xyz, radius, inclination, bins, previous_scatter=0):
    config = run.config
    total = float(masses.sum())
    center = (xyz @ masses) / total
    in_core = np.square(xyz - center[:, None]).sum(axis=0) <= CORE_RADIUS**2
    surface = project(run, masses, xyz, radius, inclination, bins)
    return {
        "time": stats.time, "sigma": config.sigma, "scatter": stats.scatter,
        "interval_scatter": stats.scatter - previous_scatter, "separation": stats.separation,
        "central_density": float(masses[in_core].sum() * 1e12 / (4 * np.pi * CORE_RADIUS**3 / 3)),
        "projected_mass": float(surface.sum() * (2 * radius / bins)**2),
        "surface": surface,
    }


def identify_stages(checkpoints, frames):
    """Label stages relative to the first resolved core passage."""
    passage = next((checkpoints[i][0] for i in range(1, len(checkpoints) - 1)
                    if checkpoints[i][1] < .6 * checkpoints[0][1]
                    and checkpoints[i-1][1] > checkpoints[i][1] <= checkpoints[i+1][1]), None)
    for frame in frames:
        delta = None if passage is None else frame["time"] - passage
        frame["time_since_passage"] = delta
        if delta is None:
            frame["stage"] = "Passage unresolved"
        elif abs(delta) <= 100:
            frame["stage"] = "Near first passage"
        elif delta < 0:
            frame["stage"] = "Before first passage"
        else:
            frame["stage"] = "After first passage"
    return passage


def trace(config, times, radius, inclination=0, interval=CHECKPOINT, bins=MAP_BINS):
    times = sorted(set(times))
    if not times or times[0] < 0 or any(abs(round(t / config.dt) * config.dt - t) > 1e-8 for t in times):
        raise ValueError("Requested snapshot times must be nonnegative multiples of the C time step.")
    steps = {round(time / config.dt) for time in times}
    stride = max(1, round(interval / config.dt))
    checkpoints = sorted(set(range(0, max(steps)+1, stride)) | steps)
    run = Simulation(config)
    frames, audit = [], []
    previous_step = previous_scatter = 0
    try:
        for step in checkpoints:
            if step > previous_step and not advance(run.handle, step - previous_step):
                raise RuntimeError("The C engine failed while advancing the trajectory.")
            previous_step = step
            stats = measure(run.handle)
            masses, xyz, velocity_xyz = c_arrays(run)
            audit.append(checkpoint(stats, masses, xyz, velocity_xyz))
            if step not in steps:
                continue
            frames.append(snapshot(run, stats, masses, xyz, radius, inclination, bins, previous_scatter))
            previous_scatter = stats.scatter
    finally:
        run.close()
    passage = identify_stages([(row["time"], row["separation"]) for row in audit], frames)
    return frames, audit, passage
