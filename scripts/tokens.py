"""Writes design/tokens.json, the site's design values, from site.css.

site.css is the one source of the site's colours, fonts and corner sizes (the --wgb-* variables).
This script copies them into design/tokens.json, published at
https://rhyman7.github.io/design/tokens.json, so the phone app (rhyman7/gridiron-app,
`npm run sync-theme`) builds its theme from the same values instead of a hand copy.

    python scripts/tokens.py           # rewrite design/tokens.json from site.css
    python scripts/tokens.py --check   # fail if design/tokens.json is out of date (the Smoke test runs this)

Two looks: "graphite" (the :root values, every page until it moves) and "edge" (the +EDGE look:
the same values with html.edge-look's on top). Names drop the --wgb- prefix: --wgb-good-bg -> good-bg.
Never edit design/tokens.json by hand: change site.css and run this.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CSS = ROOT / "site.css"
OUT = ROOT / "design" / "tokens.json"
VAR = re.compile(r"--wgb-([\w-]+)\s*:\s*([^;]+);")


def read_looks(css: str) -> dict:
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    base, edge = {}, {}
    for m in re.finditer(r"([^{}]+)\{([^{}]*)\}", css):
        sel = m.group(1).strip()
        found = {k: " ".join(v.split()) for k, v in VAR.findall(m.group(2))}
        if not found:
            continue
        if sel == ":root":
            base.update(found)
        elif sel == "html.edge-look":
            edge.update(found)
        else:
            raise SystemExit(f"tokens.py: --wgb-* values set under '{sel}'; add that selector to this script")
    if not base or not edge:
        raise SystemExit("tokens.py: no :root or html.edge-look values found in site.css")
    return {"graphite": dict(sorted(base.items())), "edge": dict(sorted({**base, **edge}.items()))}


def build() -> str:
    doc = {
        "about": "Generated from site.css by scripts/tokens.py; do not edit. Read by rhyman7/gridiron-app (npm run sync-theme).",
        "source": "https://rhyman7.github.io/site.css",
        "team_colors": "https://rhyman7.github.io/nfl/teamcolors.js",
        "looks": read_looks(CSS.read_text(encoding="utf-8")),
    }
    return json.dumps(doc, indent=2) + "\n"


def main() -> None:
    text = build()
    if "--check" in sys.argv:
        if not OUT.exists() or OUT.read_text(encoding="utf-8") != text:
            print("design/tokens.json does not match site.css: run  python scripts/tokens.py  and commit it.")
            sys.exit(1)
        print("design/tokens.json matches site.css")
        return
    OUT.write_text(text, encoding="utf-8")
    print(f"wrote {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
