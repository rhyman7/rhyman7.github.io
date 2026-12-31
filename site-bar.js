/* +EDGE site bar: one strip across the top of every page
   (the hub, both matchup dashboards, both value boards, Parlays, the Weekly Review, Recommended, the
   manual, Prop Ladder and the basketball pages).
   Each page loads it with <script src="/site-bar.js"></script> as the first thing in <body>.
   It writes its own markup and styles, so a change here reaches every page at once.
   If it fails to load (a page opened from disk or a local server), the page is unchanged. */
(function () {
  "use strict";
  if (document.getElementById("wgb-bar")) return;
  var SELF = document.currentScript;

  /* ---- The +EDGE look (Nov 29, 2026). A page opts in with data-look="edge" on this script tag.
     The page then gets the class "edge-look" on <html> (site.css turns its pieces navy and green)
     and the one-site bar below swaps its graphite colours for the logo's navy (EDGE_LOOK). A page
     without the attribute is unchanged. Rules: DESIGN.md, "The +EDGE look". */
  var EDGE = !!(SELF && SELF.getAttribute("data-look") === "edge");
  if (EDGE) document.documentElement.classList.add("edge-look");
  var EDGE_LOOK = [["#0e0f11", "#080c19"], ["#131416", "#0a0f1e"], ["#353a42", "#28324f"], ["#24272c", "#1f2945"], ["#1b1d21", "#111830"],
                   ["#9da2ab", "#9ba3b8"], ["#6b717c", "#9ba3b8"], ["#f2f1ee", "#f4f5f7"]];
  function look(css) {
    if (!EDGE) return css;
    EDGE_LOOK.forEach(function (p) { css = css.split(p[0]).join(p[1]); });
    return css + "#wgb-bar .wgb-row > a[aria-current]{border-bottom-color:#81f393}" +
      "#wgb-bar .wgb-switch a[aria-current],#wgb-bar .wgb-dsw button[aria-pressed=true]{background:#81f393;color:#0a0f1e}";
  }

  /* Glossary hints (glossary.js): terms in headings and column headers get a dotted underline and
     show their Start here definition on hover or tap. Set to false to switch it off everywhere. */
  var GLOSSARY = true;
  if (GLOSSARY) {
    var gs = document.createElement("script");
    gs.src = "/glossary.js";
    gs.defer = true;
    document.head.appendChild(gs);
  }


  /* ---- The shared page styles (Nov 28, 2026). site.css holds the page frame, the title block and
     the controls that every page is moving to (rules: DESIGN.md; sample: /design/). Every rule in it
     sits under a wgb- class, so a page that has not adopted them is unchanged. Bump the ?v= when the
     file changes so no one is served an old copy. */
  if (!document.getElementById("wgb-site-css") && !document.querySelector('link[href^="/site.css"]')) {
    var sc = document.createElement("link");
    sc.id = "wgb-site-css"; sc.rel = "stylesheet"; sc.href = "/site.css?v=20261129";
    document.head.appendChild(sc);
  }

  /* ---- The site as an installed phone app (Nov 26, 2026). manifest.webmanifest at the site's root
     makes the whole of rhyman7.github.io installable as one full-screen app. Every page that loads
     this script gets the manifest link, the bar color and the iPhone tags from here, so a page
     needs nothing of its own. An installed app has no browser buttons, so when the page is running
     as one (display-mode standalone, or iPhone's navigator.standalone) the bar gains a Back arrow
     and a Reload button. In an ordinary browser tab neither is added and the bar is unchanged. */
  (function () {
    var head = document.head;
    function tag(name, attrs, sel) {
      if (head.querySelector(sel)) return;
      var e = document.createElement(name);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      head.appendChild(e);
    }
    tag("link", { rel: "manifest", href: "/manifest.webmanifest" }, 'link[rel="manifest"]');
    tag("meta", { name: "theme-color", content: EDGE ? "#080c19" : "#0e0f11" }, 'meta[name="theme-color"]');
    tag("meta", { name: "mobile-web-app-capable", content: "yes" }, 'meta[name="mobile-web-app-capable"]');
    tag("meta", { name: "apple-mobile-web-app-capable", content: "yes" }, 'meta[name="apple-mobile-web-app-capable"]');
    tag("meta", { name: "apple-mobile-web-app-status-bar-style", content: "black" }, 'meta[name="apple-mobile-web-app-status-bar-style"]');
    tag("meta", { name: "apple-mobile-web-app-title", content: "+EDGE" }, 'meta[name="apple-mobile-web-app-title"]');
  })();
  var IN_APP = false;
  try { IN_APP = navigator.standalone === true || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches); } catch (e) {}
  var APP_CSS =
    "#wgb-bar .wgb-app{flex:none;display:flex;align-items:center;justify-content:center;width:44px;min-height:44px;padding:0;background:transparent;" +
    "border:0;color:#f2f1ee;cursor:pointer}#wgb-bar .wgb-app:focus-visible{outline:2px solid #f2f1ee;outline-offset:-2px}" +
    "#wgb-bar .wgb-app.wgb-back{margin-left:-12px}#wgb-bar .wgb-app.wgb-reload{margin-left:auto}#wgb-bar .wgb-app.wgb-reload + .wgb-menu-btn{margin-left:0}";
  function appButton(kind) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "wgb-app wgb-" + kind;
    b.setAttribute("aria-label", kind === "back" ? "Back" : "Reload this page");
    b.innerHTML = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      (kind === "back" ? '<path d="M15 5l-7 7 7 7"></path>' : '<path d="M20 11a8 8 0 1 0-2.3 6.3"></path><path d="M20 4v7h-7"></path>') + "</svg>";
    b.addEventListener("click", function () {
      if (kind === "reload") { location.reload(); return; }
      if (history.length > 1) history.back(); else location.href = "/";
    });
    return b;
  }
  function onBasketball(path) { return /^\/(basketball|nba|cbb|bb-value-board)\//.test(path); }

  /* ---- The two-part bar (Dec 12, 2026; Ryan's plan "Stats | Value Boards", mockup "Two-part site
     mockup"). A page opts in with <script src="/site-bar.js" data-shell="2"></script> (every page on
     the site does). The site is two halves:
       Stats         matchups, past and upcoming games, EPA, Weekly edges (basketball: Tonight,
                     Team ratings, Compare, and college's Bracket in March and April), Learn;
       Value Boards  Today (one page for every sport), the boards, Picks, Results, Learn.
     Row one: the +EDGE wordmark (opens This week for the sport), the sport picker CFB · NFL · CBB · NBA,
     and on the right "Value Boards ›" (or "‹ Stats" on the Value Boards side). Row two: the tabs of the
     half you are in. Row three, only where a tab holds several pages (Learn, and every Value Boards
     tab): that tab's pages. The sport and half are remembered (localStorage edge-sport, edge-half),
     so switching halves keeps the sport and the pages that serve every sport (Parlays, Prop Ladder,
     the Weekly Review, Start here) open on the sport last picked. SPORTS and the two tab lists below
     are the whole site map: a page added, renamed or moved is changed here and nowhere else.
     Rules: DESIGN.md, "The menu"; CONVENTIONS.md, "The two-part bar". */
  var ORDER = ["cfb", "nfl", "cbb", "nba"];
  var SPORTS = {
    cfb: { name: "CFB", stats: "/cfb/", board: "/fb-value-board/docs/cfb/", football: true },
    nfl: { name: "NFL", stats: "/nfl/", board: "/fb-value-board/docs/", football: true },
    cbb: { name: "CBB", stats: "/cbb/", board: "/bb-value-board/docs/cbb/" },
    nba: { name: "NBA", stats: "/nba/", board: "/bb-value-board/docs/nba/" }
  };
  /* Each tab: [key, name, pages]; a page is [name, address]. The tab opens its first page. */
  function statsTabs(sp) {
    var s = SPORTS[sp], b = s.stats;
    if (s.football) return [
      ["week", "This week", [["This week", b + "index.html"]]],
      ["epa", "EPA", [["EPA", b + "epa.html"]]],
      ["edges", "Weekly edges", [["Weekly edges", b + "edges.html"]]],
      ["learn", "Learn", [["Start here", "/start/"], ["How to read matchups", b + "how-to-read.html"], ["EPA explained", b + "epa-explained.html"], ["Ratings explained", b + "ratings.html"]]]];
    return [["week", "Tonight", [["Tonight", b + "index.html"]]]].concat(
      sp === "cbb" && bracketOn() ? [["bracket", "Bracket", [["Bracket", b + "bracket.html"]]]] : [], [
      ["ratings", "Team ratings", [["Team ratings", b + "ratings.html"]]],
      ["compare", "Compare", [["Compare", b + "compare.html"]]],
      ["learn", "Learn", [["Start here", "/start/"], ["How to read", b + "how-to-read.html"]]]]);
  }
  /* College basketball's Bracket tab shows from the day after Selection Sunday (the Sunday that falls on March 11
     to 17) through April 30, New York time, and always on the bracket page itself. No date to update each year.
     N4 part 4, Dec 31, 2026. */
  function bracketOn(now) {
    if (location.pathname === "/cbb/bracket.html") return true;
    var d;
    try { d = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(now || new Date()).split("-").map(Number); } catch (e) { return false; }
    var sun = 11 + (7 - new Date(Date.UTC(d[0], 2, 11)).getUTCDay()) % 7;
    return (d[1] === 3 && d[2] > sun) || d[1] === 4;
  }
  function boardTabs(sp) {
    var s = SPORTS[sp], b = s.board;
    if (s.football) return [
      ["today", "Today", [["Today", "/today/"]]],
      ["boards", "Boards", [["Games", b + "#games"], ["Best bets", b + "#bestbets"], ["Model leans", b + "#leans"], ["Players", b + "#players"], ["Props", b + "#props"], ["Team ratings", b + "#ratings"]]],
      ["picks", "Picks", [["Parlays", "/fb-value-board/docs/parlays.html"], ["Prop Ladder", "/prop-ladder/"]]],
      ["results", "Results", [["Picks record", "/fb-value-board/docs/recommended/"], ["Weekly Review", "/fb-value-board/review/"], ["Model record", b + "#model"], ["Past weeks", b + "#history"]]],
      ["learn", "Learn", [["Start here", "/start/"], ["Manual", "/fb-value-board/docs/manual/"], ["Ratings explained", s.stats + "ratings.html"]]]];
    // Second review F12 (Dec 29, 2026): the college basketball board has no #ratings or #picks section (those are
    // NBA only), so its Team ratings link goes to the dashboard's ratings page and it has no Prop picks entry.
    var nba = sp === "nba";
    return [
      ["today", "Today", [["Today", "/today/"]]],
      ["boards", "Boards", [["Games", b], ["Players", b + "players.html"], ["Team ratings", nba ? b + "#ratings" : s.stats + "ratings.html"]]],
      ["picks", "Picks", (nba ? [["Prop picks", b + "#picks"]] : []).concat([["Prop Ladder", "/prop-ladder/"]])],
      ["results", "Results", [["Model record", b + "#model"], ["Past nights", b + "archive.html"]]],
      ["learn", "Learn", [["Start here", "/start/"]]]];
  }
  /* Small print under every page and the phone menu. What's live opens the list for the sport the bar marks on this
     page: basketball's on an NBA or college basketball page, football's everywhere else, including the pages that
     mark no sport (the home page, Today). Second review F47, Dec 29, 2026: it was football's on every page. */
  function footLinks(here, barOff) {
    var bb = here && SPORTS[here.sport] && !SPORTS[here.sport].football && !here.all && !barOff;
    return [["Status", "/status/"], ["What's live", (bb ? "/bb-value-board" : "/fb-value-board") + "/docs/whats-live/"]];
  }
  var HASH_HOOKED = false, ON_HASH = null, ON_LADDER = null;
  /* The Prop Ladder's ladder views (not plays.html or Results) name their sport in the hash (#sport=NFL ...).
     The bar follows that sport and its picker keeps you on the ladder (review item B18, Dec 19, 2026). */
  var PL_SPORT = { cfb: "CFB", nfl: "NFL", cbb: "NCAAB", nba: "NBA" };
  function onLadder() { var p = location.pathname; return p.indexOf("/prop-ladder/") === 0 && /\/(index\.html)?$/.test(p); }   // the ladder views (/, fixed/, wide/, pinnacle/), not plays.html or results.html
  function ladderSport() {
    var m = /(?:^#|&)sport=([^&]*)/.exec(location.hash || ""), v = m ? decodeURIComponent(m[1]) : "";
    for (var k in PL_SPORT) if (PL_SPORT[k] === v) return k;
    return null;
  }

  /* Where this page sits: { half, sport, tab, board } (board: a value board, whose views change by #hash). */
  function locate() {
    var p = location.pathname, h = location.hash || "", memSport = null, memHalf = null;
    try { memSport = localStorage.getItem("edge-sport"); memHalf = localStorage.getItem("edge-half"); } catch (e) {}
    if (!SPORTS[memSport]) { var old = null; try { old = localStorage.getItem("wgb-league"); } catch (e) {} memSport = old === "cfb" ? "cfb" : "nfl"; }
    function at(x) { return p.indexOf(x) === 0; }
    var r = { half: null, sport: null, tab: null, board: false, mem: memSport };
    var file = p.replace(/^.*\//, "") || "index.html";
    if (at("/bb-value-board/docs/nba/matchups.html")) { r.half = "stats"; r.sport = "nba"; r.tab = "week"; }   // Matchup grades sits on Stats (Ryan's call, Dec 12, 2026)
    else if (at("/bb-value-board/docs/cbb/matchups.html")) { r.half = "stats"; r.sport = "cbb"; r.tab = "week"; }   // college Matchup grades, the same (Dec 16, 2026)
    else ORDER.forEach(function (sp) {
      if (r.half || !at(SPORTS[sp].stats)) return;
      r.half = "stats"; r.sport = sp;
      if (SPORTS[sp].football) r.tab = file === "epa.html" ? "epa" : file === "edges.html" ? "edges" : /^(how-to-read|epa-explained|ratings)\.html$/.test(file) ? "learn" : "week";
      else r.tab = file === "ratings.html" ? "ratings" : file === "bracket.html" ? "bracket" : file === "compare.html" ? "compare" : file === "how-to-read.html" ? "learn" : "week";
    });
    if (r.half) return r;
    if (at("/fb-value-board/docs/parlays") || at("/prop-ladder/")) {
      r.half = "boards"; r.tab = /results\.html$/.test(p) ? "results" : "picks";
      r.sport = at("/prop-ladder/") ? ((onLadder() && ladderSport()) || memSport) : (SPORTS[memSport].football ? memSport : "nfl");
    } else if (at("/fb-value-board/docs/recommended") || at("/fb-value-board/review/")) {
      r.half = "boards"; r.tab = "results"; r.sport = SPORTS[memSport].football ? memSport : "nfl";
    } else if (at("/fb-value-board/docs/manual/")) {
      r.half = "boards"; r.tab = "learn"; r.sport = SPORTS[memSport].football ? memSport : "nfl";
    } else if (at("/fb-value-board/docs/whats-live") || at("/bb-value-board/docs/whats-live")) {
      r.half = "boards"; r.sport = memSport;                                       // a footer link, in no tab
    } else if (at("/fb-value-board/docs/") || at("/bb-value-board/docs/cbb/") || at("/bb-value-board/docs/nba/")) {
      r.half = "boards"; r.board = true;
      r.sport = at("/fb-value-board/docs/cfb/") ? "cfb" : at("/bb-value-board/docs/cbb/") ? "cbb" : at("/bb-value-board/docs/nba/") ? "nba" : "nfl";
      if (SPORTS[r.sport].football) r.tab = /^#(model|history)/.test(h) ? "results" : "boards";
      else r.tab = file === "archive.html" || /^#model/.test(h) ? "results" : /^#picks/.test(h) ? "picks" : "boards";
    } else if (at("/today/")) {
      r.half = "boards"; r.tab = "today"; r.sport = memSport; r.all = true;        // every sport on one page (review item N3): no sport is marked
    } else if (at("/start/")) {
      r.half = memHalf === "boards" ? "boards" : "stats"; r.tab = "learn"; r.sport = memSport;
    } else {
      r.half = "stats"; r.sport = memSport;                                        // the hub's other pages (status, design): no tab
    }
    return r;
  }

  function shell() {
    var path = location.pathname, here = locate();
    var FOOT = footLinks(here, !!(SELF && SELF.getAttribute("data-bar") === "off"));
    try { localStorage.setItem("edge-sport", here.sport); if (here.tab || here.board) localStorage.setItem("edge-half", here.half); } catch (e) {}
    var tabs = here.half === "boards" ? boardTabs(here.sport) : statsTabs(here.sport);

    function isPage(addr) {                                            // is this page the one an address names?
      var cut = addr.indexOf("#"), base = cut < 0 ? addr : addr.slice(0, cut), hash = cut < 0 ? "" : addr.slice(cut);
      var same = path === base || path === base + "index.html" || (base.slice(-10) === "index.html" && path === base.slice(0, -10)) ||
        (/\/index\.html$/.test(base) && path === base.replace("index.html", "matchup.html")) ||       // a game's matchup page sits under This week / Tonight
        (/\/index\.html$/.test(base) && path === base.replace("index.html", "print.html")) ||
        (base === "/prop-ladder/" && path.indexOf(base) === 0 && !/results\.html$/.test(path)) ||       // Prop Ladder's own views
        (base === "/bb-value-board/docs/nba/" && path === "/bb-value-board/docs/nba/game.html") ||
        (base === "/bb-value-board/docs/cbb/" && path === "/bb-value-board/docs/cbb/game.html");
      if (!same) return false;
      var now = location.hash || "";
      if (hash) return now.indexOf(hash) === 0 || (hash === "#games" && !/^#[a-z]/.test(now));
      if (here.board && !SPORTS[here.sport].football && base === SPORTS[here.sport].board) return !/^#(ratings|picks|model)/.test(now);
      return true;
    }
    function sportHref(sp) {                                           // the same place for another sport, or that half's first page
      if (onLadder()) return location.pathname + "#sport=" + PL_SPORT[sp];   // B18: stay on the Prop Ladder view, in the other sport
      var list = here.half === "boards" ? boardTabs(sp) : statsTabs(sp), key = here.all ? "boards" : here.tab || (here.half === "boards" ? "boards" : "week"), t = list[0];
      list.forEach(function (x) { if (x[0] === key) t = x; });
      return t[2][0][1];
    }

    var css =
      "#wgb-bar{margin:0;background:#0e0f11;border-bottom:1px solid #353a42;font-family:\"Archivo\",\"Helvetica Neue\",Arial,sans-serif;" +
      "font-size:14px;line-height:1.2;-webkit-font-smoothing:antialiased;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px)}" +
      "#wgb-bar *{box-sizing:border-box}" +
      "#wgb-bar .wgb-row{display:flex;align-items:center;gap:0 4px;max-width:1280px;margin:0 auto;padding:0 22px;white-space:nowrap}" +
      "#wgb-bar .wgb-one{min-height:60px;gap:0 18px}" +
      "#wgb-bar .wgb-two,#wgb-bar .wgb-three{background:#131416;border-top:1px solid #24272c}" +
      "#wgb-bar .wgb-three{background:#0e0f11}" +
      "#wgb-bar .wgb-two .wgb-row,#wgb-bar .wgb-three .wgb-row{align-items:stretch;overflow-x:auto;scrollbar-width:none}" +
      "#wgb-bar .wgb-two .wgb-row::-webkit-scrollbar,#wgb-bar .wgb-three .wgb-row::-webkit-scrollbar{display:none}" +
      "#wgb-bar a{flex:none;display:flex;align-items:center;color:#9da2ab;text-decoration:none;font-weight:600}" +
      "#wgb-bar .wgb-two a{min-height:44px;padding:0 12px;font-size:14px;font-weight:500;border-bottom:2px solid transparent;border-top:2px solid transparent}" +
      "#wgb-bar .wgb-three a{min-height:40px;padding:0 11px;font-size:13.5px;font-weight:500}" +
      "#wgb-bar a:hover{color:#f2f1ee}#wgb-bar a:focus-visible,#wgb-bar button:focus-visible,#wgb-bar summary:focus-visible{outline:2px solid #f2f1ee;outline-offset:-2px}" +
      "#wgb-bar .wgb-two a[aria-current]{color:#f2f1ee;font-weight:700;border-bottom-color:#f2f1ee}" +
      "#wgb-bar .wgb-three a[aria-current]{color:#f2f1ee;font-weight:700}" +
      "#wgb-bar a.wgb-brand{padding:0;min-height:44px}#wgb-bar a.wgb-brand img{display:block;height:22px;width:auto}" +
      "#wgb-bar .wgb-switch{display:flex;align-self:center;gap:2px;padding:3px;border:1px solid #353a42;border-radius:999px;background:#131416}" +
      "#wgb-bar .wgb-switch a{min-height:32px;padding:0 15px;border-radius:999px;font-size:14px;font-weight:700}" +
      "#wgb-bar .wgb-switch a[aria-current]{background:#f2f1ee;color:#131416}" +
      "#wgb-bar a.wgb-half{margin-left:auto;gap:8px;min-height:40px;padding:0 18px;border:1px solid #353a42;border-radius:999px;background:#24272c;color:#f2f1ee;font-weight:700;font-size:14px}" +
      "#wgb-bar a.wgb-half i{font-style:normal;color:#f2f1ee}#wgb-bar a.wgb-half:hover{border-color:#9da2ab}" +
      "#wgb-bar .wgb-sp{display:none}" +
      "#wgb-bar .wgb-menu-btn{display:none;width:44px;height:44px;background:transparent;border:0;color:#f2f1ee;cursor:pointer;align-items:center;justify-content:center}" +
      "#wgb-bar .wgb-drawer{display:none;border-top:1px solid #353a42;max-height:calc(100vh - 60px);overflow-y:auto;padding:12px 16px 8px}" +
      "#wgb-bar .wgb-dsw{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;padding:3px;margin-bottom:12px;border:1px solid #353a42;border-radius:999px}" +
      "#wgb-bar .wgb-dsw button{height:38px;background:transparent;border:0;border-radius:999px;color:#9da2ab;font:inherit;font-size:14px;font-weight:700;cursor:pointer}" +
      "#wgb-bar .wgb-dsw button[aria-pressed=true]{background:#f2f1ee;color:#131416}" +
      "#wgb-bar .wgb-dlist[hidden]{display:none}" +
      "#wgb-bar .wgb-group{margin-bottom:12px;padding:6px 0;border:1px solid #353a42;border-radius:12px}" +
      "#wgb-bar .wgb-group h2{margin:0;padding:10px 16px 4px;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#9da2ab}" +
      "#wgb-bar .wgb-group a{min-height:44px;padding:0 16px;font-size:15px;font-weight:500;color:#f2f1ee}" +
      "#wgb-bar .wgb-group a.wgb-sub{min-height:40px;padding-left:30px;color:#9da2ab}" +
      "#wgb-bar .wgb-group a[aria-current]{font-weight:700;color:#f2f1ee}" +
      "#wgb-bar .wgb-group .wgb-lbl{padding:8px 16px 0;font-size:13px;color:#9da2ab}" +
      "#wgb-bar .wgb-dfoot{padding:4px 2px 8px;font-size:13px;color:#9da2ab}#wgb-bar .wgb-dfoot a{display:inline;min-height:0;padding:0;font-size:13px;color:#f2f1ee;text-decoration:underline;font-weight:500}" +
      "#wgb-foot{max-width:1280px;margin:0 auto;padding:20px 22px 28px;box-sizing:border-box;font-family:\"Archivo\",\"Helvetica Neue\",Arial,sans-serif;font-size:13px;line-height:1.4;color:#9da2ab}" +
      "#wgb-foot a{color:#f2f1ee;text-decoration:underline}" +
      "@media (max-width:760px){#wgb-foot{padding:16px 16px 24px}}@media print{#wgb-foot{display:none !important}}" +
      /* Back to top (Nov 28, 2026): shown once the reader is a screen and a half down any page */
      "#wgb-top{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:40;display:none;align-items:center;gap:6px;height:44px;padding:0 14px;box-sizing:border-box;border:1px solid #353a42;border-radius:6px;background:#1b1d21;color:#f2f1ee;font:600 14px/1 \"Archivo\",\"Helvetica Neue\",Arial,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.45)}" +
      "#wgb-top.wgb-show{display:inline-flex}#wgb-top:hover{border-color:#9da2ab}#wgb-top:focus-visible{outline:2px solid #f2f1ee;outline-offset:2px}@media print{#wgb-top{display:none !important}}" +
      /* A phone: row one keeps the wordmark, the half link and the menu button; the sport picker drops to
         its own full-width row; the tab rows slide sideways. */
      "@media (max-width:760px){#wgb-bar .wgb-row{padding:0 6px 0 16px}#wgb-bar .wgb-one{min-height:56px;gap:0 8px}" +
      "#wgb-bar .wgb-one .wgb-switch{display:none}#wgb-bar a.wgb-half{min-height:36px;padding:0 14px;font-size:13px}" +
      "#wgb-bar .wgb-menu-btn{display:flex}#wgb-bar .wgb-sp{display:block;padding:0 16px 10px}" +
      "#wgb-bar .wgb-sp .wgb-switch{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}#wgb-bar .wgb-sp .wgb-switch a{justify-content:center;min-height:38px}" +
      "#wgb-bar .wgb-two .wgb-row,#wgb-bar .wgb-three .wgb-row{padding:0 8px}" +
      "#wgb-bar.wgb-open .wgb-drawer{display:block}#wgb-bar.wgb-open .wgb-sp,#wgb-bar.wgb-open .wgb-two,#wgb-bar.wgb-open .wgb-three{display:none}}" +
      "@media print{#wgb-bar{display:none !important}}";
    if (EDGE) css += "#wgb-bar .wgb-switch a[aria-current],#wgb-bar .wgb-dsw button[aria-pressed=true]{background:#81f393;color:#0a0f1e}" +
      "#wgb-bar a.wgb-half i{color:#81f393}";
    var style = document.createElement("style");
    style.id = "wgb-bar-style"; style.textContent = look(css + (IN_APP ? APP_CSS : "")); document.head.appendChild(style);

    var nav = document.createElement("nav");
    nav.id = "wgb-bar"; nav.className = "no-print wgb-shell"; nav.setAttribute("aria-label", "+EDGE");
    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
    function a(text, to, cls, cur) { var x = el("a", cls, text); x.href = to; if (cur) x.setAttribute("aria-current", "page"); return x; }
    function sportSwitch() {
      var sw = el("div", "wgb-switch"); sw.setAttribute("role", "group"); sw.setAttribute("aria-label", "Sport");
      ORDER.forEach(function (sp) { sw.appendChild(a(SPORTS[sp].name, sportHref(sp), "", sp === here.sport && !here.all)); });
      return sw;
    }

    var one = el("div", "wgb-row wgb-one");
    if (IN_APP) one.appendChild(appButton("back"));
    /* The wordmark opens This week (Tonight) for the sport (Ryan's call, Dec 12, 2026). */
    var brand = a("", SPORTS[here.sport].stats + "index.html", "wgb-brand", false);
    brand.setAttribute("aria-label", "+EDGE, this week's matchups");
    brand.innerHTML = '<img src="/img/edge-wordmark.svg" alt="+EDGE" width="78" height="22">';
    one.appendChild(brand);
    one.appendChild(sportSwitch());
    var half = here.half === "boards" ? a("", SPORTS[here.sport].stats + "index.html", "wgb-half", false) : a("", boardTabs(here.sport)[1][2][0][1], "wgb-half", false);
    half.innerHTML = here.half === "boards" ? '<i aria-hidden="true">‹</i> Stats' : 'Value Boards <i aria-hidden="true">›</i>';
    one.appendChild(half);
    if (IN_APP) one.appendChild(appButton("reload"));
    var btn = el("button", "wgb-menu-btn");
    btn.type = "button"; btn.setAttribute("aria-label", "Menu"); btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>';
    one.appendChild(btn);
    nav.appendChild(one);

    var sp = el("div", "wgb-sp"); sp.appendChild(sportSwitch()); nav.appendChild(sp);   // the sport picker's own row on a phone

    var two = el("div", "wgb-two"), rowTwo = el("div", "wgb-row"), curTab = null;
    tabs.forEach(function (t) {
      var on = t[0] === here.tab; if (on) curTab = t;
      rowTwo.appendChild(a(t[1], t[2][0][1], "", on));
    });
    two.appendChild(rowTwo); nav.appendChild(two);
    var rowThree = null, subLinks = [];
    if (curTab && curTab[2].length > 1) {
      var three = el("div", "wgb-three"); rowThree = el("div", "wgb-row");
      curTab[2].forEach(function (pg) { var x = a(pg[0], pg[1], "", false); x._addr = pg[1]; subLinks.push(x); rowThree.appendChild(x); });
      three.appendChild(rowThree); nav.appendChild(three);
    }

    /* The phone menu: one sport switch, then that sport's Stats and Value Boards, every page listed. */
    var drawer = el("div", "wgb-drawer"), dsw = el("div", "wgb-dsw"), lists = {};
    dsw.setAttribute("role", "group"); dsw.setAttribute("aria-label", "Sport");
    drawer.appendChild(dsw);
    ORDER.forEach(function (s) {
      var b = el("button", "", SPORTS[s].name); b.type = "button"; b.setAttribute("aria-pressed", s === here.sport ? "true" : "false");
      b.addEventListener("click", function () {
        ORDER.forEach(function (k) { lists[k].hidden = k !== s; });
        Array.prototype.forEach.call(dsw.children, function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
      });
      dsw.appendChild(b);
      var box = el("div", "wgb-dlist"); box.hidden = s !== here.sport; lists[s] = box;
      [["Stats", statsTabs(s), "stats"], ["Value Boards", boardTabs(s), "boards"]].forEach(function (g) {
        var grp = el("section", "wgb-group"); grp.appendChild(el("h2", "", g[0]));
        g[1].forEach(function (t) {
          if (t[2].length === 1 || g[2] === "stats" && t[0] !== "learn") { var x = a(t[1], t[2][0][1], "", false); x._addr = t[2][0][1]; x._s = s; subLinks.push(x); grp.appendChild(x); return; }
          grp.appendChild(el("div", "wgb-lbl", t[1]));
          t[2].forEach(function (pg) { var y = a(pg[0], pg[1], "wgb-sub", false); y._addr = pg[1]; y._s = s; subLinks.push(y); grp.appendChild(y); });
        });
        box.appendChild(grp);
      });
      drawer.appendChild(box);
    });
    var dfoot = el("div", "wgb-dfoot");
    FOOT.forEach(function (f, i) { if (i) dfoot.appendChild(document.createTextNode(" · ")); dfoot.appendChild(a(f[0], f[1], "", false)); });
    drawer.appendChild(dfoot);
    nav.appendChild(drawer);
    btn.addEventListener("click", function () { var open = !nav.classList.contains("wgb-open"); nav.classList.toggle("wgb-open", open); btn.setAttribute("aria-expanded", open ? "true" : "false"); });
    drawer.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a")) { nav.classList.remove("wgb-open"); btn.setAttribute("aria-expanded", "false"); } });

    function mark() {
      subLinks.forEach(function (x) {
        var on = (x._s == null || x._s === here.sport) && isPage(x._addr);
        if (on) x.setAttribute("aria-current", "page"); else x.removeAttribute("aria-current");
      });
    }
    mark();
    /* A value board changes view by #hash with no reload, and its views sit under two tabs (Boards;
       Results for Model record and Past weeks), so there the bar is rebuilt on each change.
       Everywhere else a hash change only re-marks the current link. */
    ON_HASH = function () {
      // B18: on the Prop Ladder a new #sport= (a picker link) is a new sport: the ladder reads its hash only on load
      if (onLadder() && ladderSport() && ladderSport() !== here.sport) { location.reload(); return; }
      if (!here.board) { mark(); return; }
      var open = nav.classList.contains("wgb-open");
      if (nav.parentNode) nav.parentNode.removeChild(nav);
      if (style.parentNode) style.parentNode.removeChild(style);
      shell();
      if (open) { var n = document.getElementById("wgb-bar"); if (n) n.classList.remove("wgb-open"); }
    };
    if (!HASH_HOOKED) {
      HASH_HOOKED = true;
      window.addEventListener("hashchange", function () { if (ON_HASH) ON_HASH(); });
      // B18: the ladder's own sport pills rewrite the hash without a hashchange; after a click there, redraw the bar if the sport changed
      if (onLadder()) document.addEventListener("click", function (e) {
        if (e.target.closest && e.target.closest("#wgb-bar")) return;   // the bar's own picker reloads the page (ON_HASH)
        setTimeout(function () { if (ON_LADDER) ON_LADDER(); }, 0);
      });
    }
    ON_LADDER = function () {
      if (!onLadder() || !ladderSport() || ladderSport() === here.sport) return;
      if (nav.parentNode) nav.parentNode.removeChild(nav);
      if (style.parentNode) style.parentNode.removeChild(style);
      shell();
    };

    function foot() {                                                 // Status and What's live, in small print under every page
      if (document.getElementById("wgb-foot")) return;
      var f = el("div", "no-print"); f.id = "wgb-foot";
      FOOT.forEach(function (x, i) { if (i) f.appendChild(document.createTextNode(" · ")); var l = el("a", "", x[0]); l.href = x[1]; f.appendChild(l); });
      document.body.appendChild(f);
      var t = el("button", "no-print", "↑ Top"); t.id = "wgb-top"; t.type = "button"; t.setAttribute("aria-label", "Back to top");
      t.onclick = function () {
        var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
      };
      document.body.appendChild(t);
      var show = function () { t.classList.toggle("wgb-show", window.scrollY > window.innerHeight * 1.5); };
      window.addEventListener("scroll", show, { passive: true }); show();
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", foot); else foot();

    function place() {
      /* A page that loads this script with data-bar="off" gets no bar (the home page, Ryan's call
         Nov 28, 2026). Everything else the script adds stays: site.css, the app tags, the glossary,
         the footer links and Back to top. */
      if (SELF && SELF.getAttribute("data-bar") === "off") return;
      document.body.insertBefore(nav, document.body.firstChild);
      document.documentElement.classList.add("wgb-shell-on");
      [rowTwo, rowThree].forEach(function (r) {
        var cur = r && r.querySelector("a[aria-current]");
        if (cur && r.scrollWidth > r.clientWidth) r.scrollLeft = Math.max(0, cur.offsetLeft - 120);
      });
    }
    if (document.body) place(); else document.addEventListener("DOMContentLoaded", place);
  }
  if (SELF && SELF.getAttribute("data-shell") === "2") { shell(); return; }

  /* ---- The earlier one-row bar, for pages not yet moved to the bar above. */
  var LINKS = [
    ["CFB Matchups", "/cfb/index.html", "cfb"],
    ["NFL Matchups", "/nfl/index.html", "nfl"],
    ["College Value Board", "/fb-value-board/docs/cfb/", "vb-cfb"],
    ["NFL Value Board", "/fb-value-board/docs/", "vb-nfl"],
    ["Parlays", "/fb-value-board/docs/parlays.html", "parlays"],
    ["Weekly Review", "/fb-value-board/review/", "review"],
    ["Recommended", "/fb-value-board/docs/recommended/", "recommended"]
  ];

  function section(path) {
    if (path.indexOf("/cfb/") === 0) return "cfb";
    if (path.indexOf("/nfl/") === 0) return "nfl";
    if (path.indexOf("/fb-value-board/review/") === 0) return "review";
    if (path.indexOf("/fb-value-board/docs/parlays") === 0) return "parlays";
    if (path.indexOf("/fb-value-board/docs/recommended") === 0) return "recommended";
    if (path.indexOf("/fb-value-board/docs/cfb/") === 0) return "vb-cfb";
    if (path.indexOf("/fb-value-board/docs/manual/") === 0) return "";
    if (path.indexOf("/fb-value-board/docs/") === 0) return "vb-nfl";
    if (path === "/" || path === "/index.html") return "home";
    return "";
  }

  var here = section(location.pathname);

  var css =
    "#wgb-bar{display:flex;align-items:stretch;gap:0 22px;min-height:44px;margin:0;" +
    "padding:env(safe-area-inset-top,0px) 28px 0;background:#0e0f11;border-bottom:1px solid #353a42;" +
    "font-family:\"Archivo\",\"Helvetica Neue\",Arial,sans-serif;font-size:13px;line-height:1.2;" +
    "white-space:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-font-smoothing:antialiased;box-sizing:border-box}" +
    "#wgb-bar::-webkit-scrollbar{display:none}" +
    "#wgb-bar a{flex:none;display:flex;align-items:center;min-height:44px;color:#9da2ab;text-decoration:none;" +
    "font-weight:400;border-top:2px solid transparent;border-bottom:2px solid transparent;box-sizing:border-box}" +
    "#wgb-bar a:hover{color:#f2f1ee}" +
    "#wgb-bar a:focus-visible{outline:2px solid #f2f1ee;outline-offset:-2px}" +
    "#wgb-bar a[aria-current=page]{color:#f2f1ee;border-bottom-color:#f2f1ee}" +
    "#wgb-bar .wgb-brand{color:#f2f1ee;font-weight:800;font-stretch:62%;font-size:18px;letter-spacing:.02em;" +
    "text-transform:uppercase;margin-right:10px}#wgb-bar .wgb-brand img{display:block;height:20px;width:auto}" +
    "#wgb-bar .wgb-side{margin-left:auto;padding-left:12px}" +
    "@media (max-width:820px){#wgb-bar{padding-left:16px;padding-right:16px;gap:0 18px}}" +
    "@media print{#wgb-bar{display:none !important}}";

  var style = document.createElement("style");
  style.id = "wgb-bar-style";
  style.textContent = css + (IN_APP ? APP_CSS + "#wgb-bar .wgb-app{position:sticky;z-index:1;background:#0e0f11}#wgb-bar .wgb-app.wgb-back{left:0;margin:0 -10px 0 -28px}#wgb-bar .wgb-app.wgb-reload{right:0;margin:0 -28px 0 0}" +
    "@media (max-width:820px){#wgb-bar .wgb-app.wgb-back{margin-left:-16px}#wgb-bar .wgb-app.wgb-reload{margin-right:-16px}}" : "");
  document.head.appendChild(style);

  var nav = document.createElement("nav");
  nav.id = "wgb-bar";
  nav.className = "no-print";
  nav.setAttribute("aria-label", "+EDGE");

  function link(text, href, cls, current) {
    var a = document.createElement("a");
    a.href = href;
    a.textContent = text;
    if (cls) a.className = cls;
    if (current) a.setAttribute("aria-current", "page");
    nav.appendChild(a);
    return a;
  }

  if (IN_APP) nav.appendChild(appButton("back"));
  var brandLink = link("", "/", "wgb-brand", false); brandLink.setAttribute("aria-label", "+EDGE home"); brandLink.innerHTML = '<img src="/img/edge-wordmark.svg" alt="+EDGE" width="71" height="20">';
  var current = null;
  LINKS.forEach(function (l) { var a = link(l[0], l[1], "", l[2] === here); if (l[2] === here) current = a; });
  link("Basketball", "/basketball/", "wgb-side", onBasketball(location.pathname));
  if (IN_APP) nav.appendChild(appButton("reload"));

  /* On a narrow screen the row scrolls sideways: start it at the current section. */
  function place() {
    document.body.insertBefore(nav, document.body.firstChild);
    if (current && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = Math.max(0, current.offsetLeft - (IN_APP ? 56 : 16));
  }
  if (document.body) place();
  else document.addEventListener("DOMContentLoaded", place);
})();
