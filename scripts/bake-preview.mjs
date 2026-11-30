// Bake the sandbox server's API responses into static JSON for the
// GitHub Pages PREVIEW export. Hits the locally running server so the baked
// data is exactly what the app already consumes — same shapes, same state.
// Output: preview-data/*.json (copied into preview-dist/data by
// scripts/build-preview.mjs). The server is never written to; these are
// all GETs against its read endpoints plus the sandbox state seed.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
const outDir = path.join(root, "preview-data");
const BASE = process.env.BAKE_BASE || "http://127.0.0.1:4173";

async function get(url) {
  const r = await fetch(`${BASE}${url}`);
  if (!r.ok) throw new Error(`${url} -> ${r.status}`);
  return r.json();
}

fs.mkdirSync(outDir, { recursive: true });
const write = (name, data) => {
  fs.writeFileSync(path.join(outDir, name), JSON.stringify(data));
  console.log(`baked ${name} (${(JSON.stringify(data).length / 1024).toFixed(1)} KB)`);
};

const health = await get("/api/health");
if (!health.ok) throw new Error("server health check failed");

write("events.json", await get("/api/events?limit=200"));
write("businesses.json", await get("/api/businesses"));
write("gigs.json", await get("/api/gigs"));
write("housing.json", await get("/api/housing"));
write("sellz.json", await get("/api/sellz"));

const destinations = await get("/api/destinations");
write("destinations.json", destinations);

// Per-destination detail (facts, conditions, rating, counters, waypoints,
// hearted/checkedIn/buddyMarked as of bake time) for every directory entry.
const details = {};
for (const card of destinations.directory) {
  details[card.id] = await get(`/api/destination/${encodeURIComponent(card.id)}`);
}
write("destination-details.json", details);

write("mizzed.json", await get("/api/mizzed"));

const board = {};
for (const world of ["placez", "scenez", "outzide", "afterz", "ridez", "houz", "zaydark"]) {
  board[world] = await get(`/api/board/${world}`);
}
write("board.json", board);

// Seed for the preview localStorage store: the sandbox state at bake time.
write("state.json", await get("/api/sandbox/state"));

// You system seeds: profile, settings, and the /me rollup, so the static
// preview's You surfaces start from the same data as the live sandbox.
write("profile.json", await get("/api/sandbox/profile"));
write("settings.json", await get("/api/sandbox/settings"));
write("me.json", await get("/api/sandbox/me"));

console.log(`bake complete -> ${outDir}`);
