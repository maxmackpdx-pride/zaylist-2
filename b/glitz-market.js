/* Glitz Market (Tucker, Dec 9 2026): every Glitz page runs on the Flip
   Gallery from the 21st.dev flip-gallery component, adapted to a market.
   One big viewer and a row of thumbnails, no slot ever empty. Picking a
   thumbnail, Prev, Next or the autoplay swaps the two with GSAP Flip: the
   picture in the viewer shrinks into the slot the chosen one leaves while
   the chosen one grows into the viewer. Every picture lives in one layer
   for good and Flip.fit flies it onto its place, so nothing reloads.

   Market additions: category chips refill the gallery, the featured
   listing's deal sits under it (offer, claim, commission, renew), and
   "Everything in ..." lists the whole section. The old pane cards stay in
   the page, hidden, so nothing that reads them breaks. Autoplay stops for
   good on a pane once you touch it, so the deal never changes under you. */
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
  const PAW = '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="15.6" rx="4.3" ry="3.4"/><ellipse cx="4.5" cy="10.6" rx="1.7" ry="2.2" transform="rotate(-18 4.5 10.6)"/><ellipse cx="8.5" cy="7.5" rx="1.8" ry="2.4" transform="rotate(-6 8.5 7.5)"/><ellipse cx="15.5" cy="7.5" rx="1.8" ry="2.4" transform="rotate(6 15.5 7.5)"/><ellipse cx="19.5" cy="10.6" rx="1.7" ry="2.2" transform="rotate(18 19.5 10.6)"/></svg>';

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
      intro: "Free stuff, passed hand to hand. Claim it and it's held 24 hours for you.",
      groups: MARKET_GROUPS,
      cats: flatCats(MARKET_GROUPS),
      all: ["g1", "g3", "g5", "g2", "g4"],
      more: "Everything in Giftz",
      post: ["Give something", "G18"],
      items: [
        { id: "g1", title: "Moving boxes", cat: "Home Goods", src: P("moving-boxes"), alt: "A stack of flattened cardboard moving boxes", note: "Twenty, broken down, clean", seller: "Wren", area: "Sunnyside", state: "open" },
        { id: "g2", title: "Reading lamp", cat: "Home Goods", src: P("reading-lamp"), alt: "A small warm reading lamp on a side table", note: "Warm bulb included · works great", seller: "Dee", area: "Hawthorne", state: "open" },
        { id: "g3", title: "Camping tent", cat: "Sporting Goods", also: ["Garden & Outdoor"], src: P("camping-tent"), alt: "A green two-person tent on a lawn", note: "Two person · all poles and stakes", seller: "Mo", area: "Woodlawn", state: "held", holdMins: 1140 },
        { id: "g4", title: "Plant cuttings", cat: "Garden & Outdoor", src: P("porch-plants"), alt: "Potted plant cuttings on a porch", note: "Cuttings and pots · take a few", seller: "You", area: "Sunnyside porch", state: "mine", queue: 2 },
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
        { id: "m2", title: "Plant cuttings", cat: "Giftz", src: P("porch-plants"), alt: "Potted plant cuttings on a porch", note: "Free · two in the claim queue", seller: "Live", area: "Giftz", views: 12, saves: 3, days: 20 },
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

  /* ---------------- helpers ---------------- */
  const h = (tag, cls, html) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const pad = (v) => String(v).padStart(2, "0");
  let hearted = new Set();
  try { hearted = new Set(JSON.parse(localStorage.getItem("demo.glitz.hearts") || "[]")); } catch {}
  const holds = {}; // item id -> end time (ms)
  function priceLine(sec, it) {
    if (sec === "giftz" || (sec === "mine" && it.cat === "Giftz")) return '<b class="gm-price">Free</b>';
    if (it.price == null) return "";
    return (it.was ? '<s class="gm-was">' + money(it.was) + "</s>" : "") + '<b class="gm-price">' + money(it.price) + "</b>";
  }
  function hms(ms) {
    const s = Math.max(0, Math.round(ms / 1000));
    return pad(Math.floor(s / 3600)) + ":" + pad(Math.floor((s % 3600) / 60)) + ":" + pad(s % 60);
  }
  function heartSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.1C1.4 8 3.6 4.5 7.1 4.5c2 0 3.6 1.1 4.9 2.8 1.3-1.7 2.9-2.8 4.9-2.8 3.5 0 5.7 3.5 4.4 6.9-1.8 4.5-9.3 9.1-9.3 9.1z"/></svg>';
  }

  /* ---------------- one gallery ---------------- */
  function Gallery(host, sec, onFeature, onTouch, opts) {
    opts = opts || {};
    const root = h("section", "gm-gal");
    root.setAttribute("aria-roledescription", "carousel");
    root.setAttribute("aria-label", sec + " gallery");
    root.innerHTML =
      '<div class="gm-viewer" data-viewer>' +
      '<div class="gm-over">' +
      (opts.onOpen ? '<button type="button" class="gm-openbtn">Open</button>' : "") +
      '<button type="button" class="gm-heart" aria-pressed="false" aria-label="Save">' + heartSvg() + "</button>" +
      '<div class="gm-foot"><div class="gm-cap"><p class="gm-kick"></p><p class="gm-title"></p><p class="gm-line"></p></div>' +
      '<div class="gm-ctrl"><button type="button" class="gm-prev">Prev</button>' +
      '<div class="gm-ring"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" class="gm-ring-bg"/><circle cx="18" cy="18" r="15" class="gm-ring-fg" stroke-dasharray="' + RING + '" stroke-dashoffset="' + RING + '"/></svg><span class="gm-n" aria-hidden="true">01</span></div>' +
      '<button type="button" class="gm-next">Next</button></div></div></div></div>' +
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
      $(".gm-title").textContent = it.title;
      $(".gm-line").innerHTML = '<span class="gm-pl">' + it.priceHtml + "</span>" + '<span class="gm-who">' + esc(it.seller) + (it.area ? " · " + esc(it.area) : "") + "</span>";
      heart.setAttribute("aria-pressed", hearted.has(it.id) ? "true" : "false");
      heart.setAttribute("aria-label", (hearted.has(it.id) ? "Saved: " : "Save ") + it.title);
      onFeature(it);
    }
    function load(list, startId) {
      if (timer) timer.kill();
      if (words) words.kill();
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
      $(".gm-sr").textContent = "";
      root.classList.toggle("gm-single", items.length < 2);
      drift(view.active);
      if (!REDUCED) {
        gsap.fromTo(frames(), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out", stagger: 0.04 });
        gsap.fromTo(cap.children, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.05 });
      }
      arm();
    }
    // The featured photo drifts in slowly while it's on show; a swap resets it.
    let driftTw = null;
    function drift(i) {
      if (REDUCED) return;
      if (driftTw) driftTw.kill();
      const img = frames()[i]?.firstElementChild;
      if (img) driftTw = gsap.fromTo(img, { scale: 1 }, { scale: 1.045, duration: 9, ease: "sine.out" });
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
        .to(lines, { yPercent: -50, opacity: 0, duration: 0.25, ease: "power2.in", stagger: 0.03 })
        .add(() => label(to))
        .fromTo(lines, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.06, immediateRender: false }, "+=0.15");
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
      const on = !hearted.has(it.id);
      on ? hearted.add(it.id) : hearted.delete(it.id);
      try { localStorage.setItem("demo.glitz.hearts", JSON.stringify([...hearted])); } catch {}
      heart.setAttribute("aria-pressed", String(on));
      if (on && !REDUCED) gsap.fromTo(heart, { scale: 0.8 }, { scale: 1, duration: 0.5, ease: "back.out(3)" });
      onFeature(items[view.active], on ? "<b>Saved.</b> It's in your Hub with your other hearts." : "<b>Removed</b> from your hearts.");
    });
    if (opts.onOpen) {
      const ob = root.querySelector(".gm-openbtn");
      ob && ob.addEventListener("click", (e) => { e.stopPropagation(); opts.onOpen(); });
      root.querySelector("[data-viewer]").addEventListener("click", (e) => {
        if (e.target.closest(".gm-heart,.gm-prev,.gm-next,.gm-openbtn,.gm-emptyview")) return;
        opts.onOpen();
      });
    }
    return { root, load, show: (id) => show(items.findIndex((x) => x.id === id), true), settle, touch, setHold, fit, current: () => items[view.active] };
  }

  /* ---------------- one market pane ---------------- */
  function buildPane(sec) {
    const pane = world.querySelector('[data-seg-pane="' + sec + '"]');
    const cfg = SECTIONS[sec];
    if (!pane || !cfg || pane.querySelector(".gm")) return null;
    Array.from(pane.children).forEach((c) => c.classList.add("gm-legacy"));
    const wrap = h("div", "gm");
    wrap.dataset.gm = sec;
    pane.prepend(wrap);

    const items = cfg.items.map((it) => ({
      ...it,
      priceHtml: priceLine(sec, it),
      kick: [it.cat].concat(it.also || [], it.flag || []).join(" · "),
    }));
    const byId = (id) => items.find((x) => x.id === id);
    const inCat = (cat) => (cat === "All" ? cfg.all.map(byId) : items.filter((x) => x.cat === cat || (x.also && x.also.includes(cat))));
    let cat = "All";
    let maker = null; // steering by maker (Artitz layer) instead of by category

    /* The gallery IS the surface (Dec 11, Tucker): it fills the pane, the
       categories steer it from a bar riding on the gallery itself, the
       full category set lives in a layer inside the gallery's own box,
       and a listing's card comes out from the right over the gallery.
       Nothing is a separate area stacked in the pane any more. */
    let cardOpen = false;
    const gal = Gallery(wrap, sec, (it, msg) => { renderDeal(it, msg); if (msg && !cardOpen) flash(msg); }, null,
      { main: true, onOpen: () => openCard() });
    addEventListener("resize", () => gal.fit());

    /* the steering bar: current category + count, steppers either side */
    const topbar = h("div", "gm-topbar");
    topbar.innerHTML =
      '<button type="button" class="gm-catbtn" aria-haspopup="true" aria-expanded="false"><span class="gm-catname">Everything</span><span class="gm-catcount"></span><span class="gm-catcar" aria-hidden="true">▾</span></button>' +
      '<div class="gm-catnav"><button type="button" class="gm-catprev" aria-label="Previous category">‹</button><button type="button" class="gm-catnext" aria-label="Next category">›</button></div>';
    gal.root.prepend(topbar);
    const catBtn = topbar.querySelector(".gm-catbtn");

    /* the section's post action rides on the gallery itself (Dec 11,
       Tucker: the stack under the gallery goes): a pill floating on the
       viewer, top centre, between the Open pill and the heart. It is the
       pane's primary action, so it may carry the metal fill. The flow it
       opens is unchanged: the Artitz compose view, or the section's
       board compose (G18/G19). */
    const postCfg = sec === "artitz" ? ["Post your art"] : cfg.post;
    if (postCfg) {
      const pb = h("button", "gm-gpost", esc(postCfg[0]));
      pb.type = "button";
      pb.addEventListener("click", () => {
        if (sec === "artitz") openCompose();
        else window.DemoFlows?.open(postCfg[1], { view: "compose" });
      });
      gal.root.appendChild(pb);
    }

    /* the category layer: the whole set, inside the gallery's box. The
       nav itself is unchanged — seven or fewer is a chip row; more is a
       browse index of headed groups (the count rule). Giftz and Sellz
       carry groups; Artitz's art types are a flat index. */
    const catLayer = h("div", "gm-catlayer");
    catLayer.hidden = true;
    catLayer.innerHTML = '<div class="gm-cathead"><div><p class="gm-catlab">Categories</p><p class="gm-catintro">' + esc(cfg.intro) + '</p></div><button type="button" class="gm-catclose" aria-label="Close categories">✕</button></div>';
    gal.root.appendChild(catLayer);
    const useIndex = !!cfg.groups || cfg.cats.length > 7;
    const chips = h("div", useIndex ? "gm-index" : "gm-cats");
    if (!useIndex) chips.setAttribute("role", "tablist");
    chips.setAttribute("aria-label", sec + " categories");
    function makeChip(c) {
      const b = h("button", c === cat ? "on" : "", esc(c) + ' <span class="gm-c"></span>');
      b.type = "button";
      if (!useIndex) b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(c === cat));
      b.dataset.cat = c;
      chips.appendChild(b);
    }
    function refreshChips() {
      chips.querySelectorAll("[data-cat]").forEach((b) => {
        b.querySelector(".gm-c").textContent = b.dataset.cat === "All" ? items.length : inCat(b.dataset.cat).length;
      });
    }
    if (cfg.groups) {
      makeChip("All");
      cfg.groups.forEach((g) => {
        chips.appendChild(h("h3", "gm-idx-head", esc(g.head)));
        g.cats.forEach(makeChip);
        if (g.sub) {
          chips.appendChild(h("h3", "gm-idx-head gm-idx-pet", PAW + "<span>" + esc(g.sub.head) + "</span>"));
          g.sub.cats.forEach(makeChip);
        }
      });
    } else {
      ["All"].concat(cfg.cats).forEach(makeChip);
    }
    refreshChips();
    catLayer.appendChild(chips);

    /* the listing card: the bare object, in from the right over the
       gallery, with the deal living on it. Back is a real button, a
       swipe right backs out too, and closing hands the rotation back
       at the piece it left. */
    const lcard = h("div", "gm-lcard");
    lcard.hidden = true;
    lcard.setAttribute("role", "dialog");
    lcard.setAttribute("aria-label", "Listing");
    lcard.innerHTML =
      '<div class="gm-lscroll"><div class="gm-lph"><img alt=""><button type="button" class="gm-lback">‹ Back</button></div>' +
      '<div class="gm-lbody"><p class="gm-kick"></p><h3 class="gm-ltitle"></h3><p class="gm-line"></p></div></div>';
    gal.root.appendChild(lcard);
    const deal = h("div", "gm-deal");
    deal.setAttribute("aria-live", "polite");
    lcard.querySelector(".gm-lbody").appendChild(deal);

    let lastFocus = null, closeT = null;
    function openCard() {
      const it = gal.current();
      if (!it || cardOpen) return;
      cardOpen = true;
      lastFocus = document.activeElement;
      const ph = lcard.querySelector(".gm-lph img");
      ph.src = it.src;
      ph.alt = it.alt || "";
      ph.onerror = () => lcard.querySelector(".gm-lph").classList.add("gm-miss");
      lcard.querySelector(".gm-lph").classList.toggle("gm-miss", false);
      lcard.querySelector(".gm-kick").textContent = it.kick || it.cat;
      lcard.querySelector(".gm-ltitle").textContent = it.title;
      lcard.querySelector(".gm-line").innerHTML = '<span class="gm-pl">' + it.priceHtml + "</span>" + '<span class="gm-who">' + esc(it.seller) + (it.area ? " · " + esc(it.area) : "") + "</span>";
      renderDeal(it);
      gal.setHold(true);
      clearTimeout(closeT);
      lcard.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => {
        lcard.classList.add("on");
        // Focus once the card is on its way in: focusing it while it is
        // still off-canvas can make the browser scroll the gallery away.
        lcard.querySelector(".gm-lback").focus({ preventScroll: true });
      }));
    }
    function closeCard() {
      if (!cardOpen) return;
      cardOpen = false;
      lcard.classList.remove("on");
      gal.setHold(false);
      clearTimeout(closeT);
      closeT = setTimeout(() => { lcard.hidden = true; lcard.style.transform = ""; }, REDUCED ? 0 : 480);
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    lcard.querySelector(".gm-lback").addEventListener("click", closeCard);
    /* swipe right to back out: the card follows the finger; a decisive
       push closes it, a short one settles it back */
    let drag = null;
    lcard.addEventListener("pointerdown", (e) => {
      if (!cardOpen || e.pointerType === "mouse") return;
      drag = { x: e.clientX, y: e.clientY, on: false, t: Date.now() };
    });
    lcard.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on) {
        if (dx > 12 && dx > Math.abs(dy) * 1.3) { drag.on = true; lcard.classList.add("gm-drag"); }
        else if (Math.abs(dy) > 12) { drag = null; return; }
        else return;
      }
      lcard.style.transform = "translateX(" + Math.max(0, dx) + "px)";
    });
    const endDrag = (e) => {
      if (!drag) return;
      const was = drag.on, dx = Math.max(0, e.clientX - drag.x), fast = Date.now() - drag.t < 350;
      drag = null;
      lcard.classList.remove("gm-drag");
      lcard.style.transform = "";
      if (was && (dx > 90 || (fast && dx > 44))) closeCard();
    };
    lcard.addEventListener("pointerup", endDrag);
    lcard.addEventListener("pointercancel", endDrag);

    /* an empty category reads honestly on the gallery itself */
    const emptyView = h("div", "gm-emptyview");
    emptyView.hidden = true;
    emptyView.innerHTML = '<p class="gm-note"></p><button type="button" class="gm-emptyall">See everything</button>';
    gal.root.querySelector("[data-viewer]").appendChild(emptyView);
    emptyView.querySelector(".gm-emptyall").addEventListener("click", (e) => { e.stopPropagation(); pickCat("All"); });

    /* status notes (saved, claimed…) flash over the gallery; when the
       card is open they land on the card's own status line instead */
    const flashEl = h("p", "gm-flash");
    flashEl.setAttribute("role", "status");
    gal.root.appendChild(flashEl);
    let flashT = null;
    function flash(html) {
      flashEl.innerHTML = html;
      flashEl.classList.add("show");
      clearTimeout(flashT);
      flashT = setTimeout(() => flashEl.classList.remove("show"), 2800);
    }

    /* steering: the bar, the steppers, the layer */
    const flatList = ["All"].concat(cfg.groups ? flatCats(cfg.groups) : cfg.cats);
    function syncCatBtn(list) {
      catBtn.querySelector(".gm-catname").textContent = cat === "All" ? "Everything" : cat;
      catBtn.querySelector(".gm-catcount").textContent = list ? list.length + (list.length === 1 ? " piece" : " pieces") : "";
    }
    function stepCat(d) {
      const i = flatList.indexOf(cat);
      pickCat(flatList[(i + d + flatList.length) % flatList.length]);
    }
    topbar.querySelector(".gm-catprev").addEventListener("click", () => stepCat(-1));
    topbar.querySelector(".gm-catnext").addEventListener("click", () => stepCat(1));
    function openCat() {
      catLayer.hidden = false;
      gal.setHold(true);
      catBtn.setAttribute("aria-expanded", "true");
      const on = catLayer.querySelector("[data-cat].on");
      if (on) on.scrollIntoView({ block: "center" });
    }
    function closeCat() {
      if (catLayer.hidden) return;
      catLayer.hidden = true;
      if (!cardOpen) gal.setHold(false);
      catBtn.setAttribute("aria-expanded", "false");
    }
    catBtn.addEventListener("click", () => (catLayer.hidden ? openCat() : closeCat()));
    catLayer.querySelector(".gm-catclose").addEventListener("click", closeCat);
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (cardOpen) closeCard();
      else closeCat();
    });

    function pickCat(c, startId) {
      if (c === cat && !maker && !startId) { closeCat(); return; }
      cat = c;
      maker = null;
      chips.querySelectorAll("button").forEach((b) => {
        const on = b.dataset.cat === c;
        b.classList.toggle("on", on);
        b.setAttribute("aria-selected", String(on));
      });
      const list = inCat(c);
      syncCatBtn(list);
      gal.load(list, startId);
      const empty = !list.length;
      gal.root.classList.toggle("gm-empty", empty);
      emptyView.hidden = !empty;
      if (empty) emptyView.querySelector(".gm-note").innerHTML = "<b>Nothing in " + esc(c) + " yet.</b> When the first one posts, it rotates through here.";
      closeCat();
    }
    chips.addEventListener("click", (e) => {
      const m = e.target.closest("[data-maker]");
      if (m) { pickMaker(m.dataset.maker); return; }
      const b = e.target.closest("[data-cat]");
      if (!b) return;
      pickCat(b.dataset.cat);
    });

    /* makers steer too: a maker picked in the layer's Makers group
       reloads the gallery through only their pieces, and the steering
       bar carries their name until a category is picked again. */
    function pickMaker(name) {
      if (maker === name) { closeCat(); return; }
      maker = name;
      chips.querySelectorAll("button").forEach((b) => {
        const on = b.dataset.maker === name;
        b.classList.toggle("on", on);
        b.setAttribute("aria-selected", String(on));
      });
      const list = piecesOf(name);
      catBtn.querySelector(".gm-catname").textContent = name;
      catBtn.querySelector(".gm-catcount").textContent = list.length + (list.length === 1 ? " piece" : " pieces");
      gal.load(list);
      gal.root.classList.remove("gm-empty");
      emptyView.hidden = true;
      closeCat();
    }

    /* the deal under the gallery, per section */
    let offer = 0;
    function status(html) {
      const s = deal.querySelector(".gm-status");
      if (!s) return;
      s.innerHTML = html;
      s.classList.add("show");
      if (!REDUCED) gsap.fromTo(s, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" });
    }
    function btn(label, cls, attrs) {
      return '<button type="button" class="mini-btn2' + (cls ? " " + cls : "") + '"' + (attrs || "") + ">" + label + "</button>";
    }
    function renderDeal(it, msg) {
      if (!it) return;
      offer = 0;
      let body = "";
      const who = '<p class="gm-meta"><b>' + esc(it.seller) + "</b>" + (it.area ? " · " + esc(it.area) : "") + "</p>";
      if (sec === "sellz" && it.mine) {
        body = who + '<p class="gm-note">' + esc(it.note) + '. This one is yours: 34 views, 6 saves.</p><div class="btnrow">' + btn("Renew", "go", ' data-gm="renew"') + btn("Mark sold", "", ' data-gm="sold"') + "</div>";
      } else if (sec === "sellz") {
        const p = it.price;
        body = who + '<p class="gm-note">' + esc(it.note) + ".</p>" +
          '<p class="gm-lab">Make an offer</p><div class="offer-chips gm-offer">' +
          [["Asking", p], ["−10%", Math.round(p * 0.9)], ["−20%", Math.round(p * 0.8)]]
            .map((o, i) => '<button type="button" data-off="' + i + '" data-v="' + o[1] + '"' + (i ? "" : ' class="on"') + ">" + o[0] + " · " + money(o[1]) + "</button>").join("") +
          '</div><div class="btnrow">' + btn("Send offer · " + money(p), "go", ' data-gm="offer"') + btn("Pickup directions", "", ' data-gm="dir"') + "</div>" +
          '<p class="gm-steps"><b>Pickup:</b> the seller suggests a public meetup spot near ' + esc(it.area) + ". You share your location only if you want the halfway point.</p>" +
          '<p class="gm-fine">Payment is in person. Nothing is paid through Zaylist.</p>';
      } else if (sec === "giftz") {
        const end = holds[it.id];
        let line, acts;
        if (it.state === "mine") {
          line = "Your gift. " + it.queue + " people are in the claim queue.";
          acts = btn("Pass to the next in line", "go", ' data-gm="pass"');
        } else if (end) {
          line = 'Held for you: <b class="gm-timer" data-end="' + end + '">' + hms(end - Date.now()) + "</b> left. Pickup details are open.";
          acts = btn("Pickup directions", "go", ' data-gm="dir"') + btn("Release it", "", ' data-gm="release"');
        } else if (it.state === "held") {
          line = 'Claimed by someone else: <b class="gm-timer" data-end="' + (Date.now() + it.holdMins * 60000) + '"></b> left on their hold. When it lapses, it passes to the next hand.';
          acts = btn(it.queued ? "You're next ✓" : "Join the queue", "go", ' data-gm="queue"');
        } else {
          line = "Unclaimed. Claim it and it's held 24 hours for you.";
          acts = btn("Claim it", "go", ' data-gm="claim"') + btn("Pickup directions", "", ' data-gm="dir"');
        }
        body = who + '<p class="gm-note">' + esc(it.note) + ".</p><p class=\"gm-hold\">" + line + '</p><div class="btnrow">' + acts + "</div>" +
          '<p class="gm-steps"><b>Pickup:</b> the giver shares the porch location once your hold starts.</p>';
      } else if (sec === "artitz" && it.mine) {
        body = '<button type="button" class="gm-by" data-gm="artist"><b>' + esc(it.seller) + "</b> · " + esc(it.area) + "<span>Your maker profile ›</span></button>" +
          '<p class="gm-note">' + esc(it.note) + '.</p><p class="gm-hold">Your piece. <b>0</b> views, <b>0</b> saves so far.</p>' +
          '<div class="btnrow">' + btn("Renew", "go", ' data-gm="renew"') + btn("Mark sold", "", ' data-gm="sold"') + "</div>";
      } else if (sec === "artitz") {
        body = '<button type="button" class="gm-by" data-gm="artist"><b>' + esc(it.seller) + "</b> · " + esc(it.area) + "<span>About the maker ›</span></button>" +
          '<p class="gm-note">' + esc(it.note) + ".</p>" +
          (it.commissions ? '<p class="gm-badge">Commissions open · 2-week lead</p>' : "") +
          '<div class="btnrow">' + btn("Message the maker", "go", ' data-gm="msg"') +
          (it.commissions ? btn("Request a commission", "", ' data-form="commission"') : btn("More from " + esc(it.seller), "", ' data-gm="more"')) + "</div>" +
          '<p class="gm-fine">Meet the maker to see it in person. Payment is in person, never through Zaylist.</p>';
      } else if (sec === "mine") {
        body = '<div class="gm-stats"><span><b>' + it.views + "</b>views</span><span><b>" + it.saves + "</b>saves</span><span><b>" + it.days + "</b>days left</span></div>" +
          '<div class="btnrow">' + btn("Renew", "go", ' data-gm="renew"') + btn(it.cat === "Giftz" ? "Mark given" : "Mark sold", "", ' data-gm="sold"') + "</div>";
      }
      deal.innerHTML = body + '<p class="gm-status"></p>';
      deal.dataset.item = it.id;
      tick();
      if (msg) status(msg);
    }
    deal.addEventListener("click", (e) => {
      const it = byId(deal.dataset.item);
      if (!it) return;
      const o = e.target.closest("[data-off]");
      if (o) {
        offer = +o.dataset.off;
        deal.querySelectorAll("[data-off]").forEach((x) => x.classList.toggle("on", x === o));
        const go = deal.querySelector('[data-gm="offer"]');
        if (go) go.textContent = "Send offer · " + money(o.dataset.v);
        return;
      }
      const a = e.target.closest("[data-gm]");
      if (!a) return;
      const act = a.dataset.gm;
      if (act === "dir") { deal.querySelector(".gm-steps")?.classList.toggle("show"); return; }
      if (act === "offer") {
        const v = deal.querySelector("[data-off].on")?.dataset.v || it.price;
        a.textContent = "Offer sent ✓";
        a.disabled = true;
        status("<b>Offer sent: " + money(v) + ".</b> " + esc(it.seller) + " answers in your Inbox. Pickup is a public meetup.");
        return;
      }
      if (act === "claim") { holds[it.id] = Date.now() + 24 * 3600000; renderDeal(it, "<b>Claimed.</b> Your 24-hour hold is running, then it passes to the next hand."); return; }
      if (act === "release") { delete holds[it.id]; renderDeal(it, "<b>Released.</b> It's back for the next person."); return; }
      if (act === "queue") { it.queued = true; renderDeal(it, "<b>You're next.</b> If the hold lapses, it passes to you, and you'll hear in your Inbox."); return; }
      if (act === "pass") { status("<b>Passed on.</b> The next person in the queue has 24 hours to pick it up."); return; }
      if (act === "artist") { closeCard(); openArtist(it.seller); return; }
      if (act === "msg") { status("<b>Thread open</b> with " + esc(it.seller) + " in your Inbox."); return; }
      if (act === "more") { closeCard(); pickCat(it.cat); return; }
      if (act === "renew") { status("<b>Renewed.</b> Back at the top for another 30 days."); return; }
      if (act === "sold") { status(it.cat === "Giftz" ? "<b>Marked given.</b> It leaves Giftz and the queue is told." : "<b>Marked sold.</b> It leaves " + (sec === "artitz" ? "Artitz" : "Sellz") + ", and the buyer gets the pickup thread."); return; }
    });
    function tick() {
      deal.querySelectorAll(".gm-timer").forEach((t) => { t.textContent = hms(+t.dataset.end - Date.now()); });
    }
    setInterval(() => { if (pane.offsetParent) tick(); }, 1000);

    /* makers: a row to meet them, and a profile for each */
    const views = {};
    const artistPane = h("div", "gm-artist");
    const monogram = (n) => n.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    function avatar(name) {
      const a = ARTISTS[name], src = a && byId(a.av) ? byId(a.av).src : "";
      return '<span class="gm-av"><b>' + esc(monogram(name)) + "</b>" + (src ? '<img alt="" loading="lazy" decoding="async" src="' + src + '">' : "") + "</span>";
    }
    const dropBroken = (root) => root.querySelectorAll(".gm-av img").forEach((i) => i.addEventListener("error", () => i.remove(), { once: true }));
    const piecesOf = (name) => items.filter((x) => x.seller === name);
    const placeLine = (a) => (a.area === "Portland" ? "Portland" : a.area + ", Portland");
    const aboutHtml = (a) => (a.about ? esc(a.about) : '<span class="gm-empty">Add a line about your work. It shows here and on your Zaylist profile.</span>');
    function showView(v) {
      wrap.classList.add("gm-in-artist");
      Object.values(views).forEach((x) => x.classList.remove("on"));
      v.classList.add("on");
      requestAnimationFrame(() => artistPane.scrollIntoView({ block: "start", behavior: REDUCED ? "auto" : "smooth" }));
    }
    function banner(v, html) {
      v.querySelector(".gm-banner")?.remove();
      if (html) v.querySelector(".gm-back").insertAdjacentHTML("afterend", '<p class="gm-banner" role="status">' + html + "</p>");
    }
    function openArtist(name, msg) {
      const a = ARTISTS[name];
      if (!a) return;
      gal.touch();
      let v = views[name];
      const first = !v;
      if (first) {
        const list = piecesOf(name), mine = !!a.mine;
        v = h("div", "gm-aview");
        v.innerHTML =
          '<button type="button" class="gm-back" data-ag="back">‹ All makers</button>' +
          '<header class="gm-ahead">' + avatar(name) + '<div><h3 class="gm-aname">' + esc(name) + '</h3><p class="gm-aarea">' + esc(placeLine(a)) + "</p>" +
          (a.commissions ? '<p class="gm-badge">Commissions open · 2-week lead</p>' : "") + "</div></header>" +
          '<p class="gm-lab">About</p><p class="gm-about">' + aboutHtml(a) + "</p>" +
          (mine ? '<button type="button" class="gm-edit" data-ag="about-edit">' + (a.about ? "Edit About" : "Add About") + '</button><div class="gm-aedit" hidden><textarea class="gm-in" rows="3" maxlength="280" aria-label="About you and your work"></textarea><button type="button" class="mini-btn2 go" data-ag="about-save">Save</button></div>' : "") +
          '<div class="gm-stats"><span><b>' + list.length + "</b>" + (list.length === 1 ? "piece" : "pieces") + "</span><span><b>" + a.since + "</b>making since</span><span><b>" + (a.commissions ? "2 wk" : "Now") + "</b>" + (a.commissions ? "lead time" : "ready to ship") + "</span></div>" +
          '<div class="gm-rows"><div class="gm-row"><span>Works in</span><i>' + esc(a.works) + '</i></div><div class="gm-row"><span>Studio visits</span><i>' + esc(a.visits) + "</i></div>" +
          (mine ? '<div class="gm-row"><span>Zaylist profile</span><button type="button" class="gm-zl" data-ag="zaylist">' + esc(MEMBER.name) + " · Linked ›</button></div>" : "") + "</div>" +
          '<p class="gm-lab gm-lab-gap">Work</p><div class="gm-agal"></div><div class="gm-adeal" aria-live="polite"></div>' +
          '<div class="btnrow">' + (mine
            ? '<button type="button" class="mini-btn2 go" data-ag="post">Post another piece</button>'
            : '<button type="button" class="mini-btn2 go" data-ag="msg">Message ' + esc(name.split(" ")[0]) + "</button>" +
              (a.commissions ? '<button type="button" class="mini-btn2" data-form="commission">Request a commission</button>' : "")) + "</div>" +
          '<p class="gm-fine">' + (mine ? "Listings only. Payment is in person, never through Zaylist." : "Meet the maker to see the work in person. Payment is in person, never through Zaylist.") + "</p>";
        artistPane.appendChild(v);
        views[name] = v;
        dropBroken(v);
      }
      showView(v);
      if (first) {
        const deal2 = v.querySelector(".gm-adeal");
        v._gal = Gallery(v.querySelector(".gm-agal"), "artitz", (it, m) => {
          deal2.innerHTML = '<p class="gm-meta"><b>' + esc(it.title) + "</b> · " + it.priceHtml + '</p><p class="gm-note">' + esc(it.note) + ".</p>" + '<p class="gm-status"></p>';
          if (m) { const st = deal2.querySelector(".gm-status"); st.innerHTML = m; st.classList.add("show"); }
        }, null);
        v._gal.load(piecesOf(name));
      } else {
        requestAnimationFrame(() => v._gal.settle());
      }
      banner(v, msg);
    }
    function closeArtist() {
      wrap.classList.remove("gm-in-artist");
      Object.values(views).forEach((x) => x.classList.remove("on"));
      requestAnimationFrame(() => { gal.settle(); gal.root.scrollIntoView({ block: "start", behavior: REDUCED ? "auto" : "smooth" }); });
    }

    /* posting to Artitz: the post makes (or grows) the member's maker profile */
    function openCompose() {
      gal.touch();
      let v = views.__compose;
      if (!v) {
        v = h("div", "gm-aview gm-compose");
        v.innerHTML =
          '<button type="button" class="gm-back" data-ag="back">‹ Back</button>' +
          '<h3 class="gm-aname">Post your art</h3>' +
          '<p class="gm-about">Posting here puts you on Artitz as a maker. Your name and area come from your Zaylist profile, so you only post the work.</p>' +
          '<div class="gm-linked">' + avatar(MEMBER.name) + "<div><b>" + esc(MEMBER.name) + "</b><span>Zaylist profile · " + esc(MEMBER.area) + "</span></div><i>Linked</i></div>" +
          '<label class="gm-fl"><span class="gm-lab">Title</span><input class="gm-in" data-pf="title" type="text" maxlength="60" autocomplete="off" placeholder="Low Sun"></label>' +
          '<p class="gm-lab gm-lab-gap2">Category <span class="gm-hint">pick one or more</span></p><div class="gm-cats gm-pcs">' + cfg.cats.map((c, i) => '<button type="button" data-pc="' + esc(c) + '"' + (i ? "" : ' class="on"') + ">" + esc(c) + "</button>").join("") + "</div>" +
          '<label class="gm-fl"><span class="gm-lab">Price, in dollars</span><input class="gm-in" data-pf="price" type="text" inputmode="numeric" autocomplete="off" placeholder="45"></label>' +
          '<label class="gm-fl"><span class="gm-lab">One line about it</span><input class="gm-in" data-pf="note" type="text" maxlength="90" autocomplete="off" placeholder="Serigraph, edition of 30"></label>' +
          '<p class="gm-lab gm-lab-gap2">Photo</p><label class="gm-photo"><input type="file" accept="image/*" data-pf="photo"><span class="gm-ph2"><img alt="" hidden><b>Add a photo</b></span></label>' +
          '<label class="gm-check"><input type="checkbox" data-pf="comm"><span>Open to commissions</span></label>' +
          '<p class="gm-err" role="alert" hidden></p>' +
          '<button type="button" class="mini-btn2 go gm-submit" data-ag="submit">Post to Artitz</button>' +
          '<p class="gm-fine">Listings only. Payment is in person, never through Zaylist.</p>';
        artistPane.appendChild(v);
        views.__compose = v;
        dropBroken(v);
        v.addEventListener("input", () => { const e = v.querySelector(".gm-err"); e.hidden = true; });
        v.querySelector('[data-pf="photo"]').addEventListener("change", (e) => {
          const f = e.target.files[0], img = v.querySelector(".gm-ph2 img"), lab = v.querySelector(".gm-photo");
          if (!f) { img.hidden = true; lab.classList.remove("has-img"); return; }
          img.src = URL.createObjectURL(f);
          img.hidden = false;
          lab.classList.add("has-img");
          v.querySelector(".gm-err").hidden = true;
        });
      }
      showView(v);
    }
    function submitPost(v) {
      const q = (k) => v.querySelector('[data-pf="' + k + '"]');
      const err = v.querySelector(".gm-err");
      const fail = (m) => { err.textContent = m; err.hidden = false; };
      const title = q("title").value.trim();
      const price = q("price").value.replace(/[$,\s]/g, "");
      const file = q("photo").files[0];
      if (!title) return fail("Add a title.");
      if (!/^\d{1,5}$/.test(price)) return fail("Enter a price in whole dollars.");
      if (!file) return fail("Add a photo.");
      err.hidden = true;
      const picked = [...v.querySelectorAll("[data-pc].on")].map((x) => x.dataset.pc);
      const category = picked[0], also = picked.slice(1);
      const comm = q("comm").checked;
      const note = q("note").value.trim() || category;
      const src = URL.createObjectURL(file);
      const id = "u" + Date.now();
      const firstPost = !ARTISTS[MEMBER.name];
      if (firstPost) {
        ARTISTS[MEMBER.name] = { area: MEMBER.area, av: id, since: new Date().getFullYear(), lead: comm ? "2 weeks" : "Ready to ship", commissions: comm,
          works: picked.join(", "), visits: "By message", about: MEMBER.bio, mine: true };
      } else {
        const a = ARTISTS[MEMBER.name];
        a.commissions = a.commissions || comm;
        picked.forEach((c) => { if (!a.works.includes(c)) a.works += ", " + c; });
      }
      const alt = title + ", by " + MEMBER.name;
      addItem({ id, title, cat: category, also, src, alt, price: +price, note, seller: MEMBER.name, area: MEMBER.area, commissions: comm, mine: true, flag: "New" });
      panes.mine && panes.mine.addItem({ id: "m" + id, title, cat: "Artitz", src, alt, price: +price, note, seller: MEMBER.name, area: "Artitz", views: 0, saves: 0, days: 30 });
      views[MEMBER.name]?.remove();
      delete views[MEMBER.name];
      linkZaylist();
      pickCat("All", id);
      openArtist(MEMBER.name, firstPost
        ? "<b>Posted.</b> You're on Artitz as a maker. This profile is linked to your Zaylist profile."
        : "<b>Posted.</b> It's on your maker profile.");
      q("title").value = ""; q("price").value = ""; q("note").value = ""; q("comm").checked = false; q("photo").value = "";
      v.querySelectorAll("[data-pc]").forEach((x, i) => x.classList.toggle("on", i === 0));
      v.querySelector(".gm-ph2 img").hidden = true;
      v.querySelector(".gm-photo").classList.remove("has-img");
    }
    // Zaylist's "You" tab gets a way back to the maker profile once there is one.
    function linkZaylist() {
      const list = document.querySelector('#inbox [data-ib-pane="you"] .dm-items');
      if (!list || list.querySelector("[data-maker-link]")) return;
      const b = h("button", "dm-item", '<span class="dt">Maker profile · Artitz</span>');
      b.type = "button";
      b.dataset.makerLink = "";
      b.style.setProperty("--i", "1");
      b.addEventListener("click", () => {
        document.querySelector('#inbox [data-close="inbox"]')?.click();
        setTimeout(() => window.GlitzMarket?.openMaker(MEMBER.name), 250);
      });
      list.insertBefore(b, list.children[1] || null);
    }
    artistPane.addEventListener("click", (e) => {
      const pc = e.target.closest("[data-pc]");
      if (pc) {
        const on = pc.parentNode.querySelectorAll("[data-pc].on");
        if (pc.classList.contains("on") && on.length === 1) return; // keep at least one
        pc.classList.toggle("on");
        return;
      }
      const b = e.target.closest("[data-ag]");
      if (!b) return;
      const v = b.closest(".gm-aview");
      const name = Object.keys(views).find((k) => views[k] === v);
      const act = b.dataset.ag;
      if (act === "back") { closeArtist(); return; }
      if (act === "post") { openCompose(); return; }
      if (act === "zaylist") { document.getElementById("avatarBtn")?.click(); return; }
      if (act === "submit") { submitPost(v); return; }
      if (act === "msg") {
        const st = v.querySelector(".gm-adeal .gm-status");
        if (st) { st.innerHTML = "<b>Thread open</b> with " + esc(name) + " in your Inbox."; st.classList.add("show"); }
        return;
      }
      if (act === "about-edit") {
        const ed = v.querySelector(".gm-aedit");
        ed.hidden = !ed.hidden;
        if (!ed.hidden) { const t = ed.querySelector("textarea"); t.value = ARTISTS[name].about || ""; t.focus(); }
        return;
      }
      if (act === "about-save") {
        const ed = v.querySelector(".gm-aedit"), a = ARTISTS[name];
        a.about = ed.querySelector("textarea").value.trim();
        v.querySelector(".gm-about").innerHTML = aboutHtml(a);
        v.querySelector(".gm-edit").textContent = a.about ? "Edit About" : "Add About";
        ed.hidden = true;
        banner(v, "<b>Saved.</b> Your About shows on your maker profile and your Zaylist profile.");
      }
    });

    /* The makers row under the gallery is gone (Dec 11, Tucker): the
       makers live in the steering layer now, as a Makers group under
       the categories — pick one and the gallery rotates only their
       pieces (see pickMaker). A maker's profile still opens from a
       listing's card, and the compose view from the gallery's post
       button; neither is a row parked under the gallery any more. */
    let makersBox = null;
    function renderMakers() {
      if (!makersBox) return;
      const names = Object.keys(ARTISTS).sort((x, y) => (ARTISTS[y].mine ? 1 : 0) - (ARTISTS[x].mine ? 1 : 0));
      makersBox.innerHTML = names.map((n) => {
        const c = piecesOf(n).length;
        return '<button type="button" class="gm-mkrow' + (maker === n ? " on" : "") + '" data-maker="' + esc(n) + '" aria-selected="' + String(maker === n) + '">' +
          '<span class="gm-mkwho">' + avatar(n) + "<span>" + esc(n) + (ARTISTS[n].mine ? '<i class="gm-you">You</i>' : "") + "</span></span>" +
          '<span class="gm-c">' + c + " " + (c === 1 ? "piece" : "pieces") + "</span></button>";
      }).join("");
      dropBroken(makersBox);
    }
    if (sec === "artitz") {
      chips.appendChild(h("h3", "gm-idx-head", "Makers"));
      makersBox = h("div", "gm-mkbox");
      chips.appendChild(makersBox);
      wrap.appendChild(artistPane);
      renderMakers();
    }

    /* a new post lands in the pane: chips, makers and gallery follow.
       There is no everything grid any more — with Everything picked,
       the gallery and its thumb strip ARE everything in the section. */
    function addItem(it0) {
      const it = { ...it0, priceHtml: priceLine(sec, it0), kick: [it0.cat, it0.flag].filter(Boolean).join(" · ") };
      items.push(it);
      cfg.all.unshift(it.id);
      if (!chips.querySelector('[data-cat="' + CSS.escape(it.cat) + '"]')) makeChip(it.cat);
      refreshChips();
      renderMakers();
      return it;
    }
    panes[sec] = {
      addItem, openArtist,
      saved: () => items.filter(item => hearted.has(item.id)).map(item => ({
        ...item, sec, open() {
          window.__setWorld("glitz", true);
          world.querySelector('[data-seg="' + sec + '"]')?.click();
          pickCat("All", item.id);
          openCard();
        }
      }))
    };

    /* Nothing is parked under the gallery any more (Dec 11, Tucker):
       the Saved searches block that sat under Your Listings is gone with
       the rest of the stack, and the post buttons that sat under the
       Giftz / Sellz / Your Listings / Artitz galleries moved up onto
       the gallery's own bar (see the topbar, above). A pane is its
       gallery, full stop. */

    gal.load(inCat("All"));
    syncCatBtn(inCat("All"));
    requestAnimationFrame(() => gal.fit());
    return gal;
  }

  // The light on the metal slides a little as the page scrolls.
  if (!REDUCED) {
    let raf = 0, last = null;
    document.addEventListener("scroll", (e) => {
      const t = e.target;
      if (!t || !t.contains || !t.contains(world) || raf) return;
      last = t;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = last.scrollTop || 0;
        world.style.setProperty("--gm-sh", (Math.sin(y / 260) * 12).toFixed(2) + "%");
      });
    }, { capture: true, passive: true });
  }
  // iPhone Safari only shows :active pressed states with a touch listener.
  document.addEventListener("touchstart", () => {}, { passive: true });

  const gals = ["artitz", "giftz", "sellz", "mine"].map(buildPane).filter(Boolean);
  world.classList.add("gm-on");
  window.GlitzMarket = {
    saved: () => Object.values(panes).flatMap(pane => pane.saved()),
    openMaker(name) {
      window.__setWorld?.("glitz", true);
      setTimeout(() => {
        world.querySelector('.segtabs [data-seg="artitz"]')?.click();
        panes.artitz && panes.artitz.openArtist(name);
      }, 200);
    },
  };
  // A pane that was hidden measures nothing; fit its pictures once it shows.
  world.addEventListener("click", (e) => {
    if (e.target.closest(".segtabs [data-seg]")) requestAnimationFrame(() => gals.forEach((g) => { g.settle(); g.fit(); }));
  });
})();

/* Glitz boards live in their own sections (Dec 11, Tucker: "please again
   remove this area" — the .flow-entries pill row under the switcher is
   gone). Each board renders inline inside its own section's view, a mini
   world in its world: the Sellz board (G19) in the Sellz pane and the
   Giftz board (G18) in the Giftz pane. Same routes, same data, same
   DemoFlows inline plumbing as every other world — only the render
   target moved. The boards are permanent residents of their panes: if a
   board's own close path ever fires, it simply reopens in place.
   The Glitz Board (G16, My Boardz) is NOT mounted here any more: it sat
   at the foot of the Artitz pane until Tucker removed the whole
   under-gallery stack from Glitz (Dec 11, later). My Boardz is personal,
   not Artitz's — it lives in the Mizzed world and opens from the You
   pane, and the G16 route itself is untouched. */
(() => {
  "use strict";
  const api = window.DemoFlows;
  const world = document.querySelector('.world[data-world="glitz"]');
  if (!api || !world || typeof api.openInline !== "function") return;
  const boards = [
    ["sellz", "G19"],
    ["giftz", "G18"],
  ];
  for (const [sec, id] of boards) {
    const pane = world.querySelector('[data-seg-pane="' + sec + '"]');
    if (!pane || pane.querySelector(":scope > .flow-inline")) continue;
    const host = document.createElement("div");
    host.className = "flow-inline";
    host.hidden = true;
    host.dataset.glitzBoard = id;
    pane.appendChild(host);
    const open = () => api.openInline(id, {}, host, open);
    open();
  }
})();
