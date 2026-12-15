#!/usr/bin/env python3
"""Strip a solid chroma-key background to transparent RGBA PNG + optional #fdf2df die-cut border."""

import argparse
from pathlib import Path
from PIL import Image, ImageFilter


def cutout_sticker(src: Path, dst: Path, border_px: int = 14, tolerance: int = 85) -> None:
    img = Image.open(src).convert("RGBA")
    pixels = img.load()
    w, h = img.size

    # Sample top-left pixel as background key (defaults to #00FF00 green screen)
    kr, kg, kb, _ = pixels[0, 0]
    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            dist = abs(r - kr) + abs(g - kg) + abs(b - kb)
            if dist < tolerance or (g > 180 and r < 110 and b < 110):
                pixels[x, y] = (0, 0, 0, 0)

    if border_px > 0:
        alpha = img.split()[3]
        dilated = alpha.filter(ImageFilter.MaxFilter(border_px * 2 + 1))
        rim = Image.new("RGBA", (w, h), (253, 242, 223, 255))  # #fdf2df cream cutout rim
        rim.putalpha(dilated)
        rim.alpha_composite(img)
        img = rim

    dst.parent.mkdir(parents=True, exist_ok=True)
    img.save(dst, "PNG")


def main() -> None:
    parser = argparse.ArgumentParser(description="Chroma-key cutout + cream sticker border")
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--border", type=int, default=14, help="Die-cut rim width in px")
    parser.add_argument("--tolerance", type=int, default=85, help="Color distance threshold")
    args = parser.parse_args()
    cutout_sticker(args.input, args.output, border_px=args.border, tolerance=args.tolerance)


if __name__ == "__main__":
    main()
