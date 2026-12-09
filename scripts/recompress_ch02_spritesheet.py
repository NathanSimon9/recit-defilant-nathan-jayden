from pathlib import Path

from PIL import Image

SPRITESHEET_DIR = Path("documentation/medias/chap-02/spritesheet")
QUALITY = 47


def recompress_webp(path: Path) -> None:
    temp = path.with_suffix(".tmp.webp")
    with Image.open(path) as img:
        frame = img.convert("RGBA") if "A" in img.getbands() else img.convert("RGB")
        frame.save(temp, format="WEBP", quality=QUALITY, method=6, optimize=True)
    path.unlink()
    temp.rename(path)


def main() -> None:
    files = sorted(SPRITESHEET_DIR.glob("*.webp"))
    if not files:
        raise SystemExit("Aucun fichier webp trouvé dans la spritesheet")

    before = sum(p.stat().st_size for p in files)
    for file_path in files:
        recompress_webp(file_path)
    after = sum(p.stat().st_size for p in files)

    print(f"Files: {len(files)}")
    print(f"Before MB: {before / (1024 * 1024):.2f}")
    print(f"After MB: {after / (1024 * 1024):.2f}")


if __name__ == "__main__":
    main()
