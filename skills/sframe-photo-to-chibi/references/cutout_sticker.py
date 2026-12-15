#!/usr/bin/env python3
"""Strip a solid chroma-key background to transparent RGBA PNG + optional #fdf2df die-cut border.
Supports single-image mode or --grid <cols> <rows> sprite-sheet slicing into a dataset directory.
"""

import argparse
import json
from pathlib import Path
from PIL import Image, ImageFilter


def process_cell(img: Image.Image, border_px: int = 14, tolerance: int = 85) -> Image.Image:
    img = img.convert("RGBA")
    pixels = img.load()
    w, h = img.size

    kr, kg, kb, _ = pixels[0, 0]
    for y in range(h):
        for x in range(w):
            r, g, b, _ = pixels[x, y]
            dist = abs(r - kr) + abs(g - kg) + abs(b - kb)
            if dist < tolerance or (g > 180 and r < 110 and b < 110):
                pixels[x, y] = (0, 0, 0, 0)

    if border_px > 0:
        alpha = img.split()[3]
        dilated = alpha.filter(ImageFilter.MaxFilter(border_px * 2 + 1))
        rim = Image.new("RGBA", (w, h), (253, 242, 223, 255))
        rim.putalpha(dilated)
        rim.alpha_composite(img)
        img = rim

    return img


def slice_grid_dataset(
    src: Path,
    out_dir: Path,
    cols: int,
    rows: int,
    labels: list[str],
    border_px: int,
    tolerance: int,
) -> None:
    sheet = Image.open(src).convert("RGBA")
    sw, sh = sheet.size
    cw, ch = sw // cols, sh // rows
    out_dir.mkdir(parents=True, exist_ok=True)

    entries = []
    idx = 0
    for r in range(rows):
        for c in range(cols):
            crop = sheet.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch))
            sticker = process_cell(crop, border_px=border_px, tolerance=tolerance)
            name = labels[idx] if idx < len(labels) and labels[idx] else f"cell_{r}_{c}"
            fname = f"{name}.png"
            sticker.save(out_dir / fname, "PNG")
            parts = name.split("_", 1)
            entries.append({
                "key": name,
                "expression": parts[0],
                "pose": parts[1] if len(parts) > 1 else "idle",
                "file": fname,
                "width": cw,
                "height": ch,
            })
            idx += 1

    manifest = {"cols": cols, "rows": rows, "count": len(entries), "items": entries}
    (out_dir / "dataset.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False))


def main() -> None:
    parser = argparse.ArgumentParser(description="Chroma-key cutout + cream sticker border (single or grid dataset)")
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path, nargs="?", help="Output PNG path for single-image mode")
    parser.add_argument("--grid", type=int, nargs=2, metavar=("COLS", "ROWS"), help="Slice sprite sheet into COLS x ROWS cells")
    parser.add_argument("--labels", type=str, default="", help="Comma-separated labels for grid cells (e.g. happy_wave,shock_hands_up)")
    parser.add_argument("--dataset-out", type=Path, help="Output directory for sliced RGBA PNGs + dataset.json")
    parser.add_argument("--border", type=int, default=14, help="Die-cut rim width in px")
    parser.add_argument("--tolerance", type=int, default=85, help="Color distance threshold")
    args = parser.parse_args()

    if args.grid:
        cols, rows = args.grid
        out_dir = args.dataset_out or args.output or Path("./dataset")
        labels = [s.strip() for s in args.labels.split(",") if s.strip()] if args.labels else []
        slice_grid_dataset(args.input, out_dir, cols, rows, labels, args.border, args.tolerance)
    else:
        if not args.output:
            parser.error("output path is required in single-image mode")
        img = process_cell(Image.open(args.input), border_px=args.border, tolerance=args.tolerance)
        args.output.parent.mkdir(parents=True, exist_ok=True)
        img.save(args.output, "PNG")


if __name__ == "__main__":
    main()
