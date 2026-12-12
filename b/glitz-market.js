/* Glitz marketplace: art discovery, artist studios and local listings.
   The featured viewer adapts ReactHive's 21st.dev Flip Gallery; listing,
   studio, enquiry and compose views share drawer-local navigation.
   Demo state is explicit: saves and enquiry drafts persist on this device;
   new listings last for the visit. No messages or payments are sent. */
(() => {
  "use strict";
  const world = document.querySelector('.world[data-world="glitz"]');
  if (!world || !window.gsap || !window.Flip) return;
  const gsap = window.gsap, Flip = window.Flip;
  gsap.registerPlugin(Flip);

  const base = new URL("./", document.currentScript.src);
  const P = (n) => new URL("glitz-photos/items/" + n + ".webp", base).href;
  const R = (h) => "https://cdn.21st.dev/assets/mirror/" + h.slice(0, 2) + "/" + h + ".webp";
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const RING = 2 * Math.PI * 15;
  const money = (v) => "$" + v;

  /* ---------------- category sets (Tucker, Dec 11 2026) ----------------
     Giftz and Sellz carry the full Facebook Marketplace browse set, plus
     the kink / fetish / circuit-party wear group Marketplace doesn't
     have, with Pet Play as its own headed section inside that group.
     Artitz carries art types instead — no Marketplace set there. A set
     this size is a browse index in the pane, not a chip row (count rule:
     more than seven stops being chips). */
  const MARKET_GROUPS = [
    { head: "Marketplace", cats: ["Vehicles", "Property Rentals", "Home Sales", "Clothing & Accessories", "Electronics", "Entertainment", "Books, Movies & Music", "Home Goods", "Furniture", "Appliances", "Home Improvement Supplies", "Garden & Outdoor", "Family", "Baby & Kids", "Health & Beauty", "Pet Supplies", "Sporting Goods", "Toys & Games", "Hobbies", "Antiques & Collectibles", "Arts & Crafts", "Musical Instruments", "Auto Parts", "Jewelry & Watches", "Luggage & Bags", "Office Supplies", "Garage Sale", "Classifieds", "Free Stuff", "Miscellaneous"] },
    { head: "Kink, Fetish & Circuit Wear", cats: ["Leather", "Latex & Rubber", "Harnesses & Gear", "Boots", "Jocks & Party Wear", "Singlets & Wrestling"],
      sub: { head: "Pet Play", cats: ["Hoods", "Tails", "Collars & Leashes", "Mitts & Paws"] } },
  ];
  const flatCats = (groups) => groups.flatMap((g) => g.cats.concat(g.sub ? g.sub.cats : []));

  /* ---------------- the listings ---------------- */
  const SECTIONS = {
    artitz: {
      intro: "Art from makers near you. Meet the maker, pay in person.",
      cats: ["Painting", "Photography", "Sculpture", "Installation", "Drawing", "Prints", "Mixed Media", "Digital", "Ceramics", "Glass", "Light & Neon", "Textile & Fiber"],
      all: ["a1", "a4", "a2", "a5", "a7"],
      more: "Everything in Artitz",
      items: [
        { id: "a1", title: "Low Sun", cat: "Prints", src: P("low-sun"), alt: "A framed geometric sun serigraph in mustard, plum and burnt orange", price: 45, note: "Serigraph · edition of 30 · signed", seller: "Studio Marrow", area: "Kerns", commissions: true },
        { id: "a2", title: "River Mouth", cat: "Painting", src: P("river-mouth"), alt: "A framed painting of a river in blue, teal and rust", price: 380, note: "Acrylic on panel · one only", seller: "Studio Marrow", area: "Kerns", commissions: true },
        { id: "a3", title: "Night Market", cat: "Prints", src: P("night-market"), alt: "A framed print of glowing market stalls at night", price: 25, note: "Print · open edition · 11 × 14", seller: "Studio Marrow", area: "Kerns", commissions: true },
        { id: "a4", title: "Prism", cat: "Glass", src: R("b4ad57085f2dd16120f6db90e0e09f7e26d078309889fa85ef08d329bcf574c0"), alt: "Two iridescent glass shapes floating on black", price: 140, note: "Two blown-glass pieces · iridescent", seller: "Hollow Glass", area: "Sellwood" },
        { id: "a5", title: "Orbit", cat: "Light & Neon", src: R("2e04f5439b0d8778bfbf579f6130d0daf032811ce3cb9c1a23e7ffadb3c2fddf"), alt: "A violet and blue ring of light on black", price: 160, note: "A ring of light for the desk", seller: "Neon Ward", area: "Central Eastside" },
        { id: "a6", title: "Bloom", cat: "Glass", src: R("d66539ff49a2ab0efd8e8bf33e5e70ade3be812ac57711ec2ca651d8126eed40"), alt: "Blue glass discs crossing like petals on white", price: 95, note: "Glass discs, stacked like petals", seller: "Hollow Glass", area: "Sellwood" },
        { id: "a8", title: "Ember", cat: "Sculpture", also: ["Ceramics"], src: R("4da96820eeef0754647399d60899886cb21a7162e2899b7b763f9d150cba86cc"), alt: "Orange discs and stones balanced with clear glass", price: 120, note: "Stone, glass and fired clay · one only", seller: "Hollow Glass", area: "Sellwood" },
        { id: "a9", title: "Wave", cat: "Drawing", src: R("349b4f831469b675e357ef182a787e062023c01f65da7840ef400d1f27f55af4"), alt: "Black and white wavy lines on black", price: 120, note: "Pen plot on black stock · one only", seller: "Line Cook", area: "Montavilla" },
        { id: "a10", title: "Afterlight", cat: "Light & Neon", also: ["Prints"], src: R("3990f65fc20c3055582fd76a34fcadc4d6acdc1aed70e2f98450d220a71ae583"), alt: "A wave of red and blue light on black", price: 35, note: "Light study · giclée · 12 × 18", seller: "Neon Ward", area: "Central Eastside" },
        { id: "a7", title: "Queer zines", cat: "Prints", src: P("queer-zines"), alt: "A spread of small risograph zines on a table", price: 18, note: "Risograph · the full run, 8 issues", seller: "Riso Room", area: "Montavilla" },
        { id: "a11", title: "Loop", cat: "Sculpture", src: R("7f4928eee8092a0e66dcb5480f8b5d34e85b76fb7da6d163998e0bd8831e5e74"), alt: "Chrome loops twisting on black", price: 220, note: "Chrome loop · cast in one piece", seller: "Neon Ward", area: "Central Eastside" },
      ],
    },
    giftz: {
      intro: "Free stuff, passed hand to hand. One first requester and two waiting-list spots per item.",
      groups: MARKET_GROUPS,
      cats: flatCats(MARKET_GROUPS),
      all: ["g1", "g3", "g5", "g2", "g4"],
      more: "Everything in Giftz",
      post: ["Give something", "G18"],
      items: [
        { id: "g1", title: "Moving boxes", cat: "Home Goods", src: P("moving-boxes"), alt: "A stack of flattened cardboard moving boxes", note: "Twenty, broken down, clean", seller: "Wren", area: "Sunnyside", state: "open" },
        { id: "g2", title: "Reading lamp", cat: "Home Goods", src: P("reading-lamp"), alt: "A small warm reading lamp on a side table", note: "Warm bulb included · works great", seller: "Dee", area: "Hawthorne", state: "open" },
        { id: "g3", title: "Camping tent", cat: "Sporting Goods", also: ["Garden & Outdoor"], src: P("camping-tent"), alt: "A green two-person tent on a lawn", note: "Two person · all poles and stakes", seller: "Mo", area: "Woodlawn" },
        { id: "g4", title: "Plant cuttings", cat: "Garden & Outdoor", src: P("porch-plants"), alt: "Potted plant cuttings on a porch", note: "Cuttings and pots · take a few", seller: "You", area: "Sunnyside porch", state: "mine" },
        { id: "g5", title: "Cycling jacket", cat: "Clothing & Accessories", also: ["Sporting Goods"], src: P("cycling-jacket"), alt: "A silver reflective cycling jacket on a hanger", note: "Reflective · size M", seller: "Ari", area: "Alberta", state: "open" },
        { id: "g6", title: "Pup hood", cat: "Hoods", src: P("leather-harness"), alt: "A black pup hood laid flat", note: "Neoprene · runs small, needs a bigger pup", seller: "Mo", area: "Woodlawn", state: "open" },
      ],
    },
    sellz: {
      intro: "Secondhand from people near you. Meet in public, pay in person.",
      groups: MARKET_GROUPS,
      cats: flatCats(MARKET_GROUPS),
      all: ["s1", "s5", "s3", "s6", "s4"],
      more: "Everything in Sellz",
      post: ["Sell something", "G19"],
      items: [
        { id: "s1", title: "Leather harness", cat: "Harnesses & Gear", also: ["Leather"], src: P("leather-harness"), alt: "A black leather harness laid flat", price: 60, was: 80, flag: "Just reduced", note: "Black, adjustable · worn twice", seller: "Jules", area: "SE Division" },
        { id: "s2", title: "Leather cuff set", cat: "Leather", src: P("leather-cuffs"), alt: "A pair of black leather wrist cuffs with silver buckles", price: 25, note: "Pair · silver buckles", seller: "Jules", area: "SE Division" },
        { id: "s3", title: "Boots", cat: "Boots", also: ["Clothing & Accessories"], src: P("boots"), alt: "Black lace-up boots on a wood floor", price: 45, note: "Size 10.5 · resoled this year", seller: "Jules", area: "SE Division" },
        { id: "s4", title: "Denim jacket", cat: "Clothing & Accessories", src: P("denim-jacket"), alt: "A blue denim jacket on a wood table", price: 40, note: "Vintage · size L", seller: "You", area: "Your listing", mine: true },
        { id: "s5", title: "Disco crate", cat: "Books, Movies & Music", also: ["Entertainment"], src: P("record-crate"), alt: "A wooden crate of used vinyl records", price: 120, flag: "Posted today", note: "Forty 12″ records · played, loved", seller: "Sol", area: "St. Johns" },
        { id: "s6", title: "Walnut stools", cat: "Furniture", also: ["Home Goods"], src: P("walnut-stools"), alt: "Two walnut bar stools in a kitchen", price: 90, note: "Pair · counter height", seller: "Bea", area: "Foster-Powell" },
        { id: "s7", title: "Hush headphones", cat: "Electronics", src: R("d474d70c14252a46474dd15b6e14c68d1df635cd6465b40ae03438cf14518b04"), alt: "Sage over-ear headphones", price: 70, note: "Over-ear · forty hours a charge", seller: "Kit", area: "Kenton" },
        { id: "s8", title: "Leather collar", cat: "Collars & Leashes", also: ["Leather"], src: P("leather-cuffs"), alt: "A black leather collar with a silver ring", price: 30, note: "Black · silver ring · broken in soft", seller: "Jules", area: "SE Division" },
      ],
    },
    mine: {
      intro: "What you have up, and how it's doing.",
      cats: ["Sellz", "Giftz"],
      all: ["m1", "m2"],
      post: ["New listing", "G19"],
      items: [
        { id: "m1", title: "Denim jacket", cat: "Sellz", src: P("denim-jacket"), alt: "A blue denim jacket on a wood table", price: 40, note: "Vintage · size L", seller: "Live", area: "Sellz", views: 34, saves: 6, days: 12 },
        { id: "m2", title: "Plant cuttings", cat: "Giftz", src: P("porch-plants"), alt: "Potted plant cuttings on a porch", note: "Cuttings and pots · take a few", seller: "Live", area: "Giftz", views: 12, saves: 3, days: 20 },
      ],
    },
  };

  /* ---------------- the makers (Artitz profiles) ---------------- */
  const ARTISTS = {
    "Studio Marrow": { area: "Kerns", av: "a1", since: 2019, lead: "2 weeks", commissions: true, works: "Serigraphs, acrylic on panel", visits: "First Saturday, by message",
      about: "Printmaker and painter working out of a garage studio in Kerns. Hand-pulled serigraphs in small editions, plus one-off panels. Most of it is sun, hills and water, in warm inks." },
    "Hollow Glass": { area: "Sellwood", av: "a4", since: 2021, lead: "Ready to ship", works: "Blown glass, iridescent finishes", visits: "By message",
      about: "A two-person glass studio in Sellwood. Small blown pieces with metallic finishes that change color as they move. Every piece is made once and numbered on the base." },
    "Neon Ward": { area: "Central Eastside", av: "a5", since: 2018, lead: "Ready to ship", works: "Light studies, neon rings, chrome casting", visits: "Open studio nights, monthly",
      about: "A light studio on the Central Eastside. Rings, loops and long exposures, built to sit on a desk or a shelf. The work is lit on purpose, so look at it in a dark room." },
    "Line Cook": { area: "Montavilla", av: "a9", since: 2022, lead: "Ready to ship", works: "Pen plots on black stock", visits: "By message",
      about: "Plotter drawings made one line at a time on a machine built from spare parts. Black paper, white ink, a lot of patience." },
    "Riso Room": { area: "Montavilla", av: "a7", since: 2020, lead: "Ready to ship", works: "Risograph zines and prints", visits: "Print nights, by message",
      about: "A small risograph press in Montavilla making zines for local writers and illustrators. The full run of the queer zines is here, eight issues." },
  };

  /* The member's Zaylist profile, as far as this demo knows it. In the app
     these come from the signed-in profile; change them here for the demo.
     Posting to Artitz makes a maker profile from them, and the two stay
     linked: the name and area are the profile's, not typed again. */
  const MEMBER = { name: "Tucker Casey", area: "Portland", bio: "" };
  const panes = {};
  // Snapshot the published inventory before any member-created items are added.
  const sharedSections = new Map(Object.entries(SECTIONS)
    .filter(([sec]) => sec !== "mine")
    .flatMap(([sec, cfg]) => cfg.items.map(item => [item.id, sec])));

  /* ---------------- helpers ---------------- */
  const h = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const pad = (v) => String(v).padStart(2, "0");
  const hearted = new Set();
  function priceLine(sec, it) {
    if (sec === "giftz" || (sec === "mine" && it.cat === "Giftz")) return '<b class="gm-price">Free</b>';
    if (it.price == null) return "";
    return (it.was ? '<s class="gm-was">' + money(it.was) + "</s>" : "") + '<b class="gm-price">' + money(it.price) + "</b>";
  }
  function heartSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.7 5c1.7 0 3.3.9 4.3 2.4C13 5.9 14.6 5 16.3 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8z"/></svg>';
  }

  function giftMeter(sec, item) {
    if ((sec !== "giftz" && item.cat !== "Giftz") || stateOf(item).closed) return "";
    const count = window.GiftRequests.read(item.id).length;
    const left = window.GiftRequests.limit - count;
    const glyphs = Array.from({length: window.GiftRequests.limit}, (_, index) =>
      '<i' + (index < count ? ' class="filled"' : '') + '>' + heartSvg() + '</i>').join("");
    return '<span class="gm-meter"><span aria-hidden="true">' + glyphs + '</span>' +
      '<span>' + (left ? left + (left === 1 ? " spot left" : " spots left") : "List full") + '</span></span>';
  }
  /* ---------------- one gallery ---------------- */
  function Gallery(host, sec, onFeature, onTouch, opts) {
    opts = opts || {};
    const root = h("section", "gm-gal");
    root.setAttribute("aria-roledescription", "carousel");
    root.setAttribute("aria-label", sec + " gallery");
    root.innerHTML =
      '<div class="gm-gallery-head"><p class="gm-eyebrow">' + (sec === "artitz" ? "In the spotlight" : "A few good finds") + '</p>' +
      '<div class="gm-ctrl" role="group" aria-label="Featured listings"><button type="button" class="gm-prev" aria-label="Previous listing">' + icons.back + '</button>' +
      '<div class="gm-ring"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" class="gm-ring-bg"/><circle cx="18" cy="18" r="15" class="gm-ring-fg" stroke-dasharray="' + RING + '" stroke-dashoffset="' + RING + '"/></svg><span class="gm-n" aria-hidden="true">01</span></div>' +
      '<button type="button" class="gm-next" aria-label="Next listing">' + icons.back + '</button></div></div>' +
      '<div class="gm-viewer" data-viewer>' +
      '<div class="gm-over">' +
      (opts.onOpen ? '<button type="button" class="gm-openbtn">Open</button>' : "") +
      '<button type="button" class="gm-heart evc-heart" aria-pressed="false" aria-label="Save"><span class="evc-heart-disc">' + heartSvg() + "</span></button>" +
      '<div class="gm-foot"><div class="gm-cap"><p class="gm-kick"></p><p class="gm-title"></p><p class="gm-line"></p><div class="gm-feature-count"></div></div></div></div></div>' +
      '<ul class="gm-thumbs"></ul>' +
      '<div class="gm-layer" aria-hidden="true"></div>' +
      '<p class="gm-sr" aria-live="polite"></p>';
    host.appendChild(root);
    const $ = (s) => root.querySelector(s);
    const layer = $(".gm-layer"), thumbs = $(".gm-thumbs"), cap = $(".gm-cap"), ring = $(".gm-ring-fg");
    const heart = $(".gm-heart");
    let items = [], view = { active: 0, slots: [] }, placed = view;
    let busy = false, words = null, timer = null, stopped = REDUCED, away = true, hover = false, cardHold = false;

    const frames = () => Array.from(layer.children);
    const placeOf = (i, v) => (i === v.active ? $("[data-viewer]") : thumbs.querySelector('[data-slot="' + v.slots.indexOf(i) + '"]'));
    function settle() {
      if (!root.offsetParent) return;
      frames().forEach((f, i) => {
        const to = placeOf(i, placed);
        if (to) Flip.fit(f, to, { scale: false });
      });
    }
    new ResizeObserver(settle).observe(root);

    function label(i) {
      const it = items[i];
      if (!it) return;
      $(".gm-kick").textContent = it.kick || it.cat;
      $(".gm-feature-count").innerHTML = giftMeter(sec, it);
      $(".gm-title").textContent = it.title;
      $(".gm-line").innerHTML = '<span class="gm-pl">' + it.priceHtml + "</span>" + '<span class="gm-who">' + esc(it.seller) + (it.area ? " · " + esc(it.area) : "") + "</span>";
      const saved=opts.isSaved ? opts.isSaved(it) : hearted.has(it.id);
      heart.setAttribute("aria-pressed", String(saved));
      heart.setAttribute("aria-label", (saved ? "Saved: " : "Save ") + it.title);
      onFeature(it);
    }
    function load(list, startId) {
      if (timer) timer.kill();
      if (words) words.kill();
      if (driftTw) driftTw.kill();
      gsap.killTweensOf(frames());
      busy = false;
      items = list;
      const start = Math.max(0, items.findIndex((x) => x.id === startId));
      view = { active: start, slots: items.map((_, i) => i).filter((i) => i !== start) };
      placed = view;
      layer.innerHTML = "";
      thumbs.innerHTML = "";
      thumbs.style.setProperty("--n", Math.max(4, view.slots.length));
      view.slots.forEach((i, k) => {
        const li = h("li");
        const b = h("button");
        b.type = "button";
        b.dataset.slot = k;
        li.appendChild(b);
        thumbs.appendChild(li);
      });
      items.forEach((it) => {
        const f = h("div", "gm-frame");
        f.dataset.title = it.title;
        const img = h("img");
        img.alt = "";
        img.decoding = "async";
        img.draggable = false;
        img.addEventListener("error", () => f.classList.add("gm-miss"), { once: true });
        img.src = it.src;
        f.appendChild(img);
        layer.appendChild(f);
      });
      relabelThumbs();
      settle();
      label(view.active);
      $(".gm-sr").textContent = items[view.active] ? items[view.active].title + ". " + items[view.active].alt : "";
      root.classList.toggle("gm-single", items.length < 2);
      drift(view.active);
      if (!REDUCED) {
        gsap.fromTo(frames(), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out", stagger: 0.04 });
        gsap.fromTo(cap.children, { yPercent: 20, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.05 });
      }
      arm();
    }
    // The featured photo drifts in slowly while it's on show; a swap resets it.
    let driftTw = null;
    function drift(i) {
      if (REDUCED) return;
      if (driftTw) driftTw.kill();
      const img = frames()[i]?.firstElementChild;
      if (img) driftTw = gsap.fromTo(img, { scale: 1 }, { scale: 1.0225, duration: 9, ease: "sine.out" });
    }
    function undrift(i) {
      const img = frames()[i]?.firstElementChild;
      if (img) gsap.to(img, { scale: 1, duration: 0.9, ease: "power3.inOut", overwrite: true });
    }
    function relabelThumbs() {
      thumbs.querySelectorAll("button").forEach((b) => {
        const it = items[view.slots[+b.dataset.slot]];
        if (it) b.setAttribute("aria-label", "Show " + it.title);
      });
    }
    function show(target, byUser) {
      if (byUser) touch();
      const n = items.length;
      if (n < 2) return;
      const to = ((target % n) + n) % n;
      if (to === view.active || busy) return;
      const from = view.active;
      view = { active: to, slots: view.slots.map((s) => (s === to ? from : s)) };
      placed = view;
      relabelThumbs();
      const fs = frames();
      $(".gm-sr").textContent = items[to].title + ", " + (to + 1) + " of " + n + ". " + items[to].alt;
      if (REDUCED) { settle(); label(to); arm(); return; }
      busy = true;
      if (driftTw) driftTw.kill();
      undrift(from);
      gsap.set(fs[to], { zIndex: 3 });
      gsap.set(fs[from], { zIndex: 2 });
      Flip.fit(fs[from], placeOf(from, view), { scale: false, duration: 0.9, ease: "power3.inOut" });
      Flip.fit(fs[to], placeOf(to, view), {
        scale: false, duration: 0.9, ease: "power3.inOut",
        onComplete: () => { busy = false; gsap.set(fs, { zIndex: 1 }); drift(to); },
      });
      if (words) words.kill();
      const lines = Array.from(cap.children);
      words = gsap.timeline()
        .to(lines, { yPercent: -25, opacity: 0, duration: 0.25, ease: "power2.in", stagger: 0.03 })
        .add(() => label(to))
        .fromTo(lines, { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.06, immediateRender: false }, "+=0.15");
      arm(true);
    }
    // Autoplay: the ring fills over 4.5 s, then the next picture comes in.
    function arm(afterSwap) {
      if (timer) timer.kill();
      $(".gm-n").textContent = pad(view.active + 1);
      if (stopped || items.length < 2) { gsap.set(ring, { strokeDashoffset: RING }); return; }
      timer = gsap.fromTo(ring, { strokeDashoffset: RING }, { strokeDashoffset: 0, duration: 4.5, ease: "none", delay: afterSwap ? 0.55 : 0, onComplete: () => show(view.active + 1) });
      hold();
    }
    function hold() { if (timer) (hover || away || cardHold ? timer.pause() : timer.resume()); }
    // Pause for an overlay (category layer, listing card) without stopping:
    // releasing resumes the rotation at the piece it left.
    function setHold(on) { cardHold = !!on; hold(); }
    // The pane's gallery is the whole surface: size it to the drawer's
    // scroll window, less a sliver so what follows peeks at the bottom.
    function fit() {
      if (!opts.main) return;
      let sc = root.parentElement;
      while (sc && sc !== document.body) {
        const cs = getComputedStyle(sc);
        if ((cs.overflowY === "auto" || cs.overflowY === "scroll") && sc.clientHeight > 200) break;
        sc = sc.parentElement;
      }
      if (!sc || sc === document.body || !sc.clientHeight) return;
      root.style.height = Math.max(460, sc.clientHeight - 54) + "px";
    }
    function touch() {
      if (stopped) return;
      stopped = true;
      root.classList.add("gm-still");
      if (timer) timer.kill();
      gsap.to(ring, { strokeDashoffset: RING, duration: 0.3 });
      onTouch && onTouch();
    }
    new IntersectionObserver(([e]) => { away = !e.isIntersecting; hold(); }, { threshold: 0.35 }).observe(root);
    root.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { hover = true; hold(); } });
    root.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { hover = false; hold(); } });
    root.addEventListener("focusin", () => { hover = true; hold(); });
    root.addEventListener("focusout", () => { hover = false; hold(); });
    $(".gm-prev").addEventListener("click", (e) => { e.stopPropagation(); show(view.active - 1, true); });
    $(".gm-next").addEventListener("click", (e) => { e.stopPropagation(); show(view.active + 1, true); });
    thumbs.addEventListener("click", (e) => {
      const b = e.target.closest("[data-slot]");
      if (!b) return;
      e.stopPropagation();
      show(view.slots[+b.dataset.slot], true);
    });
    // A pressed thumbnail's picture eases in a touch.
    thumbs.addEventListener("pointerover", (e) => nudge(e, 1.06));
    thumbs.addEventListener("pointerout", (e) => nudge(e, 1));
    function nudge(e, s) {
      const b = e.target.closest("[data-slot]");
      const img = b && frames()[view.slots[+b.dataset.slot]]?.firstElementChild;
      if (img) gsap.to(img, { scale: s, duration: 0.7, ease: "power3.out" });
    }
    heart.addEventListener("click", (e) => {
      e.stopPropagation();
      const it = items[view.active];
      if (!it) return;
      touch();
      if(opts.onSave) return opts.onSave(it,heart);
      const on = !hearted.has(it.id);
      on ? hearted.add(it.id) : hearted.delete(it.id);
      heart.setAttribute("aria-pressed", String(on));
      if (on && !REDUCED) gsap.fromTo(heart, { scale: 0.8 }, { scale: 1, duration: 0.5, ease: "back.out(3)" });
      persist();
      world.dispatchEvent(new CustomEvent("glitz:change"));
    });
    if (opts.onOpen) {
      const ob = root.querySelector(".gm-openbtn");
      ob && ob.addEventListener("click", (e) => { e.stopPropagation(); opts.onOpen(items[view.active]); });
      root.querySelector("[data-viewer]").addEventListener("click", (e) => {
        if (e.target.closest(".gm-heart,.gm-prev,.gm-next,.gm-openbtn,.gm-emptyview")) return;
        opts.onOpen(items[view.active]);
      });
    }
    return { root, load, show: (id) => show(items.findIndex((x) => x.id === id), true), settle, touch, setHold, fit, current: () => items[view.active] };
  }

  /* Glitz workspace. 21st Flip Gallery remains the featured interaction;
     the marketplace, artist pages and detail history share one drawer seat. */
  const STORE = "zaylist-demo-b-glitz-v2";
  let savedState = {};
  try { savedState = JSON.parse(localStorage.getItem(STORE) || "{}"); } catch (_) {}
  if (!savedState || typeof savedState !== "object") savedState = {};
  const followed = new Set(Array.isArray(savedState.followed) ? savedState.followed : []);
  (Array.isArray(savedState.hearts) ? savedState.hearts : []).forEach((id) => hearted.add(id));
  const states = savedState.states && typeof savedState.states === "object" ? savedState.states : {};
  const drafts = savedState.drafts && typeof savedState.drafts === "object" ? savedState.drafts : {};
  function persist() {
    try { localStorage.setItem(STORE, JSON.stringify({ hearts: [...hearted], followed: [...followed], states, drafts })); return true; }
    catch (_) { return false; }
  }
  const keyOf = (it) => ({ m1: "s4", m2: "g4" })[it.id] || it.id;
  const stateOf = (it) => states[keyOf(it)] || {};
  const isMine = (it, sec) => sec === "mine" || it.mine || it.state === "mine";
  const svg = (path) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
  const icons = {
    arrow: svg('<path d="M5 12h14m-6-6 6 6-6 6"/>'), back: svg('<path d="m14 6-6 6 6 6"/>'),
    search: svg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'), star: svg('<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/>'),
    pin: svg('<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>'),
  };
  const demoFaces = new Map(Object.entries({
    "Studio Marrow": "👩🏽‍🎨", "Hollow Glass": "🧑🏻‍🎨", "Neon Ward": "👨🏾‍🎨",
    "Line Cook": "🧑🏽‍🎨", "Riso Room": "👩🏻‍🎨", Ari: "🧑🏾", Bea: "👩🏼",
    Dee: "👨🏽", Jules: "🧑🏼", Kit: "👩🏾", Mo: "👨🏻", Sol: "👩🏽", Wren: "🧑🏻",
  }));
  const sellerAvatar = (name) => {
    const face=[...profiles.values()].find(a=>a.name===name)?.photo;
    if(face)return '<img class="gm-person-avatar" alt="" src="'+esc(face)+'">';
    const initials = name.trim().split(/\s+/).slice(0, 2).map((word) => Array.from(word)[0]).join("");
    return '<span class="gm-person-avatar" aria-hidden="true">' + esc(demoFaces.get(name) || initials.toUpperCase()) + '</span>';
  };
  const names = { artitz: "Artitz", giftz: "Giftz", sellz: "Sellz", mine: "Your listings" };
  const info = {
    artitz: ["THE LOCAL ART SCENE", "A little out of the ordinary.", "Local art. Meet the makers. Your walls say thanks.", "Post your art"],
    giftz: ["GOOD THINGS, NEXT CHAPTER", "Yours for the taking.", "Good things going spare. The price is always free.", "Give something"],
    sellz: ["SECONDHAND, FIRST CHOICE", "Good finds. Great people.", "Secondhand finds from nearby people. Some come with a story.", "Sell something"],
    mine: ["YOUR CORNER OF GLITZ", "Make room for what’s next.", "Your listings, from just posted to out the door.", "New listing"],
  };
  const picture = (it, cls = "") => '<span class="gm-picture ' + cls + '"><img src="' + esc(it.src) + '" alt="' + esc(it.alt || it.title) + '" loading="lazy" decoding="async"><span class="gm-image-fallback">' + icons.star + '<span>' + esc(it.title) + '</span></span></span>';
  const button = (label, action, cls = "", value = "") => '<button type="button" class="gm-button ' + cls + '" data-action="' + action + '"' + (value ? ' data-value="' + esc(value) + '"' : '') + '>' + label + '</button>';
  function categoryOptions(config) {
    const options = (cats) => cats.map((c) => '<option value="' + esc(c) + '">' + esc(c) + '</option>').join('');
    return config.groups ? config.groups.map((g) => '<optgroup label="' + esc(g.head) + '">' + options(g.cats) + '</optgroup>' + (g.sub ? '<optgroup label="' + esc(g.sub.head) + '">' + options(g.sub.cats) + '</optgroup>' : '')).join('') : options(config.cats);
  }
  // Shared by the marketplace and the Eventz and Outzide directories.
  function browseTemplate(name,copy,art,cfg){
    return '<header class="gm-heading"><div><p class="gm-eyebrow">' + icons.star + esc(copy[0]) + '</p><h2>' + esc(copy[1]) + '</h2><p class="gm-description">' + esc(copy[2]) + '</p></div>' + button(icons.plus + esc(copy[3]), "post", "gm-primary gm-post") + '</header>' +
      '<div class="gm-browse-section"><div class="gm-discover"><div class="gm-modes" role="group" aria-label="' + name + ' view">' +
      button(art ? "Discover" : "Browse", "mode", "is-active", "browse") + (art ? button("Artists", "mode", "", "artists") : "") + button('Saved <span class="gm-saved-count">0</span>', "mode", "", "saved") + '</div><span class="gm-local">' + icons.pin + 'Portland</span></div>' +
      '<div class="gm-tools"><label class="gm-search">' + icons.search + '<input type="search" aria-label="Search ' + name + '" placeholder="' + (art ? "Art, artists, a little inspiration…" : "What are you looking for?") + '"></label><select class="gm-category" aria-label="' + name + ' category"><option value="All">All categories</option>' + categoryOptions(cfg) + '</select></div>' +
      '<div class="gm-feature"><div class="gm-feature-gallery"></div></div></div>' +
      '<div class="gm-results-head"><h3 class="gm-results-title">' + (art ? "Find your next obsession" : "Explore the market") + '</h3><label class="gm-sort-label">Sort <select class="gm-sort" aria-label="Sort ' + name + '"><option value="curated">Curated</option><option value="low">Price: low first</option><option value="high">Price: high first</option><option value="az">A–Z</option></select></label></div>' +
      '<p class="gm-result-count" role="status"></p><div class="gm-results"></div><p class="gm-preview-note">Demo marketplace · local previews. Meet in person; payments stay between you.</p>';
  }
  function productTemplate(it,index,kind,seller,area,avatar,saveButton,meter,ended=false){
      return `<article class="gm-product" style="--card-i:${Math.min(index, 8)}">
        <button type="button" class="gm-product-open" data-action="listing" data-value="${esc(it.id)}" aria-label="Open ${esc(it.title)}">
          ${picture(it)}
          <span class="gm-product-meta">
            <span class="gm-product-identity"><span class="gm-product-kind">${esc(kind)}</span>
              <span class="gm-product-title">${esc(it.title)}</span><span class="gm-product-seller">${avatar}${esc(seller)}</span></span>
            <span class="gm-product-bottom"><span class="gm-product-price">${it.priceHtml}</span>
              <span class="gm-product-location">${icons.pin}${esc(area)}</span>${meter}</span>
          </span>
        </button>${saveButton}${it.flag && !ended ? '<span class="gm-product-flag">' + esc(it.flag) + '</span>' : ''}
      </article>`;
    }
  window.GlitzBrowse = {Gallery,browseTemplate,productTemplate,esc,icons,heartSvg,button};
  const profiles=new Map();
  const currentArtist=()=>profiles.get(window.DemoFlows.user())||MEMBER;
  const profileButton=h('button','gm-button art-profile-btn');
  profileButton.type='button';
  function paintArtist(){
    const a=currentArtist();
    profileButton.innerHTML=(a.photo?'<img alt="" src="'+esc(a.photo)+'">':icons.star)+
      '<span>'+(a===MEMBER?'Set up artist profile':'@'+esc(a.name))+'</span>'+icons.arrow;
  }
  profileButton.onclick=()=>{
    const actor=window.DemoFlows.user();
    if(window.DemoFlows.role()==='visitor')return window.DemoFlows.open('G01',{mode:'signin'});
    window.openForm('artistProfile',{artist:profiles.get(actor),save(form){
      if(actor!==window.DemoFlows.user())return false;
      const name=form.elements.handle.value.trim().replace(/^@/,'');
      const old=profiles.get(actor);
      if(!name||name in Object.prototype||Object.hasOwn(ARTISTS,name)&&name!==old?.name||
        [...profiles.values()].some(a=>a!==old&&a.name===name)){
        form.elements.handle.setCustomValidity('Choose another artist name.');
        form.elements.handle.reportValidity();return false;
      }
      const file=form.elements.avatar.files[0];
      const photo=file?URL.createObjectURL(file):old?.photo;
      const a={name,area:form.elements.area.value.trim()||MEMBER.area,bio:form.elements.bio.value.trim(),photo};
      profiles.set(actor,a);
      if(old?.photo&&file)URL.revokeObjectURL(old.photo);
      if(old&&ARTISTS[old.name]?.mine){
        const prev=ARTISTS[old.name];
        delete ARTISTS[old.name];
        ARTISTS[name]={...prev,about:a.bio,area:a.area};
      }
      for(const item of [...SECTIONS.artitz.items,...SECTIONS.mine.items]){
        if(item.artistOwner===actor){item.seller=name;item.alt=item.title+', by '+name}
      }
      paintArtist();
      world.dispatchEvent(new CustomEvent('glitz:change'));
      return true;
    }});
  };
  document.addEventListener('demo:afterz-pov',paintArtist);
  function buildPane(sec) {
    const pane = world.querySelector('[data-seg-pane="' + sec + '"]');
    if (!pane || pane.querySelector(".gm")) return null;
    const cfg = SECTIONS[sec], art = sec === "artitz", copy = info[sec];
    [...pane.children].forEach((c) => c.classList.add("gm-legacy"));
    const wrap = h("section", "gm gm-workspace");
    wrap.dataset.gm = sec;
    wrap.setAttribute("aria-label", names[sec] + " marketplace");
    pane.prepend(wrap);
    const home = h("div", "gm-home");
    const stage = h("div", "gm-stage");
    wrap.append(home, stage);
    stage.hidden = true;
    home.innerHTML = browseTemplate(names[sec],copy,art,cfg);
    if(art){paintArtist();home.querySelector('.gm-heading').after(profileButton)}
    const $ = (s) => home.querySelector(s);
    let mode = "browse", category = "All", query = "", sort = "curated", featured = null;
    let route = null, history = [], originalFocus = null, originalFocusKey = null, originalScroll = 0;
    let unmountListing;
    const scrollParent = wrap.closest(".sheet-scroll");
    const gal = Gallery($(".gm-feature-gallery"), sec, (it) => { featured = it; }, null, { onOpen: (it) => it && openCard(it.id, gal.root.querySelector(".gm-viewer")) });
    gal.root.querySelector(".gm-openbtn").innerHTML = (art ? "Meet the piece" : "Take a look") + icons.arrow;
    // An intentional gallery pause control, available to mouse, touch and keyboard.
    const pause = h("button", "gm-pause", "Pause gallery");
    pause.type = "button";
    pause.setAttribute("aria-pressed", "false");
    pause.addEventListener("click", () => { gal.touch(); pause.textContent = "Gallery paused"; pause.setAttribute("aria-pressed", "true"); });
    gal.root.append(pause);
    const notify = h("p", "gm-toast");
    notify.setAttribute("role", "status");
    wrap.append(notify);
    let toastTimer;
    function toast(message) { notify.textContent = message; notify.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => notify.classList.remove("show"), 3200); }
    function allItems() { return cfg.items.map((it) => ({ ...it, priceHtml: priceLine(sec, it), kick: it.cat })); }
    const find = (id) => allItems().find((it) => it.id === id);
    const changed = () => world.dispatchEvent(new CustomEvent("glitz:change"));
    function save(it) { hearted.has(it.id) ? hearted.delete(it.id) : hearted.add(it.id); persist(); changed(); toast(hearted.has(it.id) ? "Saved to your Glitz collection." : "Removed from your collection."); }
    function heart(it) { return '<button type="button" class="gm-save evc-heart" data-action="save" data-value="' + esc(it.id) + '" aria-pressed="' + hearted.has(it.id) + '" aria-label="' + (hearted.has(it.id) ? "Unsave " : "Save ") + esc(it.title) + '"><span class="evc-heart-disc">' + heartSvg() + '</span></button>'; }
    function listingCard(it, index) {
      const st = stateOf(it), ended = !!st.closed;
      const kind = ended ? (it.cat === "Giftz" || sec === "giftz" ? "Given" : "Sold") : it.cat;
      const seller = sec === "mine" ? (it.views || 0) + " views · " + (it.saves || 0) + " saves" : it.seller;
      const area = sec === "mine" || it.area === "Your listing" ? MEMBER.area : it.area;
      return productTemplate(it,index,kind,seller,area,sec==="mine"?"":sellerAvatar(seller),heart(it),giftMeter(sec,it),ended);
    }
    function makerCard(name, index) {
      const a = ARTISTS[name], pieces = allItems().filter((it) => it.seller === name), first = pieces[0];
      if (!first) return "";
      return '<button type="button" class="gm-maker-card" data-action="artist" aria-label="Open studio: ' + esc(name) + '" data-value="' + esc(name) + '" style="--card-i:' + index + '"><span class="gm-maker-stack">' + pieces.slice(0, 3).reverse().map((it) => picture(it)).join("") + '</span><span class="gm-eyebrow">' + esc(a.area) + ' · ' + pieces.length + (pieces.length === 1 ? ' work' : ' works') + '</span><strong>' + esc(name) + '</strong><span class="gm-maker-medium">' + esc(a.works) + '</span><span class="gm-maker-footer">' + (a.commissions ? '<i class="gm-dot"></i> Commissions open' : "Explore the studio") + icons.arrow + '</span></button>';
    }
    function wireImages(root) {
      root.querySelectorAll(".gm-picture img").forEach((img) => { const broken = () => img.parentElement.classList.add("gm-miss"); img.addEventListener("error", broken, { once: true }); if (img.complete && !img.naturalWidth) broken(); });
    }
    function renderHome(reloadGallery = false) {
      const all = allItems();
      $(".gm-saved-count").textContent = all.filter((it) => hearted.has(it.id)).length;
      home.querySelectorAll('[data-action="mode"]').forEach((b) => { b.classList.toggle("is-active", mode === b.dataset.value); b.setAttribute("aria-pressed", String(mode === b.dataset.value)); });
      const filtered = all.filter((it) => (sec === "mine" || !stateOf(it).closed) && (category === "All" || it.cat === category || (it.also || []).includes(category)) &&
        (mode !== "saved" || hearted.has(it.id)) && [it.title, it.seller, it.area, it.cat, it.note, ...(it.also || [])].join(" ").toLocaleLowerCase().includes(query.toLocaleLowerCase()));
      if (sort === "low") filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
      if (sort === "high") filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
      if (sort === "az") filtered.sort((a, b) => a.title.localeCompare(b.title));
      const showFeature = mode === "browse" && category === "All" && !query && all.some((it) => !stateOf(it).closed);
      $(".gm-feature").hidden = !showFeature;
      $(".gm-sort-label").hidden = mode === "artists";
      $(".gm-results-title").textContent = mode === "artists" ? "The minds behind the work" : mode === "saved" ? "Your collection" : art ? "Find your next obsession" : sec === "mine" ? "Your work, at a glance" : "Explore the market";
      const result = $(".gm-results");
      result.className = "gm-results " + (mode === "artists" ? "gm-makers-grid" : "gm-product-grid");
      if (mode === "artists") {
        const artistNames = Object.keys(ARTISTS).filter((name) => all.some((it) => it.seller === name && (category === "All" || it.cat === category || (it.also || []).includes(category))) && [name, ARTISTS[name].works, ARTISTS[name].area, ARTISTS[name].about].join(" ").toLocaleLowerCase().includes(query.toLocaleLowerCase()));
        result.innerHTML = artistNames.map(makerCard).join("");
        $(".gm-result-count").textContent = artistNames.length + (artistNames.length === 1 ? " independent artist" : " independent artists");
      } else {
        result.innerHTML = filtered.map(listingCard).join("");
        $(".gm-result-count").textContent = filtered.length + (filtered.length === 1 ? " piece" : " pieces") + (category !== "All" ? " · " + category : " · Portland & around");
      }
      if (!result.children.length) result.innerHTML = '<div class="gm-zero">' + icons.star + '<h4>' + (mode === "saved" ? "Make room for a favourite." : "Nothing here just yet.") + '</h4><p>' + (mode === "saved" ? "Tap a heart on any piece to start your collection." : "Try another category or a different search.") + '</p>' + button("Explore everything", "reset") + '</div>';
      wireImages(result);
      if (reloadGallery) {
        const picks = cfg.all.map((id) => all.find((it) => it.id === id)).filter((it) => it && !stateOf(it).closed).slice(0, 5);
        if (picks.length) gal.load(picks, featured?.id);
      }
      if (showFeature) requestAnimationFrame(gal.settle);
    }
    function panelHead(label, actions = "") { return '<div class="gm-panel-head">' + button(icons.back + 'Back', "back", "gm-back") + '<span>' + esc(label) + '</span>' + actions + '</div>'; }
    function openCard(id, source) {
      const from = source?.getBoundingClientRect();
      navigate({ type: "listing", id });
      window.GlitzListing.expand(stage.querySelector(".gm-detail"), from);
    }
    function navigate(next, replace = false) {
      if (!route) {
        originalFocus = document.activeElement;
        originalFocusKey = originalFocus?.dataset?.action ? { action: originalFocus.dataset.action, value: originalFocus.dataset.value } : null;
        originalScroll = scrollParent?.scrollTop || 0;
      }
      if (route && !replace) history.push({ route, scroll: scrollParent.scrollTop, action: document.activeElement?.dataset.action, value: document.activeElement?.dataset.value });
      route = next;
      home.hidden = true;
      stage.hidden = false;
      gal.setHold(true);
      renderRoute();
      if (scrollParent) scrollParent.scrollTop = Math.max(0, scrollParent.scrollTop + wrap.getBoundingClientRect().top - scrollParent.getBoundingClientRect().top);
      stage.querySelector(".gm-back")?.focus({ preventScroll: true });
    }
    function back() {
      // Preserve a contact draft even when leaving with Back or Escape.
      const draftForm = stage.querySelector(".gm-contact-form");
      if (draftForm) recordDraft(draftForm);
      const previous = history.pop();
      if (previous) {
        route = previous.route;
        renderRoute();
        scrollParent.scrollTop = previous.scroll;
        const trigger = [...stage.querySelectorAll("[data-action]")].find((el) =>
          el.dataset.action === previous.action && el.dataset.value === previous.value);
        (trigger || stage.querySelector(".gm-back"))?.focus({ preventScroll: true });
        return;
      }
      unmountListing?.();
      unmountListing = null;
      route = null;
      stage.hidden = true;
      home.hidden = false;
      gal.setHold(false);
      renderHome();
      requestAnimationFrame(() => { gal.settle(); if (scrollParent) scrollParent.scrollTop = originalScroll;
        const restored = originalFocus?.isConnected ? originalFocus : originalFocusKey ? home.querySelector('[data-action="' + CSS.escape(originalFocusKey.action) + '"]' + (originalFocusKey.value ? '[data-value="' + CSS.escape(originalFocusKey.value) + '"]' : '')) : null;
        (restored || home.querySelector('[data-action="mode"]'))?.focus({ preventScroll: true }); });
    }
    function renderRoute() {
      unmountListing?.();
      unmountListing = null;
      if (route.type === "artist") renderArtist(route.name);
      else if (route.type === "contact") renderContact(route.id, route.commission, route.offer);
      else if (route.type === "compose") renderCompose();
      else renderListing(find(route.id));
      wireImages(stage);
    }
    function renderListing(it) {
      if (!it) { back(); return; }
      const own = isMine(it, sec), st = stateOf(it), gift = sec === "giftz" || it.cat === "Giftz", artist = art && ARTISTS[it.seller];
      const closed = st.closed;
      const requests = window.GiftRequests;
      const people = gift && !closed ? requests.read(it.id) : [];
      const position = people.indexOf(window.DemoFlows.user());
      const full = people.length === requests.limit;
      let actions;
      if (own) actions = button(icons.plus + "Renew listing", "renew", "gm-primary", it.id) + button(closed ? "Relist" : gift ? "Mark given" : "Mark sold", "close-listing", "", it.id);
      else if (closed) actions = '<p class="gm-muted">This listing is no longer available.</p>';
      else if (gift) {
        const canRequest = window.DemoFlows.role() !== "visitor";
        actions = (position >= 0 ? button("Withdraw request", "withdraw", "", it.id) :
          full ? "" : canRequest ? button(people.length ? "Join waiting list" : "Request item", "request", "gm-primary", it.id) :
          button("Sign in to request", "request-signin", "gm-primary")) + button("Ask about pickup", "contact", "", it.id);
      }
      else actions = button(art ? "Enquire about this piece" : "Message the seller", "contact", "gm-primary", it.id) + (art && artist?.commissions ? button("Request a commission", "commission", "", it.id) : !art ? button("Make an offer", "offer", "", it.id) : "");
      const original = sec === "mine" && SECTIONS[it.cat.toLowerCase()]?.items.find((item) => item.id === keyOf(it));
      const item = original || it;
      const status = closed ? (gift ? "Given" : "Sold") : gift && full ? "Request list full" : "Available";
      const category = [item.cat, ...(item.also || [])].map(esc).join(" · ");
      const related = allItems().filter((x) => x.id !== it.id && !stateOf(x).closed && (!art || x.seller === it.seller)).slice(0, 4);
      const identity = artist
        ? `<button type="button" class="gm-artist-link" data-action="artist" data-value="${esc(it.seller)}">
             ${sellerAvatar(it.seller)}
             <span><small>Artist studio &amp; gallery</small><b>${esc(it.seller)}</b></span>${icons.arrow}
           </button>`
        : `<p class="gm-seller-line">${sellerAvatar(own ? MEMBER.name : item.seller)}<span>${esc(own ? MEMBER.name : item.seller)} · ${esc(item.area === "Your listing" ? MEMBER.area : item.area)}</span></p>`;
      let facts = "";
      if (own) {
        const activity = SECTIONS.mine.items.find((entry) => keyOf(entry) === keyOf(it)) || it;
        const days = st.renewedAt ? Math.max(0, Math.ceil((st.renewedAt + 30 * 86400000 - Date.now()) / 86400000)) : activity.days;
        facts = `<div><dt>Listing activity</dt><dd>${activity.views || 0} views · ${activity.saves || 0} saves</dd></div>` +
          (days != null ? `<div><dt>Listing term</dt><dd>${days} days left</dd></div>` : "");
      } else if (artist) {
        facts = `<div><dt>Studio</dt><dd>${esc(artist.area)}</dd></div><div><dt>Commissions</dt><dd>${artist.commissions ? "Open · " + esc(artist.lead) : "Ask the artist"}</dd></div>`;
      }
      const requestInfo = gift && !closed ? `<div class="gm-requests">
        ${giftMeter(sec, it)}
        <b>${position >= 0 ? requests.position(position) + " · you" : people.length + " of 3 requests"}</b>
        <span>${people.length ? Math.max(0, people.length - 1) + " of 2 waiting-list spots taken" : "One first requester · two waiting-list spots"}</span>
      </div>` : "";
      const contents = `
          <div class="gm-detail-art">
            ${picture(item)}
            ${heart(it)}
            <button type="button" class="gm-inspect" data-action="inspect" aria-pressed="false">${icons.search} Inspect photo</button>
          </div>
          <div class="gm-detail-copy">
            <div class="gm-detail-kicker"><span class="gm-eyebrow">${category}</span><span class="gm-availability"><i class="gm-dot"></i>${status}</span></div>
            <div class="gm-detail-heading"><h2 id="gm-title-${sec}">${esc(it.title)}</h2><div class="gm-detail-price">${it.priceHtml}</div></div>
            <p class="gm-description">${esc(item.note)}</p>
            ${identity}
            ${requestInfo}
            <div class="gm-detail-actions">${actions}</div>
            ${sharedSections.has(item.id) ? window.ZayShare.button("glitz", item.id) : ""}
            <footer class="gm-detail-footer"><dl class="gm-facts">${facts}<div><dt>${gift ? "Pickup" : "Handoff"}</dt><dd>Arrange in person</dd></div></dl>
            <p class="gm-fine">${own ? "Listing changes apply to this demo." : "Demo enquiries stay on this device."}</p></footer>
          </div>`;
      stage.innerHTML = panelHead(names[sec]) + '<div class="gm-detail-host"></div>' +
        (related.length ? `<section class="gm-related"><div class="gm-sectionline"><h3>${art ? "More from " + esc(it.seller) : sec === "mine" ? "Your other listings" : "More in " + names[sec]}</h3></div><div class="gm-product-grid">${related.map(listingCard).join("")}</div></section>` : "");
      unmountListing = window.GlitzListing.mount(stage.querySelector(".gm-detail-host"), "gm-title-" + sec, contents);
    }
    function renderArtist(name) {
      const a = ARTISTS[name], pieces = allItems().filter((it) => it.seller === name);
      if (!a || !pieces.length) { back(); return; }
      stage.innerHTML = panelHead("THE ARTIST") + '<div class="gm-studio"><div class="gm-studio-mast"><div class="gm-studio-images">' + pieces.slice(0, 3).map((it) => picture(it)).join("") + '</div><div class="gm-studio-intro"><p class="gm-eyebrow">INDEPENDENT ARTIST · ' + esc(a.area) + '</p><h2>' + esc(name) + '</h2><p>' + esc(a.works) + '</p><div class="gm-studio-actions">' + button((followed.has(name) ? 'Following ✓' : '+ Follow artist'), "follow", "gm-primary", name) + button("Get in touch", "contact", "", pieces[0].id) + '</div></div></div>' +
        '<div class="gm-studio-about"><span class="gm-eyebrow">BEHIND THE WORK</span><p>' + esc(a.about || "A new voice in the local art scene.") + '</p></div><div class="gm-studio-details"><div><span>BASED IN</span><b>' + esc(a.area) + '</b></div><div><span>STUDIO VISITS</span><b>' + esc(a.visits) + '</b></div><div><span>COMMISSIONS</span><b>' + (a.commissions ? 'Open · ' + esc(a.lead) : 'Ask the artist') + '</b></div></div>' +
        (a.commissions ? '<div class="gm-commission-callout">' + icons.star + '<div><h3>Something that’s only yours.</h3><p>Start a conversation about a custom piece.</p></div>' + button('Let’s talk ' + icons.arrow, "commission", "", pieces[0].id) + '</div>' : '') +
        '<div class="gm-sectionline"><h3>The gallery</h3><span>' + pieces.length + (pieces.length === 1 ? ' work · ' : ' works · ') + pieces.filter((it) => !stateOf(it).closed).length + ' available</span></div><div class="gm-product-grid">' + pieces.map(listingCard).join("") + '</div></div>';
      stage.querySelector('[data-action="follow"]').setAttribute("aria-pressed", String(followed.has(name)));
    }
    function renderContact(id, commission, offer) {
      const it = find(id); if (!it) { back(); return; }
      const key = id + (commission ? ":commission" : ":message"), draft = drafts[key] || {};
      stage.innerHTML = panelHead(commission ? "A PIECE OF YOUR OWN" : "START A CONVERSATION") + '<div class="gm-contact"><p class="gm-eyebrow">' + esc(it.seller) + '</p><h2>' + (commission ? 'Bring your idea.' : offer ? 'Make it an offer.' : 'Say hello.') + '</h2><div class="gm-contact-context">' + picture(it) + '<span><b>' + esc(it.title) + '</b><small>' + esc(it.note) + '</small></span>' + priceLine(sec, it) + '</div><form class="gm-contact-form" data-draft="' + esc(key) + '">' +
        (commission || offer ? '<label class="gm-field">' + (commission ? 'Your budget ($)' : 'Your offer ($)') + '<input name="budget" type="number" min="1" max="99999" step="1" value="' + esc(draft.budget || (offer ? it.price : '')) + '" required></label>' : '') +
        '<label class="gm-field">' + (commission ? 'What do you have in mind?' : 'Your message') + '<textarea name="message" rows="5" maxlength="2000" placeholder="' + (commission ? 'Tell the artist about the piece, size, colours and timing…' : 'Hi! Is this still available? I’d love to take a look.') + '" required>' + esc(draft.message || '') + '</textarea></label><p class="gm-fine">This is a preview. Your draft stays on this device; nothing is sent to the ' + (art ? 'artist' : 'seller') + '.</p><button type="submit" class="gm-button gm-primary">Save enquiry draft ' + icons.arrow + '</button><p class="gm-form-status" role="status"></p></form></div>';
      stage.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); const ok = recordDraft(e.currentTarget); stage.querySelector(".gm-form-status").textContent = ok ? 'Draft saved on this device. No message sent.' : 'Draft kept for this visit. Device storage is unavailable.'; });
      stage.querySelector("form").addEventListener("input", (e) => recordDraft(e.currentTarget));
    }
    function recordDraft(form) { const data = new FormData(form); drafts[form.dataset.draft] = { budget: data.get("budget") || '', message: data.get("message") || '' }; return persist(); }
    function renderCompose() {
      const author=art?currentArtist():MEMBER;
      stage.innerHTML = panelHead("MAKE A LITTLE SPACE") + '<div class="gm-compose"><p class="gm-eyebrow">YOUR NEXT GOOD THING</p><h2>' + esc(copy[3]) + '</h2><p class="gm-description">' + (art ? 'Let the work introduce you. Your first piece creates your artist profile.' : 'A good photo and a little detail go a long way.') + '</p><form class="gm-compose-form"><label class="gm-upload"><input type="file" name="photo" accept="image/jpeg,image/png,image/webp" required><span class="gm-upload-preview"></span><span>' + icons.plus + '<b>Add a photo</b><small>JPG, PNG or WebP · up to 5 MB</small></span></label>' +
        (sec === "mine" ? '<label class="gm-field">List in<select name="section"><option value="sellz">Sellz</option><option value="artitz">Artitz</option><option value="giftz">Giftz</option></select></label>' : '') +
        '<label class="gm-field">Title<input name="title" maxlength="60" required placeholder="Give it a name"></label><div class="gm-form-row"><label class="gm-field">Category<select name="category">' + categoryOptions(cfg) + '</select></label>' + (sec !== "giftz" ? '<label class="gm-field">Price ($)<input name="price" type="number" min="0" max="99999" step="1" required placeholder="45"></label>' : '') + '</div>' + (art ? '<details class="gm-extra-categories"><summary>Add more categories</summary><div>' + cfg.cats.map((c) => '<label><input type="checkbox" name="also" value="' + esc(c) + '">' + esc(c) + '</label>').join('') + '</div></details>' : '') + '<label class="gm-field">A little about it<textarea name="note" rows="3" maxlength="300" required placeholder="Medium, dimensions, condition, the story…"></textarea></label>' +
        (art ? '<label class="gm-field">Your artist bio<textarea name="bio" rows="3" maxlength="280" placeholder="Tell us a little about your practice">' + esc(ARTISTS[author.name]?.about || author.bio) + '</textarea></label><label class="gm-checkbox"><input type="checkbox" name="commissions"> I’m open to commissions</label>' : '') +
        '<p class="gm-fine">Posting as ' + esc(author.name) + ' · ' + esc(author.area) + '. Demo listings last for this visit.</p><p class="gm-form-status" role="status"></p><button type="submit" class="gm-button gm-primary">Add demo listing ' + icons.arrow + '</button></form></div>';
      const form = stage.querySelector("form");
      let photoURL = null;
      const sectionSelect = form.elements.section;
      function syncCategories() {
        const target = sectionSelect?.value || sec;
        form.elements.category.innerHTML = categoryOptions(SECTIONS[target]);
        if (form.elements.price) { const free = target === "giftz"; form.elements.price.closest("label").hidden = free; form.elements.price.required = !free; }
      }
      if (sectionSelect) { sectionSelect.addEventListener("change", syncCategories); syncCategories(); }
      form.elements.photo.addEventListener("change", () => {
        const file = form.elements.photo.files[0];
        if (photoURL) { URL.revokeObjectURL(photoURL); photoURL = null; }
        const preview = form.querySelector(".gm-upload-preview");
        preview.innerHTML = '';
        form.querySelector(".gm-upload").classList.remove("has-photo");
        form.elements.photo.setCustomValidity('');
        if (!file) return;
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
          form.elements.photo.setCustomValidity('Choose a JPG, PNG or WebP image under 5 MB.');
          form.elements.photo.reportValidity(); return;
        }
        photoURL = URL.createObjectURL(file);
        const img = h("img"); img.src = photoURL; img.alt = 'Your listing photo'; preview.append(img);
        form.querySelector(".gm-upload").classList.add("has-photo");
      });
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = form.elements.title.value.trim(), note = form.elements.note.value.trim();
        const error = form.querySelector(".gm-form-status");
        if (!title || !note || !photoURL) { error.textContent = 'Add a title, photo and description.'; return; }
        const target = sectionSelect?.value || sec;
        const file = form.elements.photo.files[0];
        const src = URL.createObjectURL(file), id = 'glitz-' + Date.now();
        const maker=target==="artitz"?currentArtist():MEMBER;
        const it = { artistOwner:target==="artitz"?window.DemoFlows.user():null, id, title, note, src, alt: title + ', by ' + maker.name, cat: form.elements.category.value, also: [...form.querySelectorAll('[name="also"]:checked')].map((x) => x.value).filter((c) => c !== form.elements.category.value), price: target === 'giftz' ? undefined : Number(form.elements.price.value), seller: maker.name, area: maker.area, mine: true, flag: 'Just added', commissions: !!form.elements.commissions?.checked };
        SECTIONS[target].items.unshift(it); SECTIONS[target].all.unshift(id);
        SECTIONS.mine.items.unshift({ ...it, cat: names[target], area: names[target], views: 0, saves: 0, days: 30 });
        if (target === 'artitz') ARTISTS[maker.name] = { ...(ARTISTS[maker.name] || {}), area: maker.area, av: id, since: new Date().getFullYear(), lead: 'Ask the artist', commissions: it.commissions || ARTISTS[maker.name]?.commissions, works: it.cat, visits: 'By message', about: form.elements.bio?.value.trim() || ARTISTS[maker.name]?.about || maker.bio, mine: true };
        URL.revokeObjectURL(photoURL); photoURL = null;
        changed(); history = []; route = null; stage.hidden = true; home.hidden = false; mode = 'browse'; category = 'All'; query = ''; $(".gm-search input").value = ''; $(".gm-category").value = 'All';
        world.querySelector('.segtabs [data-seg="' + target + '"]')?.click();
        panes[target]?.openListing(id);
        toast('Added to this demo. Your listing is ready to explore.');
      });
    }
    home.addEventListener("input", (e) => { if (e.target.matches('.gm-search input')) { query = e.target.value.trim(); renderHome(); } });
    home.addEventListener("change", (e) => {
      if (e.target.matches('.gm-category')) { category = e.target.value; renderHome(); }
      if (e.target.matches('.gm-sort')) { sort = e.target.value; renderHome(); }
    });
    wrap.addEventListener("click", (e) => {
      const b = e.target.closest('[data-action]'); if (!b || !wrap.contains(b)) return;
      const action = b.dataset.action, value = b.dataset.value, it = value ? find(value) : null;
      if (action === 'mode') { mode = value; renderHome(); }
      if (action === 'reset') { mode = 'browse'; category = 'All'; query = ''; $(".gm-category").value = 'All'; $(".gm-search input").value = ''; renderHome(); }
      if (action === 'listing') openCard(value, b.closest('.gm-product') || b);
      if (action === 'artist') navigate({ type: 'artist', name: value });
      if (action === 'post') navigate({ type: 'compose' });
      if (action === 'back') back();
      if (action === 'save' && it) save(it);
      if (action === 'follow') { followed.has(value) ? followed.delete(value) : followed.add(value); persist(); renderRoute(); stage.querySelector('[data-action="follow"]')?.focus({preventScroll:true}); toast(followed.has(value) ? 'Artist added to your followed studios.' : 'Artist unfollowed.'); }
      if (['contact', 'commission', 'offer'].includes(action) && it) navigate({ type: 'contact', id: it.id, commission: action === 'commission', offer: action === 'offer' });
      if (action === 'inspect') { const on = b.closest('.gm-detail-art').classList.toggle('gm-inspecting'); b.setAttribute('aria-pressed', String(on)); b.innerHTML = icons.search + (on ? ' Show full photo' : ' Inspect photo'); }
      if (action === "request-signin") window.DemoFlows.open("G01");
      if (it && ["request", "withdraw"].includes(action) && sec === "giftz" &&
          !isMine(it, sec) && !stateOf(it).closed && window.DemoFlows.role() !== "visitor") {
        const actor = window.DemoFlows.user();
        window.GiftRequests.change(it.id, actor, action).then((list) => {
          const index = list.indexOf(actor);
          toast(action === "withdraw" ? "Request withdrawn." : index < 0 ? "Request list full." : window.GiftRequests.position(index) + " · you");
        });
      }
      if (it && ["renew", "close-listing"].includes(action) && isMine(it, sec)) {
        const st = states[keyOf(it)] ||= {};
        if (action === "renew") { st.renewedAt = Date.now(); st.closed = false; }
        else {
          st.closed = !st.closed;
          if (st.closed && (sec === "giftz" || it.cat === "Giftz")) window.GiftRequests.change(it.id, null, "clear");
        }
        persist(); changed(); renderRoute();
        toast(action === "renew" ? "Demo listing renewed for 30 days." : st.closed ? "Demo listing closed." : "Demo listing is available again.");
      }
    });
    // Local Escape unwinds a single view; the global drawer stays put.
    wrap.addEventListener('keydown', (e) => { if (e.key === 'Escape' && route) { e.preventDefault(); e.stopPropagation(); back(); } });
    let hoverCard = null, tiltFrame = 0;
    if (!REDUCED && matchMedia('(hover:hover) and (pointer:fine)').matches) {
      wrap.addEventListener('pointermove', (e) => {
        const card = e.target.closest('.gm-product,.gm-maker-card');
        if (hoverCard && hoverCard !== card) hoverCard.removeAttribute('data-tilting');
        hoverCard = card;
        if (!card || tiltFrame) return;
        const { clientX: x, clientY: y } = e;
        tiltFrame = requestAnimationFrame(() => {
          tiltFrame = 0;
          if (!card.isConnected || hoverCard !== card) return;
          const r = card.getBoundingClientRect(), px = (x - r.left) / r.width, py = (y - r.top) / r.height;
          card.style.setProperty('--tilt-x', ((.5 - py) * 2.5).toFixed(2) + 'deg'); card.style.setProperty('--tilt-y', ((px - .5) * 2.5).toFixed(2) + 'deg');
          card.setAttribute('data-tilting', '');
        });
      });
      wrap.addEventListener('pointerleave', () => { hoverCard?.removeAttribute('data-tilting'); hoverCard = null; });
    }
    world.addEventListener('glitz:change', () => {
      renderHome(true);
      wrap.querySelectorAll('[data-action="save"]').forEach((b) => { const it = find(b.dataset.value); if (it) { b.setAttribute('aria-pressed', String(hearted.has(it.id))); b.setAttribute('aria-label', (hearted.has(it.id) ? 'Unsave ' : 'Save ') + it.title); } });
    });
    if (sec === "giftz" || sec === "mine") {
      const refreshRequests = () => {
        if (route?.type === "listing") renderRoute();
        renderHome();
        if (featured) gal.root.querySelector(".gm-feature-count").innerHTML = giftMeter(sec, featured);
      };
      window.addEventListener("gift-requests-change", refreshRequests);
      document.addEventListener("demo:afterz-pov", refreshRequests);
    }
    panes[sec] = { openArtist: (name) => navigate({ type: 'artist', name }), openListing: (id) => navigate({ type: 'listing', id }) };
    renderHome(true);
    return gal;
  }
  const gals = ['artitz', 'giftz', 'sellz', 'mine'].map(buildPane).filter(Boolean);
  const marketSwitcher = world.querySelector(':scope > .segtabs');
  if (marketSwitcher) {
    new ResizeObserver(([entry]) => {
      const height = entry.target.offsetHeight;
      if (height) world.style.setProperty("--gm-switcher-height", height + "px");
    }).observe(marketSwitcher);
  }
  world.classList.add('gm-on');
  const drawerScroll = world.closest(".sheet-scroll");
  const drawer = drawerScroll?.closest(".sheet");
  if (drawer) {
    const updateGlassEdge = () => {
      const depth = Math.min(1, Math.max(0, drawerScroll.scrollTop / 48));
      drawer.style.setProperty("--glitz-scroll-depth", depth);
    };
    drawerScroll.addEventListener("scroll", updateGlassEdge, { passive: true });
    updateGlassEdge();
  }
  window.GlitzMarket = {
    openShared(id) {
      const sec = sharedSections.get(id);
      if (!sec || !panes[sec]) return false;
      world.querySelector('.segtabs [data-seg="' + sec + '"]')?.click();
      panes[sec].openListing(id);
      return true;
    },
    deck(){
      const seen=new Set();
      return Object.entries(SECTIONS).flatMap(([sec,cfg])=>cfg.items
        .filter(it=>hearted.has(it.id)&&!seen.has(it.id)&&seen.add(it.id))
        .map(it=>({...it,open(){
          world.querySelector('.segtabs [data-seg="'+sec+'"]')?.click();
          panes[sec]?.openListing(it.id);
        }})));
    },
    openMaker(name) {
      window.__setWorld?.('glitz', true);
      world.querySelector('.segtabs [data-seg="artitz"]')?.click();
      panes.artitz?.openArtist(name);
    },
  };
  world.addEventListener('click', (e) => { if (e.target.closest('.segtabs [data-seg]')) requestAnimationFrame(() => gals.forEach((g) => g.settle())); });
})();
