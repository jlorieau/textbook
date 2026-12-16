"""Slice the skill icon sheets into 40x40 pixel-art PNGs for the website.

Each sheet is a 3x3 grid of icons on flat magenta. For every cell: key out
the magenta, crop to the drawing, pad it square, then snap it to a true
40x40 grid with a limited palette, so the icons stay crisp when the site
scales them up with `image-rendering: pixelated`.

    uv run python textbook/assets-src/skill-icons/slice_icons.py
"""

from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
OUT = HERE.parents[1] / "public" / "skills"
GRID = 40
COLORS = 16
KEEP = 0.3  # a sprite pixel is drawn when this much of its block is drawing

SHEETS = {
    "sheet_a.png": [
        "functions", "calculus", "complex-numbers",
        "partial-derivatives", "differential-equations", "jacobians",
        "work", "state-and-path", "carnot",
    ],
    "sheet_b.png": [
        "enthalpy", "second-law", "hess",
        "heat-capacity", "gibbs", "kirchhoff",
        "microstates", "molecular-motion", "practiced-star",
    ],
    # Alternative designs for two skills; None is a design that wasn't used.
    "sheet_c.png": [
        "legendre", None, None,
        None, "fundamental-equation", None,
        None, None, None,
    ],
}


def key_magenta(img: Image.Image) -> Image.Image:
    """Make magenta-ish background pixels transparent."""
    img = img.convert("RGBA")
    px = img.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b, _ = px[x, y]
            # Magenta, or magenta blended into a dark outline at an edge.
            if min(r, b) > 60 and abs(r - b) < 50 and g < 0.45 * min(r, b):
                px[x, y] = (0, 0, 0, 0)
    return img


def snap(cell: Image.Image) -> Image.Image:
    """Crop to the drawing, pad square and reduce to a GRIDxGRID sprite."""
    bbox = cell.getchannel("A").point(lambda a: 255 if a > 0 else 0).getbbox()
    if bbox is None:
        raise ValueError("empty cell")
    art = cell.crop(bbox)
    side = int(max(art.size) * 1.08)
    square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    square.paste(art, ((side - art.width) // 2, (side - art.height) // 2))

    # Average only the drawn pixels of each block (never the transparent
    # background), and keep a block once it is partly drawn, so thin lines
    # stay one full-colour pixel wide instead of fading out.
    side = square.width - square.width % GRID
    a = np.asarray(square.resize((side, side), Image.Resampling.NEAREST), dtype=float)
    k = side // GRID
    blocks = a.reshape(GRID, k, GRID, k, 4)
    w = blocks[..., 3:] / 255
    cover = w.mean(axis=(1, 3))
    rgb = (blocks[..., :3] * w).sum(axis=(1, 3)) / np.maximum(w.sum(axis=(1, 3)), 1e-6)

    opaque = Image.fromarray(rgb.astype(np.uint8), "RGB")
    opaque = opaque.quantize(COLORS, method=Image.Quantize.MEDIANCUT).convert("RGB")
    sprite = opaque.convert("RGBA")
    sprite.putalpha(Image.fromarray(np.where(cover[..., 0] >= KEEP, 255, 0).astype(np.uint8), "L"))
    return sprite


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for sheet_name, ids in SHEETS.items():
        sheet = key_magenta(Image.open(HERE / sheet_name))
        w, h = sheet.width // 3, sheet.height // 3
        inset = int(w * 0.03)  # stay clear of a neighbour's stray pixels
        for i, skill_id in enumerate(ids):
            if skill_id is None:
                continue
            col, row = i % 3, i // 3
            cell = sheet.crop((col * w + inset, row * h + inset, (col + 1) * w - inset, (row + 1) * h - inset))
            snap(cell).save(OUT / f"{skill_id}.png", optimize=True)
            print(f"{sheet_name} cell {i + 1} -> {skill_id}.png")


if __name__ == "__main__":
    main()
