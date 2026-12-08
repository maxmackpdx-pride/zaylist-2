/* Only the published static edition may enter this cache. Member records live in the demo browser. */
const edition = "zaylist-demo-b-20261208-photos-1";
const shell = new URL("./", self.location.href).href;
const files = [
  "./",
  "./app.webmanifest",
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
  "./mobility-ops.css",
  "./outings.js",
  "./outings.css",
  "./outing-card.js",
  "./outing-views.js",
  "./afterz-demo.js",
  "./world-landings.css",
  "./world-activity.js",
  "../fonts/barlow-latin-400-normal.woff2",
  "../fonts/barlow-condensed-latin-800-normal.woff2",
  "../icons/icon-192.png",
  "../icons/icon-512.png",
  "../data/events.json",
  "../data/businesses.json",
  "../data/needz.json",
  "../data/destinations.json",
  "../data/destination-details.json",
  "../data/gigs.json",
  "../data/sellz.json",
  "../data/housing.json",
  "../data/mizzed.json",
].map((path) => new URL(path, shell).href);
const published = new Set(files);
self.addEventListener("install", (e) =>
  e.waitUntil(caches.open(edition).then((cache) => cache.addAll(files))),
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
  if (!published.has(key)) return;
  e.respondWith(
    fetch(e.request)
      .then((response) => {
        if (!response.ok) throw Error("Edition temporarily unavailable");
        return response;
      })
      .catch(() =>
        caches
          .open(edition)
          .then((cache) => cache.match(key))
          .then((hit) => hit || Response.error()),
      ),
  );
});
