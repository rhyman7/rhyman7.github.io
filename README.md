# +EDGE

The home of Ryan's sports site, live at **https://rhyman7.github.io/**. This repo holds the home
page, the pages that belong to the whole site, and the shared bar, styles and glossary that every
page of every other repo loads.

(Rewritten Dec 29, 2026, second review F44. Until then this file described a landing page for two
football dashboards with the old RH monogram favicon.)

## The site

Four sports, each with a stats dashboard and a value board, plus the Prop Ladder. They live in
their own repos and publish under this address:

| Sport | Stats dashboard | Value board |
|---|---|---|
| NFL | [/nfl/](https://rhyman7.github.io/nfl/) ([rhyman7/nfl](https://github.com/rhyman7/nfl)) | [/fb-value-board/docs/](https://rhyman7.github.io/fb-value-board/docs/) ([rhyman7/fb-value-board](https://github.com/rhyman7/fb-value-board)) |
| College football | [/cfb/](https://rhyman7.github.io/cfb/) ([rhyman7/cfb](https://github.com/rhyman7/cfb)) | [/fb-value-board/docs/cfb/](https://rhyman7.github.io/fb-value-board/docs/cfb/) |
| NBA | [/nba/](https://rhyman7.github.io/nba/) ([rhyman7/nba](https://github.com/rhyman7/nba)) | [/bb-value-board/docs/nba/](https://rhyman7.github.io/bb-value-board/docs/nba/) ([rhyman7/bb-value-board](https://github.com/rhyman7/bb-value-board)) |
| College basketball | [/cbb/](https://rhyman7.github.io/cbb/) ([rhyman7/cbb](https://github.com/rhyman7/cbb)) | [/bb-value-board/docs/cbb/](https://rhyman7.github.io/bb-value-board/docs/cbb/) |

The Prop Ladder is at [/prop-ladder/](https://rhyman7.github.io/prop-ladder/)
([rhyman7/prop-ladder](https://github.com/rhyman7/prop-ladder)).

## What's in this repo

| File or folder | What it is |
|---|---|
| `index.html` | The home page: a sport picker and a strip of that sport's coming games |
| `today/` | Today: the bets the boards stake right now, on one page |
| `start/` | Start here: what each page is for, and the glossary of terms |
| `status/` | Status: when each feed, build and scheduled job last ran |
| `design/` | A sample page of the shared look, and `tokens.json`, the phone app's copy of `site.css`'s values |
| `basketball/` | An old address that forwards to the NBA page, so old links still work |
| `site-bar.js` | The bar across the top of every page on the site, and the footer links. Change the menu here |
| `site.css` | The shared page frame, title block and controls |
| `glossary.js` | The dotted-underline term hints; the definitions come from `start/` |
| `manifest.webmanifest`, `favicon.ico`, `favicon-192.png`, `apple-touch-icon.png`, `icon-*.png`, `img/` | The installed-app settings, the +E favicon, the +EDGE icons and the league logos |
| `scripts/smoke.py`, `smoke.json` | The page test (the same script is in seven repos) |
| `scripts/menu_links.py` | The menu-link check: every bar and footer link opens and finds its section |
| `scripts/tokens.py` | Writes `design/tokens.json` from `site.css`, and checks they match |
| `CONVENTIONS.md`, `DESIGN.md` | The rules for changing this repo and for the shared look. Read them first |
| `.github/workflows/smoke.yml` | Runs the three checks above on every pull request |
| `.github/workflows/delete-merged-branches.yml` | A hand-run Action that deletes leftover merged branches |

There's no build step and nothing to install: GitHub Pages serves `main` from the repo root.

## Where the data comes from

The pages here hold no data of their own. The home page's game strip and Today read the value
boards' published files (`/fb-value-board/docs/...` and `/bb-value-board/docs/feed/...`), and the
home page asks ESPN's public scoreboard for live scores. Status reads each repo's files and GitHub's
public list of Action runs. Start here is written by hand.

## Making a change

Follow [CONVENTIONS.md](CONVENTIONS.md). In short:

1. Work on a branch and open a pull request; `main` is the live site. Ryan merges, and his merge
   is the approval.
2. A change to `site-bar.js`, `site.css` or `glossary.js` reaches every page of every repo at once,
   so check a page from each sport, not only the pages here.
3. Run `python scripts/smoke.py` and `python scripts/menu_links.py`; the Smoke test Action runs
   both on the pull request.
4. After the merge, confirm the Pages deploy succeeded and the live pages load.
