from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from typing import Iterable

from PIL import Image

MEDIA_ROOT = Path("documentation/medias")
QUALITY = 45
MAX_WIDTH = 1600
MAX_HEIGHT = 1600
PROTECTED_PATHS = {
    Path("chap-01/Bambo_decouper.webp"),
    Path("chap-01/bambou_arriere.webp"),
    Path("chap-01/bambou_decord.webp"),
}

PROTECTED_PREFIXES = {
    Path("chap-02/spritesheet"),
}


@dataclass
class Stats:
    converted_count: int = 0
    recompressed_count: int = 0
    skipped_count: int = 0
    before_bytes: int = 0
    after_bytes: int = 0


def iter_media_files(root: Path) -> Iterable[Path]:
    exts = {".png", ".jpg", ".jpeg", ".webp"}
    for path in root.rglob("*"):
        if path.is_file() and path.suffix.lower() in exts:
            yield path


def fit_image(img: Image.Image) -> Image.Image:
    if img.width <= MAX_WIDTH and img.height <= MAX_HEIGHT:
        return img
    resized = img.copy()
    resized.thumbnail((MAX_WIDTH, MAX_HEIGHT), Image.Resampling.LANCZOS)
    return resized


def save_as_webp(image: Image.Image, out_path: Path) -> None:
    img = fit_image(image)
    if img.mode not in ("RGB", "RGBA"):
        if "A" in img.getbands():
            img = img.convert("RGBA")
        else:
            img = img.convert("RGB")

    img.save(
        out_path,
        format="WEBP",
        quality=QUALITY,
        method=6,
        optimize=True,
    )


def optimize_media() -> Stats:
    stats = Stats()

    for path in iter_media_files(MEDIA_ROOT):
        relative = path.relative_to(MEDIA_ROOT)
        if relative in PROTECTED_PATHS or any(relative.is_relative_to(prefix) for prefix in PROTECTED_PREFIXES):
            stats.before_bytes += path.stat().st_size
            stats.after_bytes += path.stat().st_size
            stats.skipped_count += 1
            continue

        stats.before_bytes += path.stat().st_size

        suffix = path.suffix.lower()
        if suffix in {".png", ".jpg", ".jpeg"}:
            out_path = path.with_suffix(".webp")
            with Image.open(path) as img:
                save_as_webp(img, out_path)
            stats.converted_count += 1
            stats.after_bytes += out_path.stat().st_size
            continue

        if suffix == ".webp":
            temp_path = path.with_suffix(".tmp.webp")
            try:
                with Image.open(path) as img:
                    save_as_webp(img, temp_path)

                original_size = path.stat().st_size
                new_size = temp_path.stat().st_size
                if new_size <= original_size:
                    path.unlink()
                    temp_path.rename(path)
                    stats.recompressed_count += 1
                    stats.after_bytes += new_size
                else:
                    temp_path.unlink(missing_ok=True)
                    stats.skipped_count += 1
                    stats.after_bytes += original_size
            finally:
                if temp_path.exists():
                    temp_path.unlink(missing_ok=True)

    return stats


def fmt_mb(size_in_bytes: int) -> str:
    return f"{size_in_bytes / (1024 * 1024):.2f} MB"


def main() -> None:
    if not MEDIA_ROOT.exists():
        raise SystemExit(f"Dossier introuvable: {MEDIA_ROOT}")

    stats = optimize_media()
    saved = stats.before_bytes - stats.after_bytes

    print(f"Converted PNG/JPG -> WebP: {stats.converted_count}")
    print(f"Recompressed WebP: {stats.recompressed_count}")
    print(f"Skipped recompression: {stats.skipped_count}")
    print(f"Before: {fmt_mb(stats.before_bytes)}")
    print(f"After:  {fmt_mb(stats.after_bytes)}")
    print(f"Saved:  {fmt_mb(saved)}")


if __name__ == "__main__":
    main()
