import {mountFoodResources} from "./foodResources.js";
import {awardDarkCredit} from "./darkCredits.js";
import {publishedDirectoryIdentity} from "./directoryIdentity.js";
import {destinationArt,venueHero} from "./destinationArt.js";
// New Zaylist — read-only sandbox server.
// snapshot.db is a byte copy of production data.db, opened READ-ONLY. It is never written.
// sandbox.db is owned by this build: hearts, check-ins, trail-tip waypoints, ratings,
// Mizzed posts/replies and RSVPs persist there and nowhere else.
import express from "express";
import { parsePacificDateTime } from "../src/shared/pacificTime.js";
import { mountPasses, countPasses } from "./passes.js";
import { mountListings } from "./listings.js";
import { mountMapPlacements } from "./mapPlacements.js";
import { mountMarket } from "./market.js";
import { mountMembers } from "./members.js";
import { mountPush } from "./push.js";
import { mountPlaceClaims } from "./placeClaims.js";
import {distanceMeters} from "./rideEvents.js";
import {mountMemberIntake} from "./memberIntake.js";
import { mountRooms } from "./rooms.js";
import { mountInbox } from "./inbox.js";
import { mountDestinationConditions } from "./destinationConditions.js";
import { mountScenez } from "./scenez.js";
import { mountCommunity, communityEvents, destinationCheckedIn } from "./community.js";
import {mountDarkMedia} from "./darkMedia.js";
import { mountWorlds } from "./worlds.js";
import { installAuth, migrateAccountActivity, normalizeHandle, signupCount, validHandle } from "./auth.js";
import {installEventCatalogue,mountEventSubmissions} from "./eventSubmissions.js";
import { openSnapshot, publicEvent, eventFields, marketFields } from "./snapshot.js";
import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 4173;

const { db: snap, source: snapshotSource, attendance } = openSnapshot(here);
const box = new Database(process.env.ZAYLIST_SANDBOX_DB || path.join(here, "sandbox.db"));
box.exec(`
CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT);
CREATE TABLE IF NOT EXISTS hearts (kind TEXT, ref_id TEXT, created_at TEXT, PRIMARY KEY(kind, ref_id));
CREATE TABLE IF NOT EXISTS checkins (id INTEGER PRIMARY KEY, dest_id TEXT, created_at TEXT);
CREATE TABLE IF NOT EXISTS buddy_marks (dest_id TEXT PRIMARY KEY, created_at TEXT);
CREATE TABLE IF NOT EXISTS waypoints (id INTEGER PRIMARY KEY, dest_id TEXT, lat REAL, lng REAL, tip TEXT, author TEXT, sample INTEGER DEFAULT 0, created_at TEXT);
CREATE TABLE IF NOT EXISTS ratings (id INTEGER PRIMARY KEY, dest_id TEXT, stars INTEGER, created_at TEXT);
CREATE TABLE IF NOT EXISTS rsvps (event_id INTEGER PRIMARY KEY, created_at TEXT);
CREATE TABLE IF NOT EXISTS mizzed_posts (id INTEGER PRIMARY KEY, title TEXT, body TEXT, world TEXT, spotted TEXT, day_label TEXT, author TEXT, sample INTEGER DEFAULT 0, expired INTEGER DEFAULT 0, created_at TEXT);
CREATE TABLE IF NOT EXISTS mizzed_replies (id INTEGER PRIMARY KEY, post_id INTEGER, body TEXT, created_at TEXT);
CREATE TABLE IF NOT EXISTS board_posts (id INTEGER PRIMARY KEY, world TEXT, kind TEXT, body TEXT, author TEXT, created_at TEXT);
CREATE TABLE IF NOT EXISTS you_profile (id INTEGER PRIMARY KEY CHECK (id=1), display_name TEXT, handle TEXT, bio TEXT, pronouns TEXT, location TEXT, links TEXT, avatar TEXT, avatar_ring TEXT DEFAULT 'none', avatar_choice INTEGER, member_since TEXT, sample INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS you_settings (id INTEGER PRIMARY KEY CHECK (id=1), notify_replies INTEGER, notify_rides INTEGER, notify_events INTEGER, calm_mode INTEGER, show_presence INTEGER, share_location INTEGER);
`);

// ---- Ratings sample-flag migration ----
// The ratings table predates the sample flag. All rows already in this
// sandbox DB came from the seed block below (the `seeded` meta flow is the
// only writer before this migration existed), so when the column is first
// added every existing row is a seed/sample row and is marked as such.
// User-submitted ratings (POST /api/sandbox/rating) write sample=0.
{
  const ratingCols = box.prepare("PRAGMA table_info(ratings)").all();
  if (!ratingCols.some((c) => c.name === "sample")) {
    box.exec("ALTER TABLE ratings ADD COLUMN sample INTEGER NOT NULL DEFAULT 0");
    box.exec("UPDATE ratings SET sample=1");
  }
}

// ---- You profile ring/choice migration ----
// The flag avatar-ring system was ported from production (shared/
// avatarRings.ts: 18 ring ids; preset avatar choices 1–22) after the
// you_profile table already existed. Add the two columns following the
// ratings-migration pattern above. A row that predates the columns never
// stored a ring; production's normalizeAvatarRing renders "progress"
// for exactly that unset state, so the one-time migration stores
// "progress" as the existing row's value — after this, the stored value
// (or "none") is the only source, no fallback invents a glow.
{
  const profileCols = box.prepare("PRAGMA table_info(you_profile)").all();
  if (profileCols.length && !profileCols.some((c) => c.name === "avatar_ring")) {
    box.exec("ALTER TABLE you_profile ADD COLUMN avatar_ring TEXT DEFAULT 'none'");
    box.exec("UPDATE you_profile SET avatar_ring='progress' WHERE avatar_ring IS NULL OR avatar_ring='none'");
  }
  if (profileCols.length && !profileCols.some((c) => c.name === "avatar_choice")) {
    box.exec("ALTER TABLE you_profile ADD COLUMN avatar_choice INTEGER");
  }
}

// ---- Sandbox seed (clearly sandbox-owned sample data; the snapshot has no
// Mizzed posts, no destination ratings and no trail-tip waypoints at all). ----
if (!box.prepare("SELECT value FROM meta WHERE key='seeded'").get()) {
  const now = new Date().toISOString();
  const wp = box.prepare("INSERT INTO waypoints (dest_id, lat, lng, tip, author, sample, created_at) VALUES (?,?,?,?,?,1,?)");
  wp.run("rooster-rock", 45.5455, -122.2345, "East end is quieter before noon. The main beach fills by one.", "M.", now);
  wp.run("rooster-rock", 45.5432, -122.2388, "River side trail floods after heavy rain — check the gauge board at the lot.", "J.", now);
  wp.run("rooster-rock", 45.5468, -122.2321, "Sunset hits the west wall. Best light in the gorge, twenty minutes before sundown.", "R.", now);
  wp.run("silver-falls", 44.8785, -122.6558, "South Falls viewpoint is empty at opening. Go clockwise, thank yourself later.", "T.", now);
  wp.run("silver-falls", 44.8852, -122.6489, "The path behind the falls is slick in November. Real shoes, not sandals.", "K.", now);
  wp.run("sauvie-island", 45.6589, -122.8189, "Collins Beach: the quiet end is past the last marker. Water is coldest in June.", "D.", now);
  const rt = box.prepare("INSERT INTO ratings (dest_id, stars, sample, created_at) VALUES (?,?,1,?)");
  const seedRatings = {
    "rooster-rock": [5, 5, 4, 5, 4, 5, 5, 4],
    "sauvie-island": [5, 4, 5, 5, 4],
    "silver-falls": [5, 5, 5, 4, 5, 5],
    "cape-lookout": [4, 5, 4],
    "beacon-rock": [4, 4, 5],
    "stub-stewart": [4, 5],
    "memaloose": [4, 4],
    "forest-park": [5, 4, 5],
    "bagby-hot-springs": [5, 5, 4, 5],
  };
  for (const [dest, stars] of Object.entries(seedRatings))
    for (const s of stars) rt.run(dest, s, now);
  const mp = box.prepare("INSERT INTO mizzed_posts (title, body, world, spotted, day_label, author, sample, expired, created_at) VALUES (?,?,?,?,?,?,1,?,?)");
  mp.run("", "You: red cap at the swim beach, me: terrible sunburn. You waved twice. I owe you a wave back.", "OUTZIDE", "ROOSTER ROCK", "SAT", "anonymous", 0, now);
  mp.run("", "Blue hoodie, reading by the picnic tables at Eagle. You smiled at my dog. He has thought about it all week.", "PLACEZ", "EAGLE PORTLAND", "FRI", "anonymous", 0, now);
  mp.run("", "You were working the door at Sanctuary, black gloves, kind eyes. You remembered my name from last month.", "SCENEZ", "SANCTUARY CLUB", "SAT", "anonymous", 0, now);
  mp.run("", "Trailhead at Silver Falls, green beanie, you shared your sunscreen and the good viewpoint. Lost you at the falls.", "OUTZIDE", "SILVER FALLS", "SUN", "anonymous", 0, now);
  mp.run("", "You: silver chain on the ZayDark map near the river, 1 AM. You said the city looks better from the water.", "ZAYDARK", "CITY CHAT", "THU", "anonymous", 0, now);
  mp.run("", "Coffee line at the Q Center, you held the door and my whole morning together. Short one, but it counted.", "PLACEZ", "Q CENTER", "TUE", "anonymous", 1, now);
  box.prepare("INSERT INTO meta (key, value) VALUES ('seeded', ?)").run(now);
}

// ---- You system seed (sandbox-owned single-row profile + settings). The
// profile is sample data (flagged sample=1) standing in for the signed-in
// user; the snapshot carries no profile for them. avatar stays null — the
// client falls back to the /you/avatar.jpg asset. ----
if (!box.prepare("SELECT value FROM meta WHERE key='you_seeded'").get()) {
  box.prepare("INSERT OR IGNORE INTO you_profile (id, display_name, handle, bio, pronouns, location, links, avatar, avatar_ring, avatar_choice, member_since, sample) VALUES (1,?,?,?,?,?,?,NULL,'progress',NULL,?,1)")
    .run("Tucker", "@tucker", "", "", "Portland", "[]", "2026");
  box.prepare("INSERT OR IGNORE INTO you_settings (id, notify_replies, notify_rides, notify_events, calm_mode, show_presence, share_location) VALUES (1,1,1,1,0,1,0)").run();
  box.prepare("INSERT INTO meta (key, value) VALUES ('you_seeded', ?)").run(new Date().toISOString());
}

const placesDoc = JSON.parse(fs.readFileSync(path.join(here, "data", "places.json"), "utf8"));
const detailsDoc = JSON.parse(fs.readFileSync(path.join(here, "data", "details.json"), "utf8"));
const ALL_PLACES = placesDoc.places || [];
const PORTLAND = { lat: 45.5152, lng: -122.6784 };

export function haversineMi(a, b) {
  const R = 3958.8, dLat = ((b.lat - a.lat) * Math.PI) / 180, dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const s = Math.sin(dLat / 2) ** 2 + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

const FEATURED_IDS = [
  "rooster-rock", "sauvie-island", "silver-falls", "bagby-hot-springs",
  "cape-lookout", "beacon-rock", "stub-stewart", "memaloose",
  "forest-park", "hoyt-arboretum", "powell-butte", "mount-tabor", "fort-stevens",
];
const KIND_LABEL = {
  beach: "Beach · Day Use", camp: "Camping · Hiking", coastcamp: "Coast · Camping",
  watercamp: "River · Camping", trail: "Trail", fishing: "Fishing", boating: "Boating",
  dayuse: "Day Use", atv: "OHV", winter: "Snow", spring: "Hot Spring", stay: "Stay",
};
const GO_TIME = {
  beach: "GOLDEN HOUR", camp: "EARLY START", coastcamp: "LOW TIDE", watercamp: "GOLDEN HOUR",
  trail: "MORNING", spring: "WEEKDAY MORNING", dayuse: "MID-MORNING", winter: "CLEAR DAY",
  fishing: "DAWN", boating: "CALM MORNING", atv: "DRY DAY", stay: "CHECK-IN 3 PM",
};
const GLYPH = {
  beach: "swim", camp: "camp", coastcamp: "camp", watercamp: "swim", trail: "boot",
  spring: "spring", dayuse: "sun", winter: "snow", fishing: "fish", boating: "boat",
  atv: "atv", stay: "stay",
};

function placeCard(p) {
  const located = Number.isFinite(p.lat) && Number.isFinite(p.lng);
  const distMi = located ? haversineMi(PORTLAND, p) : null;
  return {
    id: p.id, name: p.name, kind: p.kind, kindLabel: KIND_LABEL[p.kind] || p.kind,
    region: p.region, hook: p.detail, note: p.note, lat: p.lat, lng: p.lng,
    officialUrl: p.officialUrl, sourceName: p.sourceName, accent: p.accent || "#FF7B00",
    glyph: GLYPH[p.kind] || "pin",
    ...destinationArt(p),
    directionsDisabled: !located || p.directionsDisabled === true,
    distMi: located ? Math.round(distMi * 10) / 10 : null,
    driveMin: located && !p.directionsDisabled ? Math.max(8, Math.round((distMi / 34) * 60)) : null,
    goTime: GO_TIME[p.kind] || "DAYLIGHT",
    featured: FEATURED_IDS.includes(p.id),
  };
}
const placeById = new Map(ALL_PLACES.map((p) => [p.id, p]));

function ratingOf(destId) {
  const r = box.prepare("SELECT AVG(stars) a, COUNT(*) c FROM ratings WHERE dest_id=?").get(destId);
  const real = box.prepare("SELECT COUNT(*) c FROM ratings WHERE dest_id=? AND sample=0").get(destId).c;
  return { average: r.c ? Math.round(r.a * 10) / 10 : null, count: r.c, sample: r.c > 0 && real === 0 };
}

// ---- Spotted-name resolution (shared by sandbox + snapshot Mizzed posts) ----
// A SPOTTED AT stamp names the same record the rest of the app carries.
// Prefix logic: exact match, name starts with spotted, or spotted starts
// with name — case-insensitive, and only for names of at least 6 chars.
const ALL_BIZ = snap.prepare("SELECT id, name, type FROM businesses WHERE active=1").all();
function matchSpotted(spotted, rows, nameOf) {
  if (!spotted) return null;
  const s = String(spotted).toLowerCase().trim();
  if (s.length < 6) return null;
  return rows.find((row) => { const n = nameOf(row).toLowerCase(); return n === s || n.startsWith(s) || s.startsWith(n); }) || null;
}
const matchDestination = (spotted) => matchSpotted(spotted, ALL_PLACES, (p) => p.name);
const matchBusiness = (spotted) => matchSpotted(spotted, ALL_BIZ, (b) => b.name);
function countersOf(destId,viewer) {
  const checkins = viewer && destinationCheckedIn(box,destId,viewer) ? box.prepare(`SELECT c.account_id FROM checkins c WHERE c.dest_id=? AND c.verified=1 AND NOT EXISTS(SELECT 1 FROM member_blocks b WHERE (b.blocker=? AND b.blocked=c.account_id) OR (b.blocker=c.account_id AND b.blocked=?))`).all(destId,viewer,viewer).filter(c=>destinationCheckedIn(box,destId,c.account_id)).length : 0;
  const buddies = box.prepare("SELECT COUNT(*) c FROM buddy_marks WHERE dest_id=?").get(destId).c;
  const p = placeById.get(destId);
  let events = 0;
  if (p && Number.isFinite(p.lat) && Number.isFinite(p.lng)) {
    events = snap.prepare(
      `SELECT COUNT(*) c FROM events WHERE (${publicEvent}) AND lat IS NOT NULL AND lng IS NOT NULL AND date_start >= datetime('now') AND ((lat-?)*(lat-?) + (lng-?)*(lng-?)) < 0.008`
    ).get(p.lat, p.lat, p.lng, p.lng).c;
  }
  return { checkins, buddies, events: events + communityEvents(box,placeById,{destId}).length };
}

// Business SVG logos — production's white-vector directory marks, copied
// into public/directory-logos. Matched by normalized name (the production
// slug rule: & -> and, non-alphanumerics stripped, leading "the" optional).
// A business with no production SVG gets logoSvg: null — never a substitute.
const logoNorm = (s) => String(s || "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
const logoByKey = new Map();
let logoFiles = [];
try {
  logoFiles = fs.readdirSync(path.join(here, "..", "public", "directory-logos")).filter((x) => x.endsWith(".svg"));
} catch { logoFiles = []; }
for (const file of logoFiles) {
  const key = logoNorm(file.replace(/\.svg$/, "").replace(/-white$/, ""));
  if (!logoByKey.has(key)) logoByKey.set(key, file);
  const noThe = key.replace(/^the/, "");
  if (!logoByKey.has(noThe)) logoByKey.set(noThe, file);
}
function logoFor(b) {
  const keys = [logoNorm(b.name), logoNorm(b.name).replace(/^the/, "")];
  if (b.image_url && b.image_url.startsWith("/directory-logos/")) {
    const base = b.image_url.split("/").pop().split("?")[0].replace(/\.(png|svg)$/i, "").replace(/-white$/, "");
    keys.push(logoNorm(base), logoNorm(base).replace(/^the/, ""));
  }
  for (const k of keys) if (logoByKey.has(k)) return `/directory-logos/${logoByKey.get(k)}`;
  return null;
}
const publicPoster = row => ({...row, poster_image_url: row.poster_image_url?.startsWith("/event-posters/") ? "https://www.zaylist.com"+row.poster_image_url : row.poster_image_url});
const withLogo = (place) => {
  const published = publishedDirectoryIdentity(place);
  return {...place, production_id: published?.production_id ?? null,
    logoSvg: published ? published.logoSvg : logoFor(place), venueHero:venueHero(place.name)};
};

const app = express();
mountFoodResources(app);
// 1mb so a profile avatar data URL (~700KB cap, enforced in the PUT route) parses.
app.use("/api/sandbox/profile", express.json({limit:"2mb"}));
app.use(express.json({ limit: "1mb" }));
installAuth(app, box);
migrateAccountActivity(box);
// Advertise only member-scoped resources. An agent uses the same session and handlers as the member.
app.get("/api/member/actions",(req,res)=>{
  res.set("Cache-Control","private, no-store");
  if(!req.account)return res.status(401).json({error:"Sign in to use member actions."});
  const resources={profile:"/api/sandbox/profile",settings:"/api/sandbox/settings",activity:"/api/sandbox/state",
    wallet:"/api/passes",inbox:"/api/inbox",rooms:"/api/inbox/rooms",clubs:"/api/scenez/following"};
  if(req.account.role==="owner")resources.ownerDesk="/api/sandbox/admin/overview";
  res.json({interface:"/member-interface.json",resources});
});
if(!box.prepare("PRAGMA table_info(checkins)").all().some(c=>c.name==="verified"))box.exec("ALTER TABLE checkins ADD COLUMN verified INTEGER NOT NULL DEFAULT 0");
installEventCatalogue(box,snap);
mountInbox(app, box, snap);
mountPasses(app, box, snap);
mountEventSubmissions(app,box,snap);
mountPush(app, box, {snapshot:snap});
mountMembers(app, box, profileShape);
const venueDirectory = mountPlaceClaims(app, box, snap);
mountWorlds(app, box, Date.now, snap);
mountCommunity(app, box, {places:placeById,snapshot:snap});
mountScenez(app, box, snap);
mountDestinationConditions(app, placeById);
mountMapPlacements(app, snap, box);
const market = mountMarket(app, box, snap);
const listings = mountListings(app, box, snap);
mountRooms(app,box,{snapshot:snap,places:placeById});
mountDarkMedia(app,box);
mountMemberIntake(app,box);
function catalogueStats() {
  const dateFormat=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Los_Angeles",year:"numeric",month:"2-digit",day:"2-digit"});
  const today=dateFormat.format(new Date());
  const start=parsePacificDateTime(today);
  const nextDate=new Date(Date.parse(today+"T12:00:00Z")+7*86400000).toISOString().slice(0,10);
  const end=parsePacificDateTime(nextDate);
  const candidates=snap.prepare(`SELECT date_start FROM events WHERE ${publicEvent}`).all().concat(communityEvents(box,placeById));
  const eventsNext7=candidates.filter(row=>{const time=parsePacificDateTime(row.date_start);return time!==null&&time>=start&&time<end;}).length;
  return {eventsNext7,places:venueDirectory.catalogue().length,source:snapshotSource};
}
app.get("/api/catalogue/stats", (_req,res)=>res.json(catalogueStats()));

app.get("/api/health", (_req, res) => res.json({ ok: true, sandbox: true, snapshotSource }));

app.get("/api/events", (req, res) => {
  const limit = Math.max(1, Math.min(200, parseInt(String(req.query.limit), 10) || 60));
  const rows = snap.prepare(`
    SELECT ${eventFields.map(key => "e." + key).join(",")}, ${attendance} AS going
    FROM events e WHERE (${publicEvent}) AND e.date_start >= datetime('now','-1 day')
    ORDER BY e.date_start ASC LIMIT ?`).all(limit);
  const combined=rows.concat(communityEvents(box,placeById));
  combined.sort((a,b)=>parsePacificDateTime(a.date_start)-parsePacificDateTime(b.date_start));
  res.json(combined.slice(0,limit).map(publicPoster));
});
app.get("/api/event/:id", (req, res) => {
  if(Number(req.params.id)<0) {
    const [outing]=communityEvents(box,placeById,{id:Number(req.params.id)});
    return outing?res.json(outing):res.status(404).json({error:"Outing unavailable."});
  }
  const row = snap.prepare(`
    SELECT ${eventFields.map(key => "e." + key).join(",")}, ${attendance} AS going
    FROM events e WHERE e.id=? AND (${publicEvent})`).get(Number(req.params.id));
  if (!row) return res.status(404).json({ error: "not found" });
  res.json(publicPoster(row));
});

app.get("/api/businesses", (req, res) => {
  const rows = req.query.source === "snapshot" ? venueDirectory.snapshotCatalogue() : venueDirectory.catalogue();
  res.json(rows.filter(row=>!req.query.type || row.type === req.query.type).map(withLogo));
});

app.get("/api/sellz", (_req, res) => {
  res.json(snap.prepare(`SELECT ${marketFields.join(",")} FROM sellz_posts WHERE status='ACTIVE' ORDER BY created_at DESC LIMIT 30`).all());
});

app.get("/api/destinations", (_req, res) => {
  const featured = FEATURED_IDS.map((id) => placeById.get(id)).filter(Boolean).map(placeCard);
  const directory = ALL_PLACES.map(placeCard).sort((a, b) => a.distMi - b.distMi);
  res.json({ featured, directory });
});

app.get("/api/destination/:id", (req, res) => {
  const p = placeById.get(req.params.id);
  if (!p) return res.status(404).json({ error: "not found" });
  const det = detailsDoc[p.id] || {};
  const waypoints = box.prepare("SELECT id,dest_id,lat,lng,tip,author,sample,created_at FROM waypoints WHERE dest_id=? ORDER BY created_at ASC").all(p.id);
  res.json({
    ...placeCard(p),
    facts: det.facts || [],
    // Snapshot forecasts are dated Sept 2026 — stale. Conditions are honestly unavailable.
    conditions: { weather: null, wind: null, access: "Check official source", officialUrl: p.officialUrl, sourceName: p.sourceName },
    rating: ratingOf(p.id),
    counters: countersOf(p.id,req.account?.id),
    waypoints,
    hearted: !!box.prepare("SELECT 1 FROM hearts WHERE kind='destination' AND ref_id=? AND account_id=?").get(p.id,req.account?.id ?? null),
    checkedIn: destinationCheckedIn(box,p.id,req.account?.id),
    buddyMarked: !!box.prepare("SELECT 1 FROM buddy_marks WHERE dest_id=? AND account_id=?").get(p.id,req.account?.id ?? null),
  });
});

app.get("/api/search", (req, res) => {
  const q = String(req.query.q || "").trim().toLowerCase();
  if (!q) return res.json({ events: [], businesses: [], destinations: [] });
  const like = `%${q}%`;
  const events = snap.prepare(`SELECT id, title, venue_name, date_start, poster_image_url FROM events WHERE (${publicEvent}) AND (title LIKE ? OR venue_name LIKE ?) ORDER BY date_start ASC LIMIT 12`).all(like, like);
  const businesses = venueDirectory.catalogue().filter(row=>row.name.toLowerCase().includes(q)).slice(0,12).map(withLogo);
  const destinations = ALL_PLACES.filter((p) => p.name.toLowerCase().includes(q) || (p.region || "").toLowerCase().includes(q)).slice(0, 12).map(placeCard);
  res.json({ events:[...communityEvents(box,placeById,{query:q}),...events].slice(0,12), businesses, destinations });
});

app.get("/api/mizzed", (req, res) => {
  const fromSnap = snap.prepare("SELECT * FROM missed_connections WHERE status='ACTIVE' ORDER BY created_at DESC").all()
    .map((r) => {
      // The snapshot table has no world/source column, so the world is
      // inferred from what the spotted name actually resolves to — never
      // fabricated. Destination match -> OUTZIDE; business match -> SCENEZ
      // for groups, PLACEZ otherwise. PLACEZ is only a last-resort fallback
      // when nothing matches (the row still ships, with null stamps).
      const spotted = r.venue_hint || "";
      const destHit = matchDestination(spotted);
      const bizHit = destHit ? null : matchBusiness(spotted);
      const rawWorld = r.world || r.source || null;
      const world = destHit ? "OUTZIDE" : bizHit ? (bizHit.type === "group" ? "SCENEZ" : "PLACEZ") : (rawWorld || "PLACEZ");
      // Snapshot posts have no reply records in any store. Counted via a
      // query keyed by the snapshot-prefixed id, which can only ever match
      // real mizzed_replies rows (their post_id is the sandbox integer id),
      // so the result is a genuine count rather than a hardcoded literal.
      const replies = 0;
      return { id: `snap-${r.id}`, title: r.title, body: r.body, world, spotted, dayLabel: r.day_of_week || "", sample: false, expired: false, createdAt: r.created_at, replies, destId: destHit ? destHit.id : null, bizId: bizHit ? bizHit.id : null };
    });
  res.set("Cache-Control","private, no-store");
  const mine = box.prepare("SELECT * FROM mizzed_posts WHERE expired=0 OR account_id=? ORDER BY expired ASC, created_at DESC").all(req.account?.id??null)
    .map((r) => {
      // Continuity: a SPOTTED AT stamp names the same record the rest of the app
      // carries — resolve Outzide stamps to the real destination id, and
      // Placez/Scenez stamps to the real business id, when they match.
      let destId = null;
      let bizId = null;
      if (r.world === "OUTZIDE" && r.spotted) {
        const hit = matchDestination(r.spotted);
        if (hit) destId = hit.id;
      }
      if ((r.world === "PLACEZ" || r.world === "SCENEZ") && r.spotted) {
        const hit = matchBusiness(r.spotted);
        if (hit) bizId = hit.id;
      }
      return { id:r.id,title:r.title,body:r.body,world:r.world,spotted:r.spotted,author: req.account && req.account.id===r.account_id ? "you" : "anonymous", dayLabel: r.day_label, createdAt: r.created_at, sample: !!r.sample, expired: !!r.expired, destId, bizId, replies: box.prepare("SELECT COUNT(*) c FROM mizzed_replies m JOIN mizzed_threads t ON t.id=m.thread_id WHERE m.post_id=? AND (t.poster=? OR t.responder=?)").get(r.id,req.account?.id??0,req.account?.id??0).c };
    });
  res.json([...mine, ...fromSnap].sort((a,b) => Number(a.expired)-Number(b.expired) || String(b.createdAt).localeCompare(String(a.createdAt))));
});

app.get("/api/sandbox/state", (req, res) => {
  res.json({
    hearts: box.prepare("SELECT kind, ref_id FROM hearts WHERE account_id=?").all(req.account?.id ?? null),
    rsvps: box.prepare("SELECT event_id FROM rsvps WHERE account_id=?").all(req.account?.id ?? null).map((r) => r.event_id),
  });
});

const now = () => new Date().toISOString();
app.post("/api/sandbox/heart", (req, res) => {
  const { kind, refId } = req.body || {};
  if (typeof kind !== "string" || kind.length>40 || !["string","number"].includes(typeof refId) || !refId || String(refId).length>120) return res.status(400).json({ error: "kind and refId required" });
  const exists = box.prepare("SELECT 1 FROM hearts WHERE account_id=? AND kind=? AND ref_id=?").get(req.account.id, kind, String(refId));
  if (exists) box.prepare("DELETE FROM hearts WHERE account_id=? AND kind=? AND ref_id=?").run(req.account.id, kind, String(refId));
  else box.prepare("INSERT INTO hearts (account_id, kind, ref_id, created_at) VALUES (?,?,?,?)").run(req.account.id, kind, String(refId), now());
  res.json({ hearted: !exists });
});
app.post("/api/sandbox/rsvp", (req, res) => {
  const id = Number(req.body?.eventId);
  if (!Number.isSafeInteger(id) || id === 0) return res.status(400).json({ error: "eventId required" });
  if (id<0 && !communityEvents(box,placeById,{id}).length) return res.status(404).json({error:"Outing unavailable."});
  if (id>0 && !snap.prepare(`SELECT 1 FROM events e WHERE e.id=? AND (${publicEvent})`).get(id)) return res.status(404).json({error:"Event unavailable."});
  const exists = box.prepare("SELECT 1 FROM rsvps WHERE account_id=? AND event_id=?").get(req.account.id,id);
  if (exists) box.prepare("DELETE FROM rsvps WHERE account_id=? AND event_id=?").run(req.account.id,id);
  else box.prepare("INSERT INTO rsvps (account_id, event_id, created_at) VALUES (?,?,?)").run(req.account.id, id, now());
  res.json({ rsvped: !exists });
});
app.post("/api/sandbox/checkin", (req, res) => {
  const destId = String(req.body?.destId || "");
  const place=placeById.get(destId),point=req.body;
  if(!place || ![place.lat,place.lng].every(Number.isFinite))return res.status(400).json({error:"Destination unavailable."});
  if(![point.lat,point.lng,point.accuracy].every(Number.isFinite)||Math.abs(point.lat)>90||Math.abs(point.lng)>180||point.accuracy<0||point.accuracy>150||distanceMeters(point,place)>250)return res.status(403).json({error:"Check in with an accurate location at the destination."});
  if(point.anonymous===true){box.prepare("DELETE FROM checkins WHERE account_id=? AND dest_id=?").run(req.account.id,destId);return res.json({counters:countersOf(destId,req.account?.id)});}
  box.prepare("INSERT INTO checkins (dest_id, created_at,account_id,verified) VALUES (?,?,?,1) ON CONFLICT(account_id,dest_id) DO UPDATE SET created_at=excluded.created_at,verified=1").run(destId, now(),req.account.id);
  const day=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Los_Angeles"}).format(new Date());
  awardDarkCredit(box,req.account.id,"outzide",destId+":"+day);
  res.json({ counters: countersOf(destId,req.account?.id) });
});
app.post("/api/sandbox/buddy", (req, res) => {
  const destId = String(req.body?.destId || "");
  if (!placeById.has(destId)) return res.status(400).json({ error: "unknown destination" });
  const exists = box.prepare("SELECT 1 FROM buddy_marks WHERE dest_id=? AND account_id=?").get(destId,req.account.id);
  if (exists) box.prepare("DELETE FROM buddy_marks WHERE dest_id=? AND account_id=?").run(destId,req.account.id);
  else box.prepare("INSERT INTO buddy_marks (dest_id, created_at,account_id) VALUES (?,?,?)").run(destId, now(),req.account.id);
  res.json({ buddyMarked: !exists, counters: countersOf(destId,req.account?.id) });
});
app.post("/api/sandbox/waypoint", (req, res) => {
  const { destId, lat, lng, tip } = req.body || {};
  if (!placeById.has(String(destId)) || !(Number.isFinite(lat) && Math.abs(lat)<=90 && Number.isFinite(lng) && Math.abs(lng)<=180) || typeof tip!=="string" || !tip.trim() || tip.trim().length>280)
    return res.status(400).json({ error: "destId, lat, lng, tip required" });
  const info = box.prepare("INSERT INTO waypoints (dest_id, lat, lng, tip, author, sample, created_at,account_id) VALUES (?,?,?,?,?,0,?,?)")
    .run(String(destId), lat, lng, tip.trim(), "anonymous", now(),req.account.id);
  res.json(box.prepare("SELECT id,dest_id,lat,lng,tip,author,sample,created_at FROM waypoints WHERE id=?").get(info.lastInsertRowid));
});
app.post("/api/sandbox/rating", (req, res) => {
  const { destId, stars } = req.body || {};
  if (!placeById.has(String(destId)) || !(Number.isInteger(stars) && stars >= 1 && stars <= 5)) return res.status(400).json({ error: "destId and stars 1-5 required" });
  box.prepare("INSERT INTO ratings (dest_id, stars, sample, created_at,account_id) VALUES (?,?,0,?,?) ON CONFLICT(account_id,dest_id) DO UPDATE SET stars=excluded.stars,created_at=excluded.created_at").run(String(destId), stars, now(),req.account.id);
  res.json({ rating: ratingOf(String(destId)) });
});
app.post("/api/sandbox/mizzed", (req, res) => {
  const { body, spotted, world } = req.body || {};
  if (!String(body || "").trim()) return res.status(400).json({ error: "body required" });
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const info = box.prepare("INSERT INTO mizzed_posts (title, body, world, spotted, day_label, author, sample, expired, created_at,account_id) VALUES ('',?,?,?,?,?,0,0,?,?)")
    .run(String(body).slice(0, 400), String(world || "PLACEZ").slice(0, 16), String(spotted || "").slice(0, 60), days[new Date().getDay()], "anonymous", now(),req.account.id);
  res.json(box.prepare("SELECT id,title,body,world,spotted,day_label,created_at,sample,expired FROM mizzed_posts WHERE id=?").get(info.lastInsertRowid));
});
app.put("/api/sandbox/mizzed/:post", (req,res) => {
  const {body,renew}=req.body;
  if(!req.account)return res.status(401).json({error:"Sign in to update your post."});
  const post=box.prepare("SELECT id,expired FROM mizzed_posts WHERE id=? AND account_id=? AND sample=0").get(req.params.post,req.account.id);
  if(!post)return res.status(404).json({error:"Post unavailable."});
  if(renew===true){
    if(post.expired)box.prepare("UPDATE mizzed_posts SET expired=0,created_at=?,day_label=? WHERE id=?").run(now(),new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",weekday:"short"}).format(new Date()).toUpperCase(),post.id);
  }else{
    if(typeof body!=="string" || !body.trim() || body.trim().length>400)return res.status(400).json({error:"Write up to 400 characters."});
    box.prepare("UPDATE mizzed_posts SET body=? WHERE id=?").run(body.trim(),post.id);
  }
  res.json({ok:true});
});
app.post("/api/sandbox/board", (req, res) => {
  const { world, kind, body } = req.body || {};
  if (!String(body || "").trim()) return res.status(400).json({ error: "body required" });
  const info = box.prepare("INSERT INTO board_posts (world, kind, body, author, created_at,account_id) VALUES (?,?,?, 'member', ?,?)")
    .run(String(world || "placez"), String(kind || "post"), String(body).slice(0, 280), now(),req.account.id);
  res.json(box.prepare("SELECT id,world,kind,body,author,created_at FROM board_posts WHERE id=?").get(info.lastInsertRowid));
});
app.put("/api/sandbox/board/:id",(req,res)=>{
  if(!req.account)return res.status(401).json({error:"Sign in to edit your post."});
  const body=typeof req.body.body==="string"?req.body.body.trim():"";
  if(!body || body.length>280)return res.status(400).json({error:"Write up to 280 characters."});
  const edited=box.prepare("UPDATE board_posts SET body=? WHERE id=? AND account_id=? AND id NOT IN(SELECT post FROM club_news)").run(body,req.params.id,req.account.id);
  if(!edited.changes)return res.status(404).json({error:"Post unavailable."});
  res.json({ok:true});
});
app.get("/api/board/:world", (req, res) => {
  res.set("Cache-Control","private, no-store");
  const viewer=req.account?.id??null;
  res.json(box.prepare(`SELECT id,world,kind,body,CASE WHEN account_id=@viewer THEN 'you' ELSE 'member' END AS author,created_at
    FROM board_posts p WHERE world=@world AND id NOT IN(SELECT post FROM club_news)
    AND NOT EXISTS(SELECT 1 FROM member_blocks b WHERE (b.blocker=@viewer AND b.blocked=p.account_id) OR (b.blocked=@viewer AND b.blocker=p.account_id))
    ORDER BY created_at DESC LIMIT 40`).all({viewer,world:req.params.world}));
});

// ---- You system: profile, settings, and the /me rollup. All sandbox-owned;
// the snapshot is never touched. ----
const AVATAR_MAX = 700 * 1024; // ~700KB data URL cap
function profileRow(req) {
  return req.account ? box.prepare("SELECT * FROM account_profiles WHERE id=?").get(req.account.id) : { display_name:"Guest" };
}
function settingsRow(req) {
  return req.account ? box.prepare("SELECT * FROM account_settings WHERE id=?").get(req.account.id) : {};
}
// Production's ring registry (site-live/shared/avatarRings.ts): the only
// valid avatarRing values, and preset avatar choices are its ids 1–22.
const AVATAR_RING_IDS = [
  "none", "rainbow", "progress", "lesbian", "gay-men", "bisexual",
  "transgender", "nonbinary", "pansexual", "genderfluid", "genderqueer",
  "intersex", "asexual", "aromantic", "agender", "leather", "bear", "chain",
];
function profileShape(row, editing=false) {
  const media = JSON.parse(row.photo_media || "{}");
  let links = [];
  try { const parsed = JSON.parse(row.links || "[]"); if (Array.isArray(parsed)) links = parsed; } catch { links = []; }
  return {
    displayName: row.display_name || "",
    handle: row.handle || "",
    bio: row.bio || "",
    pronouns: row.pronouns || "",
    location: row.location || "",
    links,
    avatar: row.avatar ?? null,
    cover: media.cover ?? null,
    ...(editing ? {avatarCrop:media.avatarCrop ?? null,coverCrop:media.coverCrop ?? null} : {}),
    // Stored value or "none" — never production's silent "progress"
    // fallback (see the migration note above).
    avatarRing: AVATAR_RING_IDS.includes(row.avatar_ring) ? row.avatar_ring : "none",
    avatarChoice: Number.isInteger(row.avatar_choice) && row.avatar_choice >= 1 && row.avatar_choice <= 22 ? row.avatar_choice : null,
    memberSince: row.member_since || "",
  };
}
const SETTING_KEYS = [
  ["notifyReplies", "notify_replies"],
  ["notifyRides", "notify_rides"],
  ["notifyEvents", "notify_events"],
  ["calmMode", "calm_mode"],
  ["showPresence", "show_presence"],
  ["shareLocation", "share_location"],
];
function settingsShape(row) {
  const out = {};
  for (const [js, col] of SETTING_KEYS) out[js] = !!row[col];
  return out;
}

app.get("/api/sandbox/profile", (req, res) => {
  res.json(profileShape(profileRow(req), true));
});
app.put("/api/sandbox/profile", (req, res) => {
  const body = req.body || {};
  const cur = profileRow(req);
  const str = (v, max, fallback) => (typeof v === "string" ? v.trim().slice(0, max) : fallback);
  const next = {
    display_name: str(body.displayName, 60, cur.display_name),
    handle: normalizeHandle(body.handle ?? cur.handle),
    bio: str(body.bio, 280, cur.bio),
    pronouns: str(body.pronouns, 40, cur.pronouns),
    location: str(body.location, 80, cur.location),
    links: cur.links,
    avatar: cur.avatar,
    avatar_ring: cur.avatar_ring,
    avatar_choice: cur.avatar_choice,
    member_since: cur.member_since,
  };
  if (!validHandle(next.handle)) return res.status(400).json({error:"Use 3–32 letters, numbers or underscores in your handle."});
  if (box.prepare("SELECT 1 FROM account_profiles WHERE handle=? AND id<>?").get(next.handle,req.account.id)) return res.status(409).json({error:"That handle is already taken."});
  if (body.avatarRing !== undefined) {
    if (typeof body.avatarRing !== "string" || !AVATAR_RING_IDS.includes(body.avatarRing))
      return res.status(400).json({ error: "avatarRing must be one of the 18 production ring ids" });
    next.avatar_ring = body.avatarRing;
  }
  if (body.avatarChoice !== undefined) {
    if (body.avatarChoice !== null && (!Number.isInteger(body.avatarChoice) || body.avatarChoice < 1 || body.avatarChoice > 22))
      return res.status(400).json({ error: "avatarChoice must be null or a preset id 1-22" });
    next.avatar_choice = body.avatarChoice;
  }
  if (Array.isArray(body.links)) {
    const links = [];
    for (const item of body.links) {
      if (links.length >= 5) break;
      if (typeof item === "string") {
        const s = item.trim().slice(0, 300);
        if (s) links.push(s);
      } else if (item && typeof item === "object" && typeof item.url === "string") {
        const url = item.url.trim().slice(0, 300);
        if (url) links.push({ label: String(item.label || "").trim().slice(0, 60), url });
      }
    }
    next.links = JSON.stringify(links);
  }
  if (body.avatar === null || body.avatar === "") {
    next.avatar = null;
  } else if (body.avatar !== undefined) {
    if (typeof body.avatar !== "string" || !body.avatar.startsWith("data:image/") || body.avatar.length > AVATAR_MAX)
      return res.status(400).json({ error: "avatar must be a data:image URL up to ~700KB, or null" });
    next.avatar = body.avatar;
  }
  const media=JSON.parse(cur.photo_media || "{}");
  const validPhoto=value=>typeof value==="string" && value.length<=225000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(value);
  if(body.cover!=null && !validPhoto(body.cover)) return res.status(400).json({error:"Choose a smaller cover photo."});
  if(body.cover!==undefined) media.cover=body.cover;
  for(const [key,max] of [["avatarCrop",4],["coverCrop",3]]) {
    const crop=body[key];
    if(crop===undefined) continue;
    if(crop===null){delete media[key];continue;}
    if(!validPhoto(crop.source) || ![crop.offsetX,crop.offsetY,crop.scale].every(Number.isFinite) ||
      crop.scale<1 || crop.scale>max || crop.offsetX<0 || crop.offsetX>1 || crop.offsetY<0 || crop.offsetY>1)
      return res.status(400).json({error:"Choose a valid photo crop."});
    media[key]={source:crop.source,scale:crop.scale,offsetX:crop.offsetX,offsetY:crop.offsetY};
  }
  if(!next.avatar)delete media.avatarCrop;
  if(!media.cover)delete media.coverCrop;
  box.prepare("UPDATE account_profiles SET display_name=?, handle=?, bio=?, pronouns=?, location=?, links=?, avatar=?, avatar_ring=?, avatar_choice=?, member_since=?, photo_media=?, sample=0 WHERE id=?")
    .run(next.display_name, next.handle, next.bio, next.pronouns, next.location, next.links, next.avatar, next.avatar_ring, next.avatar_choice, next.member_since,JSON.stringify(media),req.account.id);
  res.json(profileShape(profileRow(req), true));
});
app.get("/api/sandbox/settings", (req, res) => {
  res.json(settingsShape(settingsRow(req)));
});
app.put("/api/sandbox/settings", (req, res) => {
  const body = req.body || {};
  const cur = settingsRow(req);
  const vals = SETTING_KEYS.map(([js, col]) => {
    if (typeof body[js] === "boolean") return body[js] ? 1 : 0;
    if (body[js] === 0 || body[js] === 1) return body[js];
    return cur[col];
  });
  box.prepare("UPDATE account_settings SET notify_replies=?, notify_rides=?, notify_events=?, calm_mode=?, show_presence=?, share_location=? WHERE id=?").run(...vals,req.account.id);
  res.json(settingsShape(settingsRow(req)));
});
app.get("/api/sandbox/me", (req, res) => {
  res.json({
    profile: profileShape(profileRow(req)),
    counts: req.account ? {
      hearts: countRows(box,"SELECT COUNT(*) c FROM hearts WHERE account_id=?",req.account.id),
      rsvps: countRows(box,"SELECT COUNT(*) c FROM rsvps WHERE account_id=?",req.account.id),
      posts: countRows(box,"SELECT COUNT(*) c FROM mizzed_posts WHERE account_id=?",req.account.id)
        + countRows(box,"SELECT COUNT(*) c FROM board_posts WHERE account_id=?",req.account.id),
      passes: countPasses(box,req.account.id,snap),
    } : {hearts:null,rsvps:null,posts:null,passes:null},
  });
});

// Owner access is enforced by the account middleware before these routes.
// Moderation changes sandbox content only.
const countRows = (db, sql, ...args) => db.prepare(sql).get(...args).c;

function visibleEventCount() {
  return countRows(snap, `SELECT COUNT(*) c FROM events WHERE (${publicEvent}) AND date_start>=datetime('now','-1 day')`) + communityEvents(box,placeById).length;
}

function moderationQueue() {
  const mizzed = box.prepare("SELECT id, author, body, world, sample, created_at FROM mizzed_posts ORDER BY created_at DESC").all()
    .map((r) => ({ kind: "mizzed", id: r.id, author: "anonymous", text: r.body || "", context: r.world || "", sample: !!r.sample, createdAt: r.created_at }));
  const board = box.prepare("SELECT id, author, body, world, created_at FROM board_posts ORDER BY created_at DESC").all()
    .map((r) => ({ kind: "board", id: r.id, author: r.author || "you", text: r.body || "", context: r.world || "", sample: false, createdAt: r.created_at }));
  const waypoints = box.prepare("SELECT id, author, tip, dest_id, sample, created_at FROM waypoints ORDER BY created_at DESC").all()
    .map((r) => ({ kind: "waypoint", id: r.id, author: r.author || "anonymous", text: r.tip || "", context: r.dest_id || "", sample: !!r.sample, createdAt: r.created_at }));
  return [...mizzed, ...board, ...waypoints]
    .sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
}

app.get("/api/sandbox/admin/overview", (req, res) => {
  const stats = catalogueStats();
  res.json({
    events: {
      total: visibleEventCount(),
      next7Days: stats.eventsNext7,
    },
    places: venueDirectory.catalogue().length,
    destinations: { total: ALL_PLACES.length, featured: FEATURED_IDS.length },
    gigs: listings.count("gig"),
    housing: listings.count("housing"),
    sellz: market.count("sellz"),
    activity: {
      hearts: countRows(box, "SELECT COUNT(*) c FROM hearts"),
      rsvps: countRows(box, "SELECT COUNT(*) c FROM rsvps"),
      checkins: countRows(box, "SELECT COUNT(*) c FROM checkins"),
      buddyMarks: countRows(box, "SELECT COUNT(*) c FROM buddy_marks"),
      ratings: countRows(box, "SELECT COUNT(*) c FROM ratings"),
      waypoints: countRows(box, "SELECT COUNT(*) c FROM waypoints"),
      mizzedPosts: countRows(box, "SELECT COUNT(*) c FROM mizzed_posts"),
      mizzedReplies: countRows(box, "SELECT COUNT(*) c FROM mizzed_replies"),
      boardPosts: countRows(box, "SELECT COUNT(*) c FROM board_posts"),
      youPosts: countRows(box, "SELECT COUNT(*) c FROM mizzed_posts WHERE account_id=?",req.account.id)
        + countRows(box, "SELECT COUNT(*) c FROM board_posts WHERE account_id=?",req.account.id),
    },
    you: {
      profilePresent: !!profileRow(req),
      profileSample: !!profileRow(req).sample,
      settingsPresent: !!settingsRow(req),
    },
    signups90Days: signupCount(box),
  });
});

app.get("/api/sandbox/admin/moderation", (_req, res) => {
  res.json({ queue: moderationQueue() });
});

const MOD_TABLES = { mizzed: "mizzed_posts", board: "board_posts", waypoint: "waypoints" };
app.post("/api/sandbox/admin/moderation/remove", (req, res) => {
  const { kind, id } = req.body || {};
  const table = MOD_TABLES[kind];
  const numId = Number(id);
  if (!table || !Number.isInteger(numId))
    return res.status(400).json({ error: "kind (mizzed|board|waypoint) and an integer id are required" });
  const info = box.prepare(`DELETE FROM ${table} WHERE id=?`).run(numId);
  // A removed Mizzed post takes its replies with it — no orphans.
  if (kind === "mizzed" && info.changes > 0)
    box.prepare("DELETE FROM mizzed_replies WHERE post_id=?").run(numId);
  res.json({ removed: info.changes, queue: moderationQueue() });
});

app.get("/api/sandbox/admin/content", (_req, res) => {
  const boardOf = (w) => countRows(box, "SELECT COUNT(*) c FROM board_posts WHERE world=?", w);
  const eventsLive = visibleEventCount();
  const worlds = [
    { world: "placez", label: "Placez", stats: {
      places: venueDirectory.catalogue().length,
      eventsLive,
      gigs: listings.count("gig"),
      boardPosts: boardOf("placez"),
    } },
    { world: "scenez", label: "Scenez", stats: {
      scenes: venueDirectory.catalogue().filter(row=>row.type==="group").length,
      boardPosts: boardOf("scenez"),
    } },
    { world: "outzide", label: "Outzide", stats: {
      destinations: ALL_PLACES.length,
      waypoints: countRows(box, "SELECT COUNT(*) c FROM waypoints"),
      checkins: countRows(box, "SELECT COUNT(*) c FROM checkins"),
      boardPosts: boardOf("outzide"),
    } },
    { world: "afterz", label: "Afterz", stats: { boardPosts: boardOf("afterz") } },
    { world: "ridez", label: "Ridez", stats: { boardPosts: boardOf("ridez") } },
    { world: "houz", label: "Our Haüz", stats: {
      housingPosts: listings.count("housing"),
      boardPosts: boardOf("houz"),
    } },
    { world: "zaydark", label: "ZayDark", stats: {
      mizzedPosts: countRows(box, "SELECT COUNT(*) c FROM mizzed_posts WHERE world='ZAYDARK'"),
      boardPosts: boardOf("zaydark"),
    } },
  ];
  res.json({ worlds });
});

// Production build output + destination photos (public/ is copied into dist by vite).
const dist = path.join(here, "..", "dist");
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  // SPA fallback (Express 5 / path-to-regexp v8 rejects a bare "*" route).
  app.use((req, res, next) => {
    if (req.path.startsWith("/api/")) return next();
    res.sendFile(path.join(dist, "index.html"));
  });
}

app.use("/api", (_req,res)=>res.status(404).json({error:"This service is unavailable."}));
app.use((err,req,res,next)=>{
  if(res.headersSent) return next(err);
  const status=Number(err.status)||500;
  res.status(status).json({error:status===413?"This upload is too large.":status===400?"Check the submitted fields.":"The request could not be completed."});
});
const listener=app.listen(PORT, "0.0.0.0", () => console.log(`new-zaylist sandbox API on http://127.0.0.1:${listener.address().port}`));
