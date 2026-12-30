"""Slice the 29 character outfit sheets into the game's 580 skin sprites.

Each supplied sheet is a transparent 5-column x 4-row contact sheet. The nine
2600x2080 sheets use exact 520px cells. The newer 1402x1122 sheets place their
figures around slightly shifted centres, so a 284px square is cropped around
each figure; every crop stays inside transparent margins and keeps the artwork
at its native pixel scale.
"""

from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "public" / "assets" / "skins"

ROLE_IDS = {
    "ran": "ran",
    "miki": "miki",
    "su": "su",
    "dia": "dia",
    "xdia": "xdia",
    "xcharacter": "xcharacter",
    "kiseki": "kiseki",
    "yoru": "yoru",
    "iru": "iru",
    "eru": "eru",
    "temari": "temari",
    "rhythm": "rhythm",
    "pepe": "pepe",
    "daichi": "daichi",
    "kusukusu": "kusukusu",
    "musashi": "musashi",
    "nana": "nana",
    "amu": "amu",
    "ikuto": "ikuto",
    "tadase": "tadase",
    "utau": "utau",
    "nadeshiko": "nadeshiko",
    "nagihiko": "nagihiko",
    "kukai": "kukai",
    "yaya": "yaya",
    "rima": "rima",
    "kairi": "kairi",
    "lulu": "lulu",
    "hikaru": "hikaru",
}

THEMES = [
    "复古街头",
    "清新学院",
    "运动活力",
    "户外探险",
    "冬日雪绒",
    "夏日海滨",
    "甜品咖啡",
    "典雅礼服",
    "国风雅韵",
    "日式祭典",
    "洛丽塔复古",
    "蒸汽朋克",
    "未来科技",
    "魔法学院",
    "森林精灵",
    "皇家骑士",
    "甜酷舞台",
    "星际探索",
    "暗夜哥特",
    "居家睡衣",
]

# Figure gutters measured from the 1402x1122 batch. The row cuts follow the
# sheet's 280px grid so pixels from one row are never pulled into its neighbour.
SMALL_X_BOUNDS = [(26, 306), (296, 576), (562, 842), (830, 1110), (1098, 1378)]
SMALL_Y_BOUNDS = [(0, 280), (280, 560), (560, 840), (840, 1122)]
SMALL_CROP = 284


def crop_cell(image: Image.Image, row: int, column: int) -> Image.Image:
    width, height = image.size
    if (width, height) == (2600, 2080):
        left, top = column * 520, row * 520
        return image.crop((left, top, left + 520, top + 520))
    if (width, height) == (1402, 1122):
        x0, x1 = SMALL_X_BOUNDS[column]
        y0, y1 = SMALL_Y_BOUNDS[row]
        cell = image.crop((x0, y0, x1, y1))
        canvas = Image.new("RGBA", (SMALL_CROP, SMALL_CROP), (0, 0, 0, 0))
        canvas.alpha_composite(cell, ((SMALL_CROP - cell.width) // 2, (SMALL_CROP - cell.height) // 2))
        return canvas
    raise ValueError(f"unsupported sheet size {width}x{height}: {image.filename}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--pack", required=True, type=Path, help="extracted outfit pack directory")
    args = parser.parse_args()

    manifest = json.loads((args.pack / "manifest.json").read_text(encoding="utf-8-sig"))
    roles = manifest["roles"]
    if len(roles) != 29 or {role["character_id"].lower() for role in roles} != set(ROLE_IDS):
        raise ValueError("pack does not contain the expected 29 character roles")
    if manifest.get("theme_order") and len(manifest["theme_order"]) != 20:
        raise ValueError("pack does not contain the expected 20 outfit themes")

    OUTPUT.mkdir(parents=True, exist_ok=True)
    fingerprints: dict[str, str] = {}
    generated = 0
    for role in roles:
        character_id = ROLE_IDS[role["character_id"].lower()]
        sheet = Image.open(args.pack / role["file"]).convert("RGBA")
        if role.get("outfit_count") != 20:
            raise ValueError(f"{role['file']} does not declare 20 outfits")
        for index in range(20):
            row, column = divmod(index, 5)
            cell = crop_cell(sheet, row, column)
            if cell.getchannel("A").getbbox() is None:
                raise ValueError(f"{role['file']} cell {index + 1} is empty")
            target = OUTPUT / f"{character_id}-{index:02d}.webp"
            cell.save(target, "WEBP", quality=90, method=4)
            digest = hashlib.sha256(target.read_bytes()).hexdigest()
            fingerprints[f"{character_id}-{index:02d}"] = digest
            generated += 1

    duplicates = len(fingerprints) - len(set(fingerprints.values()))
    print(f"generated {generated} outfit sprites; duplicate files: {duplicates}")
    print("themes:", " / ".join(f"{i + 1:02d} {name}" for i, name in enumerate(THEMES)))


if __name__ == "__main__":
    main()
