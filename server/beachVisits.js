import { beachDay, dayOffset, isBeach, tripDays } from "../src/shared/beachDays.js";
import { parsePacificDateTime } from "../src/shared/pacificTime.js";
import { distanceMeters } from "./rideEvents.js";

// Anchors/radius from production shared/nudeBeaches.ts. Coordinates supplied
// for verification are used once and never persisted or returned.
const anchors = {
  "rooster-rock": {lat:45.5446, lng:-122.2342},
  "sauvie-island": {lat:45.793, lng:-122.789},
};
function chatOpen(day, time = Date.now()) {
  return time < parsePacificDateTime(dayOffset(day, 1) + "T00:00:00") + 12 * 3600000;
}
export function beachRoomAllowed(db, ref, account) {
  const [id, day, extra] = ref.split(":");
  if (extra !== undefined || !isBeach(id) || !/^\d{4}-\d{2}-\d{2}$/.test(day || "")) return false;
  const mine = db.prepare("SELECT day FROM beach_visits WHERE account_id=? AND dest_id=? AND day=?").get(account,id,day);
  return !!mine && chatOpen(mine.day);
}
export function mountBeachVisits(app,db,places) {
  db.exec(`CREATE TABLE IF NOT EXISTS beach_visits(
    account_id INTEGER NOT NULL, dest_id TEXT NOT NULL, day TEXT NOT NULL,
    arrival INTEGER NOT NULL, departure INTEGER NOT NULL, verified_at TEXT,
    PRIMARY KEY(account_id,dest_id,day)
  )`);
  const mine = db.prepare("SELECT dest_id,day,arrival,departure,verified_at FROM beach_visits WHERE account_id=? AND day>=? ORDER BY day,arrival,dest_id");
  const current = account => mine.all(account,dayOffset(beachDay(),-1)).filter(row=>chatOpen(row.day));
  app.get("/api/community/beach/schedule",(req,res)=>{
    const hour = value => String(value).padStart(2,"0") + ":00";
    res.json({plans:current(req.account.id).map(row=>({
      id:row.dest_id, name:places.get(row.dest_id)?.name || row.dest_id,
      day:row.day, start:hour(row.arrival), end:hour(row.departure),
    }))});
  });
  const path = "/api/community/beach/:id/visits";
  app.use(path,(req,res,next)=> isBeach(req.params.id) && places.has(req.params.id)
    ? next() : res.status(404).json({error:"Beach unavailable."}));
  app.get(path,(req,res)=>{
    res.json({days:tripDays(),visits:current(req.account.id).filter(row=>row.dest_id===req.params.id)
      .map(row=>({day:row.day,arrival:row.arrival,departure:row.departure,here:!!row.verified_at}))});
  });
  app.put(path+"/:day",(req,res)=>{
    const {arrival,departure}=req.body || {},{id,day}=req.params;
    if (!tripDays().includes(day) || !Number.isInteger(arrival) || arrival<7 || arrival>21 ||
        !Number.isInteger(departure) || departure<=arrival || departure>22) {
      return res.status(400).json({error:"Choose today or one of the next seven days, with arrival and departure between 7am and 10pm Pacific."});
    }
    db.prepare(`INSERT INTO beach_visits(account_id,dest_id,day,arrival,departure) VALUES (?,?,?,?,?)
      ON CONFLICT(account_id,dest_id,day) DO UPDATE SET arrival=excluded.arrival,departure=excluded.departure`)
      .run(req.account.id,id,day,arrival,departure);
    res.json({ok:true});
  });
  app.delete(path+"/:day",(req,res)=>{
    db.prepare("DELETE FROM beach_visits WHERE account_id=? AND dest_id=? AND day=?").run(req.account.id,req.params.id,req.params.day);
    res.json({ok:true});
  });
  app.post(path+"/:day/here",(req,res)=>{
    const {id,day}=req.params;
    if (day!==beachDay()) return res.status(400).json({error:"Confirm your location on the day of the visit."});
    const {lat,lng}=req.body || {};
    if (![lat,lng].every(Number.isFinite) || Math.abs(lat)>90 || Math.abs(lng)>180 || distanceMeters({lat,lng},anchors[id])>2000)
      return res.status(400).json({error:"Your location needs to be within two kilometres of this beach."});
    const saved=db.prepare("UPDATE beach_visits SET verified_at=coalesce(verified_at,?) WHERE account_id=? AND dest_id=? AND day=?")
      .run(new Date().toISOString(),req.account.id,id,day);
    if (!saved.changes) return res.status(409).json({error:"Save today's beach visit first."});
    res.json({ok:true});
  });
}
