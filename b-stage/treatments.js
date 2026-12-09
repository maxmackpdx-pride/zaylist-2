/* Treatments ported from the About Zaylist space (Dec 8, 2026) into Demo B:
   Reading Morph Cards for the twelve worlds, the Glitz WindowGrid (art
   first), and the Flip Gallery for Giftz and Sellz. The morph math, the
   window reveal numbers and the flip trade are the About build's own code,
   carried over, not re-derived. Additive only: this file inserts one card
   at the top of each world and touches nothing else. Brodie's engine
   (afterz-demo.js) and its mounts are not touched. */
(() => {
  "use strict";

  /* ---- Math, ported from the About build ---- */
  function segV(t, a, b) { var x = (t - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  function springStep(st, target, omega, dt) {
    var f = -2 * omega * st.v - omega * omega * (st.x - target);
    st.v += f * dt; st.x += st.v * dt;
    if (Math.abs(st.x - target) < 0.001 && Math.abs(st.v) < 0.001) { st.x = target; st.v = 0; }
  }
  function lerpN(a, b, t) { return a + (b - a) * t; }
  function mixRgb(c1, c2, t) { return "rgb(" + Math.round(lerpN(c1[0], c2[0], t)) + "," + Math.round(lerpN(c1[1], c2[1], t)) + "," + Math.round(lerpN(c1[2], c2[2], t)) + ")"; }
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- World data, the About build's WHEEL_WORLDS copy ---- */
  var WORLDS = [
    { key: "eventz",  slot: "Eventz",   accent: "#00ffff", btn: "See tonight",      syn: "Start with tonight. Pick an event, check the place, show up.", stats: [["Tonight", "Events"], ["This week", "Listings"], ["Live", "Status"], ["Checked", "Today"]] },
    { key: "placez",  slot: "Placez",   accent: "#ffffff", btn: "Explore places",   syn: "Find a spot near you. Check it is open, then go in.", stats: [["Open now", "Places"], ["On the map", "Directory"], ["Portland", "City"], ["Listed", "In the guide"]] },
    { key: "afterz",  slot: "Afterz",   accent: "#ffdd00", btn: "Host an Afterz",   syn: "Host a room or ask for the door. The host sets the list, always.", stats: [["9 PM", "Doors open"], ["6 AM", "Doors close"], ["Host", "Controlled"], ["Tonight", "Rooms"]] },
    { key: "outzide", slot: "Outzide",  accent: "#ff7b00", btn: "See the spot",     title: "Forest Park", by: "Outzide · Portland", syn: "Outzide is queer outdoor places with the practical stuff checked, conditions, season, how to actually get there, and people to go with, not another feed.", stats: [["54°", "Weather"], ["Open", "For season"], ["2.1 mi", "Distance"], ["Checked", "Today"]] },
    { key: "zaydark", slot: "ZayDark",  accent: "#ff0000", btn: "Enter ZayDark",    syn: "Connections here stay free, no paywall on desire. Enter a room, pick profile or anonymous for the night, say hello.", stats: [["Live", "Chat rooms"], ["City chat", "Room"], ["Free", "Always"], ["Groups", "Chats"]] },
    { key: "mizzed",  slot: "Mizzed",   accent: "#ff1fa0", btn: "Post a Mizzed",    syn: "Post the look you cannot shake. If it was mutual, they can find you here.", stats: [["New", "Connections"], ["Portland", "People"], ["Recent", "Looks"], ["Open", "Feed"]] },
    { key: "ridez",   slot: "Ridez",    accent: "#ff7b00", btn: "Find a ride",      syn: "Say which you need, a ride or a seat to offer. Pick now or later.", stats: [["Now", "Rides"], ["Later", "Rides"], ["Spots", "Available"], ["Carpools", "Listed"]] },
    { key: "houz",    slot: "Our Haüz", accent: "#00ffff", btn: "Browse listings",  syn: "Browse a room or list one. Build the household before the lease.", stats: [["Rooms", "Listings"], ["For rent", "Listings"], ["Households", "Forming"], ["Portland", "City"]] },
    { key: "needz",   slot: "Needz",    accent: "#2bff00", btn: "Find help",        syn: "Find the resource closest to you. Check the hours before you go.", stats: [["Food", "Resources"], ["Support", "Resources"], ["Local", "Help"], ["Open", "Today"]] },
    { key: "gigz",    slot: "Gigz",     accent: "#7b00ff", btn: "Post a gig",       syn: "Post the gig or offer the talent. Those are the only two doors.", stats: [["Hire", "Gigs"], ["Talent", "For hire"], ["Two ways", "Only"], ["Local", "Work"]] },
    { key: "glitz",   slot: "Glitz",    accent: "#d4af37", btn: "Shop Glitz",       syn: "Start with art. Browse a piece, meet the seller nearby.", stats: [["Art", "First"], ["Local", "Sellers"], ["Gifts", "Listed"], ["For sale", "Nearby"]] },
    { key: "scenez",  slot: "Scenez",   accent: "#2e5bff", btn: "Find your scene",  syn: "Find a club or group that fits. Show up to the next meet.", stats: [["Clubs", "And groups"], ["Communities", "Scenes"], ["Portland", "City"], ["Active", "Now"]] }
  ];

  var SCENES = [1, 2, 3, 4, 5].map(function (n) {
    return "https://kedhar-components.pages.dev/reading-morph-card/scene-" + n + ".webp";
  });

  /* Glitz WindowGrid items: the About build's nine renders, with their
     placements (column, row, align, drop in px, size in cqw, corner). */
  var WG = [
    { c: 1, r: 1, s: "start", d: "0px", sz: "15cqw",   corner: "right", title: "Prism",     alt: "Two iridescent glass shapes floating on black", src: "https://cdn.21st.dev/assets/mirror/b4/b4ad57085f2dd16120f6db90e0e09f7e26d078309889fa85ef08d329bcf574c0.webp" },
    { c: 2, r: 1, s: "end",   d: "0px", sz: "10.85cqw", corner: "left",  title: "Casa Rosa", alt: "A pink building with a yellow door, steps and a yellow tree", src: "https://cdn.21st.dev/assets/mirror/ce/ceade36a25b69a492f1dc2db2878c17c95cc9d803fafdb50ec346686ba661dbe.webp" },
    { c: 3, r: 1, s: "start", d: "0px", sz: "15cqw",   corner: "left",  title: "Loop",      alt: "Chrome loops twisting on black", src: "https://cdn.21st.dev/assets/mirror/7f/7f4928eee8092a0e66dcb5480f8b5d34e85b76fb7da6d163998e0bd8831e5e74.webp" },
    { c: 1, r: 2, s: "start", d: "0px", sz: "10.85cqw", corner: "left", title: "Hush",      alt: "Sage headphones floating on a sage background", src: "https://cdn.21st.dev/assets/mirror/d4/d474d70c14252a46474dd15b6e14c68d1df635cd6465b40ae03438cf14518b04.webp" },
    { c: 2, r: 2, s: "start", d: "7px", sz: "10.85cqw", corner: "right", title: "Orbit",     alt: "A violet and blue ring of light on black", src: "https://cdn.21st.dev/assets/mirror/2e/2e04f5439b0d8778bfbf579f6130d0daf032811ce3cb9c1a23e7ffadb3c2fddf.webp" },
    { c: 3, r: 2, s: "start", d: "2px", sz: "15cqw",   corner: "left",  title: "Bloom",     alt: "Blue glass discs crossing like petals on white", src: "https://cdn.21st.dev/assets/mirror/d6/d66539ff49a2ab0efd8e8bf33e5e70ade3be812ac57711ec2ca651d8126eed40.webp" },
    { c: 1, r: 3, s: "start", d: "0px", sz: "15cqw",   corner: "right", title: "Ember",     alt: "Orange discs and stones balanced with clear glass", src: "https://cdn.21st.dev/assets/mirror/4d/4da96820eeef0754647399d60899886cb21a7162e2899b7b763f9d150cba86cc.webp" },
    { c: 2, r: 3, s: "end",   d: "0px", sz: "10.85cqw", corner: "left", title: "Wave",      alt: "Black and white wavy lines on black", src: "https://cdn.21st.dev/assets/mirror/34/349b4f831469b675e357ef182a787e062023c01f65da7840ef400d1f27f55af4.webp" },
    { c: 3, r: 3, s: "start", d: "0px", sz: "15cqw",   corner: "left",  title: "Afterlight", alt: "A wave of red and blue light on black", src: "https://cdn.21st.dev/assets/mirror/39/3990f65fc20c3055582fd76a34fcadc4d6acdc1aed70e2f98450d220a71ae583.webp" }
  ];

  /* Flip Gallery items: the About build's FLIP_ITEMS copy. */
  var FLIP_ITEMS = [
    { id: 1, name: "Orbit", cap: "A ring of light for the desk.", src: "https://cdn.21st.dev/assets/mirror/2e/2e04f5439b0d8778bfbf579f6130d0daf032811ce3cb9c1a23e7ffadb3c2fddf.webp", alt: "A violet and blue ring of light on black" },
    { id: 2, name: "Hush", cap: "Sage headphones, soft and quiet.", src: "https://cdn.21st.dev/assets/mirror/d4/d474d70c14252a46474dd15b6e14c68d1df635cd6465b40ae03438cf14518b04.webp", alt: "Sage headphones floating on a sage background" },
    { id: 3, name: "Prism", cap: "Two glass shapes that catch the light.", src: "https://cdn.21st.dev/assets/mirror/b4/b4ad57085f2dd16120f6db90e0e09f7e26d078309889fa85ef08d329bcf574c0.webp", alt: "Two iridescent glass shapes floating on black" },
    { id: 4, name: "Loop", cap: "Chrome loops, a desk sculpture.", src: "https://cdn.21st.dev/assets/mirror/7f/7f4928eee8092a0e66dcb5480f8b5d34e85b76fb7da6d163998e0bd8831e5e74.webp", alt: "Chrome loops twisting on black" },
    { id: 5, name: "Bloom", cap: "Blue glass discs crossing like petals.", src: "https://cdn.21st.dev/assets/mirror/d6/d66539ff49a2ab0efd8e8bf33e5e70ade3be812ac57711ec2ca651d8126eed40.webp", alt: "Blue glass discs crossing like petals on white" }
  ];
  var FLIP_C = 97.4, FLIP_INTERVAL = 4.5;

  function bannerFor(key) {
    var T = window.__BANNERS || {};
    return T["banner-" + key + ".webp"] || ("assets/banner-" + key + ".webp");
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  var cards = [];       // every morph controller, for the shared loop
  var glitzCard = null; // the card carrying the WindowGrid and Flip Gallery

  /* ================= WindowGrid (Glitz rest face) =================
     The component math from the About build: start 0.26, duration 1.4,
     ease power3.out, inner settles 112 to 100. GSAP when present, the
     About build's vanilla rAF fallback otherwise. */
  var WG_START = 0.26, WG_DUR = 1.4;
  function buildWindowGrid() {
    var grid = el("div", "glitz-grid");
    grid.setAttribute("aria-hidden", "false");
    var list = el("ul", "wg-list");
    list.setAttribute("aria-label", "Glitz art");
    var items = [];
    WG.forEach(function (w) {
      var li = el("li", "wg-item");
      li.style.cssText = "--c:" + w.c + "; --r:" + w.r + "; --s:" + w.s + "; --d:" + w.d + "; --sz:" + w.sz;
      var win = el("div", "wg-window");
      win.setAttribute("data-window", "");
      win.setAttribute("data-three", w.corner);
      var pane = el("div", "wg-pane");
      var pic = el("div", "wg-pic");
      var img = el("img");
      img.src = w.src; img.alt = w.alt; img.loading = "eager"; img.decoding = "async";
      pic.appendChild(img); pane.appendChild(pic); win.appendChild(pane);
      li.appendChild(win);
      li.appendChild(el("p", "wg-title", w.title));
      list.appendChild(li);
      var origin = w.corner === "right" ? "100% 100%" : "0% 100%";
      pane.style.transformOrigin = origin; pic.style.transformOrigin = origin;
      var item = { win: win, pane: pane, pic: pic, p: REDUCED ? 1 : 0, tween: null, raf: 0, startT: 0 };
      item.render = function () {
        var frame = WG_START + (1 - WG_START) * item.p;
        var inner = (1.12 - 0.12 * item.p) / frame;
        item.pane.style.transform = "scale(" + frame + "," + frame + ")";
        item.pic.style.transform = "scale(" + inner + "," + inner + ")";
      };
      item.play = function () {
        if (REDUCED) { item.p = 1; item.render(); return; }
        if (window.gsap) {
          if (item.tween) item.tween.kill();
          var st = { p: item.p };
          item.tween = window.gsap.to(st, { p: 1, duration: WG_DUR, ease: "power3.out", onUpdate: function () { item.p = st.p; item.render(); } });
          return;
        }
        cancelAnimationFrame(item.raf);
        item.startT = performance.now() - item.p * WG_DUR * 1000;
        var step = function (now) {
          var tt = (now - item.startT) / (WG_DUR * 1000);
          if (tt >= 1) { item.p = 1; item.render(); return; }
          item.p = 1 - Math.pow(1 - tt, 3);
          item.render();
          item.raf = requestAnimationFrame(step);
        };
        item.raf = requestAnimationFrame(step);
      };
      item.reset = function () {
        if (item.tween) { item.tween.kill(); item.tween = null; }
        cancelAnimationFrame(item.raf);
        item.p = REDUCED ? 1 : 0; item.render();
      };
      item.render();
      items.push(item);
    });
    grid.appendChild(list);
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var found = null;
          items.forEach(function (it) { if (it.win === en.target) found = it; });
          if (!found) return;
          if (en.isIntersecting) found.play(); else found.reset();
        });
      }, { threshold: 0.2 });
      items.forEach(function (it) { io.observe(it.win); });
    }
    return grid;
  }

  /* ================= Flip Gallery (Glitz open face) =================
     A trade, not a jump: slot 0 is featured, slots 1 to 4 are the
     others. A trade swaps slot 0 with the tapped slot in one move.
     The ring is an autoplay ring, 4.5 seconds, pausing while the user
     is interacting with the gallery. Ported from the About build. */
  function buildFlip() {
    var flip = el("div", "flip");
    flip.hidden = true;
    var h = el("h3", "flip-h");
    h.innerHTML = "Gifts and sells. <span>Five objects.</span>";
    flip.appendChild(h);
    var featured = el("div", "flip-featured");
    var stage = el("div", "flip-stage");
    var img = el("img"); img.id = ""; img.src = FLIP_ITEMS[0].src; img.alt = FLIP_ITEMS[0].alt;
    stage.appendChild(img);
    featured.appendChild(stage);
    var meta = el("div", "flip-meta");
    var name = el("b", null, FLIP_ITEMS[0].name);
    var cap = el("span", null, FLIP_ITEMS[0].cap);
    meta.appendChild(name); meta.appendChild(cap);
    featured.appendChild(meta);
    var nav = el("div", "flip-nav");
    var prev = el("button", null, "Prev"); prev.type = "button";
    var ring = el("span", "flip-ring"); ring.setAttribute("aria-hidden", "true");
    ring.innerHTML = '<svg viewBox="0 0 36 36" width="36" height="36"><circle class="ring-bg" cx="18" cy="18" r="15.5" fill="none" stroke-width="2.5" /><circle class="ring-fg" cx="18" cy="18" r="15.5" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="97.4" stroke-dashoffset="58.4" /></svg>';
    var num = el("b", null, "01");
    ring.appendChild(num);
    var next = el("button", null, "Next"); next.type = "button";
    nav.appendChild(prev); nav.appendChild(ring); nav.appendChild(next);
    featured.appendChild(nav);
    flip.appendChild(featured);
    var thumbs = el("div", "flip-thumbs");
    flip.appendChild(thumbs);

    var slots = FLIP_ITEMS.slice();
    var auto = { p: 0, paused: false, trading: false };
    var ringFg = ring.querySelector(".ring-fg");
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function render() {
      var f = slots[0];
      img.src = f.src; img.alt = f.alt;
      name.textContent = f.name; cap.textContent = f.cap;
      num.textContent = pad(f.id);
      thumbs.innerHTML = "";
      slots.slice(1).forEach(function (item, i) {
        var b = el("button");
        b.type = "button";
        b.setAttribute("aria-label", "Trade with " + item.name);
        b.setAttribute("data-slot", String(i + 1));
        var im = el("img");
        im.src = item.src; im.alt = item.alt; im.loading = "lazy"; im.decoding = "async";
        b.appendChild(im);
        b.addEventListener("click", function (e) { e.stopPropagation(); trade(i + 1); });
        thumbs.appendChild(b);
      });
    }
    function swap(k) { var tmp = slots[0]; slots[0] = slots[k]; slots[k] = tmp; render(); }
    function trade(k) {
      if (k <= 0 || k >= slots.length || auto.trading) return;
      auto.p = 0;
      if (REDUCED || !stage) { swap(k); return; }
      var thumbBtn = thumbs.querySelector('[data-slot="' + k + '"]');
      if (!thumbBtn) { swap(k); return; }
      auto.trading = true;
      var host = flip.getBoundingClientRect();
      var fr = featured.getBoundingClientRect();
      var tr = thumbBtn.getBoundingClientRect();
      var cloneF = el("img"); cloneF.src = slots[0].src; cloneF.alt = "";
      var cloneT = el("img"); cloneT.src = slots[k].src; cloneT.alt = "";
      [cloneF, cloneT].forEach(function (c) { c.style.position = "absolute"; c.style.objectFit = "cover"; c.style.zIndex = "9"; c.style.borderRadius = "6px"; c.style.pointerEvents = "none"; flip.appendChild(c); });
      function place(c, r) { c.style.left = (r.left - host.left) + "px"; c.style.top = (r.top - host.top) + "px"; c.style.width = r.width + "px"; c.style.height = r.height + "px"; }
      place(cloneF, fr); place(cloneT, tr);
      stage.style.opacity = "0"; thumbBtn.style.visibility = "hidden";
      var done = function () {
        cloneF.remove(); cloneT.remove();
        stage.style.opacity = ""; thumbBtn.style.visibility = "";
        auto.trading = false;
        swap(k);
      };
      if (window.gsap) {
        var tl = window.gsap.timeline({ onComplete: done });
        tl.to(cloneF, { left: (tr.left - host.left) + "px", top: (tr.top - host.top) + "px", width: tr.width + "px", height: tr.height + "px", duration: 0.7, ease: "power3.inOut" }, 0);
        tl.to(cloneT, { left: (fr.left - host.left) + "px", top: (fr.top - host.top) + "px", width: fr.width + "px", height: fr.height + "px", duration: 0.7, ease: "power3.inOut" }, 0);
      } else {
        [cloneF, cloneT].forEach(function (c) { c.style.transition = "all .55s cubic-bezier(.3,.7,.3,1)"; });
        requestAnimationFrame(function () { place(cloneF, tr); place(cloneT, fr); });
        setTimeout(done, 580);
      }
    }
    function byId(id) { for (var i = 1; i < slots.length; i++) if (slots[i].id === id) { trade(i); return; } }
    function nextFn() { var id = slots[0].id; byId(id === 5 ? 1 : id + 1); }
    function prevFn() { var id = slots[0].id; byId(id === 1 ? 5 : id - 1); }
    next.addEventListener("click", function (e) { e.stopPropagation(); nextFn(); });
    prev.addEventListener("click", function (e) { e.stopPropagation(); prevFn(); });
    ["pointerenter", "pointerdown", "focusin"].forEach(function (ev) { flip.addEventListener(ev, function () { auto.paused = true; }); });
    ["pointerleave", "focusout"].forEach(function (ev) { flip.addEventListener(ev, function () { if (ev === "focusout" && flip.contains(document.activeElement)) return; auto.paused = false; }); });
    flip.addEventListener("pointerup", function () { setTimeout(function () { auto.paused = false; }, 600); });
    render();
    return { root: flip, auto: auto, next: nextFn, ringFg: ringFg };
  }

  /* ================= Morph card =================
     The About build's morph, per card: two ghost layouts measured with
     getBoundingClientRect, one critically damped spring (omega 6, the
     carousel 7.5), real boxes, two-ink title clipped at the frame's
     bottom edge, synopsis and controls in the last segment. */
  function buildMorph(w) {
    var card = el("div", "tmorph");
    card.setAttribute("role", "button");
    card.tabIndex = 0;
    card.setAttribute("aria-expanded", "false");
    card.setAttribute("aria-label", "Open the " + (w.title || w.slot) + " card");
    card.style.setProperty("--wc", w.accent);
    var isOut = w.key === "outzide", isGlitz = w.key === "glitz";

    var ghostRest = el("div", "tmorph-ghost tmorph-ghost-rest"); ghostRest.setAttribute("aria-hidden", "true");
    var ghostOpen = el("div", "tmorph-ghost tmorph-ghost-open"); ghostOpen.setAttribute("aria-hidden", "true");
    ["g-frame", "g-title", "g-btn", "g-stats", "g-syn", "g-controls"].forEach(function (k) {
      ghostRest.appendChild(el("i", k)); ghostOpen.appendChild(el("i", k));
    });
    card.appendChild(ghostRest); card.appendChild(ghostOpen);

    var live = el("div", "tmorph-live");
    var frame = el("div", "tmorph-frame");
    var cover = null, track = null, counter = null, grid = null, flipApi = null;
    if (isGlitz) {
      grid = buildWindowGrid();
      frame.appendChild(grid);
    } else if (isOut) {
      track = el("div", "scene-track");
      SCENES.concat([SCENES[0]]).forEach(function (src, i) {
        var im = el("img");
        im.src = src;
        im.alt = i < 5 ? "Forest Park scene " + (i + 1) : "";
        if (i === 5) im.setAttribute("aria-hidden", "true");
        im.loading = i === 0 ? "eager" : "lazy"; im.decoding = "async";
        track.appendChild(im);
      });
      frame.appendChild(track);
    } else {
      cover = el("img");
      cover.src = bannerFor(w.key);
      cover.alt = w.slot + " header artwork";
      cover.loading = "lazy"; cover.decoding = "async";
      frame.appendChild(cover);
    }
    var shade = el("div", "tmorph-shade");
    frame.appendChild(shade);
    if (isOut) { counter = el("span", "tmorph-counter", "1 / 5"); counter.hidden = true; frame.appendChild(counter); }
    live.appendChild(frame);

    var title = el("div", "tmorph-title");
    var dispName = w.title || w.slot;
    var byline = w.by || "Zaylist · Portland";
    ["ink ink-light", "ink ink-dark"].forEach(function (cls, i) {
      var ink = el("span", cls);
      if (i === 1) ink.setAttribute("aria-hidden", "true");
      ink.appendChild(el("span", "t-name", dispName));
      ink.appendChild(el("span", "t-by", byline));
      title.appendChild(ink);
    });
    live.appendChild(title);

    var btn = el("button", "tmorph-btn", w.btn); btn.type = "button";
    live.appendChild(btn);
    var stats = el("div", "tmorph-stats");
    w.stats.forEach(function (st) {
      var d = el("div", "mstat");
      d.appendChild(el("b", null, st[0]));
      d.appendChild(el("span", null, st[1]));
      stats.appendChild(d);
    });
    live.appendChild(stats);
    var syn = el("p", "tmorph-syn", w.syn);
    if (isOut) { syn.style.fontSize = "10px"; syn.style.lineHeight = "1.25"; }
    live.appendChild(syn);

    var controls = null;
    if (isOut) {
      controls = el("div", "tmorph-controls"); controls.hidden = true;
      var prevB = el("button", null, "‹"); prevB.type = "button"; prevB.setAttribute("aria-label", "Previous scene");
      controls.appendChild(prevB);
      for (var di = 0; di < 5; di++) {
        var dot = el("button", "cdot" + (di === 0 ? " on" : "")); dot.type = "button";
        dot.setAttribute("data-scene", String(di));
        dot.setAttribute("aria-label", "Scene " + (di + 1));
        controls.appendChild(dot);
      }
      var nextB = el("button", null, "›"); nextB.type = "button"; nextB.setAttribute("aria-label", "Next scene");
      controls.appendChild(nextB);
      live.appendChild(controls);
    }
    if (isGlitz) {
      flipApi = buildFlip();
      live.appendChild(flipApi.root);
    }
    card.appendChild(live);

    var state = { x: 0, v: 0, target: 0 };
    var car = { x: 0, v: 0, target: 0 };
    var boxes = { rest: null, open: null };
    var lastFrameW = 300;

    function measure() {
      var base = card.getBoundingClientRect();
      if (base.width < 10) return;
      var names = ["frame", "title", "btn", "stats", "syn", "controls"];
      var keys = ["g-frame", "g-title", "g-btn", "g-stats", "g-syn", "g-controls"];
      [ghostRest, ghostOpen].forEach(function (g, gi) {
        var map = {};
        names.forEach(function (n, ni) {
          var e = g.querySelector("." + keys[ni]);
          if (!e) return;
          var r = e.getBoundingClientRect();
          map[n] = { l: r.left - base.left, t: r.top - base.top, w: r.width, h: r.height };
        });
        if (gi === 0) boxes.rest = map; else boxes.open = map;
      });
    }
    function setBox(elm, a, b, p) {
      if (!a || !b || !elm) return null;
      var box = { l: lerpN(a.l, b.l, p), t: lerpN(a.t, b.t, p), w: lerpN(a.w, b.w, p), h: lerpN(a.h, b.h, p) };
      elm.style.left = box.l + "px"; elm.style.top = box.t + "px";
      elm.style.width = box.w + "px"; elm.style.height = box.h + "px";
      return box;
    }
    function renderCarousel() {
      if (!track) return;
      var pos = car.x;
      track.style.transform = "translateX(" + (-pos * lastFrameW) + "px)";
      var idx = Math.round(pos);
      idx = ((idx % 5) + 5) % 5;
      if (counter) counter.textContent = (idx + 1) + " / 5";
      if (controls) Array.prototype.forEach.call(controls.querySelectorAll(".cdot"), function (d, i) { d.classList.toggle("on", i === idx); });
    }
    function render() {
      if (!boxes.rest || !boxes.open) return;
      var t = state.x;
      var pFrame = segV(t, 0, 0.92), pTitle = segV(t, 0, 0.82), pBtn = segV(t, 0, 0.74), pStats = segV(t, 0, 0.9), pLate = segV(t, 0.84, 1);
      card.style.backgroundColor = mixRgb([0, 0, 0], [246, 243, 238], t);
      var fBox = setBox(frame, boxes.rest.frame, boxes.open.frame, pFrame);
      if (fBox) { lastFrameW = fBox.w; frame.style.borderRadius = lerpN(12, 22, pFrame) + "px"; }
      var tBox = setBox(title, boxes.rest.title, boxes.open.title, pTitle);
      if (tBox) {
        var nameSize = lerpN(22, 27, pTitle);
        Array.prototype.forEach.call(title.querySelectorAll(".t-name"), function (n) { n.style.fontSize = nameSize + "px"; });
        if (fBox) {
          var clipY = (fBox.t + fBox.h) - tBox.t;
          clipY = clipY < 0 ? 0 : clipY > tBox.h ? tBox.h : clipY;
          var inkL = title.querySelector(".ink-light");
          var inkD = title.querySelector(".ink-dark");
          if (inkL) inkL.style.clipPath = "inset(0px 0px " + (tBox.h - clipY) + "px 0px)";
          if (inkD) inkD.style.clipPath = "inset(" + clipY + "px 0px 0px 0px)";
        }
      }
      setBox(btn, boxes.rest.btn, boxes.open.btn, pBtn);
      btn.style.backgroundColor = mixRgb([38, 38, 38], [255, 255, 255], pBtn);
      btn.style.color = mixRgb([255, 255, 255], [20, 19, 17], pBtn);
      btn.style.border = "1px solid " + (pBtn > 0.5 ? "rgba(0,0,0,.14)" : "rgba(255,255,255,.4)");
      btn.style.boxShadow = pBtn > 0.05 ? "0 6px 18px rgba(0,0,0," + (0.22 * pBtn) + ")" : "none";
      btn.style.backdropFilter = "blur(6px)";
      setBox(stats, boxes.rest.stats, boxes.open.stats, pStats);
      stats.style.color = mixRgb([255, 255, 255], [20, 19, 17], pStats);
      var statKids = stats.children;
      if (statKids.length > 3) statKids[3].style.opacity = String(1 - segV(t, 0, 0.45));
      setBox(syn, boxes.rest.syn, boxes.open.syn, pLate);
      syn.style.opacity = String(pLate);
      if (isOut && controls) {
        controls.hidden = false;
        setBox(controls, boxes.rest.controls, boxes.open.controls, pLate);
        controls.style.opacity = String(pLate);
        controls.style.pointerEvents = pLate > 0.6 ? "auto" : "none";
        counter.hidden = false;
        counter.style.opacity = String(pLate);
      }
      shade.style.opacity = String(1 - 0.65 * t);
      if (isGlitz && flipApi) {
        flipApi.root.hidden = false;
        flipApi.root.style.opacity = String(pLate);
        flipApi.root.style.pointerEvents = (state.target === 1 && pLate > 0.85) ? "auto" : "none";
      }
      renderCarousel();
    }
    function setOpen(open) {
      measure();
      if (open) cards.forEach(function (c) { if (c !== ctrl && c.state.target === 1) c.setOpen(false); });
      state.target = open ? 1 : 0;
      card.setAttribute("aria-expanded", open ? "true" : "false");
      if (REDUCED) { state.x = state.target; state.v = 0; render(); }
    }
    function toggle() { setOpen(state.target !== 1); }
    function carGo(target) {
      car.target = target;
      if (REDUCED) { car.x = target; car.v = 0; renderCarousel(); }
    }
    function carStep(dir) { carGo(Math.round(car.target) + dir); }

    card.addEventListener("click", function (e) {
      if (e.target.closest(".tmorph-controls") || e.target.closest(".flip")) return;
      toggle();
    });
    card.addEventListener("keydown", function (e) {
      if (e.target === card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); toggle(); return; }
      if (state.target === 1 && isOut && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
        e.preventDefault(); e.stopPropagation(); carStep(e.key === "ArrowRight" ? 1 : -1);
      }
    });
    document.addEventListener("pointerdown", function (e) {
      if (state.target === 1 && !card.contains(e.target)) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.target === 1) setOpen(false);
    });
    if (isOut && controls) {
      controls.querySelectorAll("button").forEach(function (b) {
        b.addEventListener("click", function (e) {
          e.stopPropagation();
          if (b.hasAttribute("data-scene")) carGo(parseInt(b.getAttribute("data-scene"), 10));
          else carStep(b.getAttribute("aria-label") === "Next scene" ? 1 : -1);
        });
      });
    }
    if ("ResizeObserver" in window) new ResizeObserver(function () { measure(); render(); }).observe(card);
    var ctrl = { state: state, car: car, render: render, renderCarousel: renderCarousel, isGlitz: isGlitz, flipApi: flipApi, measure: measure, setOpen: setOpen, statsEl: stats };
    cards.push(ctrl);
    return { card: card, ctrl: ctrl };
  }

  /* One shared loop for every card's springs and the flip ring,
     the About build's single-loop shape. */
  var lastT = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    if (!lastT) lastT = now;
    var dt = (now - lastT) / 1000; lastT = now;
    if (dt > 0.05) dt = 0.05; if (dt <= 0) dt = 0.016;
    if (REDUCED) return;
    cards.forEach(function (c) {
      if (c.state.x !== c.state.target || c.state.v !== 0) { springStep(c.state, c.state.target, 6, dt); c.render(); }
      if (c.car.x !== c.car.target || c.car.v !== 0) {
        springStep(c.car, c.car.target, 7.5, dt);
        if (Math.abs(c.car.x - c.car.target) < 0.002 && Math.abs(c.car.v) < 0.002) {
          if (c.car.target >= 5) { c.car.x = 0; c.car.target = 0; }
          else if (c.car.target <= -1) { c.car.x = 4; c.car.target = 4; }
        }
        c.renderCarousel();
      }
      if (c.isGlitz && c.flipApi) {
        var live = c.state.target === 1 && !c.flipApi.root.hidden;
        var auto = c.flipApi.auto;
        if (live && !auto.paused && !auto.trading) {
          auto.p += dt / FLIP_INTERVAL;
          if (auto.p >= 1) { auto.p = 0; c.flipApi.next(); }
        }
        if (c.flipApi.ringFg) c.flipApi.ringFg.style.strokeDashoffset = String(FLIP_C * (1 - auto.p));
      }
    });
  }

  /* ================= 21st.dev upgrade picks =================
     Count Up: numbers animate into view, on the morph cards' stat
     values and the Outzide saved counts. One shot each, reduced
     motion shows the final number at once. */
  function countUp(elm, num, suffix, decimals) {
    if (REDUCED) { elm.textContent = num.toLocaleString("en-US") + suffix; return; }
    var t0 = performance.now();
    (function step(now) {
      var tt = (now - t0) / 1300;
      if (tt >= 1) { elm.textContent = num.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix; return; }
      var e = 1 - Math.pow(1 - tt, 3);
      elm.textContent = (num * e).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
      requestAnimationFrame(step);
    })(t0);
  }
  function armCountUp(elm, parse) {
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var p = parse(en.target);
        if (p) countUp(p.elm, p.num, p.suffix, p.decimals);
      });
    }, { threshold: 0.4 });
    io.observe(elm);
  }
  function armStatCounts() {
    cards.forEach(function (c) {
      if (!c.statsEl) return;
      Array.prototype.forEach.call(c.statsEl.querySelectorAll(".mstat b"), function (b) {
        var m = b.textContent.match(/^(\d+(?:\.\d+)?)(.*)$/);
        if (!m) return;
        var num = parseFloat(m[1]);
        var decimals = m[1].indexOf(".") > -1 ? 1 : 0;
        var suffix = m[2];
        armCountUp(b, function () { return { elm: b, num: num, suffix: suffix, decimals: decimals }; });
      });
    });
  }
  function armOzCounts(root) {
    Array.prototype.forEach.call(root.querySelectorAll(".oz-count"), function (s) {
      if (s.dataset.tcount) return;
      var m = s.textContent.match(/^(\d+)(.*)$/);
      if (!m) return;
      s.dataset.tcount = "1";
      var num = parseInt(m[1], 10), suffix = m[2];
      armCountUp(s, function () { return { elm: s, num: num, suffix: suffix, decimals: 0 }; });
    });
  }

  /* Blur Reveal: section headings soften in on first view. The pre
     state is set from JS, so a page without this file never hides a
     heading. */
  function armBlurReveal() {
    if (REDUCED || !("IntersectionObserver" in window)) return;
    var heads = Array.prototype.slice.call(document.querySelectorAll(".world .sec-title"));
    if (!heads.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("tr-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.3 });
    heads.forEach(function (h) { h.classList.add("tr-blur"); io.observe(h); });
  }

  /* Logo Marquee: one slow marquee of Placez business logos, built
     once from the directory's own logo boxes when they render. The
     clones live only inside the marquee; it pauses on touch. */
  function buildLogoMarquee() {
    var world = document.querySelector('.world[data-world="placez"]');
    if (!world || world.querySelector(".tmarquee")) return false;
    var boxes = Array.prototype.slice.call(world.querySelectorAll(".logo-box"));
    var seen = {}, uniq = [];
    boxes.forEach(function (b) {
      var key = b.innerHTML.replace(/\s+/g, " ").trim();
      if (key && !seen[key]) { seen[key] = 1; uniq.push(b); }
    });
    if (uniq.length < 4) return false;
    var wrap = el("div", "tmarquee");
    wrap.setAttribute("aria-label", "Placez business logos");
    var track = el("div", "tmarquee-track");
    function fill() {
      uniq.forEach(function (b) {
        var c = b.cloneNode(true);
        c.setAttribute("aria-hidden", "true");
        track.appendChild(c);
      });
    }
    fill(); fill();
    wrap.appendChild(track);
    wrap.addEventListener("pointerdown", function () { wrap.classList.add("paused"); });
    wrap.addEventListener("pointerup", function () { setTimeout(function () { wrap.classList.remove("paused"); }, 2500); });
    wrap.addEventListener("pointerleave", function () { wrap.classList.remove("paused"); });
    var morph = world.querySelector(".tmorph");
    if (morph && morph.nextSibling) world.insertBefore(wrap, morph.nextSibling);
    else if (morph) world.appendChild(wrap);
    else world.insertBefore(wrap, world.firstChild);
    return true;
  }

  /* ================= Date Wheel Picker =================
     Three 3D wheels (month, day, year) with drag, mouse wheel and
     keyboard, in the spirit of the 21st.dev date wheel picker. It
     binds to the form's own date control: a native date input keeps
     receiving an ISO value, a day-string select keeps receiving its
     matching option, so every existing form reader works unchanged. */
  var DWP_ROW = 36, DWP_VIS = 5;
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function dwpIso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function dwpClamp(d, min, max) {
    var t = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    if (min && t < min) return new Date(min.getFullYear(), min.getMonth(), min.getDate());
    if (max && t > max) return new Date(max.getFullYear(), max.getMonth(), max.getDate());
    return t;
  }
  function createDateWheel(opts) {
    var min = opts.min || null, max = opts.max || null;
    var val = dwpClamp(opts.value || new Date(), min, max);
    var wrap = el("div", "dwp-wrap");
    var picker = el("div", "dwp");
    var cols = {};
    function daysIn(y, m) { return new Date(y, m + 1, 0).getDate(); }
    function yearList() {
      var a = min ? min.getFullYear() : val.getFullYear() - 1;
      var b = max ? max.getFullYear() : val.getFullYear() + 1;
      var out = []; for (var y = a; y <= b; y++) out.push(y);
      return out;
    }
    function itemsFor(part) {
      if (part === "month") return MONTHS.map(function (n, i) { return { v: i, label: n }; });
      if (part === "day") { var n = daysIn(val.getFullYear(), val.getMonth()); var o = []; for (var d = 1; d <= n; d++) o.push({ v: d, label: String(d) }); return o; }
      return yearList().map(function (y) { return { v: y, label: String(y) }; });
    }
    function buildCol(part, lab) {
      var holder = el("div"); holder.style.flex = "1 1 0"; holder.style.minWidth = "0";
      var l = el("span", "dwp-lab", lab);
      var col = el("div", "dwp-col");
      col.tabIndex = 0;
      col.setAttribute("role", "listbox");
      col.setAttribute("aria-label", lab);
      var track = el("div", "dwp-track");
      col.appendChild(track);
      holder.appendChild(l); holder.appendChild(col);
      picker.appendChild(holder);
      var c = { part: part, col: col, track: track, items: [], idx: 0, y: 0 };
      c.render = function () {
        c.items = itemsFor(part);
        track.innerHTML = "";
        c.items.forEach(function (it, i) {
          var d = el("div", "dwp-item", it.label);
          d.setAttribute("role", "option");
          d.addEventListener("click", function () { setIdx(i, true); });
          track.appendChild(d);
        });
        c.sync(false);
      };
      c.posFor = function (idx) { return (DWP_VIS - 1) / 2 * DWP_ROW - idx * DWP_ROW; };
      c.sync = function (fire) {
        c.y = c.posFor(c.idx);
        paint();
        if (fire) commit();
      };
      function paint() {
        track.style.transform = "translateY(" + c.y + "px)";
        Array.prototype.forEach.call(track.children, function (node, i) {
          var off = (c.posFor(i) - c.y) / DWP_ROW;
          var r = REDUCED ? 0 : Math.max(-62, Math.min(62, off * 34));
          node.style.transform = "rotateX(" + (-r) + "deg)";
          node.style.opacity = String(Math.max(0.25, 1 - Math.abs(off) * 0.28));
        });
      }
      c.paint = paint;
      function setIdx(i, fire) {
        c.idx = Math.max(0, Math.min(c.items.length - 1, i));
        c.sync(fire);
      }
      c.setIdx = setIdx;
      var drag = null;
      col.addEventListener("pointerdown", function (e) {
        drag = { y0: e.clientY, base: c.y };
        col.setPointerCapture(e.pointerId);
      });
      col.addEventListener("pointermove", function (e) {
        if (!drag) return;
        c.y = drag.base + (e.clientY - drag.y0);
        paint();
      });
      function endDrag() {
        if (!drag) return;
        drag = null;
        var idx = Math.round(((DWP_VIS - 1) / 2 * DWP_ROW - c.y) / DWP_ROW);
        setIdx(idx, true);
      }
      col.addEventListener("pointerup", endDrag);
      col.addEventListener("pointercancel", endDrag);
      col.addEventListener("wheel", function (e) {
        e.preventDefault();
        setIdx(c.idx + (e.deltaY > 0 ? 1 : -1), true);
      }, { passive: false });
      col.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") { e.preventDefault(); setIdx(c.idx + 1, true); }
        else if (e.key === "ArrowUp") { e.preventDefault(); setIdx(c.idx - 1, true); }
        else if (e.key === "PageDown") { e.preventDefault(); setIdx(c.idx + 5, true); }
        else if (e.key === "PageUp") { e.preventDefault(); setIdx(c.idx - 5, true); }
      });
      cols[part] = c;
      return c;
    }
    buildCol("month", "Month");
    buildCol("day", "Day");
    buildCol("year", "Year");
    wrap.appendChild(picker);
    function commit() {
      var y = cols.year.items[cols.year.idx].v;
      var m = cols.month.items[cols.month.idx].v;
      var d = cols.day.items[cols.day.idx].v;
      var dim = daysIn(y, m);
      if (d > dim) { cols.day.idx = dim - 1; d = dim; cols.day.render(); }
      val = dwpClamp(new Date(y, m, d), min, max);
      // If clamping moved the date, reflect it back into the wheels.
      if (val.getFullYear() !== y || val.getMonth() !== m || val.getDate() !== d) { refresh(); return; }
      if (opts.onChange) opts.onChange(new Date(val));
    }
    function refresh() {
      cols.month.idx = val.getMonth();
      cols.day.render();
      cols.day.idx = val.getDate() - 1;
      cols.year.idx = Math.max(0, yearList().indexOf(val.getFullYear()));
      cols.month.sync(false); cols.day.sync(false); cols.year.sync(false);
    }
    cols.month.render(); cols.day.render(); cols.year.render();
    refresh();
    return {
      root: wrap,
      get value() { return new Date(val); },
      set: function (d) { val = dwpClamp(d, min, max); refresh(); if (opts.onChange) opts.onChange(new Date(val)); },
      setOff: function (off) { wrap.classList.toggle("dwp-off", off); }
    };
  }
  function fireChange(elm) {
    elm.dispatchEvent(new Event("input", { bubbles: true }));
    elm.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function enhanceDateInput(input) {
    if (input.dataset.dwpDone) return;
    input.dataset.dwpDone = "1";
    var min = input.min ? new Date(input.min + "T12:00:00") : null;
    var max = input.max ? new Date(input.max + "T12:00:00") : null;
    var start = input.value ? new Date(input.value + "T12:00:00") : (min || new Date());
    var wheel = createDateWheel({
      min: min, max: max, value: start,
      onChange: function (d) { input.value = dwpIso(d); fireChange(input); }
    });
    input.classList.add("dwp-native");
    input.parentNode.insertBefore(wheel.root, input);
    input.value = dwpIso(wheel.value);
  }
  function enhanceDateSelect(sel) {
    if (sel.dataset.dwpDone) return;
    // Map each option's day string ("Wed, Dec 10") to a real date nearby.
    var dates = [], now = new Date();
    var ok = true;
    Array.prototype.forEach.call(sel.options, function (op) {
      var found = null;
      for (var i = 0; i < 25 && !found; i++) {
        var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
        if (d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) === op.textContent.trim()) found = d;
      }
      if (!found) { ok = false; return; }
      dates.push(found);
    });
    if (!ok || !dates.length) return;
    sel.dataset.dwpDone = "1";
    var wheel = createDateWheel({
      min: dates[0], max: dates[dates.length - 1],
      value: dates[Math.max(0, sel.selectedIndex)] || dates[0],
      onChange: function (d) {
        var want = d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
        for (var i = 0; i < sel.options.length; i++) {
          if (sel.options[i].textContent.trim() === want) { sel.selectedIndex = i; break; }
        }
        fireChange(sel);
      }
    });
    sel.classList.add("dwp-native");
    sel.parentNode.insertBefore(wheel.root, sel);
    wheel.setOff(sel.disabled);
    new MutationObserver(function () { wheel.setOff(sel.disabled); }).observe(sel, { attributes: true, attributeFilter: ["disabled"] });
  }
  function enhanceRideForm(form) {
    if (!form || form.dataset.dwpDone) return;
    var groups = form.querySelectorAll("[data-fgroup]");
    var whenGroup = null;
    Array.prototype.forEach.call(groups, function (g) {
      var labels = Array.prototype.map.call(g.querySelectorAll("button"), function (b) { return b.textContent.trim(); });
      if (labels.indexOf("Now") > -1 && labels.some(function (t) { return t.indexOf("Later") === 0; })) whenGroup = g;
    });
    if (!whenGroup) return;
    form.dataset.dwpDone = "1";
    var lab = el("div", "f-lab", "Date");
    var hidden = el("input");
    hidden.type = "text"; hidden.name = "fc-date"; hidden.hidden = true;
    var today = new Date();
    var wheel = createDateWheel({
      min: today, max: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 30),
      value: today,
      onChange: function (d) { hidden.value = dwpIso(d); }
    });
    hidden.value = dwpIso(today);
    var box = el("div");
    box.appendChild(lab); box.appendChild(wheel.root); box.appendChild(hidden);
    box.hidden = true;
    whenGroup.parentNode.insertBefore(box, whenGroup.nextSibling);
    function sync() {
      var on = whenGroup.querySelector("button.on");
      box.hidden = !(on && on.textContent.trim().indexOf("Later") === 0);
    }
    whenGroup.addEventListener("click", function () { setTimeout(sync, 0); });
    sync();
  }
  function armDateWheels() {
    Array.prototype.forEach.call(document.querySelectorAll('input[type="date"][name="fc-date"]'), enhanceDateInput);
    Array.prototype.forEach.call(document.querySelectorAll('select[name="fc-date"]'), enhanceDateSelect);
    enhanceRideForm(document.querySelector('[data-form-card="riderequest"]'));
    enhanceRideForm(document.querySelector('[data-form-card="rideoffer"]'));
  }

  /* ================= Lip tap zones (Tucker, Dec 8, 22:04) =================
     A single tap in the lip strip above the pull bars sends the drawer
     up one detent; a tap right under the bars sends it down one detent.
     The move itself is the drawer's own drag machinery: a short
     synthetic pull through the handle's existing handlers, so the
     detent set, the spring and the timing are the app's own, and a
     real drag is untouched. Buttons keep their own taps. At the end
     stops the pull clamps inside the app, so the tap does nothing. */
  function armLipTaps() {
    var handle = document.getElementById("handle");
    if (!handle || handle.dataset.tapZones) return;
    handle.dataset.tapZones = "1";
    var down = null;
    handle.addEventListener("pointerdown", function (e) {
      if (e.target.closest("button")) { down = null; return; }
      down = { x: e.clientX, y: e.clientY, t: performance.now() };
    });
    handle.addEventListener("pointerup", function (e) {
      if (!down) return;
      var d = down; down = null;
      if (e.target.closest("button")) return;
      var moved = Math.hypot(e.clientX - d.x, e.clientY - d.y);
      if (moved > 10 || performance.now() - d.t > 500) return;
      if (window.__worldLocked) return;
      var bars = handle.querySelector(".grip-bars");
      var hr = handle.getBoundingClientRect();
      var split = bars ? (bars.getBoundingClientRect().top + bars.getBoundingClientRect().bottom) / 2 : hr.top + hr.height * 0.45;
      var up = e.clientY < split;
      var y0 = hr.top + hr.height / 2;
      var dy = up ? -44 : 44;
      var opts = function (y) {
        return { bubbles: true, cancelable: true, pointerId: 9871, pointerType: "touch", isPrimary: true, clientX: Math.round(hr.left + hr.width / 2), clientY: Math.round(y) };
      };
      handle.dispatchEvent(new PointerEvent("pointerdown", opts(y0)));
      handle.dispatchEvent(new PointerEvent("pointermove", opts(y0 + dy)));
      handle.dispatchEvent(new PointerEvent("pointerup", opts(y0 + dy)));
    });
    handle.addEventListener("pointercancel", function () { down = null; });
  }

  function init() {
    WORLDS.forEach(function (w) {
      var world = document.querySelector('.world[data-world="' + w.key + '"]');
      if (!world) return;
      var built = buildMorph(w);
      if (w.key === "glitz") glitzCard = built.ctrl;
      if (w.key === "outzide") {
        var explore = document.getElementById("ozExplore");
        if (explore) { explore.insertBefore(built.card, explore.firstChild); return; }
      }
      if (w.key === "zaydark") {
        var main = document.getElementById("zdMain");
        if (main) { main.insertBefore(built.card, main.firstChild); return; }
      }
      if (w.key === "glitz") {
        var tabs = world.querySelector(".segtabs");
        if (tabs && tabs.nextSibling) { world.insertBefore(built.card, tabs.nextSibling); return; }
      }
      world.insertBefore(built.card, world.firstChild);
    });
    cards.forEach(function (c) { c.measure(); c.render(); });
    armLipTaps();
    armDateWheels();
    var dwpQueued = false;
    new MutationObserver(function () {
      if (dwpQueued) return;
      dwpQueued = true;
      requestAnimationFrame(function () { dwpQueued = false; armDateWheels(); });
    }).observe(document.body, { childList: true, subtree: true });
    armStatCounts();
    armBlurReveal();
    var ozWorld = document.querySelector('.world[data-world="outzide"]');
    if (ozWorld) armOzCounts(ozWorld);
    if (!buildLogoMarquee() || ozWorld) {
      var tries = 0;
      var mo = new MutationObserver(function () {
        tries++;
        armDateWheels();
        var doneLogos = !!document.querySelector('.world[data-world="placez"] .tmarquee');
        if (!doneLogos) buildLogoMarquee();
        if (ozWorld) armOzCounts(ozWorld);
        if ((doneLogos || tries > 40) && tries > 40) mo.disconnect();
        if (tries > 120) mo.disconnect();
      });
      mo.observe(document.body, { childList: true, subtree: true });
      setTimeout(function () { mo.disconnect(); }, 15000);
    }
    requestAnimationFrame(loop);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
