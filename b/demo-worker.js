/* Only the published static edition may enter this cache. Member records live in the demo browser. */
const edition = "zaylist-demo-b-20261217-swipe-mapfix1"; /* DRAFT: bump on every fix batch, and bump the register() query in home-app.js with it */
const shell = new URL("./", self.location.href).href;
const files = [
  "./",
  "./app.webmanifest",
  "./whats-new.js",
  "./whats-new.css",
  "./share/art.js",
  "./share/share.js",
  "./share/share.css",
  "./share/catalog.json",
  "./share/codes.json",
  "../brand/sections/needz.svg",
  "./forecast.js",
  "./drawer-motion.js",
  "./flyer-fabric.js",
  "./glitz-market.css",
  "./world-details.js",
  "./world-browse.js",
  "./world-details.css",
  "./card-hearts.css",
  "./treatments.css",
  "./hub-bento.css",
  "./houz-looking.css",
  "./eventz-redesign.css",
  "./lip-layout.css",
  "./zaydark-flow.css",
  "./placez-redesign.css",
  "./enhance.css",
  "./enhance.js",
  "./outzide-explore.js",
  "./hike-please.js",
  "./afterz-tabs.js",
  "./enhance-worlds-a.css",
  "./enhance-worlds-b.css",
  "./enhance-overlays.css",
  "./eventz-tickets.css",
  "./enhance-outzide.css",
  "./enhance-afterz.css",
  "./home-stage.css",
  "./gel.css",
  "./world-tabs.css",
  "./afterz-invite.js",
  "./eventz-tickets.js",
  "./home-globe.js",
  "./vendor/gsap.min.js",
  "./vendor/Flip.min.js",
  "./treatments.js",
  "./gift-requests.js",
  "./react19.js",
  "../b-src/profile.css",
  "./outing-fields.css",
  "./glitz-market.js",
  "./hub-bento.js",
  "./world-gel.js",
  "./lip-layout.js",
  "./inbox-next.js",
  "./afterz-next.js",
  "./ridez-next.js",
  "./gigz-next.js",
  "./dark-next.js",
  "./continuity.css",
  "./inbox-next.css",
  "./afterz-next.css",
  "./ridez-next.css",
  "./gigz-next.css",
  "./dark-next.css",
  "./afterz-night.webp",
  "./gigz-dj.webp",
  "./gigz-artist.webp",
  "./gigz-stage.webp",
  "./gigz-camera.webp",
  "./dark-1.webp",
  "./dark-2.webp",
  "./dark-3.webp",
  "./dark-4.webp",
  "./afterz-invite/",
  "./eventz-redesign.js",
  "./placez-redesign.js",
  "./gel.js",
  "./map-engine/v1.0.40-80a3886/map.css",
  "./map-engine/v1.0.40-80a3886/scene.html",
  "./map-engine/v1.0.40-80a3886/map.js",
  "./map-engine/v1.0.40-80a3886/maplibre-worker-6.16.0.js",
  "./map-engine/v1.0.40-80a3886/chunks/afterz-facades-DWE1X-wo.js",
  "./map-engine/v1.0.40-80a3886/chunks/afterz-buildings-zDaFYv2t.js",
  "./map-engine/v1.0.40-80a3886/chunks/maplibre-gl-Dg0u7JJc.js",
  "./home-globe/portland-city-beam-density.png",
  "./about-redesign/zaylist-primary.svg",
  "./drawer-flows.js",
  "./drawer-flows.css",
  "./home-app.js",
  "./offline-drafts.js",
  "./drawer-entries.js",
  "./member-events.js",
  "./member-events.css",
  "./community-flows.js",
  "./community-flows.css",
  "./hauz-photo-pass.js",
  "./hauz-photo-pass.css",
  "./glitz-photo-pass.js",
  "./glitz-photo-pass.css",
  "./glitz-photos/demo-items-atlas.png",
  "../hausing/demo/room-forming.jpg",
  "../hausing/demo/room-offering.jpg",
  "../hausing/demo/unit-managed.jpg",
  "../sellz/demo/leather-harness.webp",
  "../sellz/demo/walnut-stools.webp",
  "../sellz/demo/queer-zines.webp",
  "./mobility-ops.js",
  "./map-engine.js",
  "./map-event-time.js",
  "../maps/portland-streets.webp",
  "./mobility-ops.css",
  "./outings.js",
  "./outings.css",
  "./outing-card.js",
  "./outing-views.js",
  "./afterz-demo.js",
  "./world-landings.css",
  "./world-activity.js",
  "../fonts/barlow-latin-400-normal.woff2",
  "../fonts/barlow-latin-600-normal.woff2",
  "../fonts/barlow-condensed-latin-800-normal.woff2",
  "../fonts/barlow-condensed-latin-900-normal.woff2",
  "../fonts/jetbrains-mono-latin-500-normal.woff2",
  "../icons/icon-192.png",
  "../icons/icon-512.png",
  "../data/events.json",
  "../data/businesses.json",
  "../data/needz.json",
  "../needz-embed/needz.js",
  "../needz-embed/directory.css",
  "../needz-embed/directory.js",
  "../data/destinations.json",
  "../data/destination-details.json",
  "../data/gigs.json",
  "../data/sellz.json",
  "../data/housing.json",
  "../data/mizzed.json",
].map((path) => new URL(path, shell).href);
const published = new Set(files);
// Only checked-in public artwork is cached on demand. Never cache API calls,
// arbitrary same-origin URLs, external tiles or member data.
const artwork = [
  "./map-engine/", "./glitz-photos/items/", "./landing-art/", "./directory-logos/", "./outzide-art/",
  "./home-globe/", "./about-redesign/", "../outzide-art/", "../avatars/",
  "../directory-logos/", "../placez-photos/", "../board-posters/", "../img/",
].map((path) => new URL(path, shell).href);
self.addEventListener("install", (e) =>
  e.waitUntil(
    (async () => {
      const cache = await caches.open(edition);
      /* DRAFT FIX (Dec 16 investigation, NOT shipped): cache.addAll is
         all-or-nothing — one 404 in a ~150-file list rejects the whole
         install, the new worker never activates, and the phone keeps
         serving the previous edition forever with no visible error.
         Cache per file instead; a missing asset must not veto the
         edition. The shell itself is still required. */
      const results = await Promise.allSettled(
        files.map((url) => cache.add(new Request(url, { cache: "reload" }))),
      );
      const shellResult = results[0];
      if (shellResult.status === "rejected") throw shellResult.reason;
      // Activate a complete edition for the next navigation. The current
      // document stays mounted, so active gestures and drafts are preserved.
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener("message", (e) => {
  if (e.data === "activate") self.skipWaiting();
});
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.startsWith("zaylist-demo-b-") && name !== edition)
          await caches.delete(name);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  u.search = "";
  u.hash = "";
  const key =
    e.request.mode === "navigate" &&
    [shell, shell + "index.html"].includes(u.href)
      ? shell
      : u.href;
  if (!published.has(key) && !artwork.some((prefix) => key.startsWith(prefix))) return;
  e.respondWith(
    caches.open(edition).then(async (cache) => {
      const saved = await cache.match(key);
      // Online navigations must discover current markup (including newly added
      // scripts). Keep the saved public shell for offline visits and failed loads.
      if (key === shell && e.request.mode === "navigate") {
        try {
          const response = await fetch(e.request, { cache: "no-store" });
          if (response.ok && response.type !== "opaque") {
            e.waitUntil(cache.put(key, response.clone()).catch(() => {}));
            return response;
          }
          if (saved) return saved;
          return response;
        } catch (error) {
          if (saved) return saved;
          throw error;
        }
      }
      if (saved) return saved;
      const response = await fetch(e.request);
      if (response.ok && response.type !== "opaque") {
        // Extend the response lifetime so closing the tab cannot interrupt
        // saving artwork that the member has already opened.
        e.waitUntil(cache.put(key, response.clone()).catch(() => {}));
      }
      return response;
    }).catch(() => Response.error()),
  );
});
