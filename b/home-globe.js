/* ============================================================================
   THE HOMEPAGE GLOBE · Hub's backdrop (Tucker, Dec 11, 2026)

   Behind the Hub the drawer no longer floats over the map: it floats over
   the Zaylist homepage — the globe, the worldmark, "Not your daddies
   Craigslist" under it, and the counter bar (markup in index.html, styles
   in home-stage.css). This module is the globe itself plus the strip's
   count-up and the strip's seat.

   PORTED BY COPY/PASTE from production — never rebuilt:
   src/components/ui/portland-metro-globe.tsx (the sphere: METRO bounds,
   tile math, equatorialLatitude, warp, sphere, placePoint, the texture
   sampling pass, the batched dot pass, bright roads, the glitter pass,
   the Portland marker and the Willamette label, the radius formula and
   the elapsed/42000 yaw) and the texture it samples,
   client/public/home-globe/portland-city-beam-density.png, copied
   byte-for-byte into ./home-globe/. The wordmark is production's own
   /brand/family/zaylist-primary.svg, already in this repo at
   ./about-redesign/zaylist-primary.svg (md5-identical). The tagline is
   production's exact line (HomeStage IDENTITY_LINES) and the counter
   labels are HomeStatStrip's, word for word.

   Adaptations, and only these: React refs/effects become a plain module;
   the hero's header/footer insets become this backdrop's own box (the
   counter strip is measured out of the globe's area, the way HomeFlight
   measures it on the homepage); the globe runs only while the Hub is the
   current world (production's `active` prop, here body.on-hub). The
   hero's interactive layers — hologram tiles, ponies vines, pointer
   hover glow and the beams they feed — are NOT ported: they are the
   homepage hero's foreground furniture, and this globe is a backdrop
   behind a drawer. The sphere, its dots, roads, glitter and labels are
   the production render.

   Counter values are the homepage's own live numbers at port time
   (GET zaylist.com/api/home/stats, Dec 11, 2026: 142 / 161 / 65 — the
   demo cannot call that API cross-origin, and its own catalogue agrees
   on places: 161 active businesses). Like production, only the EVENTZ
   value counts up (1400ms); the other two simply stand.
   ============================================================================ */
(() => {
  "use strict";
  const stage = document.getElementById("homeStage");
  const canvas = document.getElementById("hsGlobe");
  if (!stage || !canvas) return;
  const context = canvas.getContext("2d");
  if (!context) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- production constants, verbatim (portland-metro-globe.tsx) ---- */
  const COLORS = ["#00ffff", "#FF1FA0", "#D4FF00", "#FF7B00", "#ab75ff"];
  const METRO = { west: -122.704, east: -122.555, north: 45.588, south: 45.475 };
  const tileX = (lon) => (lon + 180) / 360 * 1024;
  const tileY = (lat) => (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 * 1024;
  const CENTER = [(tileX(METRO.west) + tileX(METRO.east)) / 2, (tileY(METRO.north) + tileY(METRO.south)) / 2];
  const SPAN = [(tileX(METRO.east) - tileX(METRO.west)) / 2, (tileY(METRO.south) - tileY(METRO.north)) / 2];
  const START_LOCATION = { lat: 45.5121, lon: -122.65365 };
  const EQUATOR_V = (CENTER[1] - tileY(START_LOCATION.lat)) / SPAN[1];
  function equatorialLatitude(value, inverse = false) {
    if (inverse) {
      let low = -1, high = 1;
      for (let i = 0; i < 28; i++) {
        const mid = (low + high) / 2;
        if (equatorialLatitude(mid) < value) low = mid; else high = mid;
      }
      return (low + high) / 2;
    }
    const t = (value - EQUATOR_V) / (value >= EQUATOR_V ? 1 - EQUATOR_V : 1 + EQUATOR_V);
    return .28 * t + .72 * t * t * t;
  }
  const PLACES = [{ name: "Portland", lat: 45.523, lon: -122.676 }];
  function warp(value, center, strength, inverse = false) {
    const low = Math.atan((-1 - center) * strength), high = Math.atan((1 - center) * strength);
    return inverse ? Math.tan(low + (value + 1) * .5 * (high - low)) / strength + center
      : (Math.atan((value - center) * strength) - low) / (high - low) * 2 - 1;
  }
  function sphere(u, v, tone = 0) {
    const longitude = warp(u, -.15, 5) * Math.PI, latitude = equatorialLatitude(v) * Math.PI / 2;
    return { x: Math.sin(longitude) * Math.cos(latitude), y: Math.sin(latitude), z: Math.cos(longitude) * Math.cos(latitude), tone };
  }
  function placePoint(place) {
    const x = (place.lon + 180) / 360 * 1024;
    const y = (1 - Math.asinh(Math.tan(place.lat * Math.PI / 180)) / Math.PI) / 2 * 1024;
    return sphere((x - CENTER[0]) / SPAN[0], (CENTER[1] - y) / SPAN[1]);
  }
  const RIVERS = [{ name: "Willamette River", lat: 45.552, lon: -122.688 }];
  const INITIAL_YAW = -warp((tileX(START_LOCATION.lon) - CENTER[0]) / SPAN[0], -.15, 5) * Math.PI + .27;
  const MARKERS = PLACES.map(place => ({ ...place, point: placePoint(place) }));

  /* ---- the render (production draw(), sphere passes) ---- */
  let width = 0, height = 0, points = [], elapsed = 0, frame = 0, previous = 0, active = false;

  function draw() {
    if (!width || !height) return;
    const mobile = width < 600;
    const availableHeight = Math.max(1, height);
    const radius = mobile ? Math.min(width * .54, availableHeight * .52)
      : Math.min(width * .48, height * .43) * .7 * 1.15;
    const cx = width / 2, cy = availableHeight / 2;
    const yaw = INITIAL_YAW + (still ? 0 : elapsed / 42000);
    const yawCos = Math.cos(yaw), yawSin = Math.sin(yaw);
    const project = (p, elevation = 1) => {
      const x = p.x * yawCos + p.z * yawSin;
      const z = p.z * yawCos - p.x * yawSin;
      return { x: cx + x * radius * elevation, y: cy - p.y * radius * elevation, z };
    };
    context.clearRect(0, 0, width, height);
    // Black negative space between the populated areas and waterways.
    context.fillStyle = '#000';
    context.beginPath(); context.arc(cx, cy, radius, 0, Math.PI * 2); context.fill();
    // Batch dot paths by depth and land class instead of issuing 15k fills.
    const brightRoads = new Path2D();
    const batches = Array.from({ length: 12 }, () => new Path2D());
    for (const p of points) {
      const q = project(p);
      if (q.z <= 0) continue;
      const depth = Math.min(3, Math.floor(q.z * 4));
      const size = Math.max(.35, radius / 195 * Math.sqrt(q.z));
      const path = p.brightRoad ? brightRoads : batches[p.tone * 4 + depth];
      path.moveTo(q.x + size, q.y); path.arc(q.x, q.y, size, 0, Math.PI * 2);
    }
    batches.forEach((path, index) => {
      const tone = Math.floor(index / 4), depth = index % 4;
      context.fillStyle = `rgba(${["235,246,255", "153,255,199", "0,220,255"][tone]},${[.8, .7, .92][tone] * (.2 + depth * .26)})`;
      context.fill(path);
    });
    context.save();
    context.fillStyle = 'rgba(255,255,255,.92)';
    context.shadowColor = 'rgba(255,255,255,.01)'; context.shadowBlur = 1;
    context.fill(brightRoads); context.restore();
    // Fixed surface anchors; each light has its own clock, like the map glitter.
    for (let i = 0; i < points.length; i += 37) {
      const point = points[i], p = project(point, 1.003);
      if (p.z <= .05 || point.tone === 2) continue;
      const pulse = still ? .35 : Math.pow(Math.max(0, Math.sin(elapsed / (550 + i % 700) + i * 1.73)), 8);
      if (pulse < .08) continue;
      const size = (.7 + pulse * 2.6) * p.z;
      context.globalAlpha = pulse * p.z;
      context.fillStyle = i % 3 === 0 ? COLORS[i % COLORS.length] : '#fff';
      context.fillRect(p.x - size, p.y - .5, size * 2, 1);
      context.fillRect(p.x - .5, p.y - size, 1, size * 2);
    }
    context.globalAlpha = 1;
    context.font = `${Math.max(9, Math.min(12, radius / 25))}px monospace`;
    context.textAlign = 'center';
    for (const marker of MARKERS) {
      const p = project(marker.point, 1.012);
      if (p.z < .12) continue;
      context.fillStyle = '#edfaff';
      context.beginPath(); context.moveTo(p.x, p.y - 7); context.lineTo(p.x - 4, p.y + 1); context.lineTo(p.x + 4, p.y + 1); context.closePath(); context.fill();
      const tw = context.measureText(marker.name).width;
      context.fillStyle = 'rgba(0,0,0,.78)'; context.fillRect(p.x - tw / 2 - 5, p.y + 7, tw + 10, 17);
      context.fillStyle = '#edfaff'; context.fillText(marker.name, p.x, p.y + 19);
    }
    context.font = `italic ${width < 600 ? 9 : 12}px monospace`;
    for (const river of RIVERS) {
      const p = project(placePoint(river), 1.006);
      if (p.z < .25) continue;
      context.fillStyle = '#8feeff';
      context.shadowColor = '#000'; context.shadowBlur = 4;
      context.fillText(river.name, p.x, p.y);
    }
    context.shadowBlur = 0;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = rect.width; height = rect.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function animate(now) {
    if (!active) { frame = 0; previous = 0; return; }
    if (document.hidden) { previous = 0; frame = requestAnimationFrame(animate); return; }
    if (now - previous >= 16) {
      // Keep rotation tied to real visible time, even when a device drops frames.
      if (previous) elapsed += now - previous;
      previous = now;
      if (!still) draw();
    }
    frame = requestAnimationFrame(animate);
  }

  function syncActive() {
    const next = document.body.classList.contains("on-hub");
    if (next === active) return;
    active = next;
    if (active) { resize(); if (!frame) frame = requestAnimationFrame(animate); countUp(); }
  }

  /* The seat's ground truth: whenever the drawer comes to REST at the
     peek/hidden stop, the sheet's own top edge IS the peek line — read it
     directly instead of re-measuring chrome heights, whose transient
     states (condense, the centre sequence) read a few px tall or short.
     The boot/resize measures above hold until the first rest lands. */
  let lastSheetTop = -1, restPolls = 0;
  setInterval(() => {
    if (!active || !window.__stageName) return;
    const stageName = window.__stageName();
    if (stageName !== "peek" && stageName !== "hidden") { lastSheetTop = -1; restPolls = 0; return; }
    const sheet = document.getElementById("sheet");
    const app = document.getElementById("app");
    if (!sheet || !app) return;
    const top = Math.round(sheet.getBoundingClientRect().top);
    if (top === lastSheetTop) restPolls++; else { lastSheetTop = top; restPolls = 0; }
    if (restPolls >= 2) {
      const occ = app.clientHeight - top;
      if (occ > 0 && Math.abs(occ - parseFloat(stage.style.getPropertyValue("--hs-occ")) || 0) >= 1)
        stage.style.setProperty("--hs-occ", occ + "px");
    }
  }, 400);

  /* ---- texture sampling, verbatim (production texture.onload) ---- */
  const texture = new Image();
  texture.onload = () => {
    const sample = document.createElement('canvas'); sample.width = sample.height = 1024;
    const ctx = sample.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    ctx.drawImage(texture, 0, 0);
    const data = ctx.getImageData(0, 0, 1024, 1024).data;
    points = [];
    for (let row = -88; row <= 88; row++) {
      const latitude = row / 90;
      const v = equatorialLatitude(latitude, true);
      const columns = Math.max(8, Math.round(280 * Math.cos(latitude * Math.PI / 2)));
      for (let col = 0; col <= columns; col++) {
        const u = warp(col / columns * 2 - 1, -.15, 5, true);
        const px = Math.max(0, Math.min(1023, Math.round((u + 1) * .5 * 1023)));
        const py = Math.max(0, Math.min(1023, Math.round((1 - v) * .5 * 1023)));
        const pixel = (py * 1024 + px) * 4;
        const builtUp = data[pixel] > 180;
        const river = data[pixel] < 100 && data[pixel + 1] > 160 && data[pixel + 2] > 160;
        // No uniform sphere grid: dots exist only on mapped urban land or water.
        if (builtUp || river) points.push({
          ...sphere(u, v, river ? 2 : 0),
          // Magenta mask pixels encode highways, Hawthorne and Powell corridors.
          beamExcluded: builtUp && data[pixel + 1] < 100, brightRoad: builtUp && data[pixel + 1] < 100 && data[pixel + 2] < 100
        });
      }
    }
    draw();
  };
  texture.src = "./home-globe/portland-city-beam-density.png";

  /* ---- the counter strip's seat: it rests at the drawer's peek line,
     measured the way heights() measures it (appH - chrome - lip is the
     peek top, so chrome + lip is the occlusion from the bottom). ---- */
  function measureSeat() {
    const chrome = document.getElementById("chrome");
    const handle = document.getElementById("handle");
    const occ = (chrome ? chrome.offsetHeight : 0) + (handle ? handle.offsetHeight : 0);
    if (occ > 0) stage.style.setProperty("--hs-occ", occ + "px");
    const strip = stage.querySelector(".home-stat-strip");
    if (strip && strip.offsetHeight > 0) stage.style.setProperty("--hs-strip", strip.offsetHeight + "px");
  }

  /* ---- count-up: production replays the EVENTZ value 0 -> value on
     mount (CountUpValue, 1400ms in HomeStatStrip); still motion stands. ---- */
  let counted = false;
  function countUp() {
    if (counted) return;
    counted = true;
    const el = document.getElementById("hsEvents");
    if (!el) return;
    const target = 142;
    if (still) { el.textContent = String(target); return; }
    const t0 = performance.now();
    (function step(now) {
      const t = Math.min(1, (now - t0) / 1400);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) requestAnimationFrame(step);
    })(t0);
  }

  new ResizeObserver(() => { if (active) resize(); }).observe(canvas);
  new MutationObserver(syncActive).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("visibilitychange", () => { previous = 0; });
  window.addEventListener("resize", measureSeat);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measureSeat(); if (active) resize(); });
  measureSeat();
  syncActive();
})();
