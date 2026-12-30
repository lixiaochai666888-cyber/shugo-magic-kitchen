"""Remove baked-in characters from the opening animation backdrop.

The original opening layers animate Miki/Dia at the stove and Ran/Su on the
floor. The portrait backdrop must contain only the static castle, bunting,
confetti and empty pastel floor; otherwise those characters appear twice.
"""

from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
TARGET = ROOT / "public" / "assets" / "backgrounds" / "opening-portrait.webp"
CLEAN_ROW = 927  # first fully transparent-of-characters floor row above the cast


def main():
    image = Image.open(TARGET).convert("RGB")
    pixels = np.array(image)
    if pixels.shape[:2] != (1350, 900):
        raise SystemExit(f"unexpected opening backdrop size: {image.size}")
    floor = pixels[CLEAN_ROW : CLEAN_ROW + 1]
    clean = np.concatenate(
        [pixels[:CLEAN_ROW], np.repeat(floor, pixels.shape[0] - CLEAN_ROW, axis=0)],
        axis=0,
    )
    Image.fromarray(clean, "RGB").save(TARGET, "WEBP", quality=92, method=4)
    print(f"cleaned {TARGET.relative_to(ROOT)}: kept y<{CLEAN_ROW}, rebuilt empty floor below")


if __name__ == "__main__":
    main()
