import {readFileSync} from "node:fs";

// Production and the older exported database assign different IDs to some of
// the same places. Keep each source's ID alongside the persistent sandbox ID.
const published = JSON.parse(readFileSync(new URL("../preview-data/businesses.json", import.meta.url), "utf8"));
const normalize = name => String(name || "").toLowerCase().normalize("NFKD")
  .replace(/[\u0300-\u036f]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
const identityByName = new Map(published.map(row => [normalize(row.name), row]));

export function publishedDirectoryIdentity(place) {
  if (place.id <= 0) return null;
  const row = identityByName.get(normalize(place.name));
  return row && Number.isSafeInteger(row.production_id) ? row : null;
}
