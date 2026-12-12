/* Placez redesign (Dec 9): a directory that works.
   Mood cards, category tabs, search, Open now, sort and neighborhoods all
   narrow one list. A card opens a detail sheet with computed hours, tags,
   save, directions and "Ask about it" into the Inbox. Saved placez persist
   in localStorage. Place ids match the ids the rest of Demo B already uses
   (eagle, ccs, hawks, sanctuary, the-sports-bra, ...), and "Events, rides
   and more" hands off to the existing place card through [data-place]. */
(function () {
  "use strict";

  var world = document.querySelector('.world[data-world="placez"]');
  var root = document.getElementById("pzr");
  if (!world || !root) return;

  /* ---------- data ---------- */
  var CAT = {
    bars:       { label: "Bars",       c: "#FF1FA0" },
    cafes:      { label: "Cafes",      c: "#D4FF00" },
    food:       { label: "Food",       c: "#FF7B00" },
    culture:    { label: "Culture",    c: "#00FFFF" },
    shops:      { label: "Shops",      c: "#2BFF00" },
    services:   { label: "Services",   c: "#2E5BFF" }
  };
  var MOOD = {
    coffee:    { label: "Coffee & conversation", title: "A slower start." },
    eat:       { label: "Something good to eat", title: "Make a little room." },
    night:     { label: "A night out",           title: "Find your people." },
    different: { label: "Something different",   title: "Follow your curiosity." }
  };
  /* h: [open, close] daily, close past 24 runs into the next morning.
     wk: per weekday overrides, index 0 = Sunday, null = closed.
     appt: by appointment only. */
  var P = [
    { id: "badlands", name: "Badlands", logo: "BD", g: "#3a1f2b", cats: ["bars"], moods: ["night"], area: "Old Town", kind: "Video bar & dance club", h: [16, 26], tags: ["21+", "Dance floor", "Video bar"] },
    { id: "camp-bar", name: "Camp Bar PDX", logo: "CB", g: "#1e2c3a", cats: ["bars"], moods: ["night"], area: "Downtown", kind: "Gayborhood bar", h: [14, 24], tags: ["21+", "Happy hour", "Karaoke nights"] },
    { id: "ccs", name: "CC Slaughters", logo: "CC", g: "#2c1e33", cats: ["bars"], moods: ["night"], area: "Old Town", addr: "219 NW Davis St", kind: "Nightclub · dance floor", h: [15, 26], wk: [[14, 26], [17, 24], [17, 24], [17, 24], [15, 26], [15, 26], [15, 26]], tags: ["21+", "Since 1981", "Weekly drag", "Two rooms"], friends: 6 },
    { id: "eagle", name: "Eagle Portland", logo: "EG", g: "#33231a", cats: ["bars"], moods: ["night"], area: "North Lombard", addr: "835 N Lombard St", kind: "Leather & Levi bar", h: [14, 26], tags: ["21+", "Leather", "Patio", "Cash-friendly"], friends: 9 },
    { id: "sanctuary", name: "Sanctuary Club", logo: "SC", g: "#1e3329", cats: ["bars", "culture"], moods: ["night"], area: "Pearl District", addr: "33 NW 9th Ave", kind: "Club & event space", h: [19, 26], wk: [null, null, null, [19, 26], [19, 26], [19, 26], [19, 26]], tags: ["21+", "Members & guests", "Consent-forward", "Drag"], friends: 5 },
    { id: "crush", name: "Crush Bar", logo: "CR", g: "#33261e", cats: ["bars"], moods: ["night", "eat"], area: "Buckman", addr: "1400 SE Morrison St", kind: "Bar & kitchen", h: [15, 26], tags: ["21+", "Patio", "Dance floor"], friends: 2 },
    { id: "the-sports-bra", name: "The Sports Bra", logo: "SB", g: "#3a2b1c", cats: ["bars", "food"], moods: ["eat", "night"], area: "Central Eastside", addr: "2512 SE Ankeny St", kind: "Women's sports bar & kitchen", h: [9, 23], tags: ["Family friendly", "Women's sports", "Big screens"], friends: 4 },
    { id: "coffee-beer", name: "Coffee Beer", logo: "CB", g: "#2e2a1a", cats: ["cafes"], moods: ["coffee"], area: "Portland", kind: "Queer-owned vegan coffee shop", h: [8, 20], tags: ["Queer-owned", "Vegan", "Laptop friendly"] },
    { id: "either-or", name: "Either/Or", logo: "E/O", g: "#1f2d2a", cats: ["cafes"], moods: ["coffee"], area: "N Portland", kind: "Coffee bar · zero-proof drinks", h: [8, 14], tags: ["Zero-proof", "Coffee", "Tea"] },
    { id: "gigis-cafe", name: "GiGi’s Cafe", logo: "GG", g: "#3a2a1c", cats: ["cafes", "food"], moods: ["coffee", "eat"], area: "SW Portland", kind: "Neighborhood brunch cafe", h: [8, 15], tags: ["Brunch", "Coffee", "Patio"] },
    { id: "mis-tacones", name: "Mis Tacones", logo: "MT", g: "#4a1f2e", cats: ["food"], moods: ["eat"], area: "Buckman", addr: "SE Morrison St", kind: "Vegan Mexican · family-run", h: [11, 22], wk: [[11, 22], null, [11, 22], [11, 22], [11, 22], [11, 22], [11, 22]], tags: ["Vegan", "Family-run", "Mural wall"], friends: 3 },
    { id: "alberta", name: "Alberta Rose Theatre", logo: "AR", g: "#2d1e33", cats: ["culture"], moods: ["different", "night"], area: "Alberta Arts", addr: "3000 NE Alberta St", kind: "Historic 300-seat theater", h: [18, 23], wk: [[17, 22], null, null, null, [18, 23], [18, 23], [18, 23]], tags: ["Burlesque", "Live music", "Comedy", "All ages shows"] },
    { id: "honeyed-words", name: "Honeyed Words", logo: "HW", g: "#3a2a1c", cats: ["shops", "culture"], moods: ["different", "coffee"], area: "NE Portland", kind: "Queer bookstore", h: [11, 19], tags: ["Queer-owned", "Books", "Readings"] },
    { id: "backstory-books", name: "Backstory Books & Yarn", logo: "BB", g: "#2b1e33", cats: ["shops", "culture"], moods: ["different"], area: "SE Hawthorne", kind: "Bookstore & yarn shop", h: [11, 18], tags: ["Books", "Yarn", "Knit nights"] },
    { id: "arium-botanicals", name: "Arium Botanicals", logo: "AB", g: "#1c3322", cats: ["shops"], moods: ["different"], area: "Eliot", kind: "Houseplant shop", h: [11, 18], tags: ["Plants", "Gifts", "Repotting"] },
    { id: "red-light", name: "Red Light", logo: "RL", g: "#1e2c3a", cats: ["shops"], moods: ["different"], area: "Buckman", kind: "Vintage & costumes", h: [10, 20], tags: ["Vintage", "Costumes", "Drag-ready"] },
    { id: "best-coast-barber", name: "Best Coast Barber Co.", logo: "BC", g: "#1e2c3a", cats: ["services"], moods: [], area: "Downtown", kind: "Barbershop & salon", h: [10, 19], wk: [null, [10, 19], [10, 19], [10, 19], [10, 19], [10, 19], [10, 19]], tags: ["Walk-ins", "Gender-neutral pricing"] },
    { id: "greenhouse-hair", name: "Greenhouse Hair Collective", logo: "GH", g: "#1c3322", cats: ["services"], moods: [], area: "Slabtown", kind: "Hair salon", appt: true, tags: ["By appointment", "Color", "Cuts"] },
    { id: "limelight-salon", name: "Limelight Salon", logo: "LS", g: "#33231a", cats: ["services"], moods: [], area: "NE Portland", kind: "Cuts, color & styling", h: [10, 18], wk: [null, null, [10, 18], [10, 18], [10, 18], [10, 18], [10, 18]], tags: ["Color", "Styling"] },
    { id: "enjoy-co-hair", name: "Enjoy Co. Hair Studio", logo: "EC", g: "#3a1f2b", cats: ["services"], moods: [], area: "Central Eastside", kind: "Barbering & color", appt: true, tags: ["By appointment", "Barbering", "Color"] },
    { id: "full-spectrum-therapy", name: "Full Spectrum Therapy", logo: "FS", g: "#1f2d2a", cats: ["services"], moods: [], area: "SE Portland", kind: "LGBTQ+ affirming therapy", appt: true, tags: ["By appointment", "Telehealth", "Affirming care"] },
    { id: "everybodys-bodywork", name: "Everybody’s Bodywork", logo: "EB", g: "#2e2a1a", cats: ["services"], moods: ["different"], area: "Roseway", kind: "Massage & bodywork", appt: true, tags: ["By appointment", "Massage"] },
    { id: "hawks", name: "Hawks PDX", logo: "HP", g: "#4d2c0d", cats: ["services"], moods: ["different", "night"], area: "SE Portland", addr: "335 SE 99th Ave", kind: "Community spa", h: [10, 26], wk: [[10, 28], [10, 26], [10, 26], [10, 26], [10, 26], [10, 30], [10, 30]], tags: ["18+", "Sauna", "Hot tub", "Themed nights"], friends: 6 },
    { id: "fuzzy-pits-tattoo", name: "Fuzzy Pits Tattoo", logo: "FP", g: "#2c1e33", cats: ["services"], moods: ["different"], area: "Central Eastside", kind: "Tattoo studio", h: [12, 20], wk: [null, null, [12, 20], [12, 20], [12, 20], [12, 20], [12, 20]], tags: ["Walk-in Fridays", "Custom work"] },
    { id: "inbundance-wealth", name: "Inbundance Wealth Management", logo: "IW", g: "#1e2c3a", cats: ["services"], moods: [], area: "Central Eastside", kind: "Financial planning", appt: true, tags: ["By appointment", "Planning"] },
    { id: "courtney-ahn-design", name: "Courtney Ahn Design", logo: "CA", g: "#3a2a1c", cats: ["services"], moods: [], area: "Portland", kind: "Identity design & illustration", appt: true, tags: ["By appointment", "Design"] },
  ];
  var BY = Object.create(null);
  P.forEach(function (p) { BY[p.id] = p; });

  /* SVG logos (production directory-logos, white variants) for the places
     that have one. Places without an SVG logo on hand keep a clean,
     empty slot — no monogram, no invented art. */
  var LOGO_FILES = {
    "badlands": "badlands-white.svg",
    "camp-bar": "campbarpdx-white.svg",
    "ccs": "ccslaughters-white.svg",
    "eagle": "eagleportland-white.svg",
    "sanctuary": "sanctuaryclub-white.svg",
    "the-sports-bra": "thesportsbra-white.svg",
    "coffee-beer": "coffeebeer-white.svg",
    "either-or": "eitheror-white.svg",
    "gigis-cafe": "gigiscafe-white.svg",
    "mis-tacones": "mistacones-white.svg",
    "alberta": "albertarosetheatre-white.svg",
    "honeyed-words": "honeyedwords-white.svg",
    "backstory-books": "backstorybooksandyarn-white.svg",
    "arium-botanicals": "ariumbotanicals-white.svg",
    "best-coast-barber": "bestcoastbarberco-white.svg",
    "greenhouse-hair": "greenhousehaircollective-white.svg",
    "enjoy-co-hair": "enjoy-co-hair-studio-white.svg",
    "full-spectrum-therapy": "fullspectrumtherapy-white.svg",
    "everybodys-bodywork": "everybody-s-bodywork-white.svg",
    "hawks": "hawkspdx-white.svg",
    "fuzzy-pits-tattoo": "fuzzy-pits-tattoo-white.svg",
    "inbundance-wealth": "inbundancewealthmanagement-white.svg",
    "courtney-ahn-design": "courtney-ahn-design-white.svg"
  };
  var typeInfo = {
    bar:["bars","Bar","night"], venue:["culture","Live venue","night"],
    cafe:["cafes","Café","coffee"], restaurant:["food","Restaurant","eat"],
    shop:["shops","Shop","different"], service:["services","Local service","different"],
    nonprofit:["community","Nonprofit","different"], group:["community","Community group","different"],
    healthcare:["services","Health & wellness","different"], realestate:["services","Real estate","different"],
    campground:["culture","Campground","different"]
  };
  CAT.community = { label: "Community", c: "#BB8BFF" };
  var photographs = new Set("badlands cc-slaughters echo-theater either-or hawks-pdx kann nova-pdx prism-health star-theater steam-portland symbiop the-get-down the-nest-lounge".split(" "));
  var publicShares = Object.create(null);
  function logo(id) {
    var p = BY[id];
    return p && (p.logoSvg || (LOGO_FILES[p.id] ? "directory-logos/" + LOGO_FILES[p.id] : "")) || "";
  }
  function logoImg(p) {
    var src = logo(p.id);
    return src ? '<img src="' + esc(src) + '" alt="" loading="lazy">' : '<span class="pzr-no-logo">' + esc(CAT[p.cats[0]].label) + '</span>';
  }
  function normal(text) {
    return String(text).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9]+/g," ").trim();
  }
  function portlandNow() {
    return new Date(new Date().toLocaleString("en-US",{timeZone:"America/Los_Angeles"}));
  }

  /* Only use unambiguous weekly schedules for Open now. Keep special notes,
     separate locations and seasonal hours verbatim on the place sheet. */
  function schedule(hours) {
    if (/^by appointment/i.test(hours)) return {appt:true};
    if (/^open 24 hours daily$/i.test(hours)) return {h:[0,24],always:true};
    var week = Array(7).fill(null);
    function clock(value, suffix) {
      if (value === "midnight") return 0;
      var parts = value.split(":");
      return (+parts[0] % 12) + (suffix === "pm" ? 12 : 0) + (+(parts[1] || 0) / 60);
    }
    var parts = hours.split(" (")[0].split(", ");
    for (var part of parts) {
      var match = /^(Daily|Sun|Mon|Tue|Wed|Thu|Fri|Sat)(?:[–-](Sun|Mon|Tue|Wed|Thu|Fri|Sat))? (\d{1,2}(?::\d\d)?)(am|pm)?[–-](\d{1,2}(?::\d\d)?|midnight)(am|pm)?$/.exec(part);
      if (!match) return {};
      var start = clock(match[3],match[4] || match[6]), end = clock(match[5],match[6]);
      var d = match[1] === "Daily" ? 0 : DAYS.indexOf(match[1]);
      var last = match[1] === "Daily" ? 6 : DAYS.indexOf(match[2] || match[1]);
      for (var i=0; i<7; i++,d=(d+1)%7) {
        week[d] = [start, end <= start ? end + 24 : end];
        if (d === last) break;
      }
    }
    return {wk:week};
  }
  function loadDirectory(rows) {
    var old = new Map(P.map(function (p) { return [normal(p.name),p]; }));
    var areas = {"N":"North Portland","N Portland":"North Portland","NE":"NE Portland","Northeast Portland":"NE Portland","SE":"SE Portland","Southeast Portland":"SE Portland"};
    var next = rows.filter(function (r) {return r.active && r.status !== "CLOSED" && Number.isInteger(r.id);}).map(function (r) {
      var seed = old.get(normal(r.name)), info = typeInfo[r.type] || typeInfo.service;
      var slug = normal(r.name).replace(/ /g,"-");
      var photo = photographs.has(slug) ? "../placez-photos/" + slug + ".webp" :
        (/^https:\/\/www\.zaylist\.com\/placez-six\/[\w-]+\.webp$/.test(r.venueHero) ? r.venueHero : "");
      var tags = seed ? seed.tags.slice() : [];
      if (r.queer_owned && !tags.some(function (t) {return normal(t) === "queer owned";})) tags.push("Queer-owned");
      var p = Object.assign({
        id:seed ? seed.id : "p" + r.id, businessId:r.id, legacy:!!seed, name:r.name,
        area:areas[r.neighborhood] || r.neighborhood || (seed && seed.area) || "Portland",
        addr:r.address || "", kind:seed ? seed.kind : info[1], description:r.description || "",
        cats:seed ? seed.cats : [info[0]], moods:seed ? seed.moods : [info[2]], tags:tags,
        g:seed ? seed.g : "#242330", friends:seed ? seed.friends : 0, owned:!!r.queer_owned,
        logoSvg:/^\/directory-logos\/[\w-]+\.svg$/.test(r.logoSvg) ? ".."+r.logoSvg : "",
        photo:photo, hours:r.hours || "", website:/^https?:\/\//i.test(r.website) ? r.website : "",
        phone:r.phone || ""
      }, schedule(r.hours || ""));
      return p;
    });
    if (!next.length) return P;
    P.splice(0,P.length,...next);
    BY = Object.create(null);
    P.forEach(function (p) {
      BY[p.id] = BY[p.businessId] = p;
      // Snapshot only the public catalogue fields, never profile or stewardship edits.
      publicShares[p.id] = Object.freeze({world:"placez", id:String(p.businessId), title:p.name,
        detail:[p.kind,p.area].join(" · "), image:p.photo || logo(p.id)});
    });
    if (current && !BY[current]) closeDetail(false);
    else if (current && dBody.querySelector("#pzrSteward")?.hidden) dBody.innerHTML=detailHTML(BY[current]);
    render();
    return P;
  }

  /* ---------- saved (localStorage, seeded with the old Favorites pick) ---------- */
  var SAVE_KEY = "zaylist.placez.saved.v1";
  var saved = {};
  try {
    var raw = localStorage.getItem(SAVE_KEY);
    var arr = raw === null ? ["eagle"] : JSON.parse(raw);
    if (Array.isArray(arr)) arr.forEach(function (id) { if (BY[id] || /^p[0-9]+$/.test(id)) saved[id] = 1; });
  } catch (e) { saved = { eagle: 1 }; }
  function persist() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(Object.keys(saved))); } catch (e) { /* saving still works for this visit */ }
  }
  function isSaved(id) { return !!saved[id]; }
  function toggleSave(id) {
    if (!BY[id]) return false;
    id = BY[id].id;
    if (saved[id]) delete saved[id]; else saved[id] = 1;
    persist();
    render();
    syncDetailHeart();
    return !!saved[id];
  }

  /* ---------- hours ---------- */
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function win(p, day) {
    if (p.appt) return null;
    if (p.wk) return p.wk[(day + 7) % 7];
    return p.h || null;
  }
  function fmtH(h) {
    h = h % 24;
    var hr = Math.floor(h), min = Math.round((h - hr) * 60);
    if (hr === 0 && !min) return "Midnight";
    if (hr === 12 && !min) return "Noon";
    var ap = hr < 12 ? "AM" : "PM", d = hr % 12 || 12;
    return d + (min ? ":" + (min < 10 ? "0" : "") + min : "") + " " + ap;
  }
  function status(p, now) {
    now = now || portlandNow();
    if (p.always) return { open:true, rank:0, cls:"is-open", text:"Open 24 hours" };
    if (!p.h && !p.wk && !p.appt) return {open:false,rank:3,cls:"is-info",text:p.hours ? "Check hours" : p.owned ? "Queer-owned" : ""};
    if (p.appt) return { open: false, rank: 3, cls: "is-appt", text: "By appointment" };
    var day = now.getDay(), m = now.getHours() + now.getMinutes() / 60;
    var y = win(p, day - 1), t = win(p, day), close = null;
    if (y && y[1] > 24 && m < y[1] - 24) close = y[1];
    else if (t && m >= t[0] && m < t[1]) close = t[1];
    if (close !== null) {
      var left = (close > 24 && m < close - 24 ? close - 24 : close) - m;
      if (left <= 1) return { open: true, rank: 1, cls: "is-soon", text: "Closes soon · " + fmtH(close) };
      return { open: true, rank: 0, cls: "is-open", text: "Open · until " + fmtH(close) };
    }
    if (t && m < t[0]) return { open: false, rank: 2, cls: "is-closed", text: "Opens " + fmtH(t[0]) };
    for (var i = 1; i <= 7; i++) {
      var w = win(p, day + i);
      if (w) return { open: false, rank: 2, cls: "is-closed", text: "Opens " + (i === 1 ? "tomorrow" : DAYS[(day + i) % 7]) + " " + fmtH(w[0]) };
    }
    return { open: false, rank: 3, cls: "is-closed", text: "Closed" };
  }

  /* ---------- state + filtering ---------- */
  var S = { owned: false, mood: null, cat: "all", q: "", openNow: false, area: null, sort: "discover" };
  function hay(p) {
    return normal([p.name, p.kind, p.description || "", p.area, p.addr || "", p.tags.join(" "),
      p.cats.map(function (c) { return CAT[c].label; }).join(" "),
      p.moods.map(function (m) { return MOOD[m].label; }).join(" ")].join(" "));
  }
  function matches(p, skip, now) {
    if (S.owned && !p.owned) return false;
    if (skip !== "mood" && S.mood && p.moods.indexOf(S.mood) < 0) return false;
    if (skip !== "cat" && S.cat === "saved" && !saved[p.id]) return false;
    if (skip !== "cat" && S.cat !== "all" && S.cat !== "saved" && p.cats.indexOf(S.cat) < 0) return false;
    if (skip !== "area" && S.area && p.area !== S.area) return false;
    if (skip !== "open" && S.openNow && !status(p, now).open) return false;
    if (skip !== "q" && S.q) {
      var h = hay(p), toks = normal(S.q).split(/\s+/).filter(Boolean);
      for (var i = 0; i < toks.length; i++) if (h.indexOf(toks[i]) < 0) return false;
    }
    return true;
  }
  function friendsN(p) { return (p.friends || 0) + (saved[p.id] ? 1 : 0); }
  function sorted(list,now) {
    return list.slice().sort(function (a, b) {
      if (S.q) {
        var q = normal(S.q), relevance = function(p) {
          var name=normal(p.name);
          return name === q ? 0 : name.startsWith(q) ? 1 : name.includes(q) ? 2 : 3;
        };
        var diff = relevance(a) - relevance(b);
        if (diff) return diff;
      }
      if (S.sort === "discover") {
        // Give the front row a different mix every day without reshuffling on save.
        function score(p) {
          return (p.photo ? 0 : 100) + (logo(p.id) ? 0 : 100) + ((p.businessId || 0)*37 + now.getDate()*13)%97;
        }
        return score(a) - score(b);
      }
      if (S.sort === "az") return a.name.localeCompare(b.name);
      if (S.sort === "saved") return friendsN(b) - friendsN(a) || a.name.localeCompare(b.name);
      return status(a, now).rank - status(b, now).rank || a.name.localeCompare(b.name);
    });
  }

  /* ---------- rendering ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var HEART = window.GlitzBrowse?.heartSvg() || '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M19.8 5.1a5 5 0 0 0-7.1 0l-.7.7-.7-.7a5 5 0 1 0-7.1 7.1l7.8 7.8 7.8-7.8a5 5 0 0 0 0-7.1Z"/></svg>';
  function art(p, large) {
    var src = p.photo || "";
    if (!large && src.startsWith("../")) src = src.replace(".webp","-thumb.webp");
    return (src ? "linear-gradient(180deg,#07070c44,#07070c99),url(" + src + ") center/cover," : "") +
      "radial-gradient(ellipse at 30% 12%," + CAT[primary(p)].c + "40,transparent 85%),linear-gradient(150deg," + p.g + ",#0B0B0E)";
  }
  function primary(p) { return S.cat !== "all" && S.cat !== "saved" && p.cats.indexOf(S.cat) > -1 ? S.cat : p.cats[0]; }

  var $ = function (id) { return document.getElementById(id); };
  var list = $("pzrList"), countEl = $("pzrCount"), titleEl = $("pzrTitle"), activeEl = $("pzrActive");
  var emptyEl = $("pzrEmpty"), search = $("pzSearch"), searchX = $("pzrSearchClear");

  var icons = window.GlitzBrowse?.icons || {};
  var tabs = root.querySelector(".pzr-tabs"), mood = root.querySelector(".pzr-moods");
  var searchBox = root.querySelector(".pzr-search"), sort = root.querySelector(".pzr-sort");
  var pageSize = 12, limit = pageSize, previousFilters = "", shown = [];
  tabs.classList.remove("segtabs");
  tabs.querySelector('[data-pzr-cat="all"]').textContent = "Discover";
  tabs.querySelector('[data-pzr-cat="all"]').after(tabs.querySelector('[data-pzr-cat="saved"]'));
  tabs.insertAdjacentHTML("beforeend",'<button type="button" role="tab" data-pzr-cat="community">Community</button>');
  search.placeholder = "Search by name, vibe or area";
  var searchRow = document.createElement("div");
  searchRow.className = "pzr-query";
  searchRow.innerHTML = '<button type="button" id="pzrFilter" aria-label="Filters" aria-expanded="false" aria-controls="pzrOptions"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 7h5m5 0h10M2 17h10m5 0h5"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/></svg></button>';
  searchRow.prepend(searchBox);
  var filter = searchRow.lastElementChild, options = document.createElement("div");
  options.id = "pzrOptions";
  options.hidden = true;
  mood.querySelectorAll(".pzr-mood-t").forEach(function (label,i) {
    label.textContent = ["Coffee","Food","Night out","Explore"][i];
  });
  sort.querySelector(".pzr-sort-l").after(Object.assign(document.createElement("button"),{type:"button",textContent:"Mix"}));
  sort.children[1].setAttribute("data-pzr-sort","discover");
  sort.querySelector('[data-pzr-sort="open"]').textContent = "Open first";
  options.innerHTML = '<div class="pzr-checks"><button id="pzrOwned" type="button" class="pzr-toggle" aria-pressed="false"><i aria-hidden="true"></i>Queer-owned</button></div><select id="pzrArea" aria-label="Neighborhood"></select>';
  options.querySelector(".pzr-checks").prepend($("pzrOpenNow"));
  options.prepend(mood);
  options.append(sort);
  var resultsHead = document.createElement("div");
  resultsHead.className = "pzr-head";
  resultsHead.innerHTML = '<button type="button" id="pzrRandom">'+(icons.star||"")+'Surprise me</button>';
  resultsHead.prepend(titleEl,countEl);
  var more = document.createElement("button");
  more.type = "button";
  more.className = "pzr-next";
  root.replaceChildren(tabs,searchRow,options,activeEl,resultsHead,list,emptyEl,more);
  function toggleFilters() {
    options.hidden = !options.hidden;
    if (!options.hidden) window.__snapTo?.("full");
    filter.setAttribute("aria-expanded", String(!options.hidden));
  }
  filter.addEventListener("click",toggleFilters);
  $("pzrArea").addEventListener("change",function () {S.area=this.value || null;render();});
  $("pzrOwned").addEventListener("click",function () {S.owned=!S.owned;render();});
  $("pzrRandom").addEventListener("click",function () {
    if (shown.length) openDetail(shown[Math.floor(Math.random()*shown.length)].id,this);
  });
  more.addEventListener("click",function () {
    var first = limit;
    limit += pageSize; render();
    list.children[first]?.querySelector("[data-pzr-open]").focus({preventScroll:true});
  });
  function shareButton(p) {
    if (!publicShares[p.id]) return "";
    return '<button type="button" class="pzr-share" aria-label="Share '+esc(p.name)+'" data-pzr-share="'+p.id+'"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3m-4 4 4-4 4 4M7 10H5v11h14V10h-2"/></svg></button>';
  }
  function handleShare(e) {
    var button = e.target.closest("[data-pzr-share]");
    if (!button) return;
    var item = publicShares[button.dataset.pzrShare];
    if (item) window.ZayShare?.open({...item});
  }
  root.addEventListener("click",handleShare);

  function card(p, now) {
    var c = primary(p), st = status(p, now), sv = !!saved[p.id];
    return '<article class="pzr-card" data-pzr-id="' + p.id + '" style="--c:' + CAT[c].c + '">'
      + '<button type="button" class="pzr-card-open" data-pzr-open="' + p.id + '" aria-label="' + esc(p.name + ", " + CAT[c].label + ", " + p.area + ", " + st.text) + '">'
      + '<span class="pzr-art" style="background:' + art(p) + '"><span class="pzr-logo">' + logoImg(p) + "</span></span>"
      + '<span class="pzr-body"><span class="pzr-kick">' + esc(p.kind) + "</span>"
      + '<span class="pzr-name">' + esc(p.name) + "</span>"
      + '<span class="pzr-kind">' + esc(p.area) + "</span>"
      + '<span class="pzr-status ' + st.cls + '" data-pzr-status="' + p.id + '"><i aria-hidden="true"></i>' + esc(st.text) + "</span></span></button>"
      + '<button type="button" class="pzr-heart' + (sv ? " on" : "") + '" data-pzr-save="' + p.id + '" aria-pressed="' + sv + '" aria-label="' + (sv ? "Saved, remove " : "Save ") + esc(p.name) + '">' + HEART + "</button>"
      + shareButton(p) + "</article>";
  }

  function chip(label, key) {
    return '<button type="button" class="pzr-chip" data-pzr-clear="' + key + '" aria-label="Remove filter ' + esc(label) + '">' + esc(label)
      + '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
  }

  function render() {
    var now = portlandNow();
    var signature = JSON.stringify(S);
    if (signature !== previousFilters) limit = pageSize;
    previousFilters = signature;
    shown = sorted(P.filter(function (p) { return matches(p,null,now); }),now);
    more.hidden = limit >= shown.length;
    if (!more.hidden) more.textContent = "Show " + Math.min(pageSize,shown.length-limit) + " more";
    $("pzrRandom").hidden = !shown.length;
    $("pzrOwned").setAttribute("aria-pressed",String(S.owned));
    list.innerHTML = shown.slice(0,limit).map(function (p) { return card(p, now); }).join("");
    var n = shown.length;
    countEl.textContent = n + (n === 1 ? " place" : " places");
    titleEl.textContent = S.q ? "Matches" : S.cat === "saved" ? "Saved" :
      S.cat === "all" ? "Explore" : CAT[S.cat].label;
    /* moods, tabs, sort, toggle */
    root.querySelectorAll("[data-pzr-mood]").forEach(function (b) {
      var on = b.getAttribute("data-pzr-mood") === S.mood;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on));
    });
    root.querySelectorAll("[data-pzr-cat]").forEach(function (b) {
      var on = b.getAttribute("data-pzr-cat") === S.cat;
      b.classList.toggle("on", on); b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
    });
    root.querySelectorAll("[data-pzr-sort]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-pzr-sort") === S.sort));
    });
    var tog = $("pzrOpenNow"); tog.setAttribute("aria-pressed", String(S.openNow));
    var sn = Object.keys(saved).filter(function (id) {return BY[id];}).length; $("pzrSavedN").textContent = sn ? String(sn) : "";
    searchX.hidden = !S.q;

    /* active filter line */
    var bits = [];
    if (S.mood) bits.push(chip(MOOD[S.mood].label, "mood"));
    if (S.owned) bits.push(chip("Queer-owned","owned"));
    if (S.area) bits.push(chip(S.area, "area"));
    if (S.openNow) bits.push(chip("Open now", "open"));
    filter.classList.toggle("on",bits.length > 0 || S.sort !== "discover");
    activeEl.hidden = !bits.length;
    activeEl.innerHTML = bits.join("") + (bits.length > 1 ? '<button type="button" class="pzr-clear-all" data-pzr-clear="all">Clear all</button>' : "");

    /* empty state */
    emptyEl.hidden = n > 0;
    if (!n) {
      var t = $("pzrEmptyT"), m = $("pzrEmptyM"), b = $("pzrEmptyBtn");
      var savedOnly = S.cat === "saved" && !sn;
      if (savedOnly) {
        t.textContent = "Nothing saved yet.";
        m.textContent = "Tap the heart on any place and it waits here, even after you close the app.";
        b.textContent = "Browse all placez"; b.setAttribute("data-pzr-clear", "all");
      } else if (S.openNow && P.some(function (p) { return matches(p, "open"); })) {
        t.textContent = "No confirmed openings.";
        m.textContent = "Some places open later or have no posted hours.";
        b.textContent = "Show all hours"; b.setAttribute("data-pzr-clear", "open");
      } else {
        t.textContent = "No placez match that.";
        m.textContent = S.q ? "Check the spelling, or try a neighborhood or a vibe like patio or vegan." : "Try fewer filters. Your picks stay put.";
        b.textContent = "Clear filters"; b.setAttribute("data-pzr-clear", "all");
      }
    }

    var areas = Object.create(null);
    P.forEach(function (p) { if (matches(p, "area",now)) areas[p.area] = (areas[p.area] || 0) + 1; });
    if (S.area && !areas[S.area]) areas[S.area] = 0;
    $("pzrArea").innerHTML = '<option value="">All neighborhoods</option>'+Object.keys(areas).sort().map(function(a){
      return '<option value="'+esc(a)+'"'+(a===S.area ? " selected":"")+'>'+esc(a)+' ('+areas[a]+')</option>';
    }).join("");
  }

  /* ---------- events ---------- */
  var qTimer = null;
  search.addEventListener("focus",function () {window.__snapTo?.("full");});
  search.addEventListener("input", function () {
    clearTimeout(qTimer);
    qTimer = setTimeout(function () { S.q = search.value.trim(); render(); }, 80);
  });
  search.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && search.value) { e.stopPropagation(); search.value = ""; S.q = ""; render(); }
    if (e.key === "Enter") search.blur();
  });
  searchX.addEventListener("click", function () { search.value = ""; S.q = ""; render(); search.focus(); });

  root.addEventListener("click", function (e) {
    var b;
    if ((b = e.target.closest("[data-pzr-mood]"))) {
      var m = b.getAttribute("data-pzr-mood");
      S.mood = S.mood === m ? null : m; render(); return;
    }
    if ((b = e.target.closest("[data-pzr-cat]"))) { S.cat = b.getAttribute("data-pzr-cat"); render(); b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); return; }
    if ((b = e.target.closest("[data-pzr-sort]"))) { S.sort = b.getAttribute("data-pzr-sort"); render(); return; }
    if ((b = e.target.closest("#pzrOpenNow"))) { S.openNow = !S.openNow; render(); return; }
    if ((b = e.target.closest("[data-pzr-clear]"))) {
      var k = b.getAttribute("data-pzr-clear");
      if (k === "mood" || k === "all") S.mood = null;
      if (k === "cat" || k === "all") S.cat = "all";
      if (k === "area" || k === "all") S.area = null;
      if (k === "owned" || k === "all") S.owned = false;
      if (k === "open" || k === "all") S.openNow = false;
      if (k === "q" || k === "all") { S.q = ""; search.value = ""; }
      render(); return;
    }
    if ((b = e.target.closest("[data-pzr-save]"))) { e.stopPropagation(); toggleSave(b.getAttribute("data-pzr-save")); focusSave(b.getAttribute("data-pzr-save")); return; }
    if ((b = e.target.closest("[data-pzr-open]"))) { openDetail(b.getAttribute("data-pzr-open"), b); }
  });
  function focusSave(id) {
    var nb = list.querySelector('[data-pzr-save="' + id + '"]');
    if (nb) nb.focus({ preventScroll: true });
    else if (S.cat === "saved") { var first = list.querySelector("[data-pzr-save]"); (first || root.querySelector('[data-pzr-cat="saved"]')).focus({ preventScroll: true }); }
  }
  /* arrow keys move along the category tabs */
  root.querySelector(".pzr-tabs").addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var tabs = [].slice.call(this.querySelectorAll("[data-pzr-cat]")), i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    var nx = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    nx.click(); nx.focus();
    e.preventDefault();
  });

  /* ---------- detail sheet ---------- */
  var app = document.getElementById("app") || document.body;
  var layer = document.createElement("div");
  layer.className = "pzr-layer";
  layer.id = "pzrDetail";
  layer.hidden = true;
  layer.innerHTML = '<div class="pzr-scrim" data-pzr-close></div>'
    + '<div class="pzr-sheet" role="dialog" aria-modal="true" aria-labelledby="pzrDName"><div class="pzr-sheet-in" id="pzrDBody"></div></div>';
  app.appendChild(layer);
  var dBody = layer.querySelector("#pzrDBody"), current = null, returnTo = null;

  function hoursRows(p, now) {
    if (p.hours) return '<p class="pzr-d-line">'+esc(p.hours)+'</p>';
    if (p.appt) return '<p class="pzr-d-line">By appointment only.</p>';
    if (!p.wk && !p.h) return "";
    var today = now.getDay(), order = [1, 2, 3, 4, 5, 6, 0];
    return '<dl class="pzr-hours">' + order.map(function (d) {
      var w = win(p, d);
      return '<div class="' + (d === today ? "today" : "") + '"><dt>' + DAYS[d] + (d === today ? " <b>Today</b>" : "") + "</dt><dd>"
        + (w ? fmtH(w[0]) + " to " + fmtH(w[1]) : "Closed") + "</dd></div>";
    }).join("") + "</dl>";
  }
  function detailHTML(p) {
    var now = portlandNow(), c = primary(p), st = status(p, now), sv = !!saved[p.id];
    var where = p.addr || p.area;
    var maps = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(p.name + " " + (p.addr || p.area));
    var fr = friendsN(p);
    return '<div class="pzr-d-art" style="--c:' + CAT[c].c + ';background:' + art(p,true) + '">'
      + '<span class="pzr-d-logo">' + logoImg(p) + "</span>"
      + '<button type="button" class="pzr-heart' + (sv ? " on" : "") + '" data-pzr-dsave aria-pressed="' + sv + '" aria-label="Save ' + esc(p.name) + '">' + HEART + "</button>"
      + '<button type="button" class="pzr-d-close" data-pzr-close aria-label="Close ' + esc(p.name) + '"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>'
      + '<div class="pzr-d-main" style="--c:' + CAT[c].c + '">'
      + shareButton(p)
      + '<p class="pzr-d-kick">' + p.cats.map(function (k) { return esc(CAT[k].label); }).join(" · ") + "</p>"
      + '<h2 class="pzr-d-name" id="pzrDName">' + esc(p.name) + "</h2>"
      + '<p class="pzr-d-kind">' + esc(p.description || p.kind) + "</p>"
      + (st.text ? '<p class="pzr-status pzr-d-status ' + st.cls + '"><i aria-hidden="true"></i>' + esc(st.text) + "</p>" : "")
      + '<div class="pzr-d-acts">'

      + (!p.addr && p.website ? '<a class="pzr-act" href="'+esc(p.website)+'" rel="noopener noreferrer" target="_blank">'+(icons.arrow||'')+'<span>Website</span></a>' :
        '<a class="pzr-act" href="' + maps + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 11 21 3l-8 18-2-8z"/></svg><span>Directions</span></a>')
      + '<button type="button" class="pzr-act" data-pzr-ask><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20.5 12a8 8 0 0 1-11.7 7.1L3.5 20.5l1.4-5A8 8 0 1 1 20.5 12z"/></svg><span>Ask about it</span></button>'
      + '<button type="button" class="pzr-act" data-pzr-steward aria-expanded="false"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><span>Follow or claim</span></button>'
      + "</div>"
      /* Dec 10 (Tucker): G13's stewardship controls live here on the
         place card, inline under the actions — no sheet. Its Add-a-place
         form still opens as a form (FORM LAW). */
      + '<div class="flow-inline pzr-steward" id="pzrSteward" hidden></div>'
      + '<p class="pzr-kicker">Where</p><p class="pzr-d-line">' + esc(where) + "</p>"
      + (p.phone || (p.website && p.addr) ? '<div class="pzr-contact">'+(p.website && p.addr ? '<a target="_blank" rel="noopener noreferrer" href="'+esc(p.website)+'">Website ↗</a>' : '')+
        (p.phone ? '<a href="tel:'+String(p.phone).replace(/[^+0-9]/g,"")+'">'+esc(p.phone)+'</a>' : '')+'</div>' : '')
      + (p.hours || !p.businessId ? '<p class="pzr-kicker">Hours · Pacific</p>' + hoursRows(p, now) : "")
      + (p.tags.length ? '<ul class="pzr-tags">' + p.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "")
      + (fr ? '<p class="pzr-d-friends">' + (sv ? (fr === 1 ? "Saved by you" : "Saved by you and " + (fr - 1) + (fr === 2 ? " friend" : " friends")) : fr + (fr === 1 ? " friend saved it" : " friends saved it")) + "</p>" : "")
      + (p.businessId && !p.legacy ?
          '<button type="button" class="pzr-more" data-pzr-venue><span><b>Venue details</b><small>Locations and upcoming events</small></span>' :
          '<button type="button" class="pzr-more" data-place="' + p.id + '" data-pzr-more><span><b>Events, rides and more</b><small>Nights here, a ride over, Mizzed and Gigz</small></span>')
      + '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button>'
      + (!p.businessId ? '<p class="pzr-d-note">Hours are demo data. Check with the place before a special trip.</p>' : "")
      + relatedPlaces(p)
      + "</div>";
  }
  function relatedPlaces(p) {
    var others = P.filter(function (x) {return x.id !== p.id && x.cats.includes(primary(p));});
    others.sort(function (a,b) {return Number(b.area===p.area)-Number(a.area===p.area);});
    if (!others.length) return "";
    return '<p class="pzr-kicker">More '+esc(CAT[primary(p)].label)+'</p>' + others.slice(0,3).map(function(x){
      return '<button type="button" class="pzr-related" data-pzr-related="'+x.id+'">'+logoImg(x)+'<span>'+esc(x.name)+'<small>'+esc(x.area)+'</small></span>'+(icons.arrow||'')+'</button>';
    }).join("");
  }
  function closeSteward() {
    var host = dBody.querySelector("#pzrSteward");
    if (host && window.DemoFlows) window.DemoFlows.closeInline(host);
  }
  function toggleSteward(btn) {
    var host = dBody.querySelector("#pzrSteward");
    var api = window.DemoFlows;
    if (!host || !api || !current) return;
    if (!host.hidden) {
      api.closeInline(host);
      btn.setAttribute("aria-expanded", "false");
      return;
    }
    api.openInline("G13", { id: BY[current]?.businessId || current }, host, function () {
      var b = dBody.querySelector("[data-pzr-steward]");
      if (b) b.setAttribute("aria-expanded", "false");
    });
    btn.setAttribute("aria-expanded", "true");
  }
  function openDetail(id, trigger) {
    var p = BY[id]; if (!p) return;
    closeSteward();
    current = p.id; returnTo = trigger || document.activeElement;
    dBody.innerHTML = detailHTML(p);
    layer.hidden = false;
    layer.querySelector(".pzr-sheet").scrollTop = 0;
    requestAnimationFrame(function () { if (current) layer.classList.add("open"); });
    var x = dBody.querySelector(".pzr-d-close"); if (x) x.focus({ preventScroll: true });
  }
  function closeDetail(restore) {
    if (layer.hidden) return;
    closeSteward();
    layer.classList.remove("open");
    var back = returnTo; current = null; returnTo = null;
    setTimeout(function () { if (!layer.classList.contains("open")) layer.hidden = true; }, 220);
    if (restore !== false && back) {
      if (!back.isConnected && back.getAttribute) back = list.querySelector('[data-pzr-open="' + back.getAttribute("data-pzr-open") + '"]');
      if (back && back.focus) back.focus({ preventScroll: true });
    }
  }
  function syncDetailHeart() {
    if (!current) return;
    var b = dBody.querySelector("[data-pzr-dsave]"); if (!b) return;
    var sv = !!saved[current];
    b.classList.toggle("on", sv); b.setAttribute("aria-pressed", String(sv));
    b.setAttribute("aria-label", (sv ? "Remove from saved: " : "Save ") + BY[current].name);
    var f = dBody.querySelector(".pzr-d-friends"), p = BY[current], fr = friendsN(p);
    if (f) f.textContent = fr ? (sv ? (fr === 1 ? "Saved by you" : "Saved by you and " + (fr - 1) + (fr === 2 ? " friend" : " friends")) : fr + (fr === 1 ? " friend saved it" : " friends saved it")) : "";
  }
  function askAbout(p) {
    closeDetail(false);
    var mb = document.getElementById("mailBtn"); if (mb) mb.click();
    setTimeout(function () {
      if (window.ibShowTab) window.ibShowTab("msg");
      var pane = document.querySelector('[data-ib-pane="msg"] .dm-items'); if (!pane) return;
      var row = pane.querySelector('[data-pzr-ask="' + p.id + '"]');
      if (!row) {
        row = document.createElement("button");
        row.type = "button";
        row.className = "thread dm-item pzr-ask-row";
        row.setAttribute("data-pzr-ask", p.id);
        row.style.setProperty("--c", CAT[primary(p)].c);
        row.innerHTML = '<span class="av">' + esc(p.name.charAt(0)) + '</span><span><span class="t"></span><div class="m"></div><div class="src">From Placez · ' + esc(p.area) + "</div></span>";
        row.querySelector(".t").textContent = p.name + " · your question";
        row.querySelector(".m").textContent = "“Hi, I have a question about " + p.name + ".” Sent. Replies land here.";
      }
      var anchor = pane.querySelector("#azRoofRoom") || pane.querySelector("#landingInboxThreads");
      if (anchor && anchor.parentNode === pane) pane.insertBefore(row, anchor.nextSibling); else pane.insertBefore(row, pane.firstChild);
      row.focus({ preventScroll: true });
    }, 80);
  }
  layer.addEventListener("click",handleShare);
  layer.addEventListener("click", function (e) {
    if (e.target.closest("[data-pzr-venue]") && current) {
      var id = BY[current].businessId;
      closeDetail(false);
      window.DemoFlows?.open("G14",{id:id});
      return;
    }
    var related = e.target.closest("[data-pzr-related]");
    if (related) { openDetail(related.dataset.pzrRelated,returnTo); return; }
    var b;
    if (e.target.closest("[data-pzr-close]")) { closeDetail(); return; }
    if ((b = e.target.closest("[data-pzr-dsave]"))) { if (current) toggleSave(current); return; }
    if (e.target.closest("[data-pzr-ask]")) { if (current) askAbout(BY[current]); return; }
    if ((b = e.target.closest("[data-pzr-steward]"))) { toggleSteward(b); return; }
    /* hands off to the existing place card: its document listener reads data-place */
    if (e.target.closest("[data-pzr-more]")) { closeDetail(false); }
  });
  document.addEventListener("keydown", function (e) {
    if (layer.hidden || document.querySelector("dialog[open]")) return;
    if (e.key === "Escape") { e.preventDefault(); closeDetail(); return; }
    if (e.key === "Tab") {
      var f = [].slice.call(layer.querySelectorAll("button, a[href]")).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    }
  });
  /* leaving Placez closes the sheet */
  new MutationObserver(function () { if (!world.classList.contains("active")) closeDetail(false); })
    .observe(world, { attributes: true, attributeFilter: ["class"] });

  /* the drawer's related-actions row sits after the directory, not above it */
  var fe = world.querySelector(":scope > .flow-entries");
  if (fe && root.nextSibling) world.insertBefore(fe, root.nextSibling);

  /* open-now text stays true while the page is open */
  setInterval(function () {
    if (S.openNow || S.sort === "open") {
      var focused = list.querySelector(":focus");
      if (!focused) { render(); return; }
    }
    var now = portlandNow();
    list.querySelectorAll("[data-pzr-status]").forEach(function (el) {
      var st = status(BY[el.getAttribute("data-pzr-status")], now);
      el.className = "pzr-status " + st.cls;
      if (el.lastChild.nodeType === 3) el.lastChild.textContent = st.text;
    });
  }, 60000);

  render();
  window.PlacezDirectory = { logo:logo, places: P, status: status, open: openDetail, close: closeDetail, toggleSave: toggleSave, saved: function () { return Object.keys(saved); }, state: S, render: render };
  window.PlacezDirectory.ready = fetch("../data/businesses.json")
    .then(function (response) { if (!response.ok) throw Error("Directory unavailable"); return response.json(); })
    .then(loadDirectory).catch(function () {
      countEl.setAttribute("title","Directory offline. Showing demo places.");
      return P;
    });
})();
