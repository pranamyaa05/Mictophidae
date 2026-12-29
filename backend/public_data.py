"""Compare idealized C runs with a user-supplied lensing convergence reconstruction."""

import gzip
from io import BytesIO
import math
from pathlib import Path
from typing import Annotated

from fastapi import APIRouter, File, Form, HTTPException, UploadFile
import numpy as np

from .trajectory import MAP_BINS, CORE_RADIUS
from .simulation_export import read_export, run_track

from .provenance import save_run, upload_digest
from .engine import LIBRARY
from .validation import digest

router = APIRouter(prefix="/api/public-data")
MAX_BYTES = 128 * 1024**2
BINS = MAP_BINS
CATS_SHA256 = "bd1cf25162bd71ced4f8b75d063713b12d4054e83e409e8fd48e98205597d47b"


def read_convergence(upload, *, require_kappa=True, label="Convergence map"):
    from astropy.io import fits
    from astropy.wcs import WCS

    name = Path(upload.filename or "").name
    if upload.size is not None and upload.size > MAX_BYTES:
        raise ValueError(f"{label}: choose a FITS file under 128 MiB.")
    if not name.lower().endswith((".fits", ".fit", ".fts", ".fits.gz", ".fit.gz", ".fts.gz")):
        raise ValueError(f"{label}: choose a .fits or .fits.gz file.")
    source = upload.file
    if source.read(2) == b"\x1f\x8b":
        source.seek(0)
        with gzip.GzipFile(fileobj=source) as compressed:
            expanded = compressed.read(MAX_BYTES + 1)
        if len(expanded) > MAX_BYTES:
            raise ValueError("The uncompressed FITS file exceeds 128 MiB. Upload a smaller cutout.")
        source = BytesIO(expanded)
    else:
        source.seek(0)
    with fits.open(source, memmap=False) as hdus:
        images = [hdu for hdu in hdus if hdu.is_image and len(hdu.shape) == 2 and min(hdu.shape) >= 2]
        if not images:
            raise ValueError("This FITS file does not contain a two-dimensional image.")
        image = next((hdu for hdu in images if hdu.name == "SCI"), images[0])
        if math.prod(image.shape) > 36_000_000:
            raise ValueError("Choose a FITS cutout under 36 million pixels.")
        header = image.header
        evidence = (name + " " + str(header.get("BTYPE", ""))).lower()
        if require_kappa and not any(word in evidence for word in ("kappa", "convergence")):
            raise ValueError("Select a κ convergence map identified by kappa or convergence in its name or BTYPE.")
        wcs = WCS(header, relax=True)
        if not wcs.has_celestial:
            raise ValueError("The convergence FITS file needs celestial coordinates (WCS).")
        pixels = np.array(image.data, copy=True)
    return name, pixels, wcs.celestial


def bilinear(image, px, py):
    """Interpolate on the input celestial pixel grid, leaving missing pixels masked."""
    height, width = image.shape
    valid = np.isfinite(px) & np.isfinite(py) & (px >= 0) & (py >= 0) & (px < width - 1) & (py < height - 1)
    result = np.full(px.shape, np.nan)
    x, y = px[valid], py[valid]
    left, bottom = x.astype(int), y.astype(int)
    dx, dy = x - left, y - bottom
    with np.errstate(invalid="ignore"):
        result[valid] = ((1 - dx) * (1 - dy) * image[bottom, left]
                         + dx * (1 - dy) * image[bottom, left + 1]
                         + (1 - dx) * dy * image[bottom + 1, left]
                         + dx * dy * image[bottom + 1, left + 1])
    return result


def convergence_grid(image, wcs, center, distance_kpc, radius, angle):
    from astropy.coordinates import SkyCoord
    from astropy import units as u

    subpixels = 4
    resolution = BINS * subpixels
    samples = (np.arange(resolution) + .5) * (2 * radius / resolution) - radius
    x, y = np.meshgrid(samples, samples)
    radians = np.deg2rad(angle)
    east = x * np.cos(radians) - y * np.sin(radians)
    north = x * np.sin(radians) + y * np.cos(radians)
    coordinates = SkyCoord(lon=(east / distance_kpc) * u.rad, lat=(north / distance_kpc) * u.rad,
                           frame=center.skyoffset_frame())
    px, py = wcs.world_to_pixel(coordinates)
    values = bilinear(image, px, py).reshape(BINS, subpixels, BINS, subpixels)
    valid = np.isfinite(values)
    counts = valid.sum(axis=(1, 3))
    total = np.where(valid, values, 0).sum(axis=(1, 3))
    return np.divide(total, counts, out=np.full((BINS, BINS), np.nan), where=counts >= 12)


def smooth(grid, mask, smoothing_pixels):
    half = math.ceil(3 * smoothing_pixels)
    offsets = np.arange(-half, half + 1)
    kernel = np.exp(-.5 * (offsets / smoothing_pixels)**2)
    kernel /= kernel.sum()

    def convolve(values):
        padded = np.pad(values, half)
        return np.convolve(padded, kernel, mode="valid")

    def blur(values):
        return np.apply_along_axis(convolve, 0, np.apply_along_axis(convolve, 1, values))

    counts = blur(mask.astype(float))
    sums = blur(np.where(mask, grid, 0))
    return np.divide(sums, counts, out=np.full(grid.shape, np.nan), where=mask & (counts > 0))


def serialize(grid):
    return [float(value) if np.isfinite(value) else None for value in grid.ravel()]


def ranking_stability(tracks, ranked, errors, mask, blur_width):
    """Spatial block resampling ranks alternatives under descriptive residual weights."""
    if errors is None or not ranked:
        return None
    rows, cols = np.indices(mask.shape)
    side = max(2, math.ceil(2 * blur_width))
    columns = math.ceil(mask.shape[1] / side)
    coordinates = ((rows//side)*columns + cols//side)[mask]
    groups, blocks = np.unique(coordinates, return_inverse=True)
    if len(groups) < 4:
        return None
    sums = []
    for _, track, index in ranked:
        residual = np.array(tracks[track]["snapshots"][index]["residual"], dtype=float).reshape(mask.shape)
        sums.append(np.bincount(blocks, weights=(residual[mask]/errors)**2, minlength=len(groups)))
    seed = np.random.default_rng(42017)
    draws = seed.integers(len(groups), size=(500,len(groups)))
    weights = np.array([np.bincount(draw,minlength=len(groups)) for draw in draws])
    losses = weights @ np.stack(sums).T
    # Equal scores share the chance to be selected, regardless of track order.
    winners = [seed.choice(np.flatnonzero(np.isclose(row, row.min(), rtol=1e-10, atol=1e-14)))
               for row in losses]
    times = [tracks[ranked[i][1]]["snapshots"][ranked[i][2]]["time"] for i in winners]
    cross_sections = [tracks[ranked[i][1]]["sigma"] for i in winners]
    return {
        "block_width_pixels":side, "blocks":len(groups), "resamples":len(winners),
        "time_quantiles_myr":np.quantile(times,[.05,.95]).tolist(),
        "model_selection_frequency":[{"sigma":sigma,"fraction":cross_sections.count(sigma)/len(winners)}
                                     for sigma in sorted({track["sigma"] for track in tracks})],
        "interpretation":"Descriptive stability conditional on the searched runs, assuming independent spatial blocks.",
    }


@router.post("/compare-convergence")
def compare_convergence(
    primary: Annotated[UploadFile, File()],
    lens_z: Annotated[float, Form(gt=0, le=5)] = .308,
    source_z: Annotated[float, Form(ge=0, le=20)] = 0,
    sigma: Annotated[float, Form(gt=0, le=5)] = 1,
    time: Annotated[int, Form(ge=0, le=4000, multiple_of=2)] = 1900,
    radius: Annotated[float, Form(ge=100, le=3200)] = 550,
    smoothing: Annotated[float, Form(ge=10, le=300)] = 75,
    halo_mass: Annotated[float, Form(ge=.1, le=5)] = 1,
    impact: Annotated[float, Form(ge=0, le=2000)] = 0,
    angle: Annotated[float, Form(ge=-180, le=180)] = 0,
    ra: Annotated[float | None, Form(ge=0, lt=360)] = None,
    dec: Annotated[float | None, Form(gt=-90, lt=90)] = None,
    history_start: Annotated[int | None, Form(ge=0, le=4000, multiple_of=2)] = None,
    history_interval: Annotated[int, Form(ge=100, le=1000, multiple_of=2)] = 100,
    extra_sigma: Annotated[str, Form(max_length=80)] = "",
    inclination: Annotated[float, Form(ge=-90, le=90)] = 0,
    mass_ratio: Annotated[float, Form(ge=.1, le=1)] = 1,
    initial_speed: Annotated[float, Form(ge=0, le=6000)] = 1000,
    uncertainty: Annotated[UploadFile | None, File()] = None,
    footprint: Annotated[UploadFile | None, File()] = None,
    simulation: Annotated[UploadFile | None, File()] = None,
):
    try:
        from astropy import units as u
        from astropy.constants import G, c
        from astropy.coordinates import SkyCoord
        from astropy.cosmology import FlatLambdaCDM
    except ImportError as exc:
        raise HTTPException(503, "Install the astronomy dependencies in backend/requirements.txt and restart.") from exc
    # Browsers can include unnamed, empty UploadFile parts for unselected inputs.
    if uncertainty is not None and not uncertainty.filename and uncertainty.size in (0, None):
        uncertainty = None
    if footprint is not None and not footprint.filename and footprint.size in (0, None):
        footprint = None
    try:
        has_history = history_start is not None or simulation is not None
        bundle = None
        if simulation is not None:
            try:
                bundle, tracks, time = read_export(simulation)
            except ValueError as exc:
                raise HTTPException(422, f"Simulation results file. {exc}") from exc
            radius, inclination = bundle.radius, bundle.inclination
            initial = tracks[0]["initial_conditions"]
            halo_mass, impact = initial["primary"] / 1000, initial["impact"]
            mass_ratio, initial_speed = initial["ratio"], initial["speed"]
        if source_z and source_z <= lens_z:
            raise ValueError("Source redshift must exceed the lens redshift. Use zero only for a map normalized to Dls/Ds = 1.")
        if (ra is None) != (dec is None):
            raise ValueError("Enter both right ascension and declination, or use the FITS image centre.")
        if has_history:
            digests = {key: upload_digest(file) if file is not None else None
                       for key, file in (("fits_sha256", primary),
                                         ("uncertainty_sha256", uncertainty), ("mask_sha256", footprint))}
        name, pixels, wcs = read_convergence(primary)
        center = wcs.pixel_to_world((pixels.shape[1] - 1) / 2, (pixels.shape[0] - 1) / 2).icrs if ra is None else SkyCoord(ra * u.deg, dec * u.deg)
        cosmology = FlatLambdaCDM(H0=70, Om0=.3)
        distance = cosmology.angular_diameter_distance(lens_z).to(u.kpc)
        # Zero selects the map-making convention β=1, where β = D_ls / D_s.
        beta = 1.0 if source_z == 0 else 1 - cosmology.comoving_distance(lens_z).value / cosmology.comoving_distance(source_z).value
        critical_density = (c**2 / (4 * np.pi * G * distance * beta)).to_value(u.Msun / u.kpc**2)
        observed = convergence_grid(pixels, wcs, center, distance.value, radius, angle)
        mask = np.isfinite(observed)
        if footprint is not None:
            _, data, geometry = read_convergence(footprint, require_kappa=False, label="Valid-pixel mask")
            valid_mask = convergence_grid(data, geometry, center, distance.value, radius, angle)
            mask &= np.isfinite(valid_mask) & (valid_mask >= .99)
        errors = None
        if uncertainty is not None:
            _, data, geometry = read_convergence(uncertainty, require_kappa=False, label="Uncertainty map")
            errors = convergence_grid(data, geometry, center, distance.value, radius, angle)
            mask &= np.isfinite(errors) & (errors > 0)
        covered = int(mask.sum())
        if covered < 2:
            raise ValueError("Almost none of this region is covered by the FITS map. Check the centre, masks and field size.")
        blur_width = smoothing / (2 * radius / BINS)
        observed = smooth(observed, mask, blur_width)
        if errors is not None:
            # Average supplied marginal errors under a fully correlated footprint approximation.
            # This leaves between-cell covariance unknown and supplies descriptive weights only.
            errors = smooth(errors, mask, blur_width)[mask]
        if bundle is None:
            if history_start is not None and history_start > time:
                raise ValueError("The timeline start must precede the final snapshot.")
            times = [time] if history_start is None else sorted(set(range(history_start, time + 1, history_interval)) | {time})
            cross_sections = [0, sigma]
            if extra_sigma.strip():
                if history_start is None:
                    raise ValueError("Additional cross-sections are available in collision history.")
                extra = [float(value.strip()) for value in extra_sigma.split(",")]
                if len(extra) > 3 or any(not 0 < value <= 5 for value in extra):
                    raise ValueError("Enter up to three additional cross-sections, each above zero and at most 5.")
                cross_sections.extend(extra)
            tracks = [run_track(cross_section, times, radius, inclination, halo_mass, impact, mass_ratio, initial_speed)
                      for cross_section in dict.fromkeys(cross_sections)]
        for track in tracks:
            for frame in track["snapshots"]:
                predicted = smooth(frame.pop("surface") / critical_density, mask, blur_width)
                difference = predicted - observed
                valid_difference = difference[mask]
                frame.update({
                    "map": serialize(predicted), "residual": serialize(difference),
                    "rmse": float(np.sqrt(np.mean(np.square(valid_difference)))),
                    "mae": float(np.mean(np.abs(valid_difference))),
                    "standardized_rmse": (float(np.sqrt(np.mean((valid_difference/errors)**2)))
                                          if errors is not None else None),
                })
        candidates = [track["snapshots"][-1] for track in tracks]
        metric = "standardized_rmse" if errors is not None else "rmse"
        ranked = sorted(
            ((frame[metric], track_index, frame_index) for track_index, track in enumerate(tracks)
             for frame_index, frame in enumerate(track["snapshots"]) if track["validation"]["status"] != "failed"),
            key=lambda row: row[0],
        )
        result = {
            "name": name, "bins": BINS, "radius": radius, "time": time,
            "ra": float(center.ra.deg), "dec": float(center.dec.deg),
            "coverage": covered / BINS**2, "critical_density": critical_density,
            "lens_z": lens_z, "source_z": source_z, "smoothing": smoothing,
            "halo_mass": halo_mass, "impact": impact, "angle": angle,
            "observed": serialize(observed), "candidates": candidates,
            "tracks": tracks, "ranking_metric": metric, "core_radius": CORE_RADIUS,
            "ranked": [{"score": score, "track": track, "snapshot": snapshot} for score, track, snapshot in ranked],
            "inclination": inclination, "mass_ratio": mass_ratio, "initial_speed": initial_speed,
            "uncertainty_file": uncertainty.filename if uncertainty is not None else None,
            "mask_file": footprint.filename if footprint is not None else None,
            "score_interpretation": "Descriptive residual. Covariance and confidence limits are not estimated.",
        }
        if bundle is not None:
            result["simulation_file"] = Path(simulation.filename).name
            digests["simulation_sha256"] = upload_digest(simulation)
        if has_history:
            result["provenance"] = {
                **digests,
                "observation_evidence": ("hff-cats-abell2744" if digests["fits_sha256"] == CATS_SHA256 else None),
                "engine_sha256": bundle.engine_sha256 if bundle is not None else digest(LIBRARY),
                "cosmology": {"H0":70,"Omega_m":.3},
                "units": {"time":"Myr","length":"kpc","convergence":"dimensionless"},
            }
            if ranked:
                best = ranked[0][0]
                tolerance = best + max(.05 * best, 1e-12)
                shortlist = [(track, frame) for score, track, frame in ranked if score <= tolerance]
                result["near_matches"] = {
                    "criterion": "Error within 5% of the minimum on the searched grid",
                    "count": len(shortlist),
                    "min_time": min(tracks[track]["snapshots"][frame]["time"] for track, frame in shortlist),
                    "max_time": max(tracks[track]["snapshots"][frame]["time"] for track, frame in shortlist),
                    "sigmas": sorted({tracks[track]["sigma"] for track, frame in shortlist}),
                }
            result["ranking_stability"] = ranking_stability(tracks, ranked, errors, mask, blur_width)
            result["record_id"] = save_run("collision-history", result)
        return result
    except (ValueError, OSError, EOFError, TypeError, ArithmeticError) as exc:
        raise HTTPException(422, f"Could not compare the convergence map. {exc}") from exc
    except RuntimeError as exc:
        raise HTTPException(500, str(exc)) from exc
