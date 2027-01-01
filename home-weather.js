/* Kickoff forecast for the home page's football cards (Jan 1, 2027; Ryan's OK).
   Same source and rules as /nfl/weather.js and /cfb/weather.js, so a card here and the same game's
   card on This Week's Matchups say the same thing: Open-Meteo (free, no key), the hour nearest
   kickoff, or the day's high for a college game with no kickoff time yet. Where a game is played and
   whether it is indoors come from the dashboard's own week file (/nfl/data/weeks/<N>.json has the
   stadium's coordinates; /cfb/data/weeks/<N>.json has the city, looked up once and kept in the
   browser under the college dashboard's own key). Don't take "indoor" from ESPN: it lists SoFi
   Stadium as outdoors. Best effort: if a lookup fails, the card just has no forecast.

   homeWeather("nfl" | "cfb", games, done): fills g.wx ("Indoors" or "52°, 10% rain, 10 mph wind") on
   the games it can, each {gid, week, start: Date}, then calls done(watch). `watch` is the Weather watch
   panel's list (weather-watch.js): every game of those weeks in the 7 days from the first one shown,
   from the week files, so it matches the dashboards' panels; null if the week files can't be read. */
(function () {
  "use strict";
  var GEO_KEY = "cfb-wx-geo-v1", DAYS = 16;
  var ST = "AL:Alabama,AK:Alaska,AZ:Arizona,AR:Arkansas,CA:California,CO:Colorado,CT:Connecticut,DE:Delaware,DC:District of Columbia,FL:Florida,GA:Georgia,HI:Hawaii,ID:Idaho,IL:Illinois,IN:Indiana,IA:Iowa,KS:Kansas,KY:Kentucky,LA:Louisiana,ME:Maine,MD:Maryland,MA:Massachusetts,MI:Michigan,MN:Minnesota,MS:Mississippi,MO:Missouri,MT:Montana,NE:Nebraska,NV:Nevada,NH:New Hampshire,NJ:New Jersey,NM:New Mexico,NY:New York,NC:North Carolina,ND:North Dakota,OH:Ohio,OK:Oklahoma,OR:Oregon,PA:Pennsylvania,RI:Rhode Island,SC:South Carolina,SD:South Dakota,TN:Tennessee,TX:Texas,UT:Utah,VT:Vermont,VA:Virginia,WA:Washington,WV:West Virginia,WI:Wisconsin,WY:Wyoming,PR:Puerto Rico";
  var STATES = {};
  ST.split(",").forEach(function (x) { var p = x.split(":"); STATES[p[0]] = p[1]; });

  function getJSON(url, opt) {                 // gives up after 6 seconds
    var ctl = typeof AbortController === "function" ? new AbortController() : null, o = opt || {};
    var t = ctl ? setTimeout(function () { ctl.abort(); }, 6000) : null;
    if (ctl) o.signal = ctl.signal;
    return fetch(url, o).then(function (r) { if (!r.ok) throw new Error(url + " " + r.status); return r.json(); })
      .finally(function () { if (t) clearTimeout(t); });
  }
  function geoCache() { try { return JSON.parse(localStorage.getItem(GEO_KEY)) || {}; } catch (e) { return {}; } }

  // "Pasadena, CA" -> {lat, lon}, or null; a city outside the US takes the top hit
  function place(city, cache) {
    if (city in cache) return Promise.resolve(cache[city]);
    var p = city.split(","), state = p[1] && STATES[p[1].trim().toUpperCase()];
    var q = new URLSearchParams({ name: p[0].trim(), count: "10", language: "en", format: "json" });
    if (state) q.set("countryCode", "US");
    return getJSON("https://geocoding-api.open-meteo.com/v1/search?" + q).then(function (d) {
      var hits = d.results || [], hit = state ? hits.filter(function (h) { return h.admin1 === state; })[0] : hits[0];
      cache[city] = hit ? { lat: +hit.latitude.toFixed(3), lon: +hit.longitude.toFixed(3) } : null;
      try { localStorage.setItem(GEO_KEY, JSON.stringify(cache)); } catch (e) {}
      return cache[city];
    }).catch(function () { return null; });
  }

  function pool(items, n, fn) {
    var q = items.slice();
    function next() { return q.length ? Promise.resolve(fn(q.shift())).then(next) : null; }
    return Promise.all(Array.apply(null, Array(n)).map(next));
  }

  function words(temp, pop, wind) {
    return [temp, pop == null ? "" : pop + "% rain", wind == null ? "" : Math.round(wind) + " mph wind"].filter(Boolean).join(", ");
  }
  function read(f, g, tbd) {
    var i;
    if (tbd) {
      i = f.daily.time.indexOf(g.start.toLocaleDateString("en-CA", { timeZone: "America/New_York" }));
      return i < 0 || f.daily.temperature_2m_max[i] == null ? "" :
        words(Math.round(f.daily.temperature_2m_max[i]) + "° high", f.daily.precipitation_probability_max[i], f.daily.wind_speed_10m_max[i]);
    }
    i = f.hourly.time.indexOf(new Date(Math.round(g.start.getTime() / 36e5) * 36e5).toISOString().slice(0, 16));
    return i < 0 || f.hourly.temperature_2m[i] == null ? "" :
      words(Math.round(f.hourly.temperature_2m[i]) + "°", f.hourly.precipitation_probability[i], f.hourly.wind_speed_10m[i]);
  }

  window.homeWeather = function (lg, games, done) {
    var weeks = {}, now = Date.now(), watch = [], read_ok = false;
    games.forEach(function (g) { if (g.gid && g.week != null) weeks[g.week] = 1; });
    Promise.all(Object.keys(weeks).map(function (w) {
      return getJSON("/" + lg + "/data/weeks/" + w + ".json", { cache: "no-cache" }).catch(function () { return null; });
    })).then(function (files) {
      var info = {}, cache = geoCache(), todo = [];
      files.forEach(function (d) { ((d && (d.weekGames || (d.schedule && d.schedule.games))) || []).forEach(function (x) { info[x.id] = x; }); });
      games.forEach(function (g) {
        var x = info[g.gid];
        if (!x) return;
        if (x.indoor === true) { g.wx = "Indoors"; return; }
      });
      var from = Math.min.apply(null, games.map(function (g) { return g.start.getTime(); }));
      Object.keys(info).forEach(function (id) {
        var x = info[id], start = new Date(x.start), t = start.getTime(), nfl = lg === "nfl" && id.split("_");
        if (!(t > now && t >= from && t < from + 7 * 864e5 && t < now + (DAYS - 1) * 864e5)) return;
        var row = { label: (nfl ? nfl[2] : x.away.abbr || x.away.name) + (x.neutral ? " vs " : " at ") + (nfl ? nfl[3] : x.home.abbr || x.home.name),
          start: start, tbd: nfl ? !x.gametime : !!x.timeTbd, outdoor: x.indoor !== true, href: "/" + lg + "/matchup.html?game=" + encodeURIComponent(id), w: null };
        watch.push(row);
        if (row.outdoor) todo.push({ g: games.filter(function (g) { return g.gid === id; })[0], x: x, row: row });
      });
      read_ok = files.some(Boolean);
      return pool(todo, 4, function (t) {                       // a few lookups at a time
        if (t.x.lat != null && t.x.lon != null) { t.at = { lat: t.x.lat, lon: t.x.lon }; return null; }
        return t.x.city ? place(t.x.city, cache).then(function (p) { t.at = p; }) : null;
      }).then(function () {
        todo = todo.filter(function (t) { return t.at; });
        var parts = [];
        for (var i = 0; i < todo.length; i += 20) parts.push(todo.slice(i, i + 20));
        return Promise.all(parts.map(function (todo) { return getJSON("https://api.open-meteo.com/v1/forecast?" + new URLSearchParams({
          latitude: todo.map(function (t) { return t.at.lat; }).join(","), longitude: todo.map(function (t) { return t.at.lon; }).join(","),
          hourly: "temperature_2m,precipitation_probability,wind_speed_10m" + (typeof WW_HOURLY === "string" ? "," + WW_HOURLY : ""),
          daily: "temperature_2m_max,precipitation_probability_max,wind_speed_10m_max",
          temperature_unit: "fahrenheit", wind_speed_unit: "mph", timezone: "GMT", forecast_days: String(DAYS)
        })).then(function (d) {
          if (!Array.isArray(d)) d = [d];
          todo.forEach(function (t, i) {
            if (!d[i] || !d[i].hourly) return;
            if (t.g) t.g.wx = read(d[i], t.g, t.x.timeTbd);
            if (typeof wwRead === "function") t.row.w = wwRead(d[i], t.row.start, t.row.tbd);
          });
        }).catch(function () {}); }));
      });
    }).catch(function () {}).then(function () { done(read_ok ? watch : null); });
  };
})();
