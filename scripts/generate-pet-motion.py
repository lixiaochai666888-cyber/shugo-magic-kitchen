"""Generate aligned closed-eye overlays for the animated kitchen mascots.

The overlays keep the full 1254x1254 character canvas so they line up with both
the base PNG portraits and the 512x512 outfit sprites without runtime scaling.
"""

from __future__ import annotations

import math
from pathlib import Path

import cv2
import numpy as np
from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
CHARACTERS = ROOT / "public" / "assets" / "characters"
OUTPUT = ROOT / "public" / "assets" / "pet-motion"

EYES = {
    "ran": [(0.405, 0.452, 0.064, 0.074), (0.592, 0.452, 0.064, 0.074)],
    "miki": [(0.432, 0.445, 0.058, 0.069), (0.591, 0.445, 0.058, 0.069)],
    # Su already winks with her right eye, so blinking closes the open left eye.
    "su": [(0.425, 0.455, 0.061, 0.070)],
    "dia": [(0.393, 0.425, 0.061, 0.074), (0.615, 0.425, 0.061, 0.074)],
}


def make_blink(character: str) -> None:
    source = CHARACTERS / f"{character}.png"
    rgba = np.array(Image.open(source).convert("RGBA"))
    height, width = rgba.shape[:2]
    overlay = np.zeros((height, width, 4), np.uint8)

    for cx, cy, rx, ry in EYES[character]:
        # Sample the cheek directly below each eye so the eyelid matches the
        # character's real skin tone instead of using a generic skin colour.
        sx, sy = int(cx * width), int((cy + ry + 0.01) * height)
        patch = rgba[sy - 5 : sy + 6, sx - 15 : sx + 16]
        opaque = patch[patch[..., 3] > 200]
        skin = tuple(np.median(opaque[:, :3], axis=0).astype(int))

        lid = np.zeros((height, width), np.uint8)
        cv2.ellipse(
            lid,
            (int(cx * width), int(cy * height)),
            (int(rx * width), int(ry * height)),
            0,
            0,
            360,
            255,
            -1,
            cv2.LINE_AA,
        )
        lid = cv2.GaussianBlur(lid, (0, 0), 2.4).astype(np.float32) / 255
        for channel, value in enumerate(skin):
            covered = lid > overlay[..., 3].astype(np.float32) / 255
            overlay[..., channel] = np.where(covered, value, overlay[..., channel]).astype(np.uint8)
        overlay[..., 3] = np.maximum(overlay[..., 3], (lid * 245).astype(np.uint8))

        points = []
        for step in np.linspace(0, 1, 25):
            x = (cx - rx * 0.90) + (rx * 1.80) * step
            y = cy + ry * 0.04 + math.sin(math.pi * step) * (ry * 0.32)
            points.append((int(x * width), int(y * height)))
        cv2.polylines(
            overlay,
            [np.array(points, np.int32)],
            False,
            (86, 41, 53, 255),
            max(4, int(width * 0.0075)),
            cv2.LINE_AA,
        )
        cv2.line(
            overlay,
            (int((cx + rx * 0.72) * width), int((cy + ry * 0.14) * height)),
            (int((cx + rx * 1.03) * width), int((cy + ry * 0.07) * height)),
            (86, 41, 53, 255),
            max(3, int(width * 0.0055)),
            cv2.LINE_AA,
        )

    OUTPUT.mkdir(parents=True, exist_ok=True)
    target = OUTPUT / f"blink-{character}.webp"
    Image.fromarray(overlay, "RGBA").save(target, "WEBP", quality=92, method=6)
    print(f"generated {target.relative_to(ROOT)} ({target.stat().st_size} bytes)")


if __name__ == "__main__":
    for name in EYES:
        make_blink(name)
