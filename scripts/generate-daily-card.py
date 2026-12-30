"""Build the complete 2:3 Guardian Chara daily-login gift card.

The original daily42 modal clips one full illustrated card and overlays two
transparent hit targets at fixed percentages. This generator reproduces that
layout with the Shugo cast, so the close and claim controls line up exactly.
"""

from __future__ import annotations

import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont


ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "assets" / "backgrounds" / "daily-gift.webp"
SKINS = ROOT / "public" / "assets" / "skins"
FONT = ROOT / "public" / "fonts" / "zcool-kuaile.ttf"
W, H = 1020, 1530


def font(size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONT), size)


def gradient(top: tuple[int, int, int], bottom: tuple[int, int, int]) -> Image.Image:
    y = np.linspace(0, 1, H)[:, None, None]
    arr = np.array(top)[None, None, :] * (1 - y) + np.array(bottom)[None, None, :] * y
    arr = np.broadcast_to(arr, (H, W, 3)).astype(np.uint8)
    return Image.fromarray(arr, "RGB").convert("RGBA")


def text(draw: ImageDraw.ImageDraw, xy, value, size, fill, stroke="#7c3427", width=8, anchor="mm"):
    draw.text(xy, value, font=font(size), fill=fill, stroke_fill=stroke, stroke_width=width, anchor=anchor)


def fitted_character(name: str, height: int) -> Image.Image:
    image = Image.open(SKINS / f"{name}-00.webp").convert("RGBA")
    bbox = image.getchannel("A").getbbox()
    image = image.crop(bbox)
    width = round(image.width * height / image.height)
    return image.resize((width, height), Image.Resampling.LANCZOS)


def star(draw: ImageDraw.ImageDraw, cx: float, cy: float, outer: float, inner: float, fill, outline, width=4, points=5):
    vertices = []
    for i in range(points * 2):
        angle = -math.pi / 2 + i * math.pi / points
        radius = outer if i % 2 == 0 else inner
        vertices.append((cx + math.cos(angle) * radius, cy + math.sin(angle) * radius))
    draw.polygon(vertices, fill=fill)
    draw.line(vertices + [vertices[0]], fill=outline, width=width, joint="curve")


def coin(draw: ImageDraw.ImageDraw, cx: int, cy: int, radius: int):
    draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill="#ffc83f", outline="#9e5b22", width=max(5, radius // 9))
    draw.ellipse((cx - radius + 12, cy - radius + 10, cx + radius - 12, cy + radius - 16), fill="#ffe36b", outline="#f3a92e", width=4)
    star(draw, cx, cy, radius * .59, radius * .27, "#fff4a5", "#d98920", 3)


def main():
    card = gradient((255, 247, 220), (255, 225, 174))
    draw = ImageDraw.Draw(card)

    # Warm scalloped card body.
    draw.rounded_rectangle((18, 18, W - 18, H - 18), radius=78, fill=(255, 251, 230, 255), outline="#e69551", width=12)
    draw.rounded_rectangle((38, 38, W - 38, H - 38), radius=65, outline="#fffdf4", width=7)
    draw.rounded_rectangle((61, 61, W - 61, H - 61), radius=55, outline="#f7c98d", width=5)

    # Soft stage for the four characters.
    stage = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(stage)
    sd.rounded_rectangle((70, 208, 950, 742), radius=90, fill=(255, 233, 242, 225))
    for cx, cy, r, color in [
        (175, 310, 165, (255, 210, 226, 125)),
        (830, 330, 175, (214, 224, 255, 125)),
        (290, 650, 165, (203, 245, 219, 115)),
        (730, 640, 170, (255, 228, 158, 130)),
    ]:
        sd.ellipse((cx - r, cy - r, cx + r, cy + r), fill=color)
    card = Image.alpha_composite(card, stage.filter(ImageFilter.GaussianBlur(12)))
    draw = ImageDraw.Draw(card)

    # Header ribbon.
    ribbon = [(165, 95), (270, 48), (750, 48), (855, 95), (944, 144), (862, 218), (764, 173), (256, 173), (160, 218), (76, 144)]
    draw.polygon(ribbon, fill="#f36d69")
    draw.line(ribbon + [ribbon[0]], fill="#973b32", width=10, joint="curve")
    draw.polygon([(160, 173), (86, 144), (66, 222), (180, 238), (256, 173)], fill="#c94f50")
    draw.polygon([(764, 173), (860, 144), (950, 222), (840, 238), (764, 173)], fill="#c94f50")
    draw.rounded_rectangle((210, 69, 810, 181), radius=45, fill="#ff8275", outline="#a94337", width=7)
    text(draw, (510, 123), "每日登录礼", 96, "#fffbe5", "#8d352c", 9)

    # Exit hit target sits at right 1.9%, top 3.3%, 12.7% x 8.9%.
    bx, by, bw, bh = round(W * .852), round(H * .033), round(W * .127), round(H * .089)
    draw.ellipse((bx, by, bx + bw, by + bh), fill="#fff4ce", outline="#9e4a34", width=8)
    mx, my = bx + bw / 2, by + bh / 2
    draw.line((mx - 22, my - 22, mx + 22, my + 22), fill="#79372b", width=10)
    draw.line((mx + 22, my - 22, mx - 22, my + 22), fill="#79372b", width=10)

    # Cast: Miki and Dia behind, Ran and Su in front.
    placements = [
        ("miki", 330, 130, 246),
        ("dia", 385, 462, 258),
        ("ran", 330, 70, 474),
        ("su", 330, 620, 466),
    ]
    for name, height, x, y in placements:
        character = fitted_character(name, height)
        shadow = Image.new("RGBA", (character.width + 30, 30), (0, 0, 0, 0))
        ImageDraw.Draw(shadow).ellipse((8, 4, character.width + 22, 26), fill=(132, 66, 74, 78))
        shadow = shadow.filter(ImageFilter.GaussianBlur(8))
        card.alpha_composite(shadow, (x - 15, y + height - 16))
        card.alpha_composite(character, (x, y))
    draw = ImageDraw.Draw(card)

    # Gift box and coins in front of the group.
    draw.rounded_rectangle((383, 686, 655, 862), radius=28, fill="#ff7f9f", outline="#8f3f54", width=8)
    draw.rounded_rectangle((362, 662, 676, 726), radius=22, fill="#ff9ab4", outline="#8f3f54", width=8)
    draw.rectangle((486, 664, 552, 862), fill="#ffd55f", outline="#a65e2b", width=6)
    draw.ellipse((425, 610, 526, 704), fill="#ffd55f", outline="#8f3f54", width=7)
    draw.ellipse((512, 610, 613, 704), fill="#ffd55f", outline="#8f3f54", width=7)
    draw.ellipse((474, 630, 564, 708), fill="#ffe786", outline="#8f3f54", width=7)
    coin(draw, 350, 705, 48)
    coin(draw, 690, 694, 45)
    coin(draw, 594, 644, 38)
    coin(draw, 700, 785, 34)
    star(draw, 145, 595, 26, 11, "#ffd85c", "#b96727", 4)
    star(draw, 874, 590, 27, 11, "#ffe27a", "#b96727", 4)

    # Headline and reward copy.
    coin(draw, 165, 950, 76)
    text(draw, (595, 947), "2000 金币", 132, "#ffd94f", "#8c3c23", 15)
    text(draw, (510, 1060), "来自亚梦的小礼物，", 51, "#83391f", "#fff9df", 7)
    text(draw, (510, 1124), "希望大家玩得开心呀。", 51, "#83391f", "#fff9df", 7)

    # Claim hit target sits at top 77.98%, left 19.4%, 60.5% x 10.38%.
    tx, ty, tw, th = round(W * .194), round(H * .7798), round(W * .605), round(H * .1038)
    draw.rounded_rectangle((tx, ty + 9, tx + tw, ty + th + 9), radius=58, fill="#a63820")
    draw.rounded_rectangle((tx, ty, tx + tw, ty + th), radius=58, fill="#ff8756", outline="#ad3e24", width=8)
    draw.rounded_rectangle((tx + 15, ty + 10, tx + tw - 15, ty + 48), radius=25, fill="#ffba8f")
    text(draw, (510, ty + th / 2 - 1), "收下礼物", 74, "#fffbe5", "#a43b24", 8)

    text(draw, (510, 1436), "每天登录可领取一次", 43, "#873b22", "#fff8df", 6)

    # A few floating sparkles.
    for cx, cy, size in [(118, 242, 19), (914, 396, 20), (805, 185, 15), (205, 798, 18)]:
        star(draw, cx, cy, size, size * .4, "#fff0a0", "#d58a36", 3)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    card.convert("RGB").save(OUT, "WEBP", quality=93, method=4)
    print(f"generated {OUT.relative_to(ROOT)} {card.size} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
