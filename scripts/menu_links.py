"""Menu-link check: every address the site bar and the page footer link to must open, and a link
to a section of a page (#picks) must find that section.

    pip install playwright && python -m playwright install chromium
    python scripts/menu_links.py           # -v also lists every link that passed

How it works. The bar (site-bar.js) writes a different menu for each sport and each half of the
site, so the check opens one page of each kind (START below), with this checkout's site-bar.js,
and collects every link in the bar (#wgb-bar) and the footer (#wgb-foot). Then it opens each
distinct address once. As in scripts/smoke.py, this repo's files are served from disk, the other
repos' pages come from the live site, and every other host is refused.

A link fails when:
  - its page does not answer 200 (a moved or misspelled address), or
  - it ends in #name and, 20 seconds after the page loads, nothing on the page has id="name" or
    id="view-name" (the football boards' views; the boards draw some sections late, so the check
    waits for them). A link whose # part is a setting, not a section (#sport=NFL on the Prop
    Ladder), is only checked for its page.

Second review F36 (Dec 29, 2026). It would have caught the college basketball menu's "Prop picks"
and "Team ratings" links, which pointed at sections that board does not have (F12).
Add a page to START when the bar gains a new kind of menu."""
from __future__ import annotations

import mimetypes
import os
import re
import sys
from pathlib import Path
from urllib.parse import urldefrag, urlparse

ROOT = Path(__file__).resolve().parent.parent
SITE = "rhyman7.github.io"
OTHER = re.compile(r"/(nfl|cfb|nba|cbb|fb-value-board|bb-value-board|prop-ladder)/")
START = ["/", "/today/", "/start/",
         "/nfl/index.html", "/cfb/index.html", "/nba/index.html", "/cbb/index.html",
         "/fb-value-board/docs/", "/fb-value-board/docs/cfb/", "/fb-value-board/docs/parlays.html",
         "/bb-value-board/docs/nba/", "/bb-value-board/docs/cbb/", "/prop-ladder/"]
WAIT_MS = 20000


def main() -> int:
    from playwright.sync_api import sync_playwright

    verbose = "-v" in sys.argv[1:]

    def handle(route):
        u = urlparse(route.request.url)
        if u.netloc != SITE:
            return route.abort()
        if OTHER.match(u.path):
            return route.continue_()                     # another repo's page: the live site
        f = ROOT / u.path.lstrip("/")
        if u.path.endswith("/") or f.is_dir():
            f = f / "index.html"
        if f.is_file():
            ctype = mimetypes.guess_type(f.name)[0] or "application/octet-stream"
            if ctype.startswith("text/") or ctype.endswith(("json", "javascript")):
                ctype += "; charset=utf-8"
            return route.fulfill(path=str(f), content_type=ctype)
        return route.fulfill(status=404, body="not found")

    proxy = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
    links: dict[str, list[str]] = {}                      # address -> the start pages that link to it
    failures: list[str] = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(proxy={"server": proxy} if proxy else None)
        ctx = browser.new_context(ignore_https_errors=bool(proxy), viewport={"width": 1280, "height": 900},
                                  timezone_id="America/New_York", locale="en-US")
        ctx.route("**/*", handle)

        for start in START:
            page = ctx.new_page()
            try:
                page.goto(f"https://{SITE}{start}", wait_until="load", timeout=60000)
                page.wait_for_selector("#wgb-bar a, #wgb-foot a", state="attached", timeout=WAIT_MS)
                hrefs = page.eval_on_selector_all("#wgb-bar a[href], #wgb-foot a[href]", "els => els.map(a => a.href)")
            except Exception as e:
                failures.append(f"{start}: the bar did not load: {str(e).splitlines()[0][:160]}")
                hrefs = []
            page.close()
            n = 0
            for h in hrefs:
                u = urlparse(h)
                if u.netloc != SITE or u.scheme != "https":
                    continue                              # an outside link, or a mailto:
                links.setdefault(h, []).append(start)
                n += 1
            print(f"{start}: {n} menu links")

        pages: dict[str, list[str]] = {}                  # page address -> the #sections asked of it
        for h in links:
            base, frag = urldefrag(h)
            pages.setdefault(base, [])
            if frag and "=" not in frag:              # #sport=NFL is a setting, not a section
                pages[base].append(frag)
        for base in sorted(pages):
            page = ctx.new_page()
            where = urlparse(base).path + (("?" + urlparse(base).query) if urlparse(base).query else "")
            try:
                resp = page.goto(base, wait_until="load", timeout=60000)
                status = resp.status if resp else 0
            except Exception as e:
                status = 0
                failures.append(f"{where}: could not be loaded: {str(e).splitlines()[0][:160]}")
            if status and status != 200:
                failures.append(f"{where}: answers {status} (linked from {', '.join(sorted(set(links.get(base) or [s for h, ss in links.items() if h.startswith(base) for s in ss])))})")
            elif status:
                if verbose:
                    print(f"ok    {where}")
                for frag in sorted(set(pages[base])):
                    try:
                        page.wait_for_function("id => !!(document.getElementById(id) || document.getElementById('view-' + id))", arg=frag, timeout=WAIT_MS)
                        if verbose:
                            print(f"ok    {where}#{frag}")
                    except Exception:
                        src = ", ".join(sorted(set(links[f"{base}#{frag}"])))
                        failures.append(f"{where}#{frag}: the page has no section #{frag} (linked from {src})")
            page.close()
        browser.close()

    for f in failures:
        print("FAIL  " + f)
    n_sec = sum(len(set(v)) for v in pages.values())
    print(f"\n{len(failures)} problem(s)" if failures else f"\nAll {len(pages)} menu pages open, and all {n_sec} section links find their section.")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
