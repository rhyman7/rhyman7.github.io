# Design guide: Weekly Gridiron Board

What a page on this site looks like. One guide for every repo that serves a page on
rhyman7.github.io (this hub, rhyman7/nfl, rhyman7/cfb, rhyman7/fb-value-board, rhyman7/prop-ladder
and the basketball repos). The styles are in `/site.css`, which `site-bar.js` adds to every page;
`/design/` shows every piece. Agreed with Ryan on Nov 28, 2026 (review and plan: Project docs
`claude/design-review-whole-site-2026-11-28.md`, `claude/plan-one-page-frame-2026-11-28.md`;
mockups: Design canvas "One page frame mockup").

The aim: a first-time visitor should never have to work out where they are, what a page is for,
or what to do next.

## The six rules

1. **One frame.** Content starts on the same line as the site bar and is the same width on every
   page: `<main class="wgb-page">` (1280px wide, 22px sides; 16px on a phone). Long text and
   explainers sit in the reading width inside it (`wgb-read`, 760px). Nothing is centred, except the home page's
   wordmark, sentence and button (Ryan's call, Nov 28, 2026).
2. **One title block,** first thing on every page (`wgb-title`):
   - a small section label saying where you are (`wgb-eyebrow`: "Matchups · NFL");
   - the page title (`wgb-h1`, 48px, 28px on a phone), in sentence case, never all capitals, and
     naming the page, not just the week ("NFL value board, Week 12", not "Week 12");
   - one plain sentence saying what the page is for (`wgb-lede`);
   - a "New here? How to read this page" link (`wgb-how`) to the page's explainer.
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

- **Keep the site's own terms** (True prob, Fair odds, EV per $1, Rung, Anchor, Typical, Floor).
  Ryan's call, Nov 28, 2026. `/start/` defines them and `glossary.js` marks them.
- Sentence case for titles, headings, menu items and buttons ("Weekly edges", "Team ratings").
- Browser tab titles: "Page · Weekly Gridiron Board".
- A page's one sentence is written for someone who has never seen the site.

## Colours

The dashboards' graphite palette, as `--wgb-*` variables in `site.css`: background #131416, bar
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

Sections, the same on every page: **Matchups, Value Boards, Picks, Results, Learn**, with
Basketball as a side link (Ryan's call, Nov 28, 2026; it replaced Matchups, Value Boards, Tools,
Record, Help). On a phone each section opens to one College / NFL switch and that league's pages.

| Section | Pages |
|---|---|
| Matchups (College / NFL) | This week, EPA, Weekly edges, Compare |
| Value Boards (College / NFL) | Games, Best bets, Model leans, Players, Props, Team ratings |
| Picks | Recommended, Parlays, Prop Ladder |
| Results | Weekly Review, Model record, Past weeks |
| Learn | Start here, How to read matchups, EPA explained, Ratings explained, Manual |
| Footer | Status, What's live |

## Using it on a page

```html
<script src="/site-bar.js" data-shell="2"></script>
<main class="wgb-page">
  <div class="wgb-title">
    <div>
      <div class="wgb-eyebrow">Matchups · NFL</div>
      <h1 class="wgb-h1">NFL matchups, Week 12</h1>
      <p class="wgb-lede">16 games. Pick a game to see both teams' stats, injuries and the betting line.</p>
    </div>
    <a class="wgb-how" href="how-to-read.html">New here? How to read this page</a>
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
