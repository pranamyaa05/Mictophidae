# Implementation status

## Ready to run

| Phase | Status |
|---|---|
| 1 · particles, units, profiles, direct gravity | C SoA storage and seeded isotropic Plummer halos. Five analytic density profiles and enclosed-mass calculations, including an incomplete gamma evaluation for Einasto. Simulation initialization currently uses Plummer. |
| 2 · octree, stack, leapfrog | Iterative Barnes–Hut walk, softened force, safe maximum depth for coincident positions, and direct gravity baseline. Fixed global steps are the reference. |
| 3 · spatial hash, SIDM | Open-addressed occupied-cell table, signed coordinates, exact pair-distance checks, normalized kernel, local density and probability counters, elastic scattering, and deterministic seeds. SIDM is experimental. |
| 4 · min-heap scheduling | Indexed binary heap supports insertion, extraction, peek, heapify and priority updates. Experimental synchronized CDM stepping consumes heap results. Individual asynchronous integration and adaptive SIDM remain open. |
| 5 · union-find and measurement | FoF with path compression and union by size, component masses and centres, total kinetic and potential energy, virial ratio, angular momentum, momentum, halo separation, and projected density. |
| 6 · live workbench | FastAPI and ctypes, React and TypeScript, Three.js viewport and 2D rendering fallback, octree overlay, run controls, live diagnostics and gradients, HDF5 snapshot and CSV telemetry export. |
| 7 · scientific tools | Analytic profile calculator and aligned run-to-run projected density comparison, including residuals, MAE and RMSE. AI-assisted class ranking accepts aligned simulation maps and includes a held-out benchmark. |
| 10 · validation | C and API tests, a locally measured gravity benchmark at 1,000, 3,200 and 10,000 particles, and Plotly visualization. |

## Measured validation

On the tested AppleClang serial build, using the default seed and θ = 0.5:

- Barnes–Hut relative RMS acceleration error was **0.1966%, 0.2119%, and 0.1907%** at 1,000, 3,200, and 10,000 particles.
- The isolated 1,024-particle Plummer test ran for **600 Myr** with direct gravity. Energy drift was **+0.000088%**. The particle fraction inside one scale radius changed from **0.350 to 0.348**.
- Over 160 Myr, the trajectory RMS difference from a 1 Myr reference was **0.470 kpc** for an 8 Myr step and **0.108 kpc** for a 4 Myr step.
- In the two-particle SIDM test, the expected event probability was **0.09490** and the sampled fraction was **0.09920** over **20,000 trials**. The test also checks pair kinetic energy and momentum.
- The experimental synchronized CDM case performed **64 heap builds and peeks**, advanced **192 Myr**, and had **+0.000151%** energy drift against its initial state.
- The C suite covers profile mass derivatives, coincident positions, hash-pair deduplication, heap ordering and updates, union-find components, projection mass, and the numerical cases above. Python verifies deterministic SIDM replay, API validation, advancement, group and map access, and HDF5 export.
- Browser checks exercised rendered particle data, playback, map generation, an identical-map comparison with zero residual, the calculator, and the Plotly benchmark chart.

Timings vary with hardware and load. Run `./build.sh` to regenerate them. The checks are limited to their listed conditions. A broader validation matrix needs repeated seeds, more integration times, and convergence sweeps in particle count and softening.

## AI comparison

The packaged logistic regression trained on 108 C-engine runs and evaluated on 54 runs from separate seeds. It ranked the correct simulated cross-section first on 35 of 54 maps before the training-range check. The RMSE baseline was correct on 34 of 54. The workspace accepts compatible external projections. Validating against published simulation data and telescope observations remains open. See [the model and import format](AI-COMPARISON.md).

## Research extension

Collision history compares a user-supplied FITS reconstruction to multiple C snapshots with a common projection, native WCS and optional error and mask FITS. It plots close passages, scattering intervals, halo separation, mean core density, projected mass and residuals. Versioned simulation data and validation manifests feed the measured TabPFN comparison. Research retrieves curated primary evidence and loads stored physics checks. The optional TabPFN and Qwen models run locally.

The Abell 2744 comparison scored 34 snapshots and found a minimum κ RMSE of 0.2591 at 2,500 Myr under the chosen idealized assumptions. Normalized errors and ranking stability remain conditional on the supplied grid. Robust observational constraints still need a validated observation likelihood, complete covariance, additional geometries and baryonic components.

## Remaining milestones

- Initial conditions for equilibrium NFW, Hernquist, Burkert and Einasto halos, including consistent tapering and concentration conventions. Add stars as a separate collisionless species and validate the initial distributions.
- FITS and external catalog ingestion, observational provenance and resolution matching, radial and velocity-distribution diagnostics, uncertainty propagation, and reference-dataset adapters.
- Bound-mass estimates and merger histories. The current FoF output tracks geometrical membership for a single measured state.
- Persistent SQLite experiment queue, batch sweeps, checkpoint/resume, cross-validation and inference.
- Independently validated SPH module, Metal or CUDA compute kernels, and CPU/GPU comparisons. The build can pick up OpenMP on a compatible toolchain. The AppleClang results here are serial CPU results. Three.js GPU work is visualization.
- SIDM resolution and kernel-convergence studies, unequal particle-weight validation, anisotropy and velocity-dependent interactions. Larger-scale comparisons with published simulations and broader data-structure performance benchmarks.
