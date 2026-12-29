# Compare with a published lensing map

Run `./run.sh` from the project folder and open the address printed in the terminal. The app opens on **Simulation**. Choose your settings, play the simulation, then pause and select **Download simulation JSON**. Each browser export contains the selected CDM or SIDM run, with its initial snapshot, sampled history and current snapshot. For long runs, the app thins earlier samples to fit the file.

Open **Compare with public data**, select the downloaded JSON and a published convergence FITS file, then click **Compare files**. The comparison uses the field width, inclination, cross-sections and times stored in the export. Browser downloads use a 550 kpc half-width and a face-on view in the simulation's x–y plane.

## Terminal export

To generate a series of models directly from the terminal, run `./build.sh`, followed by `python3 -m tools.export_simulation --sigma 0 1.5 --output simulation.json`.

`--sigma` accepts one to five distinct values between 0 and 5 cm²/g, with 0 representing CDM. Use `--start`, `--end` and `--interval` to set snapshot times in Myr. Set start and end to the same value for a single snapshot. Run `python3 -m tools.export_simulation --help` for the available initial conditions and projection settings.

The JSON contains the C-derived surface-density grids, scatter counts, halo separation, initial conditions and numerical checks. The report downloads separately as `lensing-comparison-report.json`.

The built-in download link is the [Abell 2744 CATS v4.1 convergence FITS](https://archive.stsci.edu/pub/hlsp/frontier/abell2744/models/cats/v4.1/hlsp_frontier_model_abell2744_cats_v4.1_kappa.fits). The CATS team reconstructed the lens model using Hubble Frontier Fields data. See the [MAST archive](https://archive.stsci.edu/prepds/frontier/lensmodels/) and [CATS v4.1 release notes](https://archive.stsci.edu/pub/hlsp/frontier/abell2744/models/cats/v4.1/hlsp_frontier_model_abell2744_cats_v4.1_readme.txt).

## How the comparison works

- **Experiments with one starting state.** CDM uses zero self-interaction cross-section. SIDM uses the cross-sections you pass to the exporter. The tracks share the seed, masses, initial positions and time step. The **scatter events** column counts stochastic particle-pair collisions in each run.
- **Common observable.** The C engine computes projected mass surface density Σ. Python converts Σ to dimensionless lensing convergence κ using κ = Σ / Σcrit and Σcrit = c² / (4π G Dₗ β), where β = Dₗₛ/Dₛ. Use the source-plane calibration documented for your FITS map. The default β = 1 matches the [Frontier Fields normalization script](https://archive.stsci.edu/pub/hlsp/frontier/abell2744/models/hlsp_frontier_model_v1_z-magnif.py). Physical distances use flat ΛCDM with H₀ = 70 km/s/Mpc and Ωₘ = 0.3.
- **Common coordinates.** The FITS WCS maps a physical grid around the selected sky centre onto the downloaded reconstruction. The simulation x axis can be rotated east toward north. A 40 × 40 grid uses subpixel sampling of the public map. Both fields receive the same Gaussian smoothing and share the finite-data mask. The comparison shows how much of the grid was covered.
- **Interpreting the result.** Lower κ RMSE means a closer map on the selected grid for those settings. Published lensing maps reconstruct total gravitating mass. The C simulations contain idealized dark matter halos and omit baryons and other matter along the line of sight. The comparison omits lens-model covariance and does not fit the collision geometry, so the numbers do not identify a real cluster's cross-section. The AI Reference Match model was trained on simulated mass maps. It has no validated inference role in this public-lensing comparison.

DeepLense images typically contain lensed brightness. Comparing them against the C simulation would require a separate image prediction pipeline with a background source, a lens equation, and instrument effects. The convergence workflow expects a FITS κ map. [DeepLense project and dataset descriptions](https://github.com/ML4SCI/DeepLense#dataset-vocabulary)

## Checked with Abell 2744

The published CATS v4.1 map was tested with the default centre and alignment, two 10¹⁵ M☉ halos, a 1,900 Myr snapshot, a 1,100 kpc wide field, and 75 kpc Gaussian smoothing. All comparison-grid cells were covered.

| C simulation | κ RMSE | Simulated scatter events |
|---|---:|---:|
| CDM, 0 cm²/g | 0.5038 | 0 |
| SIDM, 1 cm²/g | 0.5236 | 562 |

These results describe this one setup. The simulator uses 1,600 particles, seed 42, a 2 Myr fixed time step, and a 220 kpc SIDM kernel for this workflow.

## Collision history

The comparison displays the collision timeline using the snapshots saved in the simulation file. Each exported trajectory starts at time zero, including when the first exported snapshot is later.

The chart displays map error, scatter count per interval, separation of the original halo populations' centres of mass, or mean density inside 150 kpc of the combined centre of mass. The first scatter interval covers time zero through the first saved snapshot. A detected first passage is the first resolved separation minimum below 60% of initial separation. The “near passage” label covers ±100 Myr around that sampled minimum. Stages are simulation diagnostics and may remain unresolved. The full projected maps and configuration can be downloaded as JSON. The local SQLite research record stores the initial conditions, comparison settings, SHA-256 hashes of both uploaded files and the engine hash reported in the simulation export.

For optional FITS inputs, use a WCS-aligned mask with 1 marking usable pixels and an uncertainty image with positive marginal σ(κ) values. Both are sampled onto the comparison grid. The uncertainties are locally averaged rather than divided by a square root of area. The uncertainty-weighted score uses these descriptive per-cell uncertainties and does not use a covariance matrix. The 500-draw spatial block bootstrap describes rank stability under the independent-block approximation. Without an uncertainty image, the ±5%-of-best shortlist shows sensitivity to the finite grid of snapshots, without assigning a confidence level. Whole collision geometries and alternate mass components need a broader search.

For the published Abell 2744 FITS and a search from 1,000 to 2,600 Myr at 100 Myr spacing, 34 snapshots were scored. The lowest RMSE was **0.2591** on the **1 cm²/g SIDM** track at **2,500 Myr**, with **986 cumulative simulated events**. Three snapshots fell within 5% of the minimum, at **2,400–2,600 Myr**. Both tracks are provisional because this search used a single time step. The ranking is conditional on the chosen equal-mass, dark-matter-only initial conditions and projection.
