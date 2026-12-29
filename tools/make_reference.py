"""Wrap a compatible surface-density grid CSV in the comparison interchange format."""

import argparse
import json
from pathlib import Path

import numpy as np

from backend.matcher import BINS, ReferenceMap, packet


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("grid", type=Path, help="Headerless 64×64 CSV in M_sun/kpc²")
    parser.add_argument("output", type=Path, help="Destination JSON")
    parser.add_argument("--source", required=True, help="Simulation release DOI and snapshot or grid identifier")
    parser.add_argument("--aligned", action="store_true", required=True, help=(
        "Confirm this is a dark-matter-only surface mass map along z, in barycentric x-merger coordinates, "
        "within ±3,200 physical kpc, at 2,000 Myr after the aligned initial state. "
        "Columns increase with +x and rows increase with +y."
    ))
    args = parser.parse_args()
    try:
        values = np.loadtxt(args.grid, delimiter=",", max_rows=BINS + 1)
        if values.shape != (BINS, BINS):
            raise ValueError(f"Expected {BINS} rows and columns, received {values.shape}.")
        reference = ReferenceMap.model_validate(packet(values, args.source))
        with args.output.open("x", encoding="utf-8") as handle:
            json.dump(reference.model_dump(), handle, allow_nan=False)
    except (OSError, ValueError) as error:
        parser.error(str(error))


if __name__ == "__main__":
    main()
