import {parsePacificDateTime} from "../src/shared/pacificTime.js";
import {publicEvent} from "./snapshot.js";

// Production's venue presence window, distance, accuracy and privacy rules.
const HALF_HOUR = 30 * 60 * 1000;
const hiddenVenues = new Set(["subrosapdx","subrosaportland","meetrack","themeetrack","meetrackatdarkroom","themeetrackatdarkroom"]);
function safeVenue(row) {
  return !row.is_house_party && !hiddenVenues.has(String(row.venue_name || "").toLowerCase().replace(/[^a-z0-9]/g,""))
    && !/^register for (?:the )?address[.!]?$/i.test(String(row.address || "").trim())
    && [row.lat,row.lng].every(Number.isFinite) && Math.abs(row.lat)<=90 && Math.abs(row.lng)<=180;
}
export function distanceMeters(a,b) {
  const rad=Math.PI/180, dl=(b.lng-a.lng)*rad, dp=(b.lat-a.lat)*rad;
  const h=Math.sin(dp/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(dl/2)**2;
  return 12742000*Math.asin(Math.sqrt(Math.min(1,h)));
}
function stop(code,message) { throw Object.assign(new Error(message),{worldStatus:code}); }

export function eventRides(db,snapshot) {
  db.exec(`CREATE TABLE IF NOT EXISTS ridez_event_trips(trip INTEGER PRIMARY KEY,event_id INTEGER NOT NULL,occurrence TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS ridez_pickups(trip INTEGER PRIMARY KEY,meeting TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS ridez_at_venue(owner INTEGER NOT NULL,event_id INTEGER NOT NULL,occurrence TEXT NOT NULL,expires INTEGER NOT NULL,PRIMARY KEY(owner,event_id,occurrence));`);
  const getEvent=snapshot?.prepare(`SELECT id,title,venue_name,address,lat,lng,is_house_party,date_start,date_end FROM events WHERE id=? AND (${publicEvent})`);
  const readEvent=id=>getEvent?.get(id);
  const scopeFor=trip=>db.prepare("SELECT event_id,occurrence FROM ridez_event_trips WHERE trip=?").get(trip);
  const rsvp=(id,owner)=>!!db.prepare("SELECT 1 FROM rsvps WHERE event_id=? AND account_id=?").get(id,owner);
  function status(row,owner,now) {
    const start=parsePacificDateTime(row.date_start),end=parsePacificDateTime(row.date_end);
    const valid=start!==null && end!==null && end>=start && safeVenue(row);
    const open=valid && start-HALF_HOUR<=now && now<end+HALF_HOUR;
    const presence=open && db.prepare("SELECT expires FROM ridez_at_venue WHERE owner=? AND event_id=? AND occurrence=? AND expires>?").get(owner,row.id,row.date_start,now);
    return {id:row.id,title:row.title,venue:row.venue_name,occurrence:row.date_start,canCheck:!!open,checkedUntil:presence?.expires||null};
  }
  function validate(id,occurrence,owner,now,departing) {
    if(!Number.isSafeInteger(id)) stop(400,"Choose an event from your schedule.");
    const row=readEvent(id);
    if(!row || !safeVenue(row) || row.date_start!==occurrence || !rsvp(id,owner)) stop(404,"This scheduled event is unavailable.");
    const end=parsePacificDateTime(row.date_end);
    if(end===null || now>=end+HALF_HOUR) stop(409,"Matching has ended for this event.");
    if(departing && !status(row,owner,now).checkedUntil) stop(403,"Check in at the venue to match a ride home.");
    return row;
  }
  function canAccess(scope,owner,now,departing) {
    if(!scope) return true;
    try {validate(scope.event_id,scope.occurrence,owner,now,departing);return true;}
    catch(error) {if(error.worldStatus)return false;throw error;}
  }
  function mine(owner,now) {
    if(!snapshot) return [];
    return db.prepare("SELECT event_id FROM rsvps WHERE account_id=?").all(owner)
      .map(r=>readEvent(r.event_id)).filter(r=>r && safeVenue(r) && (parsePacificDateTime(r.date_end)??0)+HALF_HOUR>now)
      .map(r=>status(r,owner,now)).sort((a,b)=>a.occurrence.localeCompare(b.occurrence));
  }
  function check(owner,now,p) {
    if(p.remove===true) {
      if(!Number.isSafeInteger(p.eventId) || typeof p.occurrence!=="string") stop(400,"Choose an event.");
      db.prepare("DELETE FROM ridez_at_venue WHERE owner=? AND event_id=? AND occurrence=?").run(owner,p.eventId,p.occurrence);
      return {ok:true};
    }
    const row=validate(p.eventId,p.occurrence,owner,now,false);
    if(!status(row,owner,now).canCheck) stop(409,"GPS check-in runs from 30 minutes before the event until 30 minutes after it.");
    if(![p.lat,p.lng,p.accuracy].every(Number.isFinite) || Math.abs(p.lat)>90 || Math.abs(p.lng)>180 || p.accuracy<0 || p.accuracy>150 || distanceMeters(p,row)>250)
      stop(400,"An accurate location near the venue is needed.");
    const expires=Math.min(now+HALF_HOUR,parsePacificDateTime(row.date_end)+HALF_HOUR);
    db.prepare("INSERT INTO ridez_at_venue VALUES(?,?,?,?) ON CONFLICT(owner,event_id,occurrence) DO UPDATE SET expires=excluded.expires").run(owner,row.id,row.date_start,expires);
    return {expires};
  }
  const getPickup=id=>db.prepare("SELECT meeting FROM ridez_pickups WHERE trip=?").get(id)?.meeting;
  function venuePin(scope,driver,viewer,departing,now) {
    if(!scope || !canAccess(scope,driver,now,departing) || !canAccess(scope,viewer,now,departing)) return null;
    const row=readEvent(scope.event_id);
    if(!row.venue_name?.trim() || (row.lat===0 && row.lng===0) || Math.abs(row.lat)>85) return null;
    const expires=departing?Math.min(status(row,driver,now).checkedUntil,status(row,viewer,now).checkedUntil):expiresAt(row);
    return {venue:row.venue_name,lat:row.lat,lng:row.lng,expires};
  }
  const expiresAt=row=>parsePacificDateTime(row.date_end)+HALF_HOUR;
  return {scopeFor,validate,canAccess,mine,check,getPickup,expiresAt,venuePin};
}
