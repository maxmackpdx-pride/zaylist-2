/* Outzide Explore + Trip planner + shared heart/saves (Dec 8 build).
   Owns: the Explore top (In season rail, How Buddies works, More
   destinations, Ridez shortcuts), the Trip planner pane, and the heart
   sheet. Exposes window.OzSpots and window.OzSaves for Buddies matching
   (hike-please.js, window.OzMatch: matches arrive in the Inbox).
   Drive times are sample numbers: no routing service is wired in. */
(function () {
  "use strict";

  var ART = "../outzide-art/catalog/";

  /* ---- Sample destinations ------------------------------------------
     driveMin: one-way sample drive from Portland. activityMin: a sensible
     visit. layer: key of Demo B's existing spot layer, when one exists.
     flags.access: a separate access note; flags.closed: closed for season. */
  var SPOTS = [
    { id: "timberline", layer: "timberline", name: "Timberline", area: "Mt. Hood NF", activity: "snow", kind: "Snowshoe · Ski", photo: "winter-timberline", driveMin: 95, activityMin: 180, season: ["winter"], featured: true, saves: 41, note: "Snow on the lodge trails. Snowshoe the Magic Mile route.", flags: { access: "Traction tires or chains may be required" } },
    { id: "silverfalls", layer: "silverfalls", name: "Silver Falls", area: "State Park · Silverton", activity: "hike", kind: "Trail of Ten Falls", photo: "silver-falls", driveMin: 75, activityMin: 180, season: ["winter", "spring", "fall"], featured: true, saves: 58, note: "Falls run highest after winter rain. Trail of Ten Falls loop.", flags: {} },
    { id: "trillium", layer: "trillium", name: "Trillium Lake", area: "Mt. Hood NF", activity: "snow", kind: "Snowshoe loop", photo: "usfs-5451.005071", driveMin: 80, activityMin: 150, season: ["winter"], featured: true, saves: 33, note: "The road becomes a groomed snowshoe loop around the lake.", flags: { access: "Sno-Park permit required" } },
    { id: "skibowl", name: "Mt. Hood Skibowl", area: "Government Camp", activity: "snow", kind: "Night ski · Tubing", photo: "winter-skibowl", driveMin: 75, activityMin: 180, season: ["winter"], featured: true, saves: 27, note: "Lights on after dark. The one winter trip that likes the evening.", flags: { access: "Traction tires or chains may be required" }, afterDark: true },
    { id: "bagby", name: "Bagby Hot Springs", area: "Mt. Hood NF · Estacada", activity: "soak", kind: "Hike-in soak", photo: "bagby-hot-springs", driveMin: 100, activityMin: 150, season: ["winter", "fall"], featured: true, saves: 46, note: "A 1.5 mile forest walk to cedar tubs. Cold-day classic.", flags: { access: "Forest road can be icy · check conditions" } },
    { id: "latourell", name: "Latourell Falls", area: "Columbia Gorge", activity: "hike", kind: "Short loop", photo: "dayuse-or-latourell-falls-trailhead-guy-w-talbot", driveMin: 35, activityMin: 75, season: ["winter", "spring", "summer", "fall"], saves: 22, flags: {} },
    { id: "forestpark", name: "Forest Park", area: "Wildwood Trail · NW Portland", activity: "hike", kind: "City forest", photo: "forest-park", driveMin: 15, activityMin: 120, season: ["winter", "spring", "summer", "fall"], saves: 64, flags: {} },
    { id: "beaconrock", name: "Beacon Rock", area: "Columbia Gorge · WA", activity: "hike", kind: "Summit switchbacks", photo: "beacon-rock", driveMin: 45, activityMin: 105, season: ["winter", "spring", "summer", "fall"], saves: 19, flags: { access: "Discover Pass required" } },
    { id: "ecola", name: "Ecola State Park", area: "Cannon Beach · Coast", activity: "hike", kind: "Headland trail", photo: "dayuse-or-ecola-state-park", driveMin: 90, activityMin: 150, season: ["winter", "spring", "summer", "fall"], saves: 37, flags: {} },
    { id: "sauvie", layer: "sauvie", name: "Sauvie Island", area: "Collins Beach · River", activity: "water", kind: "River day", photo: "sauvie-island", driveMin: 35, activityMin: 180, season: ["spring", "summer", "fall", "winter"], saves: 51, flags: { access: "Parking permit required" } },
    { id: "tabor", name: "Mt. Tabor", area: "SE Portland", activity: "hike", kind: "Volcano park", photo: "mount-tabor", driveMin: 12, activityMin: 60, season: ["winter", "spring", "summer", "fall"], saves: 18, flags: {} },
    { id: "saddle", name: "Saddle Mountain", area: "Coast Range", activity: "hike", kind: "Summit trail", photo: "saddle-mountain", driveMin: 80, activityMin: 240, season: ["spring", "summer", "fall"], saves: 24, flags: { access: "Summit trail icy in winter · access road can close" } },
    { id: "rooster", layer: "rooster", name: "Rooster Rock", area: "Columbia Gorge", activity: "water", kind: "Clothing-optional beach", photo: "rooster-rock", driveMin: 35, activityMin: 180, season: ["summer"], saves: 29, flags: { closed: true, access: "Closed for season · reopens spring" } },
    { id: "smithrock", name: "Smith Rock", area: "Central Oregon", activity: "hike", kind: "Misery Ridge", photo: "dayuse-or-smith-rock-state-park", driveMin: 170, activityMin: 210, season: ["winter", "spring", "fall"], saves: 31, flags: {} }
  ].map(function (s) {
    s.photo = ART + s.photo + "-640.webp";
    s.trail = s.activity === "hike" || s.activity === "snow";
    return s;
  });
  var byId = {};
  SPOTS.forEach(function (s) { byId[s.id] = s; });
  window.OzSpots = SPOTS;
  // Map catalogue IDs and short Trail Mate keys represent different entities
  // for some trailheads. Only link verified destination pairs.
  const catalogue = {
    timberline:'winter-timberline', silverfalls:'silver-falls', trillium:'usfs-5435010324',
    skibowl:'winter-skibowl', bagby:'bagby-hot-springs',
    latourell:'dayuse-or-latourell-falls-trailhead-guy-w-talbot', forestpark:'forest-park',
    beaconrock:'beacon-rock', ecola:'dayuse-or-ecola-state-park', sauvie:'sauvie-island',
    tabor:'mount-tabor', saddle:'saddle-mountain', rooster:'rooster-rock',
    smithrock:'dayuse-or-smith-rock-state-park'
  };
  for (const s of SPOTS) {
    window.SPOTS[s.id] ??= {name:s.name,meta:s.area,desc:s.note||s.kind};
  }

  /* ---- Saves (private, in-memory + localStorage when available) ----- */
  var KEY = "zaylist.oz.saves.v1";
  var saves = {};
  try { saves = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { saves = {}; }
  var listeners = [];
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(saves)); } catch (e) { /* private mode */ } }
  function emit(id) {
    listeners.slice().forEach(function (fn) { try { fn(id, saves[id] ? copy(saves[id]) : null); } catch (e) { setTimeout(function () { throw e; }); } });
  }
  function copy(o) { return { id: o.id, name: o.name, days: o.days.slice(), times: o.times.slice(), savedAt: o.savedAt }; }
  window.OzSaves = {
    get: function (id) { return saves[id] ? copy(saves[id]) : null; },
    all: function () { return Object.keys(saves).map(function (k) { return copy(saves[k]); }).sort(function (a, b) { return a.savedAt - b.savedAt; }); },
    set: function (id, data) {
      data = data || {};
      var prev = saves[id];
      saves[id] = {
        id: id,
        name: data.name || (byId[id] && byId[id].name) || (prev && prev.name) || id,
        days: (data.days || []).slice(),
        times: (data.times || []).slice(),
        savedAt: prev ? prev.savedAt : Date.now()
      };
      persist(); emit(id);
      return copy(saves[id]);
    },
    remove: function (id) { if (!saves[id]) return false; delete saves[id]; persist(); emit(id); return true; },
    onChange: function (fn) {
      listeners.push(fn);
      return function () { listeners = listeners.filter(function (f) { return f !== fn; }); };
    }
  };

  /* ---- Helpers ------------------------------------------------------ */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function svg(paths) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + paths + "</svg>"; }
  var IC = {
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    hike: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>',
    snow: '<line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/>',
    water: '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
    soak: '<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',
    sunset: '<path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'
  };
  var ACT = { hike: "Hike", snow: "Snow", water: "Water", soak: "Soak" };
  function dur(min) {
    var h = Math.floor(min / 60), m = min % 60;
    if (!h) return m + " min";
    return h + " hr" + (m ? " " + m + " min" : "");
  }
  function clock(min) { // minutes since local midnight (may exceed 1440)
    var d = Math.floor(min / 1440); min = ((min % 1440) + 1440) % 1440;
    var h = Math.floor(min / 60), m = Math.round(min % 60), ap = h >= 12 ? "PM" : "AM";
    var h12 = h % 12 || 12;
    return h12 + (m ? ":" + (m < 10 ? "0" : "") + m : "") + " " + ap + (d > 0 ? " +1 day" : "");
  }
  function savedCount(s) { return s.saves + (saves[s.id] ? 1 : 0); }
  var DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function isoDay(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function nextDays() {
    var out = [], t = new Date();
    for (var i = 0; i < 7; i++) {
      var d = new Date(t.getFullYear(), t.getMonth(), t.getDate() + i);
      out.push({ iso: isoDay(d), dow: i === 0 ? "Today" : DOW[d.getDay()], date: d.getDate() });
    }
    return out;
  }
  function dayLabel(iso) {
    var p = iso.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]);
    return DOW[d.getDay()] + " " + d.getDate();
  }
  var TIMES = ["Morning", "Afternoon", "Overnight"];
  function choiceLine(sv) {
    if (!sv) return "";
    var days = sv.days.slice().sort().map(dayLabel);
    return days.concat(sv.times).join(" · ");
  }

  /* ---- Heart control (shared by every card this file draws) -------- */
  function heartLabel(s, on) {
    if (on) return "Saved";
    return s.trail ? "Add to trail list" : "Save spot";
  }
  // The Outzide heart: the regular heart with an orange-and-cyan carabiner clipped through it.
  var HEART_CARABINER = '<svg class="oz-hc" viewBox="0 0 48 48" aria-hidden="true"><defs><clipPath id="ozhcClip"><circle cx="29" cy="15" r="4.2"/></clipPath></defs>'
    + '<path class="hc-h" d="M20 40 C20 40 6 31.5 6 20.5 A8 8 0 0 1 20 15 A8 8 0 0 1 34 20.5 C34 31.5 20 40 20 40Z" stroke="#ff7b00" stroke-width="2.6" stroke-linejoin="round"/>'
    + '<g transform="translate(31,14.2) rotate(30)"><path d="M-5.4,-3.3 L-5.4,3.1 A5.4 5.4 0 0 0 5.4,3.1 L1.2,-5.2 A3.3 3.3 0 0 0 -4.96,-6.85" fill="none" stroke="#000" stroke-width="5.2" stroke-linecap="round"/><path d="M-5.4,-3.3 L-5.4,3.1 A5.4 5.4 0 0 0 5.4,3.1 L1.2,-5.2 A3.3 3.3 0 0 0 -4.96,-6.85" fill="none" stroke="#00ffff" stroke-width="2.6" stroke-linecap="round"/></g>'
    + '<g clip-path="url(#ozhcClip)"><path class="hc-h" d="M20 40 C20 40 6 31.5 6 20.5 A8 8 0 0 1 20 15 A8 8 0 0 1 34 20.5 C34 31.5 20 40 20 40Z" stroke="#ff7b00" stroke-width="2.6" stroke-linejoin="round"/></g></svg>';
  // Icon only, everywhere: a 44px round heart. The words live in aria-label.
  function heart(s) {
    var on = !!saves[s.id];
    return '<button type="button" class="oz-heart oz-heart-ic' + (on ? " on" : "") + '" data-oz-heart="' + s.id + '" aria-pressed="' + on + '" aria-label="' + esc(heartLabel(s, on) + " · " + s.name) + '">' +
      HEART_CARABINER + "</button>";
  }
  function count(s) { return '<span class="oz-count" data-oz-count="' + s.id + '">' + savedCount(s) + " saved</span>"; }
  function actBadge(s) {
    return '<span class="oz-act oz-act-' + s.activity + '">' + svg(IC[s.activity] || IC.hike) + "<span>" + esc(ACT[s.activity] || "Out") + "</span></span>";
  }
  function openAttr(s) {
    return ' data-open-spot="' + s.id + '"';
  }

  /* ---- Explore rails ----------------------------------------------- */
  function cardLg(s) {
    return '<article class="oze-card oze-card-lg' + (s.flags.closed ? " closed" : "") + '" role="listitem" data-oze-spot="' + s.id + '">' +
      '<button type="button" class="oze-open"' + openAttr(s) + ' data-oze-pick="' + s.id + '" aria-label="Open ' + esc(s.name) + '">' +
        '<span class="oze-ph"><img src="' + s.photo + '" alt="" loading="lazy" decoding="async" />' + actBadge(s) + "</span>" +
        '<span class="oze-body"><span class="oze-t">' + esc(s.name) + "</span>" +
        '<span class="oze-m">' + esc(s.area) + " · " + esc(s.kind) + "</span>" +
        '<span class="oze-n">' + esc(s.note || "") + "</span>" +
        '<span class="oze-m oze-m2">' + dur(s.driveMin) + " drive · sample</span></span>" +
      "</button>" +
      '<div class="oze-act">' + heart(s) + count(s) + "</div>" +
    "</article>";
  }
  function cardSm(s) {
    return '<article class="oze-card oze-card-sm' + (s.flags.closed ? " closed" : "") + '" role="listitem" data-oze-spot="' + s.id + '">' +
      '<button type="button" class="oze-open"' + openAttr(s) + ' data-oze-pick="' + s.id + '" aria-label="Open ' + esc(s.name) + '">' +
        '<span class="oze-ph"><img src="' + s.photo + '" alt="" loading="lazy" decoding="async" />' + actBadge(s) + "</span>" +
        '<span class="oze-body"><span class="oze-t">' + esc(s.name) + "</span>" +
        '<span class="oze-m">' + (s.flags.closed ? "Closed for season" : esc(s.area)) + "</span>" +
        '<span class="oze-m oze-m2 oze-split"><span>' + dur(s.driveMin) + "</span>" + count(s) + "</span></span>" +
      "</button>" +
      '<div class="oze-act">' + heart(s) + "</div>" +
    "</article>";
  }
  function season() {
    var m = new Date().getMonth();
    return m === 11 || m <= 1 ? "winter" : m <= 4 ? "spring" : m <= 7 ? "summer" : "fall";
  }
  function renderExplore() {
    var root = document.getElementById("ozExplore");
    if (!root) return;
    var now = season();
    var inSeason = SPOTS.filter(function (s) { return s.featured && s.season.indexOf(now) > -1; });
    if (inSeason.length < 3) inSeason = SPOTS.filter(function (s) { return s.season.indexOf(now) > -1 && !s.flags.closed; }).slice(0, 5);
    var more = SPOTS.filter(function (s) { return inSeason.indexOf(s) < 0; });
    var lg = root.querySelector('[data-oze-rail="season"]'), sm = root.querySelector('[data-oze-rail="more"]');
    if (lg) lg.innerHTML = inSeason.map(cardLg).join("");
    if (sm) sm.innerHTML = more.map(cardSm).join("");
    var sort = root.querySelector(".oze-h .sort");
    if (sort) sort.textContent = now.charAt(0).toUpperCase() + now.slice(1) + " · " + new Date().toLocaleString("en-US", { month: "long" });
    markPicked();
  }

  /* ---- Current destination (carried into Ridez) -------------------- */
  var picked = null;
  function markPicked() {
    document.querySelectorAll("#ozExplore [data-oze-spot]").forEach(function (c) {
      c.classList.toggle("picked", c.getAttribute("data-oze-spot") === picked);
    });
    var carry = document.querySelector("#ozExplore [data-oze-carry]");
    if (carry) {
      carry.hidden = !picked;
      var n = carry.querySelector("[data-oze-carry-name]");
      if (n) n.textContent = picked ? byId[picked].name : "";
    }
    document.querySelectorAll("#ozExplore [data-oze-ride]").forEach(function (b) {
      var s = b.querySelector("[data-oze-ride-to]");
      var offer = b.getAttribute("data-oze-ride") === "offer";
      if (s) s.textContent = picked ? "To " + byId[picked].name : offer ? "Share your seats" : "Find a seat";
    });
  }
  function pick(id) { picked = id && byId[id] ? id : null; markPicked(); }

  /* ---- Ridez destination: type to autofill from OzSpots ------------- */
  var destHits = [], destAt = -1;
  function destEls() {
    var root = document.getElementById("ozExplore");
    return root ? { input: root.querySelector("[data-oze-dest-in]"), list: root.querySelector("[data-oze-dest-list]") } : {};
  }
  function destClose() {
    var d = destEls();
    if (d.list) { d.list.hidden = true; d.list.innerHTML = ""; }
    if (d.input) { d.input.setAttribute("aria-expanded", "false"); d.input.removeAttribute("aria-activedescendant"); }
    destHits = []; destAt = -1;
  }
  function destDraw() {
    var d = destEls();
    if (!d.input || !d.list) return;
    var q = d.input.value.trim().toLowerCase();
    if (!q) { destClose(); return; }
    // Name matches first (starts-with before contains), then area matches.
    destHits = SPOTS.map(function (s) {
      var n = s.name.toLowerCase(), a = s.area.toLowerCase();
      var r = n.indexOf(q) === 0 ? 0 : n.indexOf(q) > -1 ? 1 : a.indexOf(q) > -1 ? 2 : -1;
      return { s: s, r: r };
    }).filter(function (x) { return x.r > -1; }).sort(function (a, b) { return a.r - b.r; }).slice(0, 5).map(function (x) { return x.s; });
    if (destAt >= destHits.length) destAt = destHits.length - 1;
    d.list.innerHTML = destHits.length ? destHits.map(function (s, i) {
      return '<li role="option" id="ozeDestO' + i + '" aria-selected="' + (i === destAt) + '"><button type="button" tabindex="-1" data-oze-dest-pick="' + s.id + '">' +
        '<span class="n">' + esc(s.name) + '</span><span class="a">' + esc(s.area) + "</span></button></li>";
    }).join("") : '<li class="none" role="presentation">No destination matches</li>';
    d.list.hidden = false;
    d.input.setAttribute("aria-expanded", "true");
    if (destAt > -1) d.input.setAttribute("aria-activedescendant", "ozeDestO" + destAt); else d.input.removeAttribute("aria-activedescendant");
  }
  function destPick(id) {
    var d = destEls();
    pick(id);
    if (d.input) d.input.value = "";
    destClose();
  }

  /* ---- Heart panel (Dec 10, Tucker): the save editor renders inline
     on the spot's own card \u2014 under the spot name, in its Explore card,
     Trip planner card or saved row \u2014 never as a rising sheet. One panel
     element moves to whichever card opened it. Opened from the Inbox
     (the Trail Mate Demo row), the match status renders inline inside
     that conversation instead. Plumbing is unchanged: saves stay
     window.OzSaves, matching stays window.OzMatch. ----- */
  var panel = null, cur = null, draft = null, mode = "new", matchRes = null;
  function ensurePanel() {
    if (panel) return panel;
    panel = document.createElement("div");
    panel.id = "ozHeartPanel";
    panel.className = "ozh-panel";
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", "ozHsT");
    panel.hidden = true;
    document.body.appendChild(panel);
    panel.addEventListener("click", function (e) {
      var t = e.target.closest("button");
      if (!t) return;
      if (t.hasAttribute("data-ozh-close") || t.hasAttribute("data-ozh-done")) { closePanel(); return; }
      var day = t.getAttribute("data-ozh-day"), time = t.getAttribute("data-ozh-time");
      if (day || time) {
        var arr = day ? draft.days : draft.times, v = day || time, i = arr.indexOf(v);
        if (i > -1) arr.splice(i, 1); else arr.push(v);
        t.classList.toggle("on", i < 0);
        t.setAttribute("aria-pressed", String(i < 0));
        syncSave();
        return;
      }
      if (t.hasAttribute("data-ozh-save")) {
        if (!draft.days.length || !draft.times.length) return;
        var wasNew = mode === "new";
        // Changing a private save must not silently re-enrol the member.
        if (!wasNew && window.OzMatch?.status(cur.id).status === 'waiting') window.OzMatch.optOut(cur.id);
        OzSaves.set(cur.id, { name: cur.name, days: draft.days, times: draft.times });
        if (wasNew) { mode = "done"; drawPanel(); } else closePanel();
        return;
      }
      if (t.hasAttribute("data-ozh-remove")) { window.OzMatch?.optOut(cur.id); OzSaves.remove(cur.id); closePanel(); return; }
      if (t.hasAttribute("data-ozh-match")) {
        // Opt in with the saved days and times; a match lands in the Inbox.
        var sv0 = saves[cur.id];
        if (!sv0 || !window.OzMatch) return;
        matchRes = window.OzMatch.optIn(cur.id, { days: sv0.days, times: sv0.times });
        mode = "match"; drawPanel();
        return;
      }
      if (t.hasAttribute("data-ozh-inbox")) {
        const key=matchRes?.thread?.key;
        closePanel();
        if (key) window.OzMatch.openChat(key);
        else window.OzMatch?.openInbox();
        return;
      }
    });
    return panel;
  }
  function syncSave() {
    var b = panel && panel.querySelector("[data-ozh-save]");
    if (!b) return;
    var ok = draft.days.length && draft.times.length;
    b.disabled = !ok;
    const matchButton=panel.querySelector('[data-ozh-match]');
    if(matchButton) matchButton.disabled=JSON.stringify(draft.days)!==JSON.stringify(saves[cur.id]?.days)||JSON.stringify(draft.times)!==JSON.stringify(saves[cur.id]?.times);
    var hint = panel.querySelector("[data-ozh-hint]");
    if (hint) hint.textContent = ok ? "Only you see this. Saving never adds you to a group chat." : "Pick at least one day and one time.";
  }
  function drawPanel() {
    if (cur && panel && !panel.isConnected) placePanel(null, null);
    var s = cur, sv = saves[s.id];
    var kicker = mode === "edit" ? "Edit your save" : mode === "done" ? "Saved \u00b7 private" : mode === "match" ? "Buddies" : s.trail ? "Add to trail list" : "Save this spot";
    var html = '<div class="ozh-head"><div class="ozh-ttl"><span class="ozh-k">' + esc(kicker) + '</span><h3 class="ozh-t" id="ozHsT">' + esc(s.name) + "</h3>" +
      '<span class="ozh-m">' + esc(s.area) + " \u00b7 " + count(s) + "</span></div>" +
      '<button type="button" class="ozh-x" data-ozh-close aria-label="Close">' + svg(IC.x) + "</button></div>";
    if (mode === "match") {
      var r = matchRes || { status: "waiting" }, got = r.status === "matched" || r.status === "member";
      html += '<div class="ozh-done ozh-match' + (got ? " got" : "") + '"><span class="ozh-ok">' + svg(got ? IC.users : IC.clock) + "</span><div><strong>" +
        (got ? (r.status === "matched" ? "You\u2019ve been matched" : "You\u2019re in the group") : "Waiting for a match") + "</strong>" +
        "<span>" + esc(got ? r.line : "You\u2019ll get an Inbox notification") + "</span></div></div>" +
        '<p class="ozh-note">' + svg(IC.lock) + "<span>" + (got ? "The group chat is in Inbox Messages. Only the shared time is shown." : "No public board, no public schedules. Only a match sees the shared time.") + "</span></p>" +
        '<div class="ozh-btns">' + (got ? '<button type="button" class="ozh-primary" data-ozh-inbox>Open Inbox</button><button type="button" class="ozh-ghost" data-ozh-done>Done</button>'
          : '<button type="button" class="ozh-primary" data-ozh-done>Done</button>') + "</div>";
    } else if (mode === "done") {
      html += '<div class="ozh-done"><span class="ozh-ok">' + svg(IC.check) + "</span><div><strong>" + esc(s.trail ? "On your trail list" : "Saved") + "</strong>" +
        "<span>" + esc(choiceLine(sv)) + "</span></div></div>" +
        '<p class="ozh-note">' + svg(IC.lock) + "<span>Only you see this. Nobody is matched until you ask.</span></p>" +
        '<div class="ozh-btns"><button type="button" class="ozh-primary" data-ozh-done>Done</button>' +
        '<button type="button" class="ozh-ghost" data-ozh-match>' + svg(IC.users) + "Match me with Trail Mate</button></div>";
    } else {
      html += '<div class="ozh-lab" id="ozhDaysL">Which days?</div><div class="ozh-days" role="group" aria-labelledby="ozhDaysL">' +
        nextDays().map(function (d) {
          var on = draft.days.indexOf(d.iso) > -1;
          return '<button type="button" class="ozh-day' + (on ? " on" : "") + '" data-ozh-day="' + d.iso + '" aria-pressed="' + on + '"><span class="d">' + d.dow + '</span><span class="n">' + d.date + "</span></button>";
        }).join("") + "</div>" +
        '<div class="ozh-lab" id="ozhTimesL">When?</div><div class="ozh-times" role="group" aria-labelledby="ozhTimesL">' +
        TIMES.map(function (t) {
          var on = draft.times.indexOf(t) > -1;
          return '<button type="button" class="ozh-time' + (on ? " on" : "") + '" data-ozh-time="' + t + '" aria-pressed="' + on + '">' + t + "</button>";
        }).join("") + "</div>" +
        '<p class="ozh-note">' + svg(IC.lock) + '<span data-ozh-hint></span></p>' +
        '<div class="ozh-btns"><button type="button" class="ozh-primary" data-ozh-save>' + (mode === "edit" ? "Save changes" : "Save") + "</button>" +
        (mode === "edit" ? '<button type="button" class="ozh-ghost" data-ozh-match>' + svg(IC.users) + 'Match me with Trail Mate</button>' + matchLine(s.id) + '<button type="button" class="ozh-remove" data-ozh-remove>' + svg(IC.x) + "Remove save</button>" : "") +
        "</div>";
    }
    panel.innerHTML = html;
    syncSave();
  }
  function matchLine(id) {
    var st = window.OzMatch && window.OzMatch.status(id);
    if (!st || st.status === "none") return "";
    return '<p class="ozh-status">' + (st.status === "matched" ? "Matched \u00b7 " + esc(st.line) + " \u00b7 in your Inbox" : "Waiting for a match \u00b7 you\u2019ll get an Inbox notification") + "</p>";
  }
  function placePanel(anchorBtn, opts) {
    // The Inbox Demo row asks for a match status: render it in place,
    // inside the open conversation, under its Demo row.
    if (!anchorBtn && opts && opts.match) {
      var convo = document.querySelector("#inbox .ozm-convo");
      if (convo) {
        var demo = convo.querySelector(".ozm-demo");
        if (demo) demo.after(panel); else convo.appendChild(panel);
        return;
      }
    }
    const slot = anchorBtn?.closest('.wd-stage')?.querySelector('.wd-times');
    if (slot) { slot.append(panel); return; }
    var card = anchorBtn ? anchorBtn.closest("article") : null;
    if (!card && cur) {
      var hb = document.querySelector('[data-oz-heart="' + cur.id + '"]');
      card = hb ? hb.closest("article") : null;
    }
    if (card) {
      // Explore cards sit in horizontal rails: the panel takes the full
      // width under the rail. In vertical lists it sits under the card.
      if (card.parentElement && card.parentElement.classList.contains("oze-rail")) card.parentElement.after(panel);
      else card.after(panel);
      return;
    }
    var sec = document.getElementById("ozExplore");
    if (sec) sec.appendChild(panel); else document.body.appendChild(panel);
  }
  function openSheet(id, opts, anchorBtn) {
    var s = byId[id];
    if (!s) return;
    ensurePanel();
    cur = s;
    var sv = saves[id];
    mode = sv ? "edit" : "new";
    // opts.match: show a matching status (used by the Inbox chat's Demo row)
    if (sv && opts && opts.match) { mode = "match"; matchRes = opts.match; }
    draft = sv ? { days: sv.days.slice(), times: sv.times.slice() } : { days: [], times: [] };
    placePanel(anchorBtn, opts);
    panel.hidden = false;
    drawPanel();
    var f = panel.querySelector(".ozh-day, [data-ozh-done]");
    if (f) f.focus({ preventScroll: true });
    if (panel.closest('.wd-stage')) panel.scrollIntoView({block:'nearest'});
  }
  function closePanel() {
    if (!panel) return;
    panel.hidden = true;
    if (!panel.isConnected || panel.closest(".wd-stage")) document.body.append(panel);
    panel.replaceChildren();
    cur = null;
    matchRes = null;
  }
  window.OzHeart = { open: openSheet, close: closePanel };

  function refreshHearts(id) {
    document.querySelectorAll('[data-oz-heart="' + id + '"]').forEach(function (b) {
      var s = byId[id], on = !!saves[id];
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
      b.setAttribute("aria-label", heartLabel(s, on) + " · " + s.name);
    });
    document.querySelectorAll('[data-oz-count="' + id + '"]').forEach(function (c) { c.textContent = savedCount(byId[id]) + " saved"; });
  }

  /* ---- Trip planner -------------------------------------------------- */
  var SUNRISE = 7 * 60 + 45, SUNSET = 16 * 60 + 30, BUFFER = 30;
  var trip = { located: false, start: "", leave: "now", leaveAt: "09:00", home: "18:00" };
  function hm(v, fb) { var m = /^(\d{1,2}):(\d{2})/.exec(v || ""); return m ? +m[1] * 60 + +m[2] : fb; }
  function plan(s, leave, homeBy) {
    var arrive = leave + s.driveMin, depart = arrive + s.activityMin, home = depart + s.driveMin;
    var fits = !s.flags.closed && home + BUFFER <= homeBy;
    var flags = [];
    if (!s.afterDark && ((depart % 1440) > SUNSET || (arrive % 1440) < SUNRISE || depart >= 1440))
      flags.push({ k: "day", t: (arrive % 1440) < SUNRISE ? "Arrive before sunrise · 7:45 AM" : "Dark by 4:30 PM · sunset" });
    if (s.flags.access) flags.push({ k: "acc", t: s.flags.access });
    return { s: s, arrive: arrive, depart: depart, home: home, fits: fits, flags: flags };
  }
  function tripCard(p) {
    var s = p.s;
    return '<article tabindex="0" class="ozt-card' + (p.fits ? "" : " nofit") + '" data-oze-spot="' + s.id + '" data-open-spot="' + s.id + '">' +
      '<div class="ozt-top"><img class="ozt-th" src="' + s.photo + '" alt="" loading="lazy" decoding="async" />' +
        '<div class="ozt-ttl"><span class="ozt-t">' + esc(s.name) + '</span><span class="ozt-m">' + esc(s.area) + " · " + esc(s.kind) + "</span></div>" +
        heart(s, { compact: true }) + "</div>" +
      '<dl class="ozt-stats"><div><dt>Drive</dt><dd>' + dur(s.driveMin) + "</dd></div><div><dt>Time there</dt><dd>" + dur(s.activityMin) + "</dd></div>" +
        "<div><dt>Est. home</dt><dd>" + clock(p.home) + "</dd></div></dl>" +
      (p.flags.length ? '<div class="ozt-flags">' + p.flags.map(function (f) {
        return '<span class="ozt-flag ozt-flag-' + f.k + '">' + svg(f.k === "day" ? IC.sunset : IC.alert) + "<span>" + esc(f.t) + "</span></span>";
      }).join("") + "</div>" : "") +
    '</article><button class="oz-use" data-plan-spot="'+s.id+'">Plan this trip</button>';
  }
  function tripWindow() {
    var d = new Date(window.demoCalendarNow()), nowMin = d.getHours() * 60 + d.getMinutes();
    var leave = trip.leave === "now" ? nowMin : hm(trip.leaveAt, 540);
    var homeBy = hm(trip.home, 1080);
    if (homeBy <= leave) homeBy += 1440; // home time already passed today: home tomorrow
    return {leave, homeBy};
  }
  const destination=document.getElementById('ozDestination');
  const date=document.getElementById('ozDate');
  const itinerary=document.getElementById('ozItinerary');
  function startPlanner(id){
    if(detail.id) detail.close();
    if(byId[id]) destination.value=id;
    document.querySelector('[data-oz-tab="trip"]').click();
    renderTrip();
    requestAnimationFrame(()=>document.querySelector('#ozTrip').scrollIntoView({block:'start'}));
  }
  function initPlanner(){
    destination.replaceChildren(...SPOTS.map(s=>new Option(s.name,s.id)));
    destination.value='silverfalls';
    date.min=date.value=DemoOutings.minimumDate();
    destination.onchange=renderTrip;
    date.onchange=()=>{
      const later=date.value!==DemoOutings.minimumDate();
      document.querySelector('[data-ozt-leave="now"]').disabled=later;
      if(later) document.querySelector('[data-ozt-leave="later"]').click();
      renderTrip();
    };
    const el=document.querySelector('#ozTrip');
    el.querySelector('[data-ozt-leave="later"]').click();
    el.addEventListener('click',e=>{
      const button=e.target.closest('[data-plan-spot]');
      if(button)startPlanner(button.dataset.planSpot);
    },true);
  }
  function drawPlan(p,leave){
    const s=p.s;
    const times=[['Leave',leave],['Meet',p.arrive],['Head back',p.depart],['Home',p.home]];
    itinerary.innerHTML='<article class="oz-route"><div class="oz-scenery"><img alt="" src="'+esc(s.photo)+'"><strong>'+esc(s.name)+'</strong></div>'+
      '<dl>'+times.map(([label,min])=>'<div><dt>'+label+'</dt><dd>'+clock(min)+'</dd></div>').join('')+'</dl>'+
      '<p>'+esc(s.flags.closed?'Seasonal closure':p.fits?'Fits with a 30 minute buffer.':'Allow more time or choose a closer spot.')+'</p>'+
      p.flags.map(f=>'<p>'+esc(f.t)+'</p>').join('')+
      (s.flags.closed?'':'<div class="oz-actions"><button data-visibility="private">Invite friends</button><button data-visibility="public">Public outing</button></div>')+'</article>';
    itinerary.querySelectorAll('button').forEach(btn=>btn.onclick=()=>{
      if(!date.reportValidity())return;
      const [year,month,day]=date.value.split('-').map(Number);
      const meet=new Date(year,month-1,day,0,p.arrive);
      const pad=n=>String(n).padStart(2,'0');
      const visibility=btn.dataset.visibility;
      window.openForm('hostOuting',{spot:s.id,plan:{
        title:s.name+' · '+s.kind,visibility,
        date:[meet.getFullYear(),pad(meet.getMonth()+1),pad(meet.getDate())].join('-'),
        time:pad(meet.getHours())+':'+pad(meet.getMinutes()),
        plan:'Meet at '+clock(p.arrive%1440)+'. Plan for '+dur(s.activityMin)+' here and head back at '+clock(p.depart-(p.arrive>=1440?1440:0))+'.'
      }});
    });
  }
  function privatePlan(o){
    const card=document.createElement('article');
    card.className='oz-route';
    const invite=o.title+'\n'+DemoOutingCard.when(o)+' · '+o.meeting+'\n'+o.description+'\nLet me know if you can make it.';
    card.innerHTML='<small>Invite only · This tab</small><h3>'+esc(o.title)+'</h3><p>'+esc(DemoOutingCard.when(o))+' · '+esc(o.meeting)+'</p>'+
      '<div class="oz-actions"><button>Share invite</button><button>Make public</button></div>'+
      '<p role="status"></p><details><summary>Guest list · '+o.guests.length+' invited</summary><form><input required maxlength="60" placeholder="Friend’s name" aria-label="Friend’s name"><button>Add</button></form><div></div></details>';
    const [share,convert]=card.querySelectorAll('button');
    share.onclick=async()=>{
      const message=card.querySelector('[role=status]');
      try{
        if(navigator.share)await navigator.share({text:invite});
        else {await navigator.clipboard.writeText(invite);message.textContent='Invite copied. Paste it in a message.'}
      }catch(error){if(error.name!=='AbortError')message.textContent=invite}
    };
    convert.onclick=()=>window.openForm('hostOuting',{spot:o.spot,privateId:o.id,plan:{
      title:o.title,visibility:'public',date:o.date,time:o.time,plan:o.description,cap:o.capacity,
      nudity:o.nudity,'public-area':o.meeting,meet:o.privateMeeting,difficulty:o.difficulty
    }});
    if(o.visibility==='public'){
      card.querySelector('small').textContent='Public outing · Private guest tracker';
      convert.remove();
    }
    const form=card.querySelector('form');
    function drawGuests(){
      card.querySelector('summary').textContent='Guest list · '+o.guests.length+' tracked';
      const list=form.nextElementSibling;
      list.replaceChildren();
      o.guests.forEach((guest,i)=>{
        const row=document.createElement('label');
        row.textContent=guest.name;
        const status=document.createElement('select');
        for(const val of ['To invite','Invited','Going','Maybe','Declined','Remove'])status.add(new Option(val,val));
        status.value=guest.status;
        status.onchange=()=>{
          if(status.value==='Remove')o.guests.splice(i,1);
          else guest.status=status.value;
          DemoOutings.saveGuests(o.id,o.guests);
          drawGuests();
        };
        row.append(status);list.append(row);
      });
    }
    form.onsubmit=e=>{
      e.preventDefault();
      const name=form.elements[0].value.trim();
      if(!name)return;
      o.guests.push({name,status:'To invite'});
      DemoOutings.saveGuests(o.id,o.guests);
      form.reset();drawGuests();
    };
    drawGuests();
    return card;
  }
  function renderTrip() {
    var root = document.getElementById("ozTrip");
    if (!root) return;
    const {leave,homeBy}=tripWindow();
    if(destination.value)drawPlan(plan(byId[destination.value],leave,homeBy),leave);
    var plans = SPOTS.map(function (s) { return plan(s, leave, homeBy); });
    var fit = plans.filter(function (p) { return p.fits; }).sort(function (a, b) { return a.flags.length - b.flags.length || b.s.activityMin - a.s.activityMin; });
    var no = plans.filter(function (p) { return !p.fits; }).sort(function (a, b) { return a.home - b.home; });
    var from = trip.start.trim() ? trip.start.trim() : trip.located ? "Current location · Portland" : "Portland";
    var sum = root.querySelector("[data-ozt-sum]");
    if (sum) sum.innerHTML = "<span>From " + esc(from) + "</span><span>Leave " + (trip.leave === "now" ? "now · " + clock(leave) : clock(leave)) + "</span><span>Home by " + clock(homeBy) + "</span><span>" + BUFFER + " min buffer</span>";
    var res = root.querySelector("[data-ozt-results]");
    if (res) {
      res.innerHTML = (fit.length ? fit.map(tripCard).join("") :
        '<p class="ozt-empty">Nothing fits before ' + clock(homeBy) + ". Try a later home time or leave earlier.</p>") +
        (no.length ? '<div class="ozt-subh">Needs more time or closed <span>' + no.length + "</span></div>" + no.map(tripCard).join("") : "") +
        '<p class="ozt-fine">Sample drive times from Portland. Fits when drive there, time there, drive home and a ' + BUFFER + " min buffer land by your home time. Check official conditions before you go.</p>";
    }
    renderSaved();
  }
  function savedMatch(id) {
    var st = window.OzMatch && window.OzMatch.status(id);
    if (st && st.status === "matched") return '<button type="button" class="ozt-match got" data-oze-inbox>' + svg(IC.users) + "Matched · open Inbox</button>";
    if (st && st.status === "waiting") return '<p class="ozt-wait">Waiting for a match · you&rsquo;ll get an Inbox notification</p>';
    return '<button type="button" class="ozt-match" data-ozh-matchrow="' + esc(id) + '">' + svg(IC.users) + "Match me with Trail Mate</button>";
  }
  function renderSaved() {
    var box = document.querySelector("#ozTrip [data-ozt-saved]");
    if (!box) return;
    var all = OzSaves.all();
    if (!all.length) {
      box.innerHTML = '<p class="ozt-empty">Nothing saved yet. Tap a heart on any destination to pick days and times.</p>';
      return;
    }
    box.innerHTML = all.map(function (sv) {
      var s = byId[sv.id] || { id: sv.id, name: sv.name, area: "", photo: "", trail: true, saves: 0, flags: {} };
      return '<article tabindex="0" class="ozt-saved" data-oze-spot="' + esc(s.id) + '" data-open-spot="' + esc(s.id) + '">' +
        (s.photo ? '<img class="ozt-th" src="' + s.photo + '" alt="" loading="lazy" decoding="async" />' : "") +
        '<div class="ozt-ttl"><span class="ozt-t">' + esc(s.name) + '</span><span class="ozt-m ozt-when">' + esc(choiceLine(sv)) + "</span></div>" +
        (byId[sv.id] ? heart(s, { compact: true }) : "") +
        savedMatch(s.id) +
      "</article>";
    }).join("");
  }

  /* ---- Events ------------------------------------------------------- */
  // Ride shortcuts: Demo B's own data-form handler opens the ride flow.
  // Capture first (window runs before document) to know which destination
  // to carry, then fill the open flow's optional field once it renders.
  window.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#ozExplore [data-oze-ride]");
    if (!b || !picked) return;
    // The flow may redraw its form after opening, so keep the value in
    // place until it has held for a few ticks (about 2 s at most).
    var name = byId[picked].name, val = "Outzide · " + name, tries = 0, held = 0;
    (function fill() {
      var sheets = document.querySelectorAll("dialog.flow-sheet[open]");
      var inp = sheets.length && sheets[sheets.length - 1].querySelector('input[name="event"]');
      var form = !inp && (document.querySelector('.form-card[data-form-card="' + b.getAttribute("data-form") + '"]:not([hidden])'));
      var el = inp || (form && form.querySelectorAll("input.f-in")[1]);
      var want = inp ? val : name;
      if (el) {
        if (el.value === want) held++;
        // No input event: a carried value is not a member edit, so closing
        // the untouched flow must not ask to discard changes.
        else if (!el.value) { el.value = want; held = 0; }
        else return; // the member typed something: leave it
      }
      if (held < 4 && ++tries < 40) setTimeout(fill, 50);
    })();
  }, true);

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (!t.closest) return;
    var h = t.closest("[data-oz-heart]");
    if (h && h.closest('.world[data-world="outzide"]')) { e.preventDefault(); openSheet(h.getAttribute("data-oz-heart"), null, h); return; }
    var mr = t.closest("[data-ozh-matchrow]");
    if (mr) {
      var mid = mr.getAttribute("data-ozh-matchrow"), msv = saves[mid];
      if (msv && window.OzMatch) { window.OzMatch.optIn(mid, { days: msv.days, times: msv.times }); renderSaved(); }
      return;
    }
    if (t.closest("[data-oze-inbox]")) { if (window.OzMatch) window.OzMatch.openInbox(); return; }
    var dp = t.closest("#ozExplore [data-oze-dest-pick]");
    if (dp) { destPick(dp.getAttribute("data-oze-dest-pick")); return; }
    if (!t.closest("#ozExplore .oze-dest")) destClose();
    var p = t.closest("#ozExplore [data-oze-pick]");
    if (p) { pick(p.getAttribute("data-oze-pick")); return; }
    if (t.closest("#ozExplore [data-oze-carry-clear]")) { pick(null); return; }
    var loc = t.closest("#ozTrip [data-ozt-loc]");
    if (loc) {
      trip.located = !trip.located;
      loc.setAttribute("aria-pressed", String(trip.located));
      loc.classList.toggle("on", trip.located);
      var l = loc.querySelector("[data-ozt-loc-l]");
      if (l) l.textContent = trip.located ? "Current location · Portland" : "Use current location";
      if (trip.located) { trip.start = ""; var si = document.querySelector("#ozTrip [data-ozt-start]"); if (si) si.value = ""; }
      renderTrip();
      return;
    }
    var lv = t.closest("#ozTrip [data-ozt-leave]");
    if (lv) {
      trip.leave = lv.getAttribute("data-ozt-leave");
      document.querySelectorAll("#ozTrip [data-ozt-leave]").forEach(function (b) {
        var on = b === lv; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on));
      });
      var lt = document.querySelector("#ozTrip [data-ozt-leave-time]");
      if (lt) lt.hidden = trip.leave !== "later";
      renderTrip();
      return;
    }
    if (t.closest('[data-oz-tab="trip"]')) renderTrip();
  });
  document.addEventListener("input", function (e) {
    if (e.target.matches && e.target.matches("#ozExplore [data-oze-dest-in]")) { destAt = -1; destDraw(); }
  });
  document.addEventListener("keydown", function (e) {
    if (!e.target.matches || !e.target.matches("#ozExplore [data-oze-dest-in]")) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!destHits.length) return;
      e.preventDefault();
      destAt = (destAt + (e.key === "ArrowDown" ? 1 : destHits.length - 1) + (destAt < 0 && e.key === "ArrowUp" ? 1 : 0)) % destHits.length;
      destDraw();
    } else if (e.key === "Enter") {
      if (destHits.length) { e.preventDefault(); destPick(destHits[destAt > -1 ? destAt : 0].id); }
    } else if (e.key === "Escape") destClose();
  });
  function onField(e) {
    var t = e.target;
    if (!t.closest || !t.closest("#ozTrip")) return;
    if (t.matches("[data-ozt-start]")) {
      trip.start = t.value;
      if (t.value.trim() && trip.located) {
        trip.located = false;
        var loc = document.querySelector("#ozTrip [data-ozt-loc]");
        if (loc) { loc.classList.remove("on"); loc.setAttribute("aria-pressed", "false"); var l = loc.querySelector("[data-ozt-loc-l]"); if (l) l.textContent = "Use current location"; }
      }
    } else if (t.matches("[data-ozt-home]")) trip.home = t.value || "18:00";
    else if (t.matches("[data-ozt-leave-time]")) trip.leaveAt = t.value || "09:00";
    else return;
    renderTrip();
  }
  document.addEventListener("input", onField);
  document.addEventListener("change", onField);

  function describeSpot(id) {
    const s=byId[id];
    if (!s) return null;
    const info=window.demoSpotConditions(id) || {};
    const {leave,homeBy}=tripWindow(), p=plan(s,leave,homeBy);
    const button=(key,text)=>'<button type="button" class="gm-button" data-wd="'+key+'">'+text+'</button>';
    const fact=(label,value)=>value ? '<div><dt>'+label+'</dt><dd>'+esc(value)+'</dd></div>' : '';
    const related=SPOTS.filter(x=>x.id!==id && !x.flags.closed)
      .sort((a,b)=>Number(b.activity===s.activity)-Number(a.activity===s.activity) ||
        Math.abs(a.driveMin-s.driveMin)-Math.abs(b.driveMin-s.driveMin)).slice(0,4);
    return {
      title:s.name, meta:s.area, color:'#ff7b00', image:s.photo, inspect:'View photo',
      heart:heart(s)+actBadge(s), kicker:s.kind, status:count(s),
      body:'<div class="wd-trail"><div class="wd-mate"></div></div><div class="wd-times"></div>'+
        '<div class="wd-trip"><dl class="wd-route">'+fact('Drive',dur(s.driveMin))+fact('Visit',dur(s.activityMin))+fact(p.home>=1440?'Tomorrow':'Back by',clock(p.home%1440))+'</dl>'+
        '<p class="gm-fine">'+(s.flags.closed?'Closed for the season':p.fits?'Fits your trip':'Outside your time window')+
        ' · Leave '+clock(leave)+' · Home by '+clock(homeBy)+'</p>'+
        '<p class="gm-fine">Sample times from Portland. Trip planner allows 30 extra minutes.</p>'+
        p.flags.filter(f=>f.k==='day').map(f=>'<p class="gm-fine">'+esc(f.t)+'</p>').join('')+
        '<button class="gm-button" data-wd="trip">Adjust in Trip planner</button></div>'+
        (s.note?'<p class="gm-description">'+esc(s.note)+'</p>':'')+
        '<div class="gm-detail-actions">'+button('host','Host outing')+button('ride','Find a ride')+button('offer','Offer a ride')+button('checkin','Check in & chat')+'</div>'+
        window.ZayShare.button('outzide',id)+
        '<div class="wd-outings"></div>'+
        '<details open><summary>Conditions · sample</summary><dl class="gm-facts">'+
        fact('Access',s.flags.access||info.access)+fact('Season',info.season)+fact('Weather',info.wx)+fact('Wind',info.wind)+
        '</dl><p class="gm-fine">Check current conditions with the managing agency before leaving.</p></details>'+
        (info.wall?'<details><summary>Trail notes</summary><p class="gm-description">'+esc(info.wall)+'</p></details>':''),
      more:'More to explore',related:related.map(x=>({id:x.id,title:x.name,meta:x.kind+' · '+dur(x.driveMin),image:x.photo}))
    };
  }
  function syncMate() {
    const id=detail.id, box=detail.stage.querySelector('.wd-mate');
    if (!id || !box) return;
    const saved=saves[id], match=window.OzMatch?.status(id);
    const matched=match?.status==='matched', waiting=match?.status==='waiting';
    const line=matched ? match.line.replace(byId[id].name+' · ','') : saved ? choiceLine(saved) : 'Save your availability privately. Choose whether to match after saving.';
    box.innerHTML='<div class="wd-mate-copy"><b>Trail Mate</b><span>'+esc(line)+'</span></div>'+
      '<button type="button" class="gm-button" data-wd="'+(matched?'group':waiting?'stop':saved?'match':'times')+'">'+
      (matched?'Open chat':waiting?'Stop waiting':saved?'Match me':'Pick times')+'</button>'+
      (waiting?'<span>Waiting for a match</span>':'')+
      (saved?'<button type="button" class="wd-edit" data-wd="times">Edit times</button>':'');
  }
  function syncOutings(){
    const box=detail.stage.querySelector('.wd-outings');
    if (!box) return;
    const outings=window.DemoOutings.all().filter(o=>o.spot===detail.id && o.status!=='Cancelled');
    box.innerHTML=outings.map(o=>'<button type="button" class="gm-button" data-wd="outing" data-outing-id="'+esc(o.id)+'">'+esc(o.title)+' · '+esc(o.date)+'</button>').join('');
  }
  function spotAction(key,id,button) {
    const s=byId[id], ctx={spot:id};
    if(key==='times') openSheet(id,null,button);
    if(key==='match' && saves[id]) {
      const result=OzMatch.optIn(id,{days:saves[id].days,times:saves[id].times});
      openSheet(id,{match:result},button);
    }
    if(key==='group') OzMatch.openChat(OzMatch.status(id).thread.key);
    if(key==='stop') { OzMatch.optOut(id); closePanel(); syncMate(); }
    if(key==='host') window.openForm('hostOuting',ctx);
    if(key==='checkin') window.DemoFlows.open('G24',{id:catalogue[id]});
    if(key==='outing') window.openDemoOuting(button.dataset.outingId,button);
    if(key==='ride'||key==='offer') window.DemoFlows.open('G27',{mode:key==='ride'?'Get a ride':'Give a ride',event:'Outzide · '+s.name});
    if(key==='trip') startPlanner(id);
  }
  const detail=WorldDetails.create('outzide','OUTZIDE',describeSpot,spotAction);
  window.OzDetails={
    openPin(record) {
      const id=Object.keys(catalogue).find(k=>catalogue[k]===record);
      if (!id) return false;
      window.__snapTo('full');
      return this.open(id);
    },
    open(id,trigger){
    if (!byId[id]) return false;
    return detail.show(id,trigger);
  }};
  detail.stage.addEventListener('wd-change',()=>{
    if (panel && (detail.stage.contains(panel) || !panel.isConnected)) closePanel();
    if(detail.id) pick(detail.id);
    syncMate();syncOutings();
  });
  document.addEventListener('demo:outings-changed',syncOutings);
  document.addEventListener('keydown',e=>{
    if(e.target.matches('#ozTrip [data-open-spot]') && ['Enter',' '].includes(e.key)){
      e.preventDefault();e.target.click();
    }
  });

  OzSaves.onChange(function (id) { refreshHearts(id); renderSaved(); syncMate(); });
  function hookMatch() { if (window.OzMatch && !hookMatch.done) { hookMatch.done = true; window.OzMatch.onChange(renderSaved); window.OzMatch.onChange(syncMate); } }

  function installExplore(){
    const world=document.querySelector('.world[data-world="outzide"]');
    const browse=worldBrowse({
      name:'Outzide',copy:['Oregon & Washington','Get out there.','Find a trail, a ride or someone to go with.','Plan a trip'],
      elastic:true,placeholder:'Search spots or trails',location:'PNW',
      modes:[['browse','Discover'],['mates','Trail Mate'],['saved','Saved']],
      filters:[['all','All activities'],...Object.entries(ACT)],
      sorts:[['season','In season'],['drive','Drive time'],['popular','Most saved'],['az','A–Z']],
      title:'Explore destinations',savedTitle:'Your trail list',singular:'destination',plural:'destinations',
      empty:'No saved spots here',spotlight:'In season',openLabel:'View destination',
      isSaved:id=>!!saves[id],
      save(id,btn){
        detail.show(id,btn);
        openSheet(id,null,detail.stage.querySelector('.oz-heart'));
      },
      open:(id,el)=>detail.show(id,el),
      post:()=>startPlanner(),
      onMode(mode,extra){extra.hidden=mode!=='mates'}
    });
    const explore=document.querySelector('#ozExplore');
    explore.before(browse.root);
    world.classList.add('gm-on','wb-outzide');
    browse.extra.append(explore.querySelector('.oze-how'));
    browse.extra.hidden=true;
    const matches=document.createElement('div');
    matches.className='wb-matches';
    browse.extra.append(matches);
    function sync(){
      const ordered=[...SPOTS].sort((a,b)=>Number(b.season.includes(season()))-Number(a.season.includes(season())));
      const rank=['timberline','trillium','silverfalls','bagby','skibowl'];
      const order=s=>rank.indexOf(s.id)<0?99:rank.indexOf(s.id);
      const first=ordered.filter(s=>s.season.includes(season())).sort((a,b)=>order(a)-order(b));
      browse.update([...first,...ordered.filter(s=>!first.includes(s))].map(s=>({
        id:s.id,title:s.name,src:s.photo,cat:s.kind,tags:[s.activity],seller:s.area,area:dur(s.activityMin)+' visit',
        price:s.flags.closed?'Seasonal closure':dur(s.driveMin)+' drive',drive:s.driveMin,popularity:savedCount(s),
        note:s.note,closed:!!s.flags.closed
      })));
      matches.replaceChildren();
      for(const s of SPOTS){
        const match=window.OzMatch?.status(s.id);
        if(!saves[s.id]&&(!match||match.status==='none'))continue;
        const btn=document.createElement('button');
        btn.className='gm-button';
        btn.textContent=match?.status==='matched'?match.line+' · Chat':s.name+(match?.status==='waiting'?' · Waiting':' · Pick a match');
        btn.onclick=()=>match?.status==='matched'?OzMatch.openChat(match.thread.key):detail.show(s.id,btn);
        matches.append(btn);
      }
    }
    sync();OzSaves.onChange(sync);window.OzMatch?.onChange(sync);
    const outings=document.getElementById('ozOutings');
    const publicList=document.createElement('section');
    publicList.className='wb-outing-list';
    browse.root.after(publicList);
    function listOutings(){
      const items=window.DemoOutings.all().filter(o=>o.status!=='Cancelled').sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
      outings.replaceChildren(...DemoOutings.privatePlans().map(privatePlan),...DemoOutings.hostedPlans().map(privatePlan));
      publicList.innerHTML=items.length?'<h3>Public outings</h3>':'';
      const list=publicList;
      for(const o of items){
        const btn=document.createElement('button');
        btn.className='wb-outing';
        btn.innerHTML='<img alt="" src="'+esc(window.DemoOutingArt(o.spot))+'"><span><small>'+esc(DemoOutingCard.when(o))+'</small><b>'+esc(o.title)+'</b>'+esc(o.spotName)+' · '+esc(o.difficulty)+' · Up to '+Number(o.capacity)+'</span>';
        btn.onclick=event=>window.openDemoOuting(o.id,event.currentTarget);
        list.append(btn);
      }
      if(items.length){
        const heading=document.createElement('h3');
        heading.textContent='Join a public outing';
        outings.append(heading);
        for(const button of list.querySelectorAll('button')){
          const copy=button.cloneNode(true);copy.onclick=button.onclick;outings.append(copy);
        }
      }
    }
    listOutings();
    document.addEventListener('demo:outings-changed',listOutings);
    new MutationObserver(listOutings).observe(document.body,{attributes:true,attributeFilter:['data-pov']});
  }
  function init() {
    initPlanner();
    installExplore();
    hookMatch();
    renderExplore();
    renderTrip();
    setInterval(function () {
      var pane = document.querySelector('.world[data-world="outzide"] [data-oz-pane="trip"]');
      if (pane && !pane.hidden && trip.leave === "now") renderTrip();
    }, 60000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  // hike-please.js (window.OzMatch) loads after this file.
  window.addEventListener("load", function () { hookMatch(); renderSaved(); });
})();
