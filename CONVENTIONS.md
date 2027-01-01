# Conventions: +EDGE

Read this before changing anything in this repo, and update it in the same pull request
whenever a convention changes.

- Live site: https://rhyman7.github.io/ (GitHub Pages, branch `main`, repo root): the hub page
  `index.html`, the site bar `site-bar.js`, and the logos in `img/`.
- It's the hub for all of Ryan's football and basketball pages (one site, Ryan's call Nov 20, 2026;
  basketball in the bar since Dec 12, 2026): the matchup dashboards, the football value boards, Parlays
  and Weekly Review in [rhyman7/fb-value-board](https://github.com/rhyman7/fb-value-board), the basketball
  value boards in [rhyman7/bb-value-board](https://github.com/rhyman7/bb-value-board) and the Prop Ladder in
  [rhyman7/prop-ladder](https://github.com/rhyman7/prop-ladder). The dashboards have their own repos and
  CONVENTIONS.md: [rhyman7/nfl](https://github.com/rhyman7/nfl) (served at `/nfl/`),
  [rhyman7/cfb](https://github.com/rhyman7/cfb) (served at `/cfb/`),
  [rhyman7/nba](https://github.com/rhyman7/nba) (served at `/nba/`) and
  [rhyman7/cbb](https://github.com/rhyman7/cbb) (served at `/cbb/`).

## How changes get made

- **Pull requests, merged by Ryan (Dec 18, 2026).** Don't push hand edits straight to `main`:
  `main` is the live site. Open a pull request (one topic per PR), run the checks in "Testing a
  change", and leave it for Ryan to merge: his merge is the approval. Tell him in a line or two
  what it changes, with the PR link, and say so if a check fails. The one exception is a
  scheduled task, which merges its own data-file pull requests under its task file once the
  checks pass. Until Dec 18, 2026 this bullet said "merge it yourself"; in practice Ryan merged,
  and bb-value-board's rule already said so.
- **Branches.** The repo deletes a pull request's branch when it merges (Settings, Nov 3,
  2026). For leftovers, run the **Delete merged branches** Action (`delete-merged-branches.yml`)
  by hand: dry run first (the default), then untick it. It only deletes branches with nothing
  that isn't on `main`, never one with an open pull request.
- **After merging**, confirm the Pages deploy for the merge commit succeeded and load the
  live page. If something broke, revert right away (a revert PR, merged the same way) and
  tell Ryan.
- **Ask first** if anything is unclear or a change could break the live site.
- **Out of scope here:** prediction and betting-model work belongs in rhyman7/fb-value-board (football) and
  rhyman7/bb-value-board (basketball); one claude.ai Project, "CFB/NFL Model", covers every repo.

## Page

- **The +EDGE look (Nov 29, 2026).** Pages are moving from graphite to the logo's navy and green one
  at a time: a page opts in with `data-look="edge"` on its `site-bar.js` script tag (DESIGN.md, "The
  +EDGE look"). Until a page moves, the next rule applies to it.
- **Stay styled like the dashboards:** the same graphite palette (CSS custom properties on
  `:root`), Archivo from Google Fonts, and the dashboards' page names. If the dashboards'
  look or page names change, update this page in the same change.
- **Site bar (`site-bar.js`).** One script that writes the strip across the top of every football
  page: +EDGE (home) | CFB Matchups | NFL Matchups | College Value Board | NFL Value
  Board | Parlays | Weekly Review | Recommended (added Nov 20, 2026), with Basketball as a side link on the right. Every page in this
  repo's hub, rhyman7/nfl, rhyman7/cfb and rhyman7/fb-value-board loads it as the first thing in
  `<body>` (`<script src="/site-bar.js"></script>`), so a change here reaches every page at once.
  It marks the current section from the page's path (`section()`), carries its own styles (fixed
  graphite colors, so it looks the same above the value boards' own theme), scrolls sideways on a
  phone and is hidden in print. If a section is added, renamed or moved, update `LINKS` and
  `section()`. The basketball pages, Prop Ladder and the value boards' manual load the one-site bar below (Nov 26, 2026).
- **The one-site bar (Nov 25, 2026).** `site-bar.js` now holds two bars. A page that loads it as
  `<script src="/site-bar.js" data-shell="2"></script>` gets the new one; a page without the
  attribute keeps the one-row bar above until its site is moved over. The new bar has two rows on
  a wide screen: the sections, the same on every page (**Matchups, Value Boards, Picks, Results,
  Learn**, with Basketball on the right; Ryan's call Nov 28, 2026, replacing Matchups, Value Boards,
  Tools, Record, Help), then the pages of the section you are in, with a College / NFL switch
  wherever the page differs by league. At 760px and under both rows fold into one menu button:
  each section opens to one College / NFL switch and that league's pages (not both lists). `SECTIONS` in the script is the whole site map: a page added, renamed or moved is
  changed there and nowhere else. Value Boards' pages are the boards' own `#` views. The hub,
  Start here and the status page use the new bar; the other sites move one at a time, each
  removing its own menu in the same change (plan: Project doc
  `claude/plan-one-site-redesign-2026-11-25.md`). It remembers the last league visited
  (`localStorage` `wgb-league`) so Matchups and Value Boards open on it.
- **Football Matchups' pages are This week, EPA and Weekly edges.** Compare Any Two Teams was
  removed on Nov 29, 2026 (Ryan's call; NFL `compare.html` and college `dashboard.html` are gone).
  Basketball's Compare is a separate page and stays.
- **Installable app (Nov 26, 2026).** The whole site installs to a phone's home screen as one app,
  "+EDGE". `manifest.webmanifest` (scope `/`, opens the hub, no browser chrome) and the icons
  `favicon-192.png`, `icon-512.png` and `icon-maskable-512.png` live in the repo root. The two 512px
  icons are rendered from `img/rh-monogram.svg`, an outline traced from the 192px art (Nov 26, 2026), so
  they are sharp at full size; redraw them from that file, not by enlarging a PNG. `site-bar.js`
  adds the manifest link and the phone app tags to every page that loads it, so a new page needs
  nothing extra; the hub also carries them in its own `<head>`. Opened from the home screen
  (`IN_APP`), both bars add a Back arrow on the left and a Reload button on the right, because the
  app has no browser buttons; in a normal browser neither shows. A page that doesn't load
  `site-bar.js` has no Back arrow in the app, so every page on the site must load it. There is no
  service worker and no offline copy: pages always load fresh (plan: Project doc
  `claude/plan-installable-app-2026-11-26.md`). The bar marks Basketball as the current section on
  `/basketball/`, `/nba/`, `/cbb/` and `/bb-value-board/`, and `glossary.js` marks only its basketball list there ("Glossary hints" below).
- **Hub sections,** in this order: **Matchups and stats** (CFB Matchups, NFL Matchups, under the
  logos), **Value boards** (College Value Board, NFL Value Board; each card lists Best Bets (PDF),
  Model Leans, not bets (PDF) and the boards' seven sections after Manual) and **Tools and record**
  (Parlays with its tabs; Weekly Review with each league and its Season Patterns; Recommended, the value boards' record of picks under fixed rules, `/fb-value-board/docs/recommended/`). College is always
  on the left. If a board section, Parlays tab or Review route is added, renamed or removed, update
  its card. The page keeps the betting disclaimer above the footer.
- Two landing pages: football at `/` (college then NFL) and basketball at `/basketball/`
  (college then NBA, with `img/ncaa-basketball.png` and `img/nba.png` above the cards at the football logos' size). Each links to the other once, below its cards.
  Each card links to its dashboard's home (`/cfb/index.html`, `/nfl/index.html`,
  `/nba/index.html`, `/cbb/index.html`) and to each of its pages, using the same page names as
  the dashboards' nav. If a dashboard page is added, renamed or removed, update its card.
- Links are root-relative (`/nfl/…`, `/cfb/…`, `img/…`).
- Logos: `img/ncaa.png` and `img/nfl.png`. The value boards' landing page uses copies of
  these, so keep the file names.
- Keep the footer credit for weather data (Open-Meteo).
- **Favicon:** the +E mark from the +EDGE logo as `favicon.ico` and `favicon-192.png` (browser tabs), and the full +EDGE tile as `apple-touch-icon.png` (the phone home-screen icon), all at the repo root. Ryan's call, Nov 28, 2026; they replaced the RH monogram. The drawings they are rendered from are in rhyman7.github.io `img/` (`edge-icon.svg`, `edge-app-icon*.svg`); redraw from those, never by enlarging a PNG. These are (the same three files in rhyman7/nfl, rhyman7/cfb, rhyman7.github.io and rhyman7/fb-value-board). Every page links all three in `<head>`, right after the viewport meta; a new page gets the same three lines.

## Design tokens for the phone app (Nov 30, 2026)

- `design/tokens.json` is the site's `--wgb-*` values (graphite and +EDGE looks), written from
  `site.css` by `scripts/tokens.py`. Never edit it by hand. The Smoke test runs
  `python scripts/tokens.py --check` and fails when the file no longer matches `site.css`: a pull
  request that changes a `--wgb-*` value runs the script and commits the file with it.
- rhyman7/gridiron-app (the native app) reads it from https://rhyman7.github.io/design/tokens.json,
  so its address and its `looks` / names are an interface: rename or move them only together with
  the app's `scripts/sync-theme.mjs` (DESIGN.md, "The phone app").

## The home pages and Start here on the frame (Nov 28, 2026)

Step 6 of the one-page-frame plan (Project doc `claude/plan-one-page-frame-2026-11-28.md`;
mockups Hub and HubPhone on the Design canvas "One page frame mockup", approved by Ryan). This
replaces the older notes above about league logos, league cards and their link lists.

- **The home page (`index.html`)** is `main.wgb-page`: the site name as a 72px title (40px on a
  phone), one sentence, a "New here? Start here" button, then four task cards (`.home-task`),
  each a plain-English job with two buttons: see this week's games, see what the model would bet,
  check a bet before you place it, see how it has done. The long link lists are gone; the menu
  carries every page. If a section is added or renamed, the cards change with `SECTIONS` in
  `site-bar.js` and "Where to go" on Start here.
- **"This week" tiles** are read in the browser from files the other sites already publish, and
  nothing is worked out beyond counting and adding: each board's week, number of games and build
  time from `/fb-value-board/docs/feed/{nfl,cfb}.json`; the picks record and open picks summed
  from `/fb-value-board/docs/recommended/{nfl,cfb}.js` (the same numbers as the Recommended
  page's "Live record, all tracks"); the latest reviewed weeks from the Weekly Review's
  `index.json` files. A tile whose file can't be read is left out; with none, the heading stays
  hidden. The tiles do not show a count of bets, because the feed's `bets` list is not the bet
  sheet and the board is the only place that works that out.
- **Basketball's home page (`basketball/index.html`)** has the same shape: title, one sentence,
  four task cards. No tiles.
- **Start here (`start/index.html`)** is `main.wgb-page` with the title block (label "Learn");
  its lists stay 1000px wide inside the frame, left aligned.
  Since Nov 30, 2026 it is in the +EDGE look (`data-look="edge"`; Learn mockup approved by Ryan).
  On screen it adds "New here? Three steps" (three numbered cards with links), turns "Where to go"
  into cards grouped by each list row's `data-when` (Before kickoff, Betting, After the games; a new
  row needs one), and shows the glossary one topic at a time with chips (the first topic by default;
  All; typing a search, or a link to a term such as `/start/#typical`, picks the right topic). The
  list, the jump links and every term stay in the page, and print is unchanged: all of the new
  styles are inside `@media screen`, and an `@media print` block puts the graphite page back.


## The sweep (step 7, Nov 28, 2026)

- **Browser tab titles: "Page · +EDGE"** on every page in every repo, football and basketball,
  sentence case, with the league before the site name where a page differs by league
  ("EPA · NFL · +EDGE"). Basketball pages used to end "· Nightly Hardwood Slate", until Dec 19, 2026
  (the value boards) and Dec 23, 2026 (the NBA and college dashboards; review item N8).
- **The status page is on the frame**: `main.wgb-page`, the title block (label "Site"), rows
  kept to 1040px, no text under 13px, nothing in the faint grey (`--mute` is now only the grey
  dot of a row that has not been checked). Its tab title keeps the count first
  ("No problems · Site status · +EDGE").
- **Player props group (fix C3, Dec 4, 2026; mockup approved by Ryan).** Reads
  `/fb-value-board/docs/props/coverage.json` (NFL and college) and
  `/bb-value-board/docs/nba/props_coverage.json` (NBA): per league, snapshots by game, the newest
  prop price against the board's build, and the Props section's week against the board's; plus the
  latest "Player props (all)" run from the GitHub Actions list (the Watchdog starts it when GitHub
  skips it). `judgeProp()` repeats `judge()` in each repo's `scripts/props_coverage.py`: change them
  together. Each league's game-by-game table is closed unless a game in it is red (Ryan's choice A).
- **Page not found (`404.html`, second review F48, Dec 29, 2026; Ryan's OK).** GitHub Pages serves this file for
  an address that isn't there. It is on the site frame with the bar, says "That page isn't here" and links to Home,
  Today and Start here. Every path in it starts at the site root, because it can be served from any depth. The
  smoke test loads it.
- **Start here's "Closing line value" entry names the three units (F48):** a return per $1 on the boards and the
  Picks record, points of the line where a figure ends in "pts", points of chance on the Prop Ladder's Results.
  The boards' labels say "per $1" or "points of line" (fb-value-board CONVENTIONS); keep the entry in step.
- **Start here says which kinds of bet carry no stake (second review F20, Dec 29, 2026; Ryan's OK on the wording).**
  A "Tracked (no stake)" entry (`#tracked`, under "On the value boards") names the kinds held until their closing
  line value proves itself, and "Price tier" and "Opener tier" each say which board tracks them at no stake. When a
  hold starts or a release rule passes (fb-value-board `sheet.price_hold`, `opener_hold`, `deriv_hold`), update these
  three entries and the Manual in the same task. The lede's term count is kept true by hand (74).
- **Start here's "Where to go"** uses the menu's names in sentence case ("College matchups",
  "How to read matchups", "NFL value board"); its small labels and footer are 13px in the
  lighter grey.


## Back to top (`site-bar.js`, Nov 28, 2026)

The site bar script adds a "↑ Top" button (`#wgb-top`) to every page that loads the bar: fixed
to the bottom right corner, 44px tall, shown once the reader is a screen and a half down, hidden
in print. It scrolls to the top (smoothly, unless the reader's device asks for reduced motion).
It sits under the pop-ups (z-index 40). A page with its own control in that corner should move
the control, not the button.


## Shared page styles (`site.css`, `DESIGN.md`, `design/`, added Nov 28, 2026)

- **`DESIGN.md` is the design guide for the whole site**, every repo: the page frame, the title
  block, text sizes, the three controls, the team lettering exceptions and the menu Ryan agreed on
  Nov 28, 2026. Read it before changing how any page looks.
- **`site.css` holds the shared pieces** (classes starting `wgb-`). `site-bar.js` adds it to every
  page that loads the bar, as `/site.css?v=YYYYMMDD`; bump the `v` whenever the file changes. Every
  rule sits under a `wgb-` class, so a page is unchanged until its markup uses them. Each site moves
  over in its own pull request (plan: Project doc `claude/plan-one-page-frame-2026-11-28.md`).
- **`/design/` is the sample page**: every piece on one page, not linked from anywhere and
  `noindex`. When a piece is added to `site.css`, add it there.
- **After changing `site.css`,** load `/design/` at desktop and phone widths (nothing scrolls
  sideways, no text under 13px), then one page from each site that has adopted the classes.

## The menu (Nov 28, 2026)

- **Sections and pages** are in `DESIGN.md` ("The menu") and in `SECTIONS` in `site-bar.js`; keep
  the two in step. Menu names are in sentence case ("This week", "Weekly edges").
- **Results and Learn hold pages from other sites.** Model record and Past weeks are the value
  boards' own `#model` and `#history` views; How to read matchups, EPA explained and Ratings
  explained are the dashboards' pages. They are written `{cfb: ..., nfl: ...}` in `SECTIONS` and open
  on the league last visited. The bar marks Results on a board's `#model` and `#history` views and
  Learn on the three explainer pages, and shows the College / NFL switch there.
- **A value board changes view by `#hash` without a reload**, and its views sit under two
  sections, so on a board the bar is rebuilt on every hash change (`ON_HASH`). Everywhere else a
  hash change only re-marks the current link.
- **Footer links.** `site-bar.js` adds a line of small print under every page and at the foot of
  the phone menu: **Status** and **What's live** (`footLinks`; `FOOT` until Dec 29, 2026). What's live left the menu for it. The
  status page is now linked from here (it was unlinked until Nov 28, 2026); it still carries
  `noindex` and still shows only what the site already publishes.
  **What's live follows the sport (second review F47, Dec 29, 2026; `footLinks`).** It opens basketball's list
  (`/bb-value-board/docs/whats-live/`) when the bar marks NBA or CBB on the page, and football's everywhere else,
  including the pages that mark no sport (the home page, Today). Until then it was football's on every page, and no
  basketball page linked to its own list. Start here and Status mark the sport last visited, so they follow that.
- **After a menu change,** check the scheduled tasks' wording, Start here's "Where to go" list, the
  hub cards and the value boards' manual still name the pages correctly.

## Start here (`start/index.html`, added Nov 25, 2026)

- `/start/` is the page for someone new: a "Where to go" list of the sections, and a glossary of
  the terms the whole site uses (Typical, rung, closing line value, EPA and so on), grouped by
  where they appear, with a find box. The hub links to it under its heading, and it is the first
  page under Learn in the site bar.
- **Each term says what it means on this site**, in one or two plain sentences, with a number
  where a number helps. Every term has an id from its name (`/start/#typical`), so other pages can
  link straight to it.
- **Keep it in step:** when a page starts using a new term or changes what one means (a new tier,
  a renamed section, a new stat), add or fix the entry in the same change. When a section is
  added, renamed or removed, update "Where to go" with the hub cards. The fuller explanations stay
  where they are (EPA Explained, Ratings Explained, How to Read Matchups, the value boards'
  manual); this page defines and points.
- **Model chance (Dec 16, 2026, fix A6):** the Prop Ladder's number is "Model chance" (renamed
  from "True prob" on Dec 3; it isn't proven). Its term is `#model-chance`; `#true-probability`
  stays as a short pointer to it, and `glossary.js` links both words to `model-chance`.

## Glossary hints (`glossary.js`, added Nov 25, 2026)

- `site-bar.js` loads `glossary.js` on every page (basketball pages get a short list: next bullet but one). Where one of about 35 site terms
  (Typical, CLV, No-vig, Rung, EPA / play, SRS, ATS and so on) appears in a heading, a column
  header or a label, it gets a dotted underline; hovering, focusing or tapping it shows the
  term's definition and a link to `/start/`. **The definitions are read from `/start/`**, so
  that page is the only place a definition is written.
- **It marks, it never links, and it stops no click**, so click-to-sort headers keep working.
  It leaves links, buttons, form controls and table cells alone (apart from a heading inside a
  cell, such as a player's detail card), marks each term at most eight
  times a page, and does nothing on `/start/` and `/status/`. Pages that don't load the site bar
  (Prop Ladder, the manual) don't get it.
- **Basketball pages get a short list (second review F47, Dec 29, 2026; Ryan's option B).** Start here was
  written for football, so on `/nba/`, `/cbb/`, `/basketball/` and `/bb-value-board/` only the terms in `BB_OK`
  are marked: ATS, No-vig, CLV, Brier, EV, Fair odds, Profit boost, Backtest, and the team ratings SRS, OSRS,
  DSRS and SoS. The SRS entry was reworded that day so its example fits both sports. Left out on purpose:
  Typical and Floor (the basketball boards' "Typical price" column is a different thing), Kelly and Opening
  line (their entries describe the football boards), and every football stat and football board section.
  Before adding an id to `BB_OK`, check its entry on `/start/` is true for basketball.
- **To add a term:** add its entry to `/start/` first, then a line to `TERMS` in `glossary.js`
  with that entry's id. Keep everyday words (Total, Spread, Edge, Unit) out: they would be
  underlined everywhere. A pattern for a whole label starts with `^`.
- **A page can mark a spot itself:** `<span data-glossary="typical">typical</span>` is marked
  wherever it sits, whatever its wording or case (the value boards' Players note does this for
  "typical" and "floor"). The value is the entry's id on `/start/`.
- **To switch it off everywhere:** set `GLOSSARY = false` in `site-bar.js`.
- **After changing it,** load one page from each section (a dashboard matchup page, the EPA page,
  both value boards' Games and Model record views, Recommended) and check: terms are underlined,
  a hint opens and closes, a sortable header still sorts, and there are no page errors.

## Status page (`status/index.html`, added Nov 25, 2026)

- `/status/` answers one question: is every page running on current data? It is for Ryan, so it
  carries `noindex`; the only link to it is the small-print footer the site bar adds (Nov 28, 2026). It is still a public
  address (GitHub Pages has no private pages), so it shows only what the site already publishes:
  build times, week numbers and counts. Never put keys, licensed (PFF) data or bets on it.
- It keeps nothing: on each load the browser reads the small files each site publishes
  (dashboards' `data.json`, `epa.json`, `injuries.json`, college `availability.json` and
  `overrides/qb_starters.json`; the value boards' `docs/feed/*.json`, `docs/moves.json`,
  `docs/recommended/*.js`, `review/data/*/index.json`; Prop Ladder's `results.json`; the basketball
  boards' `docs/feed/nba.json` and `cbb.json` and the NBA and CBB dashboards' `data.json`) and the
  latest run of each GitHub Action from GitHub's public API (twelve requests a load, and one
  for the Prop Ladder repo's size; 60 an hour allowed without signing in, so about four loads an hour). It never loads the value boards' own multi-megabyte `data.json`.
- Each row is green, amber or red from rules in the page's `build()`: a file's age against how
  often its job runs, and week numbers that must agree (the board feed's `week` against the
  dashboard's, the EPA file's against the stats, the quarterback list's against the stats). The
  Claude scheduled tasks can't be read from a web page, so each shows through the file it writes.
- **Prop Ladder storage (second review F2, Dec 30, 2026; mockup approved by Ryan).** The prop-ladder repo's size,
  all history included, read from GitHub on each load (`repoSize()`, GitHub's kilobytes over a million). Amber from
  8 GB, red from 9.5 GB, against GitHub's 10 GB guide, which is advice and not a cutoff. Amber when it can't be read.
- **Props section week (Dec 21, 2026).** Red when the Props section's latest week isn't the board's, with
  one exception: NFL Props exactly one week ahead is green until 24 hours after the last kickoff of the
  board's week, because next week's openers are logged on Monday morning while the board waits for
  Monday night's game. Same rule as `week_off_due` in fb-value-board `scripts/props_coverage.py`: change
  both together.
- **NBA injury list (Dec 9, 2026).** One row in the Player props group reads the basketball feed
  (`/bb-value-board/docs/feed/nba.json`: `injuryReport`, `injurySource`, `injuryAsOf`) and
  `/bb-value-board/docs/nba/injuries_last.json` (its `misses` count). Green when the last NBA
  board build read a list (ESPN, or the NBA's official report); amber when it carried the last
  list read; red when it had none and built on full rosters. The count file does not exist until
  the first build after bb-value-board #90, and its absence is not an error.
- **NBA props: closing snapshot (Dec 15, 2026, open item A3).** Reads `games[].picks`, `picks_closed`
  and `close_read` from `/bb-value-board/docs/nba/props_coverage.json` for tonight's games (tip within 18
  hours ahead or 6 hours past). Same rule as bb-value-board `scripts/props_coverage.judge` (change both
  together): red when a game with tracked props has tipped with none closed, amber when a tipped game has
  only some closed (expected now and then, when a line comes down before tip), green otherwise; games
  with no tracked props don't count. The NBA game-by-game table has a "Tracked props closed" column.
  Replaces the pre-B6 row that always said closes weren't kept. The college snapshots row's hint says
  that only the Saturday kickoff-wave runs take a college close, so games on other days (most bowls
  included) show amber "no close"; the NFL closing clock (fix C1) covers NFL only.
- **NFL strength ratings and referees (Dec 3, 2026, fix C6).** Two rows read `sources` in the NFL
  dashboard's `data.json` (written by its build): *Strength ratings* is green when SoS/SRS came
  from PFR's standings page and amber when the build computed them from scores (`sources.ratings`
  = `computed`); *Referees* is red when a game this week has kicked off with no referee, amber
  when any finished game still has none, green otherwise. Before the first build with `sources`,
  the ratings row says "Not recorded yet". The college dashboard has neither (it computes SRS
  itself and shows no referees).
- **Results graded (Dec 7, 2026).** Two rows under Value boards, *Results graded, NFL* and *College*, read
  `games_through` and each game's kickoff (`ko`) from the value board's feed (`docs/feed/<league>.json`;
  fb-value-board adds them from the Dec 7 PR). Red when a game on the board kicked off more than 48 hours
  ago and is after the graded-through date (the end of that day, US Eastern); green otherwise, with a
  count of finished games still inside 48 hours. "Not recorded yet" (amber) until the feed carries the
  fields. Same rule as the Watchdog (fb-value-board `scripts/watchdog.py`, `RESULTS_LIMIT_H`); change
  both together. College week 14 sat ungraded from Dec 5 to at least Dec 7 with no alert anywhere.
- **Injury-file gaps (Dec 4, 2026, fix C7).** The NFL *Injury tags*, college *Injury tags* and
  *Conference availability reports* rows show when each file was last **refreshed**: the newer of
  the file's own time and the writing Action's last successful run (Fetch injuries in rhyman7/nfl,
  Fetch availability in rhyman7/cfb, read from the GitHub Actions list the page already loads),
  because those Actions commit only when something changed. In a game week (a game on that
  dashboard's week kicks off within 7 days either way) a row is red after 24 hours without a
  refresh; the college injury tags get 26 (written once a day by the CFB daily update, which lands
  9:40-9:55 am ET; amber from 24 to 26), and the availability row counts only Wednesday 00:00 to
  Sunday 06:00 ET, when the reports are posted. Outside a game week they are never worse than
  amber. The college *Injury tags* row counts only while the CFB dashboard's `weekGames` has a game
  still to play in the next 7 days (`gamesToPlay`, Dec 21, 2026; the Watchdog's `TO_PLAY`): with none
  left the daily update has no team to read. The Watchdog in rhyman7/fb-value-board (`scripts/watchdog.py`, `INJURY_FILES`) raises the
  same gaps by email: change both together. (The college tags once went 55 hours, Nov 29 - Dec 1.)
- **Basketball and the Actions panel (Dec 19, 2026, Review item B12).** A *Basketball* group has four
  rows: the NBA and college basketball Value Boards' last build (`generatedAt` in bb-value-board
  `docs/feed/nba.json` and `cbb.json`) and the NBA and CBB dashboards (`generatedAt`, `throughDate`,
  `slateDate` in `/nba/data/data.json` and `/cbb/data/data.json`). All four run four times a day, about
  9 hours apart overnight: amber after 10 hours, red after 26. The GitHub Actions panel reads all eight
  public repos (fb-value-board, bb-value-board, nfl, cfb, nba, cbb, prop-ladder, this one), each repo's
  latest 100 runs, and for fb-value-board and bb-value-board also their latest 100 scheduled and 100
  hand-started runs (a plain 100 reach back only about 4 hours in fb-value-board); the newest run of each
  workflow across the lists is judged. The college Weekly Review row treats week 15 as the week before 20
  (bowls and the CFP, reviewed each Monday as week 20). The Market lines row's backup is the Watchdog.
- **Keep it in step:** if a data file, a field it reads (`generatedAt`, `week`, `throughWeek`,
  `currentWeek`, `generated`, `built`, `lines_as_of`, `fetched`, `checked`, `updatedAt`) or a job's
  schedule changes in any of the repos, update the row here in the same change. A new job that
  writes a file the pages depend on gets a row.
- **In the +EDGE look (Nov 30, 2026; mockup approved by Ryan).** The page loads the bar with
  `data-look="edge"`. On screen only: the summary gets a ring and a bar of the counts, every row
  that isn't fine is repeated in a "Needs a look" card at the top, and the groups sit two to a row
  on a wide screen. Those pieces carry the class `st-x`, which is hidden in print, so print is the
  page as before (checked pixel for pixel against `main`).

## Testing a change

- **Smoke test (added Nov 25, 2026).** `python scripts/smoke.py` loads the pages listed in
  `smoke.json` in headless Chromium, from this checkout, and fails on a script error, a missing
  script or stylesheet, a table with too few rows, or "undefined"/"NaN" showing on a page. The
  **Smoke test** Action (`smoke.yml`) runs it on every pull request and on `main` when a merge
  changes page code; data-only commits don't start it. A red run on a pull request means don't
  merge. If a page is added, renamed or removed, or an element it checks is renamed, update
  `smoke.json` in the same change. The counts are set for the season; out of season, lower any
  that an empty schedule would trip. `scripts/smoke.py` is the same file in rhyman7/nfl, rhyman7/cfb, rhyman7/nba, rhyman7/cbb, rhyman7/fb-value-board, rhyman7/bb-value-board and rhyman7.github.io: change it in all seven (second review F36, Dec 29, 2026: the three basketball repos added, and a `follow` may carry its own `follow` and be `optional`).
- **Menu-link check (second review F36, Dec 29, 2026).** `python scripts/menu_links.py` opens one page
  of each kind (each sport's dashboard and board, the home page, Today, Start here, Parlays, the Prop
  Ladder) with this checkout's `site-bar.js`, collects every link in the bar and the footer, and opens
  each address once. It fails when an address does not answer 200, or when a link ends in `#name` and
  the page has nothing with `id="name"` (or `id="view-name"`, the football boards' views) 20 seconds
  after loading. A `#` part with `=` in it (the Prop Ladder's `#sport=NFL`) is a setting, not a
  section. The Smoke test Action runs it after the pages, so a pull request here with a dead menu
  link fails. It runs only in this repo: a board or dashboard that renames a section the bar links to
  is caught at the next pull request here, not in its own. Add a page to `START` in the script when
  the bar gains a new kind of menu.
- Serve the repo root (`python -m http.server 8000`) and load `index.html` at desktop and
  phone widths with no page errors and no horizontal scroll.
- Check every link points at a page that exists in the dashboards' and the value boards' repos
  (their `main`).
- After changing `status/index.html`, load it on the live data: every row fills in, no row says
  "undefined", and no page errors. Then make one file look wrong (old or a different week) and
  confirm its row turns red.
- After changing `site-bar.js`, load one page from each section (hub, a dashboard, a value board,
  Parlays, the Weekly Review) at desktop and phone widths: the bar shows, the right link is marked
  and nothing scrolls sideways because of it.

## Basketball in the bar (Nov 26, 2026)

Basketball stays a side link in the bar's first row, but on its own pages (`/basketball/`, `/nba/`,
`/cbb/`, `/bb-value-board/`) the bar shows a second row like the football sections': College/NBA,
then Tonight, Team Ratings, Compare, How to Read and Value Board for that league. It is `HOOPS` in
`site-bar.js`, beside `SECTIONS`, with its own remembered league (`wgb-hoops`). The phone menu lists
Basketball as a group with both leagues. The basketball dashboards hide their own menus under it.

**Matchup grades (Nov 30, 2026)** sits between How to Read and Value Board, NBA only
(`/bb-value-board/docs/nba/matchups.html`). A `HOOPS` page given as `{ league: address }` without one
league is left out of that league's row and phone-menu group. Where one page's address sits inside
another's folder (the matchup grades page inside the NBA board's), the exact match is marked current.


## The two-part bar (Dec 12, 2026)

Ryan's plan "Stats | Value Boards" (Project doc `claude/plan-two-part-redesign-2026-12-12.md`;
mockup: Design canvas "Two-part site mockup"). It replaces "The one-site bar", "The menu" and
"Basketball in the bar" above where they differ. DESIGN.md, "The menu", has the table.

- **`site-bar.js` `shell()`** draws it for every page loading `data-shell="2"` (all of them).
  `SPORTS`, `statsTabs()` and `boardTabs()` are the whole site map; `locate()` says which half, sport
  and tab a page is in. A page added, renamed or moved is changed there and nowhere else.
- **Remembered:** `localStorage` `edge-sport` and `edge-half` (wrapped in try/catch). The first
  visit falls back to the old `wgb-league` key, then NFL. Pages that serve every sport (Parlays,
  Prop Ladder, the Weekly Review, Picks record, the manual, Start here) open on the sport last picked;
  Start here opens in the half last visited.
- **Prop Ladder follows its own sport (Dec 19, 2026, review item B18).** On the ladder views
  (`/prop-ladder/`, `fixed/`, `wide/`, `pinnacle/`; not `plays.html` or `results.html`) the picker
  highlights the sport in the page's `#sport=` (NFL, CFB, NBA, NCAAB), and each sport link stays on
  the same view (`#sport=X`, which reloads the page, since the ladder reads its hash only on load).
  The ladder's own sport pills redraw the bar after a click. Before, the picker showed the sport
  last visited and sent CFB/NFL to Parlays and CBB/NBA to Prop picks.
- **Matchup grades** (`/bb-value-board/docs/nba/matchups.html`, and college's
  `/bb-value-board/docs/cbb/matchups.html` from Dec 16, 2026) is on Stats under Tonight, not a tab
  (Ryan's calls: basketball tabs option A, Matchup grades on Stats).
- **College basketball's Bracket tab (N4 part 4, Dec 31, 2026)** opens `/cbb/bracket.html` and is the one tab that comes
  and goes: `bracketOn()` shows it from the day after Selection Sunday (the Sunday on March 11 to 17) through April 30,
  New York time, with no date to update each year. On the bracket page itself it always shows.
- **College basketball's board menu differs from the NBA's in two places (second review F12, Dec 29, 2026).**
  The college board has no `#ratings` or `#picks` section, so under Value Boards its **Team ratings** link
  opens the dashboard's `/cbb/ratings.html` and its Picks tab holds only Prop Ladder. The NBA keeps
  `#ratings` and **Prop picks** (`#picks`). A link to a section goes in `boardTabs` only if that board's
  page has the section.
- **Ratings explained** is in Learn on both halves.
- **Basketball** left the bar; `/basketball/` now forwards to `/nba/` (meta refresh and
  `location.replace`, `noindex`) so old links work. The Smoke test no longer checks it.
- A value board changes view by `#hash` without a reload and its views sit under two tabs (Boards;
  Results for `#model` and `#history`), so on a board the bar is rebuilt on each hash change.
- **After a change here,** check the scheduled tasks' wording, Start here's "Where to go" list
  (grouped Stats / Value Boards by `data-when`), and the value boards' manual still name the pages
  correctly.

## Weather watch (Jan 1, 2027)

Ryan's call. A panel (`#weatherWatch`, `weather-watch.js`) under the sport buttons on the home page listing the games with wind or
rain in the forecast, each row opening its matchup:

- **Wind:** 10+ mph at the hour nearest kickoff, as the value boards count wind, strongest first, with
  gusts; 15+ mph in amber. The number is rounded first, so it agrees with the game's card.
- **Rain or snow:** a 50%+ chance in any hour from kickoff through three hours later (Ryan's cutoff),
  or 2+ mm of rain or any snow over those four hours (the value board's wet game). It shows the highest
  hourly chance, so it can be above the card's, which is the kickoff hour's.
- Shown for the picked football sport only (Ryan's call), hidden for basketball: every outdoor game from the dashboards' week files in the 7 days from the first card, bowls and playoff together.
- Six rows a column, then "Show N more". No games to come: no panel. Nothing found, or no forecast: it says so.
- **Information only:** it never feeds the model, a pick or a stake. Screen only, never printed.
- `weather-watch.js` is the same file in rhyman7/nfl, rhyman7/cfb and rhyman7.github.io: change all
  three together. `home-weather.js` makes the one forecast call for the panel and the cards.

## The Today page (`today/index.html`, Dec 22, 2026; review item N3)

Mockup approved by Ryan (Project doc `claude/plan-n3-today-page-2026-12-22.md`; tracked sides folded, own
page with a tab). It lists what to bet today across the four boards. Display only.

- **It never decides what is a bet.** Football comes from fb-value-board's
  `docs/feed/today_{nfl,cfb}.json` (`nflmodel/todayfeed.py`), written at every board build with the
  board's own Best bets card rule. `stake` above 0 is a bet; `hold` is a side tracked at no stake.
- **Basketball has no stakes.** The NBA's tracked spreads come from `docs/nba/sharp.json` (read today,
  DraftKings or FanDuel only) and always sit under "Tracked today, not picks", even if their label is
  released (decision I17: a stake needs its own dated decision). The props' status is read from
  `docs/nba/prop_picks.json`; the props themselves are not listed. College basketball shows only games and
  build time.
- **Never "Nothing to bet" on a guess.** If a football board's file can't be read, or its build is over 26
  hours old with games still to play, the page says so instead (a board stops building when its season ends). Prices over 3 hours old turn amber, as on the boards (`STALE_H`).
- **Price age on every bet (second review F13, Dec 29, 2026; Ryan approved the mockup).** Each bet in "Bets today" and
  "Coming up" ends with "Prices checked 6:53 PM · 1 h 55 min ago" (the feed's `prices` for its league), amber past
  `STALE_H` (3 hours, the boards' number). Past that, a bet whose `tier` is `price` is greyed and leads with "Check the
  price: take it only if the book still shows this price or better", as its board card does (`isStale` there); wind and
  opener bets get the amber time only. The "Bets today" heading adds "· prices N h old" while a bet still to start is
  on old prices. A game that has started shows no Kalshi ceiling, "Still a bet to" or price time. Display only: Today
  still never decides what is a bet. If the boards' threshold or wording changes, change it here too.
- **Kalshi ceiling: two numbers (second review F15, Dec 29, 2026; Ryan's OK on the wording).** A Kalshi bet's
  line reads "Kalshi: resting order up to Xc, or Yc if it fills now" (`kalshiCeil`): `post_at` is the most to pay
  on a resting order (1.75% fee) and `take_at` on an order that fills at once (7% fee), both from the feed. The
  words match the boards' `postText` (fb-value-board CONVENTIONS, "Two ceilings"); change them together. A
  feed with no `take_at` keeps "pay no more than Xc".
- **All three books on every bet (second review F25, Dec 30, 2026; Ryan approved the mockup).** Under each bet
  still to start, DraftKings, FanDuel and Kalshi each show their own line and price from the feed's `books`, with
  the card's book outlined and tagged "Card", and "No price on file" for a book with none. DraftKings and FanDuel read "Still a bet to
  −112" or "Not a bet at this price; needs +212"; Kalshi shows cents, the price after its fee and its two ceilings. Whether a price
  still qualifies is the feed's `ok`, never worked out here. "Open its card ›" goes to that board's Best bets page, not
  the game page, which can lead with a different bet. A feed with no `books` keeps the old single line of
  limits. Football only: basketball has no staked bets. Tracked rows are unchanged.
- The stake uses the football boards' Bankroll box (`localStorage` `nflvb.bankroll`, $1,000 if unset). Days
  and times are Eastern. It reads the boards again when the reader comes back after 5 minutes.
- **In the bar** it is the first Value Boards tab for every sport. No sport is marked there, the picker opens
  that sport's board, and "Value Boards ›" still opens the board, not Today.
- **After changing it,** check a day with bets, a day with none, and one with a board's file missing, at
  desktop and phone widths, and that its bets match each football board's Best bets card.

## The +EDGE name and wordmark (Nov 28, 2026)

Ryan is branding the whole project **+EDGE** (domain bought: positiveedgesports.com) and is taking
the site over to it one step at a time. Until a step says otherwise, the older notes above still
describe everything else.

- **Step 1 (this change): the name on the home page.** The home page's title and the name at the
  left of the site bar are the +EDGE wordmark, not the old name typed out. The bar is
  shared, so the small wordmark shows on every page that loads `site-bar.js`.
- **`img/edge-wordmark.svg`** is the plus and the lettering cut from Ryan's logo file (no navy
  tile), on a transparent background. Use this file wherever the name is shown; don't redraw it,
  retype it in a font or recolour it. The home page shows it 144px tall (80px on a phone), the bar
  20px tall. On the home page the wordmark and the Start here button are **centred**, with
  no sentence between them, and the button a little smaller than the standard main button (40px
  tall, 14px text; 44px tall on a phone) (Ryan's calls); the bar's wordmark stays at the left. It always carries `alt="+EDGE"`, and the bar's link is labelled "+EDGE home".
- **Name everywhere (Nov 30, 2026):** browser tab titles, the installed app's name and the manifest's name and short name are now +EDGE; the old name is gone from every repo.
- **Not changed yet** (waits for Ryan's say): the move to the new domain.
- **Step 2: the icons (Nov 28, 2026).** Browser tabs show **+E** (the plus and the first E on the
  logo's navy tile): `favicon.ico` (16, 32, 48px) and `favicon-192.png`, drawn from
  `img/edge-icon.svg`. The phone home screen shows the **full +EDGE tile** (Ryan's call):
  `apple-touch-icon.png` from `img/edge-app-icon-square.svg` (square, no transparent corners, since
  an iPhone rounds them itself); the manifest's `icon-192.png` and `icon-512.png` from
  `img/edge-app-icon.svg` (Ryan's logo file as he supplied it) and `icon-maskable-512.png` from
  `img/edge-app-icon-maskable.svg` (wordmark shrunk to sit inside Android's round crop). The
  manifest no longer lists `favicon-192.png`. The same `favicon.ico`, `favicon-192.png` and
  `apple-touch-icon.png` are in rhyman7/nfl, rhyman7/cfb and rhyman7/fb-value-board: change all
  four together. Prop Ladder and the basketball repos have no icon files; their pages fall back to
  this repo's `/favicon.ico`. `img/rh-monogram.svg` is retired and nothing uses it. This replaces
  the notes above about the RH monogram and the icons rendered from it.
- **Step 3: no bar on the home page (Nov 28, 2026).** Ryan's call: the menu's sections
  (Matchups, Value Boards, Picks, Results) open football pages, which misleads a new visitor now
  that the site also covers basketball and will cover baseball. `index.html` loads the script as
  `<script src="/site-bar.js" data-shell="2" data-bar="off"></script>`; with `data-bar="off"` the
  script builds no bar but still adds `site.css`, the app tags, the glossary, the footer links and
  Back to top. **Only the home page** has this so far; every other page keeps the bar. Until the
  links are rebuilt lower on the home page (Ryan's next steps), the home page has no link to
  Basketball or to the menu's other pages beyond its four cards and Start here, and in the
  installed app it has no Reload button.
- **Step 4: the four sport buttons (Nov 28, 2026).** Under Start here the home page has one row
  of four buttons (`nav.home-sports`): **NFL, CFB, NBA,
  CBB**, each opening that sport's matchups home (`/nfl/index.html`, `/cfb/index.html`,
  `/nba/index.html`, `/cbb/index.html`). A new sport (baseball is planned) is added here. On a phone the row is a
  slide menu (Ryan's call): the buttons keep one size (104px), the row swipes sideways edge to
  edge and the next button peeks in from the right; it never wraps to a second line.
- **Step 5: two cards removed (Nov 28, 2026).** Ryan's call: "See this week's games" and "See
  what the model would bet" are gone from the home page. Two cards remain, "Check a bet before
  you place it" and "See how it has done". The matchups pages are reached from the sport buttons;
  the home page has no direct link to the value boards until Ryan says where it goes.
- **Step 6: the last two cards and the "This week" tiles removed (Nov 28, 2026).** Ryan's call.
  The home page is now the wordmark, Start here, the four sport buttons and the small print. The
  tiles' script and the two Recommended data files it loaded are gone from the page. This
  replaces the notes above about task cards and "This week" tiles. Until Ryan adds them back
  lower on the page, the home page has no link to Prop Ladder, Parlays, the Picks record, the
  Weekly Review or the value boards.
- **The home page's small print is centred (Nov 28, 2026).** Ryan's call: the disclaimer and the
  Status and What's live footer links are centred on the home page, at every width. The footer
  comes from `site-bar.js`; the home page centres it with its own `#wgb-foot` rule, so other
  pages' footers stay on the left.
- **The Start here button is removed from the home page (Nov 28, 2026).** Ryan's call. The home
  page is the wordmark, the four sport buttons and the centred small print. Start here
  (`/start/`) still exists and is still first under Learn in the menu on every other page; the
  home page no longer links to it.
- **"Today's bets" button (second review F25, Dec 30, 2026; Ryan approved the mockup).** `a.home-today`, between the
  one-line sentence and the sport buttons, opens `/today/`, so the bets are one tap from the app's icon. It carries no count: Today
  is the one page that decides when it can say there is nothing to bet.
- **Step 7: the home page in the +EDGE look (Nov 29, 2026).** Ryan approved the home page mockup
  ("+EDGE home page mockup" artifact; copy at `redesign/home-mockup.html` in the project files).
  `index.html` loads the bar script with `data-look="edge"` as well as `data-bar="off"`. The page
  is, top to bottom: the wordmark (104px tall, 64px on a phone), one line ("Every game's matchup
  stats, and what our model thinks each line is worth."), the sport buttons, the games strip and
  the centred small print (the four "Find your way" cards were removed Dec 12, 2026, Ryan's call). This replaces the notes above where they differ.
  - **Sport buttons** now read **NFL, College football, NBA, College basketball** (the mockup's
    wording) and keep the phone slide row. A tap picks the sport for the games strip and the
    Matchups card; a tap on the sport already picked opens its matchups home. The pick is kept in
    `localStorage` key `edge-home-sport` (wrapped in try/catch; NFL when empty).
  - **The games strip** (`#home-strip`, Ryan's call Dec 12, 2026) shows the picked sport's **next four
    games**, then a **More card** (`a.home-more`: how many more games, "More ›") that opens that
    sport's matchups page (`/nfl/`, `/cfb/`, `/nba/`, `/cbb/`). Football ("NFL, this week") takes the
    rest of the current week: games with the first upcoming game's `week` and within 7 days of it
    (the board's slate can hold next week too; the 7 days keep college bowl weeks short), with the
    weekday on each card when they span days. Basketball ("NBA, today") takes the first day that
    has games. A game counts as upcoming for 4 hours after it starts. On a computer the four cards
    and the More card fill one row; on a phone they stack one above another, the More card last as one
    short row (Ryan's call, Dec 12, 2026). The heading has no link of its
    own; the More card is the way to the full list.
    Football reads the value board's `/fb-value-board/docs/data.json` (NFL) or `docs/cfb/data.json`
    (CFB, fetched only when picked): market spread and total, the board's line (`proj.margin`) and
    win chance (`win.adj`), team colours from `meta.colors`. The spread and total shown are then
    replaced by ESPN's current line from its scoreboard (`liveLines`, Dec 12, 2026, Ryan's OK), the
    same source the matchup dashboards use, so the home page and the matchups page agree; a game ESPN
    has no odds for, or an ESPN failure, keeps the board's line. NFL games are matched by team
    abbreviation (LA→LAR, WAS→WSH), college games by ESPN id from the board's feed. Basketball reads
    `/bb-value-board/docs/feed/{nba,cbb}.json` and shows the market line only (the feed's
    `win_prob` is not shown until the board's numbers are). Nothing is worked out on the page
    beyond flipping a spread for the other side. Each card opens that game's matchup page. If a
    file can't be read, the strip says so and links the sport's matchups home.
  - **Kickoff forecast on the football cards (Jan 1, 2027, Ryan's call).** A line under the total: "52°, 10%
    rain, 10 mph wind", or "Indoors". `home-weather.js` adds it after the cards are drawn, for the four
    games shown, from Open-Meteo, by the same rules as `/nfl/weather.js` and `/cfb/weather.js` (change
    all three together, or the home page and the matchup cards disagree). The location and the indoor
    flag come from the dashboards' `data/weeks/<N>.json`, never from ESPN, which lists SoFi Stadium as
    outdoors. The forecast is left off once a game starts; a failed lookup leaves the line out. Bump
    the script's `?v=` in `index.html` when it changes.
  - Team colours on navy follow DESIGN.md: a near-black primary uses its secondary colour in bars.
  - **Win-chance bar colours (Jan 1, 2027, Ryan's call).** When the two teams' bar colours are nearly the
    same (RGB distance under 60: Oklahoma and Wisconsin), the home side takes its other colour, or grey
    (`homeBar()`). The matchup cards use 90; here Iowa yellow and Notre Dame gold (80) stay as they are.

- **Step 8: basketball home in the +EDGE look (Nov 30, 2026).** Ryan approved the basketball
  mockup ("Basketball, in the +EDGE look" artifact; copy at `redesign/basketball/mockup.html` in
  the project files). `basketball/index.html` loads the bar script with `data-look="edge"`. On
  screen in that look, above the four task cards, tiles (`#bb-tiles`) show tonight's NBA and
  college game counts (with how many have a market line), the next tip, and the King of the Court
  favourite when `/bb-value-board/docs/nba/kotc.json` is for tonight. Below the cards, "What the
  board is watching" (`#bb-watch`) lists the three NBA games where the board's line (`margin`) is
  furthest from the market (`mkt_spread`), each linking to its matchup page, labelled as a
  question, not a bet. "Tonight" is the first feed date with a game less than 4 hours past tip.
  Both are hidden in print and when their files can't be read. This replaces "No tiles" above.
