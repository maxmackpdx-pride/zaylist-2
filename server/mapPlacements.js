import {publicMarketPins} from "./market.js";
// Public read model from pdx-pride-guide/server/boardMapLocations.ts.
// A post's explicitly published, unexpired placement is the sole coordinate source.
const definitions = [
  ["gigz", "gig_posts", "title", "p.status='LIVE' AND p.is_remote=0"],
  ["giftz", "gifting_posts", "title", "p.status IN ('OPEN','THREE_INTERESTED','POSTER_CHOOSING','PICKUP_PENDING','REOPENED','LOOKING','OFFER_PENDING') AND (p.status='PICKUP_PENDING' OR p.expires_at IS NULL OR datetime(p.expires_at)>datetime(@now))"],
  ["sellz", "sellz_posts", "title", "p.status IN ('ACTIVE','RESERVED') AND (p.status='RESERVED' OR p.expires_at IS NULL OR datetime(p.expires_at)>datetime(@now))"],
  ["mizzed", "missed_connections", "title", "p.status='ACTIVE' AND (p.closes_at IS NULL OR datetime(p.closes_at)>datetime(@now))"],
  ["houz", "housing_posts", "headline", "p.status IN ('ACTIVE','FILLED') AND p.hidden=0 AND p.gone=0"],
];
export function publicMapPlacements(snapshot, now=new Date()) {
  const exists = name => !!snapshot.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?").get(name);
  if (!exists("board_map_locations")) return [];
  const archived=exists("board_post_archives");
  return definitions.flatMap(([board,table,label,rules])=>{
    if (!exists(table)) return [];
    const filter = archived ? "AND NOT EXISTS (SELECT 1 FROM board_post_archives a WHERE a.board=@archiveBoard AND a.post_id=p.id)" : "";
    const rows=snapshot.prepare(`SELECT m.board, m.post_id AS postId, p.${label} AS title, m.lat, m.lng, m.expires_at AS expiresAt
      FROM board_map_locations m JOIN ${table} p ON p.id=m.post_id
      WHERE m.board=@board AND datetime(m.expires_at)>datetime(@now) AND ${rules} ${filter}`)
      .all({board,archiveBoard:board==="houz"?"housing":board,now:now.toISOString()});
    return rows;
  });
}
const DAY=86400000;
export function initializeLocalMapPins(db) {
  db.exec("CREATE TABLE IF NOT EXISTS listing_map_locations(listing_id INTEGER PRIMARY KEY,venue_id INTEGER,first_placed_at INTEGER NOT NULL,expires_at INTEGER NOT NULL)");
}

export function eligibleVenues(snapshot) {
  const statusColumn=snapshot.prepare("PRAGMA table_info(businesses)").all().some(column=>column.name==="status");
  return snapshot.prepare(`SELECT id,name,lat,lng FROM businesses WHERE active=1 AND lat BETWEEN -85 AND 85 AND lng BETWEEN -180 AND 180
    ${statusColumn?"AND upper(coalesce(status,'')) NOT IN ('CLOSED','PERMANENTLY_CLOSED')":""} ORDER BY name`).all();
}

export function saveLocalMapPin(db,snapshot,listing,venueId,now=Date.now()) {
  if(venueId===undefined) return; // Legacy clients leave the current choice intact.
  const previous=db.prepare("SELECT * FROM listing_map_locations WHERE listing_id=?").get(listing);
  if(venueId===null) {
    if(previous) db.prepare("UPDATE listing_map_locations SET venue_id=NULL,expires_at=? WHERE listing_id=?").run(now,listing);
    return;
  }
  if(!Number.isSafeInteger(venueId) || !eligibleVenues(snapshot).some(v=>v.id===venueId))
    throw Object.assign(new Error("Choose a published meeting point from the list."),{listingStatus:400});
  if(previous?.venue_id===venueId && previous.expires_at>now) return;
  const first=previous?.first_placed_at??now, initialEnd=first+14*DAY;
  const expires=now<initialEnd?initialEnd:now+5*DAY;
  db.prepare(`INSERT INTO listing_map_locations VALUES(?,?,?,?) ON CONFLICT(listing_id) DO UPDATE SET
    venue_id=excluded.venue_id,expires_at=excluded.expires_at`).run(listing,venueId,first,expires);
}

export function localMapPlacements(db,snapshot,now=Date.now()) {
  const venues=new Map(eligibleVenues(snapshot).map(v=>[v.id,v]));
  return db.prepare(`SELECT p.venue_id,p.expires_at,l.kind,l.id,l.title FROM listing_map_locations p JOIN local_listings l
    ON l.id=p.listing_id WHERE p.venue_id IS NOT NULL AND p.expires_at>? AND l.archived=0`).all(now).flatMap(p=>{
    const venue=venues.get(p.venue_id);
    return venue?[{board:p.kind==="housing"?"houz":"gigz",postId:-p.id,title:p.title,lat:venue.lat,lng:venue.lng,expiresAt:new Date(p.expires_at).toISOString()}]:[];
  });
}
export function mountMapPlacements(app,snapshot,db) {
  initializeLocalMapPins(db);
  app.get("/api/map/meeting-venues",(_req,res)=>res.json(eligibleVenues(snapshot).map(({id,name})=>({id,name}))));
  app.get("/api/board-map-locations",(_req,res)=>{
    const market=publicMarketPins(db).map(p=>({board:p.family,postId:p.id,title:p.title,lat:p.lat,lng:p.lng,expiresAt:p.expiresAt}));
    res.set("Cache-Control","no-store").json([...publicMapPlacements(snapshot),...localMapPlacements(db,snapshot),...market]);
  });
}
