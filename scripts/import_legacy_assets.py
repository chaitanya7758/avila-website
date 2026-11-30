"""One-off: copy photos and client logos from the old WordPress site into public/.

Raster images are resized (longest side <= max) and saved as WebP; SVGs are copied as-is.
Run by .github/workflows/import-legacy-assets.yml, because the old site is only
reachable from the open internet.
"""
import io, pathlib, sys, urllib.request
from PIL import Image

BASE = "https://avila.co.in/wp-content/uploads/"
root = pathlib.Path(__file__).resolve().parent.parent
out = root / "public"
failed = []
for line in (root / "scripts/legacy-assets.txt").read_text().splitlines():
    line = line.strip()
    if not line or line.startswith("#"):
        continue
    src, dest, size = line.split()
    try:
        req = urllib.request.Request(BASE + src, headers={"User-Agent": "Mozilla/5.0 (asset import)"})
        data = urllib.request.urlopen(req, timeout=60).read()
        if src.lower().endswith(".svg"):
            p = out / (dest + ".svg"); p.parent.mkdir(parents=True, exist_ok=True); p.write_bytes(data)
        else:
            im = Image.open(io.BytesIO(data))
            im.thumbnail((int(size), int(size)))
            if im.mode not in ("RGB", "RGBA"):
                im = im.convert("RGBA")
            p = out / (dest + ".webp"); p.parent.mkdir(parents=True, exist_ok=True)
            im.save(p, "WEBP", quality=80, method=6)
        print("ok  ", src, "->", p.relative_to(root), p.stat().st_size)
    except Exception as e:  # keep going; report at the end
        failed.append(f"{src}: {e}")
        print("FAIL", src, e)
print(f"{len(failed)} failed")
for f in failed:
    print("  ", f)
