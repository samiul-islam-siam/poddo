"""Copy the chosen photos from contents/ into public/images/, resized for the web.

Run from the project root:  python scripts/prepare-images.py
Re-run after changing the selections below.
"""

from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "contents"
OUT = ROOT / "public" / "images"
MAX_SIDE = 1200
QUALITY = 76


def files(folder: str) -> list[Path]:
    return sorted((SRC / folder).glob("*.jpg"))


# folder -> indexes (in sorted filename order). First one is the cover photo.
PRODUCTS = {
    "krishnachura": [("working3", [3, 8, 5, 2, 9, 4]), ("working2", [0])],
    "nilkonthi": [("working4", [0, 3, 4, 7, 1, 9])],
    "hemontika": [("working5", [2, 0, 3, 5, 4])],
    "kusumita": [("working6", [4, 0, 3, 5, 2])],
    "panjabi-teal": [("working7", [1, 7, 3, 6, 5])],
    "panjabi-black-gold": [("working8", [5, 3, 0, 4, 1])],
}

PROCESS = [("working1", 4), ("working1", 3), ("working1", 0), ("working1", 7), ("photos", 7)]

BRAND = {
    "logo": ("photos", 3, None),
    "welcome": ("photos", 1, None),
    "thank-you": ("photos", 2, None),
    "care": ("photos", 5, None),
    # Premium organza teaser: crop away the logo/social overlays on the original
    "premium-organza": ("photos", 0, (760, 430, 1960, 1155)),
}


def save(src: Path, dest: Path, crop=None, max_side=MAX_SIDE):
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    if crop:
        im = im.crop(crop)
    im.thumbnail((max_side, max_side), Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "JPEG", quality=QUALITY, optimize=True, progressive=True)
    print(f"{dest.relative_to(ROOT)}  {im.size[0]}x{im.size[1]}")


def main():
    for slug, sources in PRODUCTS.items():
        n = 1
        for folder, idxs in sources:
            fs = files(folder)
            for i in idxs:
                save(fs[i], OUT / "products" / slug / f"{n}.jpg")
                n += 1

    for n, (folder, i) in enumerate(PROCESS, 1):
        save(files(folder)[i], OUT / "process" / f"{n}.jpg", max_side=900)

    for name, (folder, i, crop) in BRAND.items():
        save(files(folder)[i], OUT / "brand" / f"{name}.jpg", crop)

    # Favicon / touch icon from the circular logo
    logo = ImageOps.exif_transpose(Image.open(files("photos")[3])).convert("RGB")
    logo.resize((192, 192), Image.LANCZOS).save(ROOT / "public" / "icon-192.png")
    logo.resize((48, 48), Image.LANCZOS).save(ROOT / "public" / "favicon.png")


if __name__ == "__main__":
    main()
