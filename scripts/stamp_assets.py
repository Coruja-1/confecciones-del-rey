"""Add a short content hash to every local asset URL in site/index.html."""

from pathlib import Path
import hashlib
import re

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
HTML = SITE / "index.html"

PATTERN = re.compile(
    r"assets/([A-Za-z0-9_./-]+\.(?:webp|jpg|jpeg|png|ico|css|js))(?:\?v=[0-9a-f]+)?"
)


def digest(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()[:8]


def main() -> None:
    html = HTML.read_text(encoding="utf-8")
    missing = set()
    count = 0

    def replace(match: re.Match) -> str:
        nonlocal count
        rel = match.group(1)
        asset = SITE / "assets" / rel
        if not asset.exists():
            missing.add(rel)
            return match.group(0)
        count += 1
        return f"assets/{rel}?v={digest(asset)}"

    stamped = PATTERN.sub(replace, html)
    HTML.write_text(stamped, encoding="utf-8")
    print(f"stamped {count} asset references")
    if missing:
        print("missing assets:", ", ".join(sorted(missing)))


if __name__ == "__main__":
    main()
