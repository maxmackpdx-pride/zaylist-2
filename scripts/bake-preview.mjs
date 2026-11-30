// Refresh only read-only catalogue records. Member records never enter this export.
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
if (!health.ok || !health.sandbox) throw new Error("Expected the 2.0 sandbox catalogue.");

const snapshotRows = async (url) => (await get(url)).filter(row => Number.isSafeInteger(row.id) && row.id > 0);
// The sandbox endpoints select published catalogue records. Carry their visibility
// fields into the seed so a fresh read-only database can apply the same filters.
const [events, businesses, gigs, housing, sellz] = await Promise.all([
  snapshotRows("/api/events?limit=200"), snapshotRows("/api/businesses?source=snapshot"),
  snapshotRows("/api/gigs"), snapshotRows("/api/housing"), snapshotRows("/api/sellz"),
]);
write("events.json", events.map(row => ({...row, status:"LIVE", is_private:0})));
write("businesses.json", businesses.map(row => ({...row, active:1})));
write("gigs.json", gigs);
write("housing.json", housing.map(row => ({...row, status:"ACTIVE", hidden:0, gone:0})));
write("sellz.json", sellz.map(row => ({...row, status:"ACTIVE"})));

// Personal state, community activity and profiles never enter a public export.
// Destination sample fixtures are maintained separately from the running store.
console.log(`Public catalogue updated in ${outDir}`);
