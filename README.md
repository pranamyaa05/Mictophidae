# myctophidae

A local scientific workbench for simulating idealized collisions between dark matter halos. The interactive Three.js viewport reads particle positions from a compiled C17 engine. You can run CDM and experimental SIDM, inspect how the C data structures behave, and export snapshots or compare surface-density maps.

## Run on macOS or Linux

Install a C17 compiler and Python 3.10 or newer. The source ZIP includes the built browser interface. Node.js is needed when rebuilding the frontend from source.

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r backend/requirements.txt
./run.sh
```

## Run on Windows (PowerShell)

Install Python 3.10 or newer. You can compile the C17 engine using `ziglang` (installed via pip) or any Windows C17 compiler (MSVC/MinGW/Clang).

```powershell
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt ziglang
$cFiles = (Get-ChildItem core\*.c | ForEach-Object { $_.FullName })
.\.venv\Scripts\python.exe -m ziglang cc -std=c17 -O3 -Wall -Wextra -Werror -shared "-Wl,--export-all-symbols" $cFiles -lm -o build\libdm.dll
.\.venv\Scripts\python.exe -m uvicorn backend.app:app --host 127.0.0.1 --port 8000
```

Then open **http://127.0.0.1:8000** in your browser.

After startup, open the browser address shown on the terminal line beginning with **Uvicorn running on**. The launcher picks an available port. Set `DMLAB_PORT` before running the script if you need a specific port. On macOS, the Xcode Command Line Tools supply the compiler.

### Explore a collision

1. Select the head-on, off-centre, unequal-mass or isolated preset. The default head-on run starts with two 10¹⁵ M☉ Plummer halos, a 4 Mpc separation and a 1,000 km/s relative speed. Editing a setting reveals **Apply** in the Run configuration header. Applying the settings restarts at step zero.
2. Use **Play** or single-step. Drag to orbit, scroll to zoom, and Shift-drag to pan. With the viewport focused, the arrow keys orbit, **+** and **−** zoom, and **0** resets the camera.
3. Use the octree button in the viewport to overlay actual tree cells through level 3. **Inspect diagnostics** shows force, stack, hash, grouping, and scheduler counters. The **Advanced settings** menu includes the direct gravity baseline and experimental synchronized CDM stepping.
4. In **Simulation**, expand **Inspect simulation snapshots** to generate and pin a map. Change the run in **Simulation**, advance to the same physical time, and generate another projection with the same axis and extent. The workbench displays both maps on a shared scale, the residual, MAE, and RMSE. Single-step gives control over alignment.
5. Export displayed telemetry as CSV or download the current HDF5 snapshot. The snapshot includes particle ID, original halo ID, mass, position, velocity, physical time, and the settings JSON.

After pausing your run, select **Download simulation JSON**. Open **Compare with public data**, choose the downloaded JSON and a published convergence FITS map, and select **Compare files**. One page shows the side-by-side maps, differences and collision timeline. See [how to export a run and compare it](PUBLIC-LENSING.md).

**Research** shows the measured pretrained-model benchmark, cited evidence, and recorded verification results. See the [research setup](AI-COMPARISON.md#evidence-validated-numerical-ai).

**Calculator** evaluates density and enclosed mass for NFW, Plummer, Hernquist, Burkert, and Einasto. **Validation** displays measured C test results and a Plotly timing chart with PNG export.

## Architecture and interfaces

| Layer | Interface | Responsibilities |
|---|---|---|
| C17 engine | [core/dm.h](core/dm.h) | Owns double-precision particle SoA storage, octree and stack, spatial hash, binary heap, union-find, physical initialization, gravity, scattering, integration and measurements |
| FastAPI / ctypes | [backend/engine.py](backend/engine.py), [backend/app.py](backend/app.py) | Manages local run handles, validates configurations, serializes binary frames, and exports HDF5 |
| React / TypeScript | [frontend/src](frontend/src) | Camera and transport, Three.js particle rendering, live charts, map comparisons, calculator, and Plotly benchmark chart |

`dm_create` allocates a run and seeds its random stream. `dm_advance` executes whole synchronization steps. `dm_measure` computes diagnostics and refreshes the FoF catalogue. The engine exposes borrowed SoA pointers for analysis and packs a float32 view for display. `dm_free` releases ownership. A returned zero from `dm_advance` invalidates the run for the API. The Python layer never substitutes for the physical integration or the four advanced C data structures.

`POST /api/runs` returns the run ID. A frame from `POST /api/runs/{id}/frame` consists of a little-endian 32-bit JSON-header length, the padded UTF-8 JSON header, and consecutive float32 position/original-halo records. Optional cube records contain XYZ centre and half-width. The development server is intended for single-user localhost use and keeps up to eight runs in memory.

## Scientific model

- **Units.** The kernel uses kpc, Myr, and 10¹² M☉, so G ≈ 4.49850 in internal units. A speed in km/s is multiplied by 0.001022712165 to obtain kpc/Myr. A cross-section per unit mass in cm²/g is multiplied by 208.842 to obtain kpc² per internal mass unit. Energy diagnostics are in 10¹² M☉·kpc²/Myr², momentum in 10¹² M☉·kpc/Myr, and angular momentum in 10¹² M☉·kpc²/Myr. Surface mass density is in M☉/kpc².
- **Initial conditions.** The Plummer inverse cumulative mass function sets radii. The isotropic speed fraction q is sampled with the density proportional to q²(1−q²)⁷ᐟ². This samples the continuum unsoftened Plummer model with finite particle resolution and softened forces in the simulation. Each sampled halo is recentered before applying the barycentric collision offsets. Plummer mass is the total profile mass. There is no imposed edge.
- **Gravity.** Plummer-softened pair acceleration is GmΔx/(|Δx|²+ε²)³ᐟ². Barnes–Hut uses s/d < θ for nodes outside the target’s branch. The production default is fixed-step kick–drift–kick leapfrog. The tree potential is approximate, so its reported energy drift includes changing force approximation error.
- **SIDM.** The normalized top-hat kernel is 3/(4πh³) inside radius h. An unordered pair uses P = 1 − exp[−m̄(σ/m)|Δv|WΔt]. Scatterings isotropically rotate the relative velocity at fixed centre-of-mass velocity and relative speed. The step uses kick, half drift, scattering, half drift, kick. The equal-particle-weight rate is the reference. Unequal simulated weights use a symmetric approximation. The optical-depth indicator flags large per-step rates requiring a smaller time step. This is an experimental interaction model.
- **Adaptive mode.** A binary heap selects the earliest particle-proposed interval from an acceleration-based hierarchy. The whole system advances through that interval, so the force evaluator always sees synchronized positions. This variable-step mode is experimental and runs with CDM. Fixed stepping remains the reference. Rebuilding the heap for global steps costs O(N) and has no claimed speed advantage over a minimum scan.
- **Grouping and comparison.** FoF counts all geometric connected components, including singletons. Group mass is the sum of linked particles. Projected density is directly binned simulated mass and the residual statistics assume matching geometry, resolution, physical time and units. The metrics describe simulated maps without observational uncertainties or a lensing model.

Primary numerical references include the [Barnes and Hut tree algorithm](https://www.nature.com/articles/324446a0), the Plummer initial-condition prescription reproduced in [Price and Monaghan, MNRAS 374](https://academic.oup.com/mnras/article/374/4/1347/963634), and the Monte Carlo formulation in [Rocha et al., arXiv:1208.3025](https://arxiv.org/abs/1208.3025). The SIDM kernel in this implementation is the top-hat approximation described above.

## Build and test

```sh
./build.sh
python -m unittest discover -s tests -v

# Alternate native build. OpenMP is used for the tree force walk when available.
cmake -S . -B build-cmake -DCMAKE_BUILD_TYPE=Release
cmake --build build-cmake
ctest --test-dir build-cmake --output-on-failure

# Rebuild the user interface from source.
cd frontend
npm ci
npm run build
```

`build.sh` is the portable serial reference build. It writes `build/validation.txt` for the browser dashboard. See [implementation status](STATUS.md) for measured results, implemented phases, and remaining research work.
