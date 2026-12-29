# AI reference comparison

The simulated-map classifier is available through `POST /api/matcher/compare` for an aligned reference JSON. The [import format](#bring-an-existing-dataset) describes how to prepare a simulated mass map. The browser's **Compare with public data** page uses saved C runs and a published lensing FITS map for a direct comparison.

## What the model learns

The C17 engine generated 162 maps from idealized head-on Plummer collisions. It used 640 particles, a 2 Myr fixed step, a 260 kpc SIDM kernel, and the default gravity and halo parameters. Dark matter interaction cross-sections were 0, 1, and 5 cm²/g. Each seed was used once per cross-section. Every run for a given seed was assigned to the same split.

A multinomial logistic regression uses 12 summary measurements of surface mass density, including enclosed mass fractions, projected shape, and concentration. It returns an uncalibrated score for each of the three classes. The displayed candidate images are average maps across training seeds for each class. The RMSE baseline compares the reference and each class-average map after 2 × 2 pixel averaging.

The training-range check uses the nearest training example in standardized measurement space. Its cutoff is the 99th percentile of training-to-training nearest distances, excluding runs with the same seed. Outside that range, the app reports RMSE only. This heuristic catches some unusual maps. A map inside the range can still differ from the simulations in ways the selected measurements miss.

| Results | AI | RMSE baseline |
|---|---:|---:|
| Top-ranked cross-section on all 54 test runs | 35/54 | 34/54 |
| Top-ranked cross-section on the 51 maps accepted by the training-range check | 34/51 | 32/51 |
| Correct when the other method was wrong, across all 54 runs | 7/54 | 6/54 |

Training uses 108 runs from 36 seeds. Testing uses 54 runs from 18 different seeds. These results show similar performance on this controlled benchmark. The seed split measures repeatability under this simulator and scenario. Validating transfer to a published simulation needs an independent aligned reference suite.

## Bring an existing dataset

Upload a provenance-tagged JSON map or a headerless CSV. For CSV, confirm the file meets the displayed geometry and unit requirements. The filename is recorded as the source. The bundled examples come from held-out Dark Matter Lab runs. No external data is bundled. A reference from a published simulation is suitable for an exploratory comparison when the data represent the same quantity and geometry:

- Dark-matter-only surface density in solar masses per physical square kiloparsec.
- 64 × 64 bins in the XY plane, integrated along z, spanning −3,200 to +3,200 kpc on both axes.
- Origin at the system's centre of mass. The initial merger axis points along x. The file lists rows in increasing y and columns in increasing x.
- Snapshot at 2,000 Myr from the aligned initial merger state. The same elapsed time alone does not guarantee that two systems are at equivalent merger phases.

The export from **Download reference JSON** shows the full format. To add a longer provenance label to a CSV that already meets the contract, you can create a JSON file with:

```sh
python -m tools.make_reference projected-density.csv reference.json \
  --source "Simulation name, release DOI, and snapshot identifier" --aligned
```

The converter checks the grid and metadata. Coordinate alignment and unit conversion belong in preparation of the reference data. The current classifier is scoped to simulated dark matter maps. For a direct comparison with a published convergence reconstruction, use [Public lensing comparison](PUBLIC-LENSING.md).

## Reproduce the training

Use Python 3.11 or newer for training. NumPy is sufficient for normal inference with the packaged weights.

```sh
./build.sh
python -m pip install -r backend/training-requirements.txt
python -m backend.train_matcher --workers 4
python -m unittest discover -s tests -v
```

Restart the server after replacing the model. The JSON artifact includes coefficients, feature scaling, the benchmark geometry, candidate maps, test summaries, and the held-out examples. It is [bundled with the project](data/matcher.json).

## Evidence-validated numerical AI

The **Research** workspace reports the measured benchmark and retrieves cited evidence. The `POST /api/research/verify` endpoint accepts maps within the checked simulated-data feature range. A proposal is rerun with a fresh seed at two time steps before its fit and numerical status are stored locally. Failed checks remain visible. An unfamiliar map is rejected and needs additional aligned simulations. Models are never automatically retrained or promoted.

### Training eligibility

`backend/build_validated_data.py` runs the separate C test binary before generating the dataset. That suite checks the direct force baseline, isolated equilibrium evolution, time-step convergence, scattering probability, and elastic pair conservation. Each generated run is screened for finite particle and map data, complete configuration, source lineage, mass conservation, momentum relative to mass × 1 kpc/Myr, energy drift, sampled optical depth and matched time-step sensitivity of the radial enclosed mass and halo separation. The validation manifest records the limits and checksums. All optical and conservation checks are sampled in time. A single stochastic realization tests radial sensitivity, while convergence of smaller-scale maps and the full SIDM ensemble remains open. Published work supplies scientific context. There is no reproduced published run with identical initial conditions in this release.

The first pass showed that individual SIDM pixels were sensitive to changing the random time-step history. The screening now uses radial enclosed mass and a separation scale set by the first saved snapshot. Those diagnostics assess large-scale numerical stability and are separate from pixel-level observational fit. Five of 72 runs exceeded the sampled optical-depth threshold and were excluded. The other 67 supplied the measured benchmark. Eligibility never depends on agreement with the Hubble map.

### Measured benchmark

All methods used the same 23 test maps from eight seed groups with no overlap with the training groups. The 44 eligible training runs came from 16 other seed groups. Each group contains related initial conditions across cross-sections. The existing matcher was evaluated using its previously packaged weights. The direct baseline uses smoothed RMSE from each class-average training map. TabPFN and logistic regression use the same 12 numerical map features. Timing is batch inference only, measured on the local CPU and excluding feature extraction, imports and fit.

| Method | Correct | Batch inference |
|---|---:|---:|
| Direct map RMSE | 14/23 | 1.45 ms |
| Existing matcher | 12/23 | 0.034 ms |
| Logistic regression | 14/23 | 0.17 ms |
| TabPFN v2 CPU | 16/23 | 280.88 ms |

TabPFN's multiclass Brier score was 0.430 versus 0.506 for logistic regression. Seed-group bootstrap ranges overlap. This small cohort does not establish a general improvement, and the model is restricted to the fixed simulated geometry at 2,000 Myr. There is no pretrained ranking of the Hubble FITS map. The original 35/54 benchmark used a different test cohort.

This project uses **TabPFN v2 by Prior Labs**. The [model card and Prior Labs License](https://huggingface.co/Prior-Labs/TabPFN-v2-clf) describe the v2 checkpoint. The pinned `tabpfn==2.0.9` requires scikit-learn below 1.7 and PyTorch. The v2 model card specifies 16 GB RAM with optional GPU. The package's CPU protection limits older checkpoints to 1,000 rows without override. The local benchmark used 44 context rows on CPU. Later weights have different licenses. Use a separate environment from the original matcher's training requirements. The checkpoint is distributed by Prior Labs. [Hollmann et al., Nature](https://doi.org/10.1038/s41586-024-08328-6)

```sh
./build.sh
python -m pip install -r backend/tabpfn-requirements.txt
python -m backend.build_validated_data --workers 4
python -m backend.evaluate_research --checkpoint /absolute/path/to/tabpfn-v2-classifier.ckpt
DMLAB_TABPFN_CHECKPOINT=/absolute/path/to/tabpfn-v2-classifier.ckpt ./run.sh
```

The benchmark report and data manifest are versioned JSON files. The app checks the model file's digest against the measured report before using it. The model remains an optional proposal source. The C engine generates its verification outputs.

### Local evidence assistant

The app indexes curated scientific passages and structured metadata from original sources in `data/evidence.json`. The **Research** workspace retrieves relevant passages and can display deterministic facts from a saved collision or proposal record. With a local Qwen2.5 runtime, Qwen selects among the retrieved evidence IDs. The app renders vetted text and supplies rates, scores and simulation quantities directly from stored calculations. Questions without matching evidence return a clear no-evidence message. This is a constrained research assistant with a small curated corpus.

Use a local Ollama server with `qwen2.5:0.5b` and optional `DMLAB_OLLAMA_PORT` (default 11434), or a local llama.cpp chat server with the model alias `qwen2.5:0.5b` and `DMLAB_QWEN_LLAMA_PORT`. The app falls back to local evidence retrieval when the model is unavailable. All requests stay on loopback. [Qwen2.5 model information](https://ollama.com/library/qwen2.5:0.5b)
