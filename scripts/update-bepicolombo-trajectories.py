"""Sample the ESA MPO operational kernel and refresh only its two app series."""

import argparse
from datetime import datetime, timedelta, timezone
import json
from pathlib import Path
import re

import spiceypy as spice


KERNEL_NAME = "bc_mpo_fcp_00245_20181020_20270411_v01.bsp"
KERNEL_DIRECTORY = "https://spiftp.esac.esa.int/data/SPICE/BEPICOLOMBO/kernels/"
CACHE = Path(__file__).resolve().parent.parent / "js/data/space-mission-trajectories.js"
AU_KM = 149_597_870.7
SERIES = [
    ("bepicolombo", 10, "2018-10-21T00:00", "2027-04-06T00:00", timedelta(days=2), "2 d"),
    ("mercury", 199, "2026-11-21T18:24", "2026-12-17T00:00", timedelta(minutes=10), "10 m"),
]


def sample(center, start, end, interval, step):
    """Return cache metadata and UTC position samples for a center and time range.

    The interval is a timedelta, step is its display label, and end is exclusive.
    """
    instant = datetime.fromisoformat(start).replace(tzinfo=timezone.utc)
    stop = datetime.fromisoformat(end).replace(tzinfo=timezone.utc)
    divisor = 1
    precision = 6
    if center == 10:
        divisor = AU_KM
        precision = 12
    rows = []
    while instant < stop:
        et = spice.str2et(instant.strftime("%Y-%m-%dT%H:%M:%S"))
        position, _ = spice.spkpos("-121", et, "ECLIPJ2000", "NONE", str(center))
        rows.append([int(instant.timestamp() * 1000), *[round(float(v) / divisor, precision) for v in position]])
        instant += interval
    return {
        "id": -121,
        "center": center,
        "url": KERNEL_DIRECTORY + "mk/bc_ops_v434_20261128_002.tm",
        "sourceName": "ESA SPICE · MPO",
        "step": step,
        "revised": "2026-11-25",
        # The kernel does not publish a tracking cutoff. Use the last full day
        # before delivery as the app's reconstruction/forecast boundary.
        "trackingThrough": None,
        "reconstructedBefore": "2026-11-25",
        "forecastAfter": "2026-11-24",
        "solution": KERNEL_NAME.removesuffix(".bsp"),
        "rows": rows,
    }


def main():
    """Read the three local kernel arguments and update the checked-in cache."""
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mpo", type=Path, help="ESA operational MPO SPK")
    parser.add_argument("planets", type=Path, help="de432s.bsp")
    parser.add_argument("leapseconds", type=Path, help="naif0012.tls")
    args = parser.parse_args()
    if args.mpo.name != KERNEL_NAME:
        parser.error(f"Expected the pinned MPO kernel {KERNEL_NAME}")
    for kernel in (args.leapseconds, args.planets, args.mpo):
        spice.furnsh(str(kernel))

    with CACHE.open(encoding="utf-8", newline="") as cache_file:
        cache = cache_file.read()
    header = ("// ESA SPICE and NASA/JPL Horizons geometric Ecliptic J2000 vectors, sampled in UTC. "
              "See scripts/update-bepicolombo-trajectories.py and scripts/update-space-mission-trajectories.js.")
    cache = re.sub(r"^// [^\r\n]+", header, cache, count=1)
    for key, *parameters in SERIES:
        data = sample(*parameters)
        entry = f"  {key}: " + json.dumps(data, ensure_ascii=False, separators=(",", ":"), allow_nan=False)
        pattern = rf"^  {key}: [^\r\n]+(?=\r?$)"
        cache, count = re.subn(pattern, lambda _: entry + ",", cache, flags=re.MULTILINE)
        if count != 1:
            raise ValueError(f"Expected exactly one existing cache entry for {key}")
        print(key, data["revised"], len(data["rows"]))
    with CACHE.open("w", encoding="utf-8", newline="") as cache_file:
        cache_file.write(cache)


if __name__ == "__main__":
    main()
