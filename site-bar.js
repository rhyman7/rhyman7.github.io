/* Weekly Gridiron Board site bar: one strip across the top of every page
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
    tag("meta", { name: "apple-mobile-web-app-title", content: "Gridiron" }, 'meta[name="apple-mobile-web-app-title"]');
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

  /* ---- The one-site bar (Nov 25, 2026). A page opts in with
     <script src="/site-bar.js" data-shell="2"></script>; a page without the attribute keeps the
     earlier one-row bar (below) until its site is moved over. Two rows on a wide screen: the
     sections, the same on every page, then the pages of the section you are in. On a phone the
     rows fold into one menu. SECTIONS is the whole site map: change it here and every page follows. */
  /* The menu Ryan agreed on Nov 28, 2026 (DESIGN.md): Matchups, Value Boards, Picks, Results, Learn.
     A page whose address differs by league is written {cfb: ..., nfl: ...}; Results and Learn hold
     such pages (the boards' Model record and Past weeks views, the dashboards' explainers) beside
     ones that are the same for both leagues. */
  var SECTIONS = [
    { id: "matchups", name: "Matchups",
      leagues: { cfb: ["College", "/cfb/"], nfl: ["NFL", "/nfl/"] },
      pages: [["This week", "index.html"], ["EPA", "epa.html"], ["Weekly edges", "edges.html"]] },
    { id: "boards", name: "Value Boards",
      leagues: { cfb: ["College", "/fb-value-board/docs/cfb/"], nfl: ["NFL", "/fb-value-board/docs/"] },
      pages: [["Games", "#games"], ["Best bets", "#bestbets"], ["Model leans", "#leans"], ["Players", "#players"], ["Props", "#props"], ["Team ratings", "#ratings"]] },
    { id: "picks", name: "Picks", pages: [["Recommended", "/fb-value-board/docs/recommended/"], ["Parlays", "/fb-value-board/docs/parlays.html"], ["Prop Ladder", "/prop-ladder/"]] },
    { id: "results", name: "Results",
      pages: [["Weekly Review", "/fb-value-board/review/"],
              ["Model record", { cfb: "/fb-value-board/docs/cfb/#model", nfl: "/fb-value-board/docs/#model" }],
              ["Past weeks", { cfb: "/fb-value-board/docs/cfb/#history", nfl: "/fb-value-board/docs/#history" }]] },
    { id: "learn", name: "Learn",
      pages: [["Start here", "/start/"],
              ["How to read matchups", { cfb: "/cfb/how-to-read.html", nfl: "/nfl/how-to-read.html" }],
              ["EPA explained", { cfb: "/cfb/epa-explained.html", nfl: "/nfl/epa-explained.html" }],
              ["Ratings explained", { cfb: "/cfb/ratings.html", nfl: "/nfl/ratings.html" }],
              ["Manual", "/fb-value-board/docs/manual/"]] }
  ];
  var LEARN_FILES = /^(how-to-read|epa-explained|ratings)\.html$/;
  var FOOT = [["Status", "/status/"], ["What's live", "/fb-value-board/docs/whats-live/"]];   // small print under every page and the phone menu
  var HASH_HOOKED = false, ON_HASH = null;
  /* Basketball is a side link in the first row, not a section beside the football ones, but on its
     own pages it gets a second row like theirs: College/NBA and that league's pages. */
  var HOOPS = { id: "hoops", name: "Basketball", keys: ["cbb", "nba"],
    leagues: { cbb: ["College", "/cbb/"], nba: ["NBA", "/nba/"] },
    pages: [["Tonight", "index.html"], ["Team Ratings", "ratings.html"], ["Compare", "compare.html"], ["How to Read", "how-to-read.html"],
            ["Matchup grades", { nba: "/bb-value-board/docs/nba/matchups.html" }],
            ["Value Board", { cbb: "/bb-value-board/docs/cbb/", nba: "/bb-value-board/docs/nba/" }]] };

  function shell() {
    var path = location.pathname, league = null, sec = null;
    function starts(p) { return path.indexOf(p) === 0; }
    var onBoard = false;                                              // a value board page: its views change by #hash without a reload
    if (starts("/cfb/")) { league = "cfb"; sec = LEARN_FILES.test(path.slice(5)) ? "learn" : "matchups"; }
    else if (starts("/nfl/")) { league = "nfl"; sec = LEARN_FILES.test(path.slice(5)) ? "learn" : "matchups"; }
    else if (starts("/fb-value-board/docs/parlays") || starts("/prop-ladder/") || starts("/fb-value-board/docs/recommended")) sec = "picks";
    else if (starts("/fb-value-board/review/")) sec = "results";
    else if (starts("/fb-value-board/docs/whats-live")) sec = null;   // a footer link, in no section
    else if (starts("/start/") || starts("/fb-value-board/docs/manual/")) sec = "learn";
    else if (starts("/fb-value-board/docs/cfb/")) { sec = "boards"; league = "cfb"; onBoard = true; }
    else if (starts("/fb-value-board/docs/")) { sec = "boards"; league = "nfl"; onBoard = true; }
    if (onBoard && /^#(model|history)/.test(location.hash)) sec = "results";   // the boards' Model record and Past weeks views sit under Results
    var last = "cfb";
    try { if (league) localStorage.setItem("wgb-league", league); else last = localStorage.getItem("wgb-league") || "cfb"; } catch (e) {}
    if (last !== "nfl") last = "cfb";
    var hl = starts("/nba/") || starts("/bb-value-board/docs/nba/") ? "nba" : starts("/cbb/") || starts("/bb-value-board/docs/cbb/") ? "cbb" : null, hlast = "cbb";
    try { if (hl) localStorage.setItem("wgb-hoops", hl); else hlast = localStorage.getItem("wgb-hoops") || "cbb"; } catch (e) {}
    if (hlast !== "nba") hlast = "cbb";
    if (onBasketball(path)) { sec = "hoops"; league = hl; }          // league stays null on the two basketball landing pages
    var shown = league || (sec === "hoops" ? hlast : null);            // the league whose pages the second row lists
    var fb = league === "cfb" || league === "nfl" ? league : last;     // the football league a {cfb, nfl} page opens on
    function byLeague(page) { return typeof page[1] !== "string"; }

    function href(s, page, lg) {
      var h = typeof page[1] === "string" ? page[1] : page[1][s.leagues ? lg : (lg === "cfb" || lg === "nfl" ? lg : fb)];
      if (h == null) return null;                                        // a page one league doesn't have (NBA-only Matchup grades)
      return s.leagues && h.charAt(0) !== "/" ? s.leagues[lg][1] + h : h;
    }
    function isCurrent(s, page) {
      if ((s.leagues || byLeague(page)) && !league) return false;
      var h = typeof page[1] === "string" ? page[1] : page[1][league];
      if (h == null) return false;
      if (s === HOOPS) { if (h.charAt(0) === "/") return path.indexOf(h) === 0 && !HOOPS.pages.some(function (q) { var k = typeof q[1] === "string" ? null : q[1][league]; return k && k !== h && path === k; }); var f = path.slice(s.leagues[league][1].length) || "index.html"; return starts(s.leagues[league][1]) && (f === h || (h === "index.html" && f === "matchup.html")); }
      if (!s.leagues && h.indexOf("#") > 0) { var cut = h.indexOf("#"), base = h.slice(0, cut); return (path === base || path === base + "index.html") && (location.hash || "").indexOf(h.slice(cut)) === 0; }
      if (h.charAt(0) === "#") { var now = location.hash || "#games"; return now === h || (h === "#games" && !/^#(bestbets|leans|players|props|history|ratings|model|matchups|manual)/.test(now)); }
      if (s.leagues) { var file = path.slice(s.leagues[league][1].length) || "index.html"; return file === h; }
      if (h === "/prop-ladder/") return path.indexOf(h) === 0 && !/results\.html$/.test(path);   // its plays, Wide and Pinnacle pages too; never Results
      return path === h || path === h + "index.html";
    }

    var css =
      "#wgb-bar{margin:0;background:#0e0f11;border-bottom:1px solid #353a42;font-family:\"Archivo\",\"Helvetica Neue\",Arial,sans-serif;" +
      "font-size:14px;line-height:1.2;-webkit-font-smoothing:antialiased;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px)}" +
      "#wgb-bar *{box-sizing:border-box}" +
      "#wgb-bar .wgb-row{display:flex;align-items:stretch;gap:0 4px;max-width:1280px;margin:0 auto;padding:0 22px;white-space:nowrap}" +
      "#wgb-bar .wgb-two{background:#131416;border-top:1px solid #24272c}" +
      "#wgb-bar .wgb-two .wgb-row{overflow-x:auto;scrollbar-width:none}#wgb-bar .wgb-two .wgb-row::-webkit-scrollbar{display:none}" +
      "#wgb-bar a{flex:none;display:flex;align-items:center;min-height:44px;padding:0 12px;color:#9da2ab;text-decoration:none;font-weight:600;" +
      "border-bottom:2px solid transparent;border-top:2px solid transparent}" +
      "#wgb-bar .wgb-two a{min-height:40px;padding:0 11px;font-size:13.5px;font-weight:500}" +
      "#wgb-bar a:hover{color:#f2f1ee}#wgb-bar a:focus-visible,#wgb-bar button:focus-visible,#wgb-bar summary:focus-visible{outline:2px solid #f2f1ee;outline-offset:-2px}" +
      "#wgb-bar .wgb-row > a[aria-current]{color:#f2f1ee;border-bottom-color:#f2f1ee}" +
      "#wgb-bar .wgb-two a[aria-current]{color:#f2f1ee;font-weight:700;border-bottom-color:transparent}" +
      "#wgb-bar a.wgb-brand{color:#f2f1ee;font-weight:800;font-stretch:85%;font-size:15px;letter-spacing:.04em;text-transform:uppercase;padding-left:0;margin-right:14px}#wgb-bar a.wgb-brand img{display:block;height:20px;width:auto}" +
      "#wgb-bar .wgb-side{margin-left:auto;font-weight:500;font-size:13.5px}" +
      "#wgb-bar .wgb-switch{display:flex;align-self:center;gap:2px;padding:3px;border:1px solid #353a42;border-radius:999px;margin-right:10px}" +
      "#wgb-bar .wgb-switch a{min-height:26px;padding:0 12px;border:0;border-radius:999px;font-size:13px;font-weight:700}" +
      "#wgb-bar .wgb-switch a[aria-current]{background:#f2f1ee;color:#131416}" +
      "#wgb-bar .wgb-menu-btn{display:none;width:44px;height:44px;margin-left:auto;background:transparent;border:0;color:#f2f1ee;cursor:pointer;align-items:center;justify-content:center}" +
      "#wgb-bar .wgb-drawer{display:none;border-top:1px solid #353a42;max-height:calc(100vh - 60px);overflow-y:auto}" +
      "#wgb-bar details{border-bottom:1px solid #353a42}#wgb-bar summary{display:flex;justify-content:space-between;align-items:center;min-height:50px;padding:0 18px;" +
      "font-weight:700;font-size:16px;color:#f2f1ee;cursor:pointer;list-style:none}#wgb-bar summary::-webkit-details-marker{display:none}" +
      "#wgb-bar summary::after{content:\"+\";color:#9da2ab;font-weight:400}#wgb-bar details[open] summary::after{content:\"\\2212\"}" +
      "#wgb-bar .wgb-drawer a{min-height:44px;padding:0 18px 0 32px;font-size:15px;font-weight:500;border:0}" +
      "#wgb-bar .wgb-drawer a[aria-current]{color:#f2f1ee;font-weight:700}" +
      "#wgb-bar .wgb-drawer .wgb-lg{padding:10px 18px 4px 32px;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:#6b717c;font-weight:650}" +
      "#wgb-bar .wgb-drawer > a{padding-left:18px;min-height:50px;color:#9da2ab;font-size:16px;font-weight:700;border-bottom:1px solid #353a42}" +
      "#wgb-bar .wgb-dsw{display:flex;margin:4px 18px 8px;border:1px solid #353a42;border-radius:6px;overflow:hidden}" +
      "#wgb-bar .wgb-dsw button{flex:1;height:44px;background:transparent;border:0;color:#f2f1ee;font:inherit;font-size:15px;font-weight:600;cursor:pointer}" +
      "#wgb-bar .wgb-dsw button[aria-pressed=true]{background:#f2f1ee;color:#131416;font-weight:700}" +
      "#wgb-bar .wgb-dlist[hidden]{display:none}#wgb-bar details[open]{padding-bottom:8px}" +
      "#wgb-bar .wgb-dfoot{padding:16px 18px;font-size:13px;color:#9da2ab}#wgb-bar .wgb-dfoot a{display:inline;min-height:0;padding:0;font-size:13px;color:#f2f1ee;text-decoration:underline;font-weight:500}" +
      "#wgb-foot{max-width:1280px;margin:0 auto;padding:20px 22px 28px;box-sizing:border-box;font-family:\"Archivo\",\"Helvetica Neue\",Arial,sans-serif;font-size:13px;line-height:1.4;color:#9da2ab}" +
      "#wgb-foot a{color:#f2f1ee;text-decoration:underline}" +
      "@media (max-width:760px){#wgb-foot{padding:16px 16px 24px}}@media print{#wgb-foot{display:none !important}}" +
      /* Back to top (Nov 28, 2026): shown once the reader is a screen and a half down any page */
      "#wgb-top{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:40;display:none;align-items:center;gap:6px;height:44px;padding:0 14px;box-sizing:border-box;border:1px solid #353a42;border-radius:6px;background:#1b1d21;color:#f2f1ee;font:600 14px/1 \"Archivo\",\"Helvetica Neue\",Arial,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.45)}" +
      "#wgb-top.wgb-show{display:inline-flex}#wgb-top:hover{border-color:#9da2ab}#wgb-top:focus-visible{outline:2px solid #f2f1ee;outline-offset:2px}@media print{#wgb-top{display:none !important}}" +
      "@media (max-width:760px){#wgb-bar .wgb-one > a:not(.wgb-brand),#wgb-bar .wgb-two{display:none}#wgb-bar .wgb-menu-btn{display:flex}" +
      "#wgb-bar .wgb-row{padding:0 6px 0 16px}#wgb-bar.wgb-open .wgb-drawer{display:block}}" +
      "@media print{#wgb-bar{display:none !important}}";
    var style = document.createElement("style");
    style.id = "wgb-bar-style"; style.textContent = look(css + (IN_APP ? APP_CSS : "")); document.head.appendChild(style);

    var nav = document.createElement("nav");
    nav.id = "wgb-bar"; nav.className = "no-print wgb-shell"; nav.setAttribute("aria-label", "+EDGE");
    function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
    function a(text, to, cls, cur) { var x = el("a", cls, text); x.href = to; if (cur) x.setAttribute("aria-current", "page"); return x; }

    var one = el("div", "wgb-row wgb-one");
    if (IN_APP) one.appendChild(appButton("back"));
    /* The site name is the +EDGE wordmark (Nov 28, 2026), the same file the home page shows large. */
    var brand = a("", "/", "wgb-brand", false); brand.setAttribute("aria-label", "+EDGE home"); brand.innerHTML = '<img src="/img/edge-wordmark.svg" alt="+EDGE" width="71" height="20">';
    one.appendChild(brand);
    SECTIONS.forEach(function (s) { one.appendChild(a(s.name, href(s, s.pages[0], sec === "hoops" ? last : league || last), "", s.id === sec)); });
    one.appendChild(a("Basketball", "/basketball/", "wgb-side", onBasketball(path)));
    if (IN_APP) one.appendChild(appButton("reload"));
    var btn = el("button", "wgb-menu-btn");
    btn.type = "button"; btn.setAttribute("aria-label", "Menu"); btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"></path></svg>';
    one.appendChild(btn);
    nav.appendChild(one);

    var here = null, rowTwo = null, subLinks = [];
    SECTIONS.forEach(function (s) { if (s.id === sec) here = s; });
    if (sec === "hoops") here = HOOPS;
    if (here) {
      var two = el("div", "wgb-two"); rowTwo = el("div", "wgb-row");
      var curP = null;                                                // on a {cfb, nfl} page of Results or Learn, the switch flips its league
      if (!here.leagues && league) here.pages.forEach(function (p) { if (byLeague(p) && isCurrent(here, p)) curP = p; });
      if (curP) {
        var sw2 = el("div", "wgb-switch");
        [["cfb", "College"], ["nfl", "NFL"]].forEach(function (l) { sw2.appendChild(a(l[1], curP[1][l[0]], "", l[0] === league)); });
        rowTwo.appendChild(sw2);
      }
      if (here.leagues) {
        var sw = el("div", "wgb-switch");
        (here.keys || ["cfb", "nfl"]).forEach(function (lg) { sw.appendChild(a(here.leagues[lg][0], here === HOOPS ? (starts("/bb-value-board/docs/") ? "/bb-value-board/docs/" + lg + "/" : here.leagues[lg][1]) : here.leagues[lg][1] + (here.id === "boards" ? (location.hash && !/^#\d/.test(location.hash) && /^#[a-z]+$/.test(location.hash) ? location.hash : "") : ""), "", lg === league)); });
        rowTwo.appendChild(sw);
      }
      here.pages.forEach(function (p) { if (href(here, p, shown) == null) return; var x = a(p[0], href(here, p, shown), "", false); x._page = p; subLinks.push(x); rowTwo.appendChild(x); });
      two.appendChild(rowTwo); nav.appendChild(two);
    }

    var drawer = el("div", "wgb-drawer");
    SECTIONS.concat([HOOPS]).forEach(function (s) {
      var d = el("details"); if (s.id === sec) d.open = true;
      d.appendChild(el("summary", "", s.name));
      if (s === HOOPS) d.appendChild(a("Basketball home", "/basketball/", "", path === "/basketball/" || path === "/basketball/index.html"));
      var keys = s.leagues ? (s.keys || ["cfb", "nfl"]) : (s.pages.some(byLeague) ? ["cfb", "nfl"] : [null]);
      var first = s === HOOPS ? (sec === "hoops" && league ? league : hlast) : fb, lists = {}, dsw = null;
      if (keys[0]) {                                                  // one College / NFL switch, then that league's pages
        dsw = el("div", "wgb-dsw"); dsw.setAttribute("role", "group"); dsw.setAttribute("aria-label", "League");
        d.appendChild(dsw);
      }
      keys.forEach(function (lg) {
        var box = el("div", "wgb-dlist"); lists[lg] = box;
        if (lg) {
          box.hidden = lg !== first;
          var b = el("button", "", s.leagues ? s.leagues[lg][0] : (lg === "cfb" ? "College" : "NFL"));
          b.type = "button"; b.setAttribute("aria-pressed", lg === first ? "true" : "false");
          b.addEventListener("click", function () {
            keys.forEach(function (k) { lists[k].hidden = k !== lg; });
            Array.prototype.forEach.call(dsw.children, function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
          });
          dsw.appendChild(b);
        }
        s.pages.forEach(function (p) { if (href(s, p, lg) == null) return; var x = a(p[0], href(s, p, lg), "", false); x._page = p; x._sec = s; x._lg = s.leagues || byLeague(p) ? lg : null; subLinks.push(x); box.appendChild(x); });
        d.appendChild(box);
      });
      drawer.appendChild(d);
    });
    var dfoot = el("div", "wgb-dfoot");
    FOOT.forEach(function (f, i) { if (i) dfoot.appendChild(document.createTextNode(" \u00b7 ")); dfoot.appendChild(a(f[0], f[1], "", false)); });
    drawer.appendChild(dfoot);
    nav.appendChild(drawer);
    btn.addEventListener("click", function () { var open = !nav.classList.contains("wgb-open"); nav.classList.toggle("wgb-open", open); btn.setAttribute("aria-expanded", open ? "true" : "false"); });
    drawer.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a")) { nav.classList.remove("wgb-open"); btn.setAttribute("aria-expanded", "false"); } });

    function mark() {
      subLinks.forEach(function (x) {
        var s = x._sec || here, on = s === here && (x._lg == null || x._lg === league) && isCurrent(s, x._page);
        if (on) x.setAttribute("aria-current", "page"); else x.removeAttribute("aria-current");
      });
    }
    if (here) mark();
    /* A value board changes view by #hash with no reload, and its views sit under two sections
       (Value Boards; Results for Model record and Past weeks), so there the bar is rebuilt on each
       change. Everywhere else a hash change only re-marks the current link. */
    ON_HASH = function () {
      if (!onBoard) { if (here) mark(); return; }
      var open = nav.classList.contains("wgb-open");
      if (nav.parentNode) nav.parentNode.removeChild(nav);
      if (style.parentNode) style.parentNode.removeChild(style);
      shell();
      if (open) { var n = document.getElementById("wgb-bar"); if (n) n.classList.remove("wgb-open"); }
    };
    if (!HASH_HOOKED) { HASH_HOOKED = true; window.addEventListener("hashchange", function () { if (ON_HASH) ON_HASH(); }); }

    function foot() {                                                 // Status and What's live, in small print under every page
      if (document.getElementById("wgb-foot")) return;
      var f = el("div", "no-print"); f.id = "wgb-foot";
      FOOT.forEach(function (x, i) { if (i) f.appendChild(document.createTextNode(" \u00b7 ")); var l = el("a", "", x[0]); l.href = x[1]; f.appendChild(l); });
      document.body.appendChild(f);
      var t = el("button", "no-print", "\u2191 Top"); t.id = "wgb-top"; t.type = "button"; t.setAttribute("aria-label", "Back to top");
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
      var cur = rowTwo && rowTwo.querySelector("a[aria-current]:not(.wgb-switch a)");
      if (cur && rowTwo.scrollWidth > rowTwo.clientWidth) rowTwo.scrollLeft = Math.max(0, cur.offsetLeft - 120);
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
