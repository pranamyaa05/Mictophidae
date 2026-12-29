"""Run the C engine locally and save snapshots for the public lensing comparison."""

import argparse
from pathlib import Path


def bounded(convert, low, high):
    def parse(raw):
        value = convert(raw)
        if not low <= value <= high:
            raise argparse.ArgumentTypeError(f"Expected a value from {low} to {high}.")
        return value
    return parse


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path("simulation.json"))
    parser.add_argument("--sigma", type=bounded(float, 0, 5), nargs="+", default=[0, 1],
                        help="Cross-sections in cm²/g. Use 0 for CDM.")
    parser.add_argument("--start", type=bounded(int, 0, 4000), default=1000, help="First snapshot in Myr.")
    parser.add_argument("--end", type=bounded(int, 0, 4000), default=2600, help="Final snapshot in Myr.")
    parser.add_argument("--interval", type=bounded(int, 100, 1000), default=100, help="Snapshot interval in Myr.")
    parser.add_argument("--radius", type=bounded(float, 100, 3200), default=550, help="Map half-width in kpc.")
    parser.add_argument("--inclination", type=bounded(float, -90, 90), default=0, help="Viewing inclination in degrees.")
    parser.add_argument("--halo-mass", type=bounded(float, .1, 5), default=1, help="Primary halo mass in 10¹⁵ solar masses.")
    parser.add_argument("--impact", type=bounded(float, 0, 2000), default=0, help="Impact parameter in kpc.")
    parser.add_argument("--mass-ratio", type=bounded(float, .1, 1), default=1)
    parser.add_argument("--initial-speed", type=bounded(float, 0, 6000), default=1000, help="Relative speed in km/s.")
    args = parser.parse_args()
    if not args.output.name.lower().endswith(".json"):
        parser.error("--output must end in .json.")
    if args.start > args.end or any(value % 2 for value in (args.start, args.end, args.interval)):
        parser.error("Use even Myr values and set --start at or before --end.")
    if len(args.sigma) > 5 or len(set(args.sigma)) != len(args.sigma):
        parser.error("Supply one to five distinct cross-sections.")
    from backend.simulation_export import export_tracks

    times = sorted(set(range(args.start, args.end + 1, args.interval)) | {args.end})
    print(f"Running the C engine for {len(args.sigma)} model(s), with {len(times)} snapshot(s) each.", flush=True)
    bundle = export_tracks(args.sigma, times, args.radius, args.inclination,
                           args.halo_mass, args.impact, args.mass_ratio, args.initial_speed)
    payload = bundle.model_dump_json()
    args.output.write_text(payload + "\n", encoding="utf-8")
    print(f"Saved {args.output.resolve()}")


if __name__ == "__main__":
    main()
