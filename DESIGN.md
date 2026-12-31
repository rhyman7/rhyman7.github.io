# Design guide: +EDGE

What a page on this site looks like. One guide for every repo that serves a page on
rhyman7.github.io (this hub, rhyman7/nfl, rhyman7/cfb, rhyman7/fb-value-board, rhyman7/prop-ladder
and the basketball repos). The styles are in `/site.css`, which `site-bar.js` adds to every page;
`/design/` shows every piece. Agreed with Ryan on Nov 28, 2026 (review and plan: Project docs
`claude/design-review-whole-site-2026-11-28.md`, `claude/plan-one-page-frame-2026-11-28.md`;
mockups: Design canvas "One page frame mockup"). The +EDGE look (navy and green, the stat pieces) was
added on Nov 29, 2026 from the mockup Ryan approved that day; see "The +EDGE look" below.

The aim: a first-time visitor should never have to work out where they are, what a page is for,
or what to do next.

## The six rules

1. **One frame.** Content starts on the same line as the site bar and is the same width on every
   page: `<main class="wgb-page">` (1280px wide, 22px sides; 16px on a phone). Long text and
   explainers sit in the reading width inside it (`wgb-read`, 760px). Nothing is centred, except the home page's
   wordmark and button (Ryan's call, Nov 28, 2026).
2. **One title block,** first thing on every page (`wgb-title`):
   - a small section label naming the half of the site and the sport, as the site bar files the page
     (`wgb-eyebrow`: "Stats · NFL", "Value Boards · NBA", "Results · CFB", "Learn · CBB", "Picks");
   - the page title (`wgb-h1`, 48px, 28px on a phone), in sentence case, never all capitals, and
     naming the page, not just the week ("NFL value board, Week 12", not "Week 12");
   - one plain sentence saying what the page is for (`wgb-lede`);
   - no "New here?" link to another page: the bar's Learn tab holds the explainers (Dec 12-16, 2026,
     two-part redesign). The `wgb-how` spot holds a jump to the page's own help ("How to read this
     page ↓", Parlays, the Prop Ladder, Matchup grades) or a related page ("Matchup grades for
     tonight ›" on NBA Tonight and matchup pages), or nothing.
3. **No header rows of a page's own.** The bar is the only header. A week picker, a search box
   and filters go in the controls row under the title (`wgb-controls`).
4. **Summary first.** A page with a lot on it opens with up to four number tiles (`wgb-tiles`) and
   one sentence. Long explanations go behind a "Read more" link or a Details button, not above
   the content.
5. **No text under 13px.** Body text is 15px. Small labels are 13px in the lighter grey
   (`--wgb-dim`, #9da2ab). The darker grey #6b717c is not used for text: it is too faint to read.
6. **Three controls, one corner radius (6px).**
   - a **switch** to pick one of a few (`wgb-seg`): College / NFL, Week 12 / Week 13;
   - **tabs** to change the view on a page (`wgb-tabs`);
   - a **button** to do something (`wgb-btn`; `wgb-btn-primary` for the one main action on a page).
   Text boxes and lists use `wgb-input`. Everything a finger taps is at least 44px tall on a
   phone, 40px on a desktop.

## Long pages

- Every page gets a "Back to top" button from `site-bar.js` once the reader has scrolled a screen
  and a half.
- On a computer, a page's one controls row (or a long table's filter row) stays in view while the
  page scrolls, unless the row is tall.
- No label or note under 13px on screen; numbers in dense tables may be 12 to 12.5px. On a phone,
  buttons and controls are 44px tall; names inside table rows are not padded out.

## The name

The site's name is shown as the +EDGE wordmark, `img/edge-wordmark.svg` (Ryan's logo file, Nov 28,
2026): large and centred as the home page's title, 20px tall at the left of the bar on every page. Never
retyped in a font, redrawn or recoloured. The rest of the move to +EDGE is step by step; see
CONVENTIONS.md.

## Words

- **Keep the site's own terms** (Model chance, Fair odds, EV per $1, Rung, Anchor, Typical, Floor).
  Ryan's call, Nov 28, 2026. "Model chance" replaced "True prob" (Prop Ladder Dec 16, review item A6; the
  football boards Dec 19, review item B16); `/start/` keeps `#true-probability` as a pointer. `/start/` defines
  them and `glossary.js` marks them.
- Sentence case for titles, headings, menu items and buttons ("Weekly edges", "Team ratings").
- Browser tab titles: "Page · +EDGE".
- A page's one sentence is written for someone who has never seen the site.

## Colours

Until a page moves to the +EDGE look (below), it keeps the dashboards' graphite palette, as `--wgb-*` variables in `site.css`: background #131416, bar
#0e0f11, panel #1b1d21, hairline #24272c, border #353a42, text #f2f1ee, lighter grey #9da2ab,
green #5fd38d (good news only). Print views and PDFs stay black on white.

## Team blocks

A team's block uses its primary colour behind and its **secondary colour for the letters, never
black** (`wgb-chip`, with `--tc` and `--tc-on` set on the element). **Exceptions (Ryan's call,
Nov 28, 2026):** where the secondary colour cannot be read on the primary (under 3 to 1), the team
takes the lighter or darker of its own colours instead, or swaps the pair. Known so far:

| Team | Block | Letters |
|---|---|---|
| Pittsburgh Steelers | black #101820 | gold #FFB612 (pair swapped) |
| Kansas City Chiefs | red #E31837 | white |
| Buffalo Bills | blue #00338D | white |
| Chicago Bears | orange #C83803 | white |
| Wake Forest | black | gold (pair swapped) |

Each dashboard keeps its own full list beside its team colours. Add a team when its pair measures
under 3 to 1.

## The menu

**Two halves (Ryan's call, Dec 12, 2026; mockup "Two-part site mockup").** Every page is in one of
them, so nobody has to guess where something lives:

- **Stats**: matchups, past and upcoming games, EPA, Weekly edges, Learn.
- **Value Boards**: Today (every sport on one page), the boards, Picks, Results, Learn.

The bar's first row: the +EDGE wordmark (opens This week, or Tonight, for the sport), the sport
picker **CFB · NFL · CBB · NBA** right beside it, and on the right **Value Boards ›** (on the Value
Boards side, **‹ Stats**). The second row is the half's tabs; a third row lists a tab's pages where
it has several. The sport and half are remembered, so switching halves keeps the sport. On a phone
the sport picker gets its own full-width row, the tab rows slide sideways, and the menu button opens
one sport switch with that sport's Stats and Value Boards pages.

| Half | Tab (football) | Tab (basketball) | Pages |
|---|---|---|---|
| Stats | This week | Tonight | Game list, matchup pages, box scores, print packets; NBA Matchup grades |
| Stats | EPA | Team ratings | |
| Stats | | Bracket (college, March and April) | The NCAA tournament bracket |
| Stats | Weekly edges | Compare | |
| Stats | Learn | Learn | Start here, How to read, EPA explained, Ratings explained |
| Value Boards | Today | Today | One page for all four sports; no sport is marked in the picker |
| Value Boards | Boards | Boards | Football: Games, Best bets, Model leans, Players, Props, Team ratings. Basketball: Games, Players, Team ratings |
| Value Boards | Picks | Picks | Football: Parlays, Prop Ladder. NBA: Prop picks, Prop Ladder. College basketball: Prop Ladder only (its board has no prop picks) |
| Value Boards | Results | Results | Football: Picks record, Weekly Review, Model record, Past weeks. Basketball: Model record, Past nights |
| Value Boards | Learn | Learn | Start here, Manual, Ratings explained (football) |
| Footer | | | Status, What's live (basketball's list on NBA and CBB pages, football's elsewhere) |

## Using it on a page

```html
<script src="/site-bar.js" data-shell="2"></script>
<main class="wgb-page">
  <div class="wgb-title">
    <div>
      <div class="wgb-eyebrow">Stats · NFL</div>
      <h1 class="wgb-h1">NFL matchups, Week 12</h1>
      <p class="wgb-lede">16 games. Pick a game to see both teams' stats, injuries and the betting line.</p>
    </div>
  </div>
  <div class="wgb-controls"> … </div>
  …
</main>
```

- `site-bar.js` adds `/site.css` itself; a page needs no link of its own.
- Every rule in `site.css` is under a `wgb-` class, so adopting the classes is what changes a
  page. A page moves over in its own pull request, with before and after screenshots at desktop
  and phone widths.
- A page's own stylesheet keeps only what is particular to that page (a table's columns, a chart).
  If two pages need the same thing, it belongs in `site.css`.

## Changing it

- Change `site.css`, bump the `?v=` on its address in `site-bar.js`, and check `/design/` at
  desktop and phone widths. A change here reaches every page that has adopted the classes.
- If a rule changes, change this file in the same pull request.
- After changing a `--wgb-*` value in `site.css`, run `python scripts/tokens.py` and commit
  `design/tokens.json` in the same pull request (the Smoke test fails until you do).

## The phone app (Nov 30, 2026)

Ryan is building +EDGE as a native app (rhyman7/gridiron-app, Expo), every screen native. The app
can't load `site.css`, so it takes the site's values from `design/tokens.json`
(https://rhyman7.github.io/design/tokens.json), which `scripts/tokens.py` writes from `site.css`, and
its team colours from the NFL dashboard's `teamcolors.js`. Its `npm run sync-theme` turns both into
the app's theme; no colour is typed into an app screen. So `site.css` stays the one source: change a
value there and the app follows at its next sync. Every rule in this file applies to the app's
screens too; the app's own additions (layout on a phone, Expo details) are in its CONVENTIONS.md.

## The +EDGE look (Nov 29, 2026)

The site is moving from graphite grey to the logo's own colours, page by page, with a small set of
stat pieces taken from the hofapp.com screens Ryan pointed to (mockup approved Nov 29, 2026: Claude
artifact "+EDGE look and feel"). The six rules above still hold.

**How a page moves.** Add `data-look="edge"` to its bar script:
`<script src="/site-bar.js" data-shell="2" data-look="edge"></script>`. The script puts the class
`edge-look` on `<html>`; site.css then redefines the `--wgb-*` colours as navy and green and restyles
the existing pieces, and the bar turns navy to match. A page without the attribute is unchanged, so
pages move one pull request at a time, each with before and after screenshots at desktop and phone
widths. The page's own stylesheet should take its colours from the `--wgb-*` variables, not literals.

**Colours (from the logo).**

| Role | Colour | Variable |
|---|---|---|
| Page | #0a0f1e | `--wgb-bg` |
| Bar | #080c19 | `--wgb-bar` |
| Card | #111830 | `--wgb-panel` |
| Control, raised | #1a2340 | `--wgb-raised` |
| Line, border | #28324f | `--wgb-border` |
| Text | #f4f5f7 | `--wgb-text` |
| Label | #9ba3b8 | `--wgb-dim` |
| Green (the logo's plus): good news, selected, the one main button | #81f393 | `--wgb-good`, `--wgb-accent` |
| Red: bad news | #ff6b6b | `--wgb-neg` |

**Rank colours.** One scale for every ranked stat in every sport: 1st to 6th green, 7th to 12th light
green, 13th to 20th grey, 21st to 26th amber, 27th and below red (`--wgb-r1` to `--wgb-r5`).
`<span class="wgb-rank" data-rank="12">12th</span>` colours itself. For a pool that isn't 32 teams,
or where a high rank is good for the reader (a defense seen from a player's card: "21st vs RBs" is a
good matchup), set `--rc` yourself.

**Type.** Archivo for text; Archivo Narrow (`--wgb-narrow`) for team names, scores and big numbers.
Numbers use tabular figures. Sizes stay 13, 15, 18, 24, 32 and 48.

**Shape.** Cards have 16px corners; text boxes 10px; switches, buttons and chips are pills; team
blocks 12px. (Under the +EDGE look this replaces rule 6's single 6px radius.)

**Stat pieces** (all in site.css; `/design/` shows each one):

| Piece | Class | Use |
|---|---|---|
| Rank badge | `wgb-rank` | Next to every ranked number |
| Jump chips | `wgb-jump` | Sticky row of section links at the top of a long page |
| Section card | `wgb-panel`, `wgb-panel-h` | One block of a page, heading with a note on the right |
| Offense vs defense | `wgb-ovd` | Value and rank each side, the stat in the middle, bars under; the better-ranked side lights up |
| +EDGE price | `wgb-pair`, `wgb-price`, `wgb-prob`, `wgb-kv` | One side of one market: Model chance with a bar, Fair odds, market price, EV per $1 |
| Game card | `wgb-game` | Two team rows with market boxes, a +EDGE strip (win chance split, model line), a footer |
| Player initials | `wgb-av` | A player, in team colour |
| More headers | `wgb-more` | Extra sections closed until tapped, so a page shows the main things first |

**What stays out.** No league or team logos and no player headshots (team colour blocks and initials
instead). No sportsbook names, sportsbook ads or buttons that send people to bet. Market prices are
labelled "Market". The site's words stay: Model chance, Fair odds, EV per $1.

**Order the pages move** (Nov 29, 2026 plan): home, NFL and college matchups and game pages, value
boards, EPA / Weekly edges, Picks, Results, basketball, Learn. Each gets a desktop and phone
mockup Ryan approves before its pull request.
