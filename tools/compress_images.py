"""Shrink uploaded photos so the site stays small: longest side 1600px, JPEG/WebP quality 80.

Keeps each file's name and format, so links in data/catalog.json keep working.
Run by .github/workflows/compress-images.yml after the admin panel uploads a photo.
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps

MAX_SIDE = 1600
SKIP_BELOW = 350 * 1024  # already small enough

folder = Path(sys.argv[1] if len(sys.argv) > 1 else "images/uploads")
for path in folder.rglob("*"):
    ext = path.suffix.lower()
    if ext not in {".jpg", ".jpeg", ".png", ".webp"} or path.stat().st_size < SKIP_BELOW:
        continue
    before = path.stat().st_size
    with Image.open(path) as im:
        im = ImageOps.exif_transpose(im)  # phone photos: keep them the right way up
        im.thumbnail((MAX_SIDE, MAX_SIDE))
        if ext in {".jpg", ".jpeg"}:
            im.convert("RGB").save(path, "JPEG", quality=80, optimize=True, progressive=True)
        elif ext == ".webp":
            im.save(path, "WEBP", quality=80)
        else:
            im.save(path, "PNG", optimize=True)
    print(f"{path}: {before // 1024} KB -> {path.stat().st_size // 1024} KB")
