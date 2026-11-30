// The private snapshot is optional. A clean checkout can serve the published
// records without fabricating accounts, attendance records, or private data.
import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

export const eventFields = "id title description venue_name address neighborhood lat lng date_start date_end day_of_week age_requirement event_types admission is_public is_house_party is_sex_positive nudity_ok ticket_url poster_image_url".split(" ");
export const placeFields = "id name type description address neighborhood website instagram image_url lat lng hours phone".split(" ");
export const housingFields = "id type name headline body photo_urls areas tags budget move_timeline living_style open_to_haus rent rent_note deposit move_in room_note beds baths parking outdoor culture access flavor seeking is_full goals source_url source_domain badges lat lng created_at".split(" ");
export const marketFields = "id title description category condition price_cents negotiable neighborhood pickup_preference photo_urls expires_at created_at".split(" ");
export const publicEvent = "status='LIVE' AND is_public=1 AND coalesce(is_private,0)=0";

export function openSnapshot(directory) {
  const file = process.env.ZAYLIST_SNAPSHOT_DB || path.join(directory, "snapshot.db");
  if (process.env.ZAYLIST_SNAPSHOT_DB || fs.existsSync(file)) {
    return { db: new Database(file, { readonly: true, fileMustExist: true }), source: "sqlite-snapshot",
      attendance: "(SELECT COUNT(*) FROM attendances a WHERE a.event_id=e.id AND a.is_active=1)" };
  }
  const db = new Database(":memory:");
  const sources = [
    ["events", "events", [...eventFields, "status", "is_private", "going"]],
    ["businesses", "businesses", [...placeFields, "active"]],
    ["housing", "housing_posts", [...housingFields, "status", "gone", "hidden"]],
    ["sellz", "sellz_posts", [...marketFields, "status"]],
    ["gigs", "gig_posts", "id type title name role description pay compensation location gig_date gig_time status created_at".split(" ")]
  ];
  const numbers = new Set("id active is_public is_private is_house_party is_sex_positive nudity_ok going gone hidden lat lng rent price_cents".split(" "));
  db.transaction(() => {
    for (const [name, table, fields] of sources) {
      const rows = JSON.parse(fs.readFileSync(path.join(directory, "../preview-data", name + ".json"), "utf8"));
      db.exec("CREATE TABLE " + table + " (" + fields.map(f => f + (f === "id" ? " INTEGER PRIMARY KEY" : numbers.has(f) ? " NUMERIC" : " TEXT")).join(",") + ")");
      const write = db.prepare("INSERT INTO " + table + " VALUES (" + fields.map(() => "?").join(",") + ")");
      for (const row of rows) write.run(...fields.map(f => row[f] ?? null));
    }
    db.exec("CREATE TABLE missed_connections(id INTEGER PRIMARY KEY, status TEXT, created_at TEXT, title TEXT, body TEXT, venue_hint TEXT, day_of_week TEXT)");
  })();
  db.pragma("query_only = ON");
  return { db, source: "published-records", attendance: "e.going" };
}
