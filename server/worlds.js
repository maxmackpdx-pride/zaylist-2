import {rideSafetyLocations} from "./rideSafetyLocations.js";
import {membersBlocked} from "./members.js";
import { eventRides } from "./rideEvents.js";
import { addNotice } from "./inbox.js";

const ROOT = "/api/worlds";
const pacific = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", hourCycle: "h23"
});
function parts(at) {
  return Object.fromEntries(pacific.formatToParts(new Date(at)).map(p => [p.type, Number(p.value)]));
}
// Six in Portland can have a different UTC offset on the next calendar day.
export function nextSix(at) {
  const p = parts(at);
  const target = Date.UTC(p.year, p.month - 1, p.day + Number(p.hour >= 6), 6);
  const guessed = target + 8 * 3600000;
  return guessed - (parts(guessed).hour - 6) * 3600000;
}
export function invitationsOpen(at) { const h = parts(at).hour; return h >= 21 || h < 6; }
function endTime(value, at) {
  if (value === "UNTIL 6 AM") return nextSix(at);
  const minutes = { "30 MIN":30, "1 HR":60, "2 HRS":120 }[value];
  if (!Number.isInteger(minutes)) fail(400, "Choose a listed duration.");
  return at + minutes * 60000;
}
function fail(status, message) { const e = new Error(message); e.worldStatus = status; throw e; }
function field(v, max, name) {
  if (typeof v !== "string" || !v.trim() || v.trim().length > max) fail(400, "Check " + name + ".");
  return v.trim();
}
function integer(v, min, max, name) {
  if (!Number.isSafeInteger(v) || v < min || v > max) fail(400, "Check " + name + ".");
  return v;
}
function choose(v, options, name) {
  if (!options.includes(v)) fail(400, "Check " + name + ".");
  return v;
}
function member(req) { if (!req.account) fail(401, "Sign in to continue."); return req.account.id; }
const PER_DAY = 86400000;

export function mountWorlds(app, db, clock = Date.now, snapshot = null) {
  const rideEvents=eventRides(db,snapshot);
  db.exec(`
    CREATE TABLE IF NOT EXISTS afterz_discovery(owner INTEGER PRIMARY KEY);
    CREATE TABLE IF NOT EXISTS afterz_rooms(id INTEGER PRIMARY KEY, host INTEGER NOT NULL, name TEXT NOT NULL, meeting TEXT NOT NULL, seats INTEGER NOT NULL, closes INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS afterz_room_chat(id INTEGER PRIMARY KEY, room INTEGER NOT NULL, sender INTEGER NOT NULL, body TEXT NOT NULL, sent INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS afterz_guests(id INTEGER PRIMARY KEY, room INTEGER NOT NULL, guest INTEGER NOT NULL, status TEXT NOT NULL, second INTEGER NOT NULL DEFAULT 0, UNIQUE(room,guest));
    CREATE TABLE IF NOT EXISTS ridez_trips(id INTEGER PRIMARY KEY, owner INTEGER NOT NULL, kind TEXT NOT NULL, direction TEXT NOT NULL, destination TEXT NOT NULL, area TEXT NOT NULL, seats INTEGER NOT NULL, expires INTEGER NOT NULL, closed INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS ridez_matches(id INTEGER PRIMARY KEY, trip INTEGER NOT NULL, guest INTEGER NOT NULL, status TEXT NOT NULL, UNIQUE(trip,guest));
    CREATE TABLE IF NOT EXISTS ridez_departures(trip INTEGER PRIMARY KEY,departs_at INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS ridez_follows(owner INTEGER NOT NULL, target INTEGER NOT NULL, PRIMARY KEY(owner,target));
    CREATE TABLE IF NOT EXISTS ridez_watch_contacts(owner INTEGER NOT NULL, ride INTEGER NOT NULL, target INTEGER NOT NULL, PRIMARY KEY(owner,ride,target));
    CREATE TABLE IF NOT EXISTS world_safety(owner INTEGER NOT NULL, world TEXT NOT NULL, target INTEGER NOT NULL, due INTEGER NOT NULL, resolved INTEGER NOT NULL DEFAULT 0, notified INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(owner,world,target));
    CREATE TABLE IF NOT EXISTS dark_adult_ack(owner INTEGER PRIMARY KEY, acknowledged INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS dark_presence(owner INTEGER PRIMARY KEY, lat REAL NOT NULL, lng REAL NOT NULL, standout INTEGER NOT NULL, radius REAL NOT NULL, mode TEXT NOT NULL, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS dark_chat(id INTEGER PRIMARY KEY, body TEXT NOT NULL, time INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS afterz_active ON afterz_rooms(closes);
    CREATE INDEX IF NOT EXISTS ridez_active ON ridez_trips(expires);
  `);
  if (!db.prepare("PRAGMA table_info(world_safety)").all().some(c=>c.name==="next_prompt")) {
    db.exec("ALTER TABLE world_safety ADD COLUMN next_prompt INTEGER; UPDATE world_safety SET next_prompt=due WHERE next_prompt IS NULL");
  }
  const safetyLocations=rideSafetyLocations(app,db,clock);
  const sql = (q, ...p) => db.prepare(q).all(...p);
  const one = (q, ...p) => db.prepare(q).get(...p);
  const run = (q, ...p) => db.prepare(q).run(...p);
  function route(verb, url, fn) {
    app[verb](ROOT + url, (req, res, next) => {
      try {
        const data = verb === "post" ? db.transaction(() => fn(req, clock())).immediate() : fn(req, clock());
        res.set("Cache-Control", "no-store").json(data);
      } catch (err) {
        if (err.worldStatus) res.status(err.worldStatus).json({error:err.message}); else next(err);
      }
    });
  }
  const discovers=uid=>!!(uid && one("SELECT 1 FROM afterz_discovery WHERE owner=?",uid));
  function afterzOnly(req,res,next) {
    if (!req.account) return res.status(401).json({error:"Sign in to discover Afterz."});
    if (!discovers(req.account.id)) return res.status(403).json({error:"Confirm you are 18 or older to discover Afterz."});
    next();
  }
  route("post","/afterz/discovery",(req)=>{
    const uid=member(req);
    if(req.body?.confirmed18!==true) fail(400,"Confirm you are at least 18 to discover Afterz.");
    run("INSERT OR IGNORE INTO afterz_discovery VALUES(?)",uid);return {ok:true};
  });
  app.use(ROOT+"/afterz",(req,res,next)=> req.method==="GET" && req.path==="/"?next():afterzOnly(req,res,next));
  app.use("/api/board/afterz",afterzOnly);
  app.use("/api/sandbox/board",(req,res,next)=>String(req.body?.world||"").toLowerCase()==="afterz"?afterzOnly(req,res,next):next());
  function room(id, time) {
    const r = one("SELECT * FROM afterz_rooms WHERE id=? AND closes>?", id, time);
    if (!r) fail(404, "This room is closed.");
    return r;
  }
  function seatsLeft(r) { return r.seats - one("SELECT COUNT(*) AS n FROM afterz_guests WHERE room=? AND status='accepted'", r.id).n; }
  function afterzRoom(r, uid) {
    const mine = r.host === uid;
    const guest = uid && one("SELECT status,second FROM afterz_guests WHERE room=? AND guest=?",r.id,uid);
    const result = {id:r.id,name:r.name,mine,spots:seatsLeft(r),status:guest?.status || null,second:!!guest?.second,closes:r.closes};
    if (mine || guest?.status === "accepted") {
      result.meeting = r.meeting;
      result.chat = sql(`SELECT * FROM (SELECT c.id,c.body,p.display_name AS name FROM afterz_room_chat c JOIN account_profiles p ON p.id=c.sender WHERE room=? ORDER BY c.id DESC LIMIT 60) ORDER BY id`,r.id);
    }
    if (mine) result.requests = sql("SELECT g.id,g.status,g.second,p.display_name AS name FROM afterz_guests g JOIN account_profiles p ON p.id=g.guest WHERE g.room=? AND g.status IN ('requested','waitlist','accepted') ORDER BY g.id", r.id);
    return result;
  }
  route("get", "/afterz", (req,time) => ({
    signedIn:!!req.account, discovery:discovers(req.account?.id),open:invitationsOpen(time),
    rooms:!discovers(req.account?.id)?[]:sql("SELECT * FROM afterz_rooms WHERE closes>? ORDER BY id DESC", time).map(r=>afterzRoom(r,req.account?.id)),
  }));
  route("post", "/afterz", (req,time) => {
    const uid=member(req), b=req.body||{};
    const name=field(b.name,60,"the room name"), meet=field(b.meeting,200,"the private meeting point"), seats=integer(b.seats,1,1000,"the number of guest spots");
    const prior=one("SELECT id FROM afterz_rooms WHERE host=? AND name=? AND closes>?",uid,name,time);
    if (prior) fail(409,"You already have an open room with this name.");
    return {id:Number(run("INSERT INTO afterz_rooms(host,name,meeting,seats,closes) VALUES(?,?,?,?,?)",uid,name,meet,seats,nextSix(time)).lastInsertRowid)};
  });
  route("post","/afterz/:id/chat",(req,time)=>{
    const uid=member(req),r=room(req.params.id,time);
    if(r.host!==uid && !one("SELECT 1 FROM afterz_guests WHERE room=? AND guest=? AND status='accepted'",r.id,uid)) fail(404,"Room chat unavailable.");
    run("INSERT INTO afterz_room_chat(room,sender,body,sent) VALUES(?,?,?,?)",r.id,uid,field(req.body?.body,500,"the message"),time);
    return {ok:true};
  });
  route("post","/afterz/:id/close",(req,time)=>{
    const uid=member(req),r=room(req.params.id,time);
    if(r.host!==uid) fail(404,"Room unavailable.");
    run("UPDATE afterz_rooms SET closes=? WHERE id=?",time,r.id);
    for(const g of sql("SELECT guest FROM afterz_guests WHERE room=? AND status IN ('accepted','waitlist','requested','reminded')",r.id)) {
      addNotice(db,g.guest,"afterz",String(r.id),"Afterz room closed",r.name);
    }
    return {ok:true};
  });
  route("post", "/afterz/:id/guest", (req,time) => {
    const uid=member(req), r=room(req.params.id,time), action=req.body?.action;
    if (uid===r.host) fail(409,"You host this room.");
    const old=one("SELECT * FROM afterz_guests WHERE room=? AND guest=?",r.id,uid);
    if (action==="cancel") {
      if(old) run("DELETE FROM afterz_reminders WHERE id=?",old.id);
      run("DELETE FROM afterz_guests WHERE room=? AND guest=?",r.id,uid);
      return {ok:true};
    }
    if (action==="remind") {
      run("INSERT OR IGNORE INTO afterz_guests(room,guest,status) VALUES(?,?,'reminded')",r.id,uid);
    } else {
      if (!invitationsOpen(time)) fail(409,"Requests open at 9 PM Portland time.");
      if (action==="request" && old?.status==="reminded") {
        run("UPDATE afterz_guests SET status=? WHERE id=?",seatsLeft(r)>0?"requested":"waitlist",old.id);
        addNotice(db,r.host,"afterz",String(r.id),"Afterz request",r.name);
      } else if (action==="second" && old?.status==="waitlist" && !old.second) {
        run("UPDATE afterz_guests SET second=1 WHERE id=?",old.id);
        addNotice(db,r.host,"afterz",String(r.id),"Second please",r.name);
      } else fail(409,"This invitation has changed. Refresh the room.");
    }
    return {ok:true};
  });
  route("post","/afterz/:id/requests/:guest",(req,time)=>{
    const uid=member(req), r=room(req.params.id,time);
    if (r.host!==uid) fail(404,"Request unavailable.");
    if (!invitationsOpen(time)) fail(409,"Invitations open at 9 PM Portland time.");
    const g=one("SELECT * FROM afterz_guests WHERE room=? AND id=?",r.id,req.params.guest);
    if (!g) fail(404,"Request unavailable.");
    const status=choose(req.body?.status,["accepted","waitlist","declined","revoked"],"the invitation decision");
    if(status==="revoked"?g.status!=="accepted":!["requested","waitlist"].includes(g.status)) fail(409,"This request has changed.");
    if (status==="accepted" && seatsLeft(r)<1) fail(409,"This room is full.");
    run("UPDATE afterz_guests SET status=? WHERE id=?",status,g.id);
    addNotice(db,g.guest,"afterz",String(r.id),status==="accepted"?"You’re in":status==="waitlist"?"You’re on the waitlist":status==="revoked"?"Invitation revoked":"Request declined",r.name);
    if (status==="accepted" && seatsLeft(r)===0) {
      for (const pending of sql("SELECT guest FROM afterz_guests WHERE room=? AND status='requested'",r.id)) {
        addNotice(db,pending.guest,"afterz",String(r.id),"You’re on the waitlist",r.name);
      }
      run("UPDATE afterz_guests SET status='waitlist' WHERE room=? AND status='requested'",r.id);
    }
    return {ok:true};
  });

  // Match the production mutual-follow requirement for trusted check-in recipients.
  route("post","/ridez/follow",(req)=>{
    const uid=member(req), handle=field(req.body?.handle,33,"the member handle").replace(/^@/,"");
    const recipient=one("SELECT id FROM account_profiles WHERE handle=? COLLATE NOCASE",handle)?.id;
    if(!recipient || recipient===uid || membersBlocked(db,uid,recipient)) fail(404,"Member unavailable.");
    if(req.body?.enabled===false) run("DELETE FROM ridez_follows WHERE owner=? AND target=?",uid,recipient);
    else if(run("INSERT OR IGNORE INTO ridez_follows VALUES(?,?)",uid,recipient).changes) addNotice(db,recipient,"ride","contacts","New follower","Open Ridez safety contacts.");
    return {ok:true};
  });
  function contacts(uid) {
    return sql(`SELECT p.handle,
      EXISTS(SELECT 1 FROM ridez_follows f WHERE f.owner=? AND f.target=p.id) AS following,
      EXISTS(SELECT 1 FROM ridez_follows f WHERE f.owner=p.id AND f.target=?) AS follower
      FROM account_profiles p WHERE p.id IN(SELECT owner FROM ridez_follows WHERE target=? UNION SELECT target FROM ridez_follows WHERE owner=?) ORDER BY p.handle`,uid,uid,uid,uid);
  }
  function trip(id,time) {
    const r=one("SELECT * FROM ridez_trips WHERE id=? AND expires>?",id,time);
    if (!r) fail(404,"This ride listing has expired.");
    return r;
  }
  function available(t) {
    return t.seats-one("SELECT COUNT(*) AS n FROM ridez_matches WHERE trip=? AND status='accepted'",t.id).n;
  }
  const hasSettings=!!one("SELECT 1 FROM sqlite_master WHERE type='table' AND name='account_settings'");
  const shareMeeting=uid=>hasSettings && !!one("SELECT share_location FROM account_settings WHERE id=?",uid)?.share_location;
  route("post","/ridez/safety-location",(req,time)=>{
    const owner=member(req), body=req.body || {}, ride=integer(body.target,1,Number.MAX_SAFE_INTEGER,"the ride");
    return safetyLocations.update(owner,ride,time,body);
  });
  route("post","/ridez/check-in",(req,time)=>rideEvents.check(member(req),time,req.body||{}));
  route("get","/ridez/map",(req,time)=>{
    const viewer=req.account?.id;
    if(!viewer) return [];
    const offers=sql(`SELECT t.*,e.event_id,e.occurrence,d.departs_at,
      EXISTS(SELECT 1 FROM ridez_matches m WHERE m.trip=t.id AND m.guest=? AND m.status='accepted') AS mySeat
      FROM ridez_trips t JOIN ridez_event_trips e ON e.trip=t.id LEFT JOIN ridez_departures d ON d.trip=t.id
      WHERE t.kind='offer' AND t.closed=0 AND t.expires>? ORDER BY t.id`,viewer,time);
    return offers.flatMap(t=>{
      if(membersBlocked(db,t.owner,viewer)) return [];
      const seats=available(t),mine=t.owner===viewer;
      if(!seats && !mine && !t.mySeat) return [];
      const venue=rideEvents.venuePin(t,t.owner,viewer,t.direction==="departing",time);
      if(!venue) return [];
      return [{id:t.id,...venue,seatsLeft:seats,direction:t.direction,departsAt:t.departs_at,
        mySeat:!!t.mySeat,acceptedCount:mine?t.seats-seats:null,expires:Math.min(venue.expires,t.expires)}];
    });
  });
  route("get","/ridez",(req,time)=>{
    const uid=req.account?.id;
    if (!uid) return {signedIn:false,trips:[],checks:[],contacts:[]};
    const trips=sql(`SELECT * FROM ridez_trips t WHERE (expires>? AND closed=0) OR
      (expires>? AND (owner=? OR EXISTS(SELECT 1 FROM ridez_matches m WHERE m.trip=t.id AND guest=?))) ORDER BY id DESC`,time,time-7*PER_DAY,uid,uid)
      .filter(t=>{const scope=rideEvents.scopeFor(t.id);return !membersBlocked(db,t.owner,uid) && rideEvents.canAccess(scope,uid,time,t.direction==="departing") && rideEvents.canAccess(scope,t.owner,time,t.direction==="departing");})
      .map(t=>{
        const mine=t.owner===uid;
        const event=rideEvents.scopeFor(t.id);
        const myMatch=one("SELECT id,status FROM ridez_matches WHERE trip=? AND guest=?",t.id,uid);
        return {id:t.id,mine,ownerName:one("SELECT display_name FROM account_profiles WHERE id=?",t.owner)?.display_name || "Member",kind:t.kind,direction:t.direction,destination:t.destination,area:t.area,seatsLeft:available(t),closed:!!t.closed || t.expires<=time,
          eventId:event?.event_id??null,occurrence:event?.occurrence??null,
          ...(!t.closed && t.expires>time && (mine || (myMatch?.status==="accepted" && shareMeeting(t.owner))) ? {meeting:rideEvents.getPickup(t.id)||null} : {}),
          match:myMatch || null,...(mine?{requests:sql("SELECT m.id,m.status,p.display_name AS name FROM ridez_matches m JOIN account_profiles p ON p.id=m.guest WHERE m.trip=? ORDER BY m.id",t.id)}:{})};
      });
    return {signedIn:true,trips,shareMeeting:shareMeeting(uid),events:rideEvents.mine(uid,time),checks:safetyList(uid,"ridez").map(check=>({...check,location:safetyLocations.saved(uid,check.target,time)})),contacts:contacts(uid),safetyAlerts:safetyLocations.alerts(uid,time)};
  });
  route("post","/ridez",(req,time)=>{
    const uid=member(req), b=req.body||{};
    const kind=choose(b.kind,["request","offer"],"the ride type"), direction=choose(b.direction,["going","departing"],"the ride direction");
    const event=b.eventId==null?null:rideEvents.validate(b.eventId,b.occurrence,uid,time,direction==="departing");
    const destination=event?String(event.venue_name||event.title):field(b.destination,70,"the destination"), area=field(b.area,70,"the neighborhood");
    const meeting=b.meeting?field(b.meeting,140,"the private meeting point"):null;
    if(meeting && !shareMeeting(uid)) fail(403,"Turn on Share my location in Settings to share a meeting point.");
    const seats=kind==="offer"?integer(b.seats,1,8,"available seats"):1;
    const expires=event?rideEvents.expiresAt(event):time+PER_DAY;
    let departsAt=null;
    if(b.departsAt!=null) {
      departsAt=integer(b.departsAt,time+1,expires,"a departure before the ride expires");
      if(kind!=="offer" || !event) fail(400,"Choose an event carpool for this departure.");
    }
    const old=one(`SELECT t.id FROM ridez_trips t LEFT JOIN ridez_event_trips e ON e.trip=t.id
      WHERE owner=? AND kind=? AND direction=? AND destination=? AND area=? AND closed=0 AND expires>?
      AND e.event_id IS ? AND e.occurrence IS ?`,uid,kind,direction,destination,area,time,event?.id??null,event?.date_start??null);
    if (old) fail(409,"This route is already posted.");
    const id=Number(run("INSERT INTO ridez_trips(owner,kind,direction,destination,area,seats,expires) VALUES(?,?,?,?,?,?,?)",uid,kind,direction,destination,area,seats,expires).lastInsertRowid);
    if(departsAt!==null)run("INSERT INTO ridez_departures VALUES(?,?)",id,departsAt);
    if(event)run("INSERT INTO ridez_event_trips VALUES(?,?,?)",id,event.id,event.date_start);
    if(meeting)run("INSERT INTO ridez_pickups VALUES(?,?)",id,meeting);
    return {id};
  });
  route("post","/ridez/:id/respond",(req,time)=>{
    const uid=member(req), t=trip(req.params.id,time);
    const scope=rideEvents.scopeFor(t.id);
    if (membersBlocked(db,t.owner,uid) || !rideEvents.canAccess(scope,uid,time,t.direction==="departing") || !rideEvents.canAccess(scope,t.owner,time,t.direction==="departing")) fail(404,"Ride unavailable.");
    if (t.closed || t.owner===uid || !available(t)) fail(409,"This ride is unavailable.");
    const old=one("SELECT * FROM ridez_matches WHERE trip=? AND guest=?",t.id,uid);
    if (old) fail(409,"You already responded to this ride.");
    run("INSERT INTO ridez_matches(trip,guest,status) VALUES(?,?,'pending')",t.id,uid);
    addNotice(db,t.owner,"ride",String(t.id),t.kind==="offer"?"Seat requested":"Ride offered",t.destination);
    return {ok:true};
  });
  route("post","/ridez/:id/requests/:match",(req,time)=>{
    const uid=member(req), t=trip(req.params.id,time);
    const m=one("SELECT * FROM ridez_matches WHERE id=? AND trip=?",req.params.match,t.id);
    if (!m || (uid!==t.owner && uid!==m.guest)) fail(404,"Ride response unavailable.");
    const status=choose(req.body?.status,["accepted","declined","withdrawn"],"the ride decision");
    if (t.closed || (status==="withdrawn"?uid!==m.guest || !["pending","accepted"].includes(m.status):uid!==t.owner || m.status!=="pending")) fail(409,"This ride response has changed.");
    const scope=rideEvents.scopeFor(t.id);
    if(status==="accepted" && (membersBlocked(db,t.owner,m.guest) || !rideEvents.canAccess(scope,uid,time,t.direction==="departing") || !rideEvents.canAccess(scope,m.guest,time,t.direction==="departing"))) fail(409,"Both members must still be eligible for this event ride.");
    if (status==="accepted" && available(t)<1) fail(409,"There are no seats left.");
    run("UPDATE ridez_matches SET status=? WHERE id=?",status,m.id);
    addNotice(db,uid===t.owner?m.guest:t.owner,"ride",String(t.id),"Ride "+status,t.destination);
    if (status==="accepted" && available(t)===0) {
      for (const other of sql("SELECT * FROM ridez_matches WHERE trip=? AND status='pending'",t.id)) {
        run("UPDATE ridez_matches SET status='declined' WHERE id=?",other.id);
        addNotice(db,other.guest,"ride",String(t.id),"Ride filled",t.destination);
      }
    }
    return {ok:true};
  });
  route("post","/ridez/:id/close",(req,time)=>{
    const uid=member(req),t=trip(req.params.id,time);
    if(t.owner!==uid) fail(404,"Ride unavailable.");
    if(!t.closed) {
      run("UPDATE ridez_trips SET closed=1 WHERE id=?",t.id);
      for(const m of sql("SELECT guest FROM ridez_matches WHERE trip=? AND status IN ('pending','accepted')",t.id)) {
        addNotice(db,m.guest,"ride",String(t.id),"Ride closed",t.destination);
      }
    }
    return {ok:true};
  });

  function safetyList(uid, world) {
    return sql("SELECT target,due,resolved FROM world_safety WHERE owner=? AND world=? ORDER BY due DESC",uid,world);
  }
  route("get","/zaydark/consent",req=>({signedIn:!!req.account, acknowledged:!!(req.account && one("SELECT 1 FROM dark_adult_ack WHERE owner=?",req.account.id))}));
  route("post","/zaydark/consent",(req,time)=>{
    const uid=member(req);
    if(req.body?.adult!==true) fail(400,"Confirm you are 18 or older to enter.");
    run("INSERT OR IGNORE INTO dark_adult_ack VALUES(?,?)",uid,time);
    return {acknowledged:true};
  });
  app.use(ROOT+"/zaydark",(req,res,next)=>{
    if(!req.account) return res.status(401).json({error:"Sign in to enter ZayDark."});
    if(!one("SELECT 1 FROM dark_adult_ack WHERE owner=?",req.account.id)) return res.status(403).json({error:"Confirm you are 18 or older to enter."});
    next();
  });
  route("post","/:world/safety",(req,time)=>{
    const uid=member(req), world=choose(req.params.world,["ridez","zaydark"],"the check-in"), b=req.body||{};
    const target=world==="ridez"?integer(b.target,1,Number.MAX_SAFE_INTEGER,"the ride"):0;
    if(b.action==="resolve") {
      run("UPDATE world_safety SET resolved=1 WHERE owner=? AND world=? AND target=?",uid,world,target);
    } else {
      if(world==="ridez") {
        const t=trip(target,time);
        const match=one("SELECT id FROM ridez_matches WHERE trip=? AND status='accepted' AND (?=? OR guest=?)",target,uid,t.owner,uid);
        if(!match || t.closed) fail(403,"A matched ride is required.");
        const handles=Array.isArray(b.contacts)?[...new Set(b.contacts)]:[];
        if(!b.consent || !handles.length || handles.length>3) fail(400,"Choose one to three mutual followers and confirm the alert.");
        const ids=handles.map(handle=>typeof handle==="string" && one(`SELECT p.id FROM account_profiles p JOIN ridez_follows f ON f.owner=? AND f.target=p.id
          JOIN ridez_follows other ON other.owner=p.id AND other.target=? WHERE p.handle=? COLLATE NOCASE`,uid,uid,handle)?.id);
        if(ids.some(id=>!id || membersBlocked(db,uid,id))) fail(400,"Choose one to three members you mutually follow.");
        run("DELETE FROM ridez_watch_contacts WHERE owner=? AND ride=?",uid,target);
        for(const id of ids) run("INSERT INTO ridez_watch_contacts VALUES(?,?,?)",uid,target,id);
      }
      const due=endTime(b.duration,time);
      run(`INSERT INTO world_safety(owner,world,target,due,next_prompt) VALUES(?,?,?,?,?)
        ON CONFLICT(owner,world,target) DO UPDATE SET due=excluded.due,next_prompt=excluded.due,resolved=0,notified=0`,uid,world,target,due,due);
    }
    return {ok:true};
  });
  const sweep=db.transaction(time=>{
    safetyLocations.purge.run(time);
    run("UPDATE world_safety SET resolved=1 WHERE world='ridez' AND resolved=0 AND target IN (SELECT id FROM ridez_trips WHERE expires<=?)",time);
    run("DELETE FROM dark_presence WHERE expires<=?",time);
    run("DELETE FROM ridez_at_venue WHERE expires<=?",time);
    for(const s of sql("SELECT * FROM world_safety WHERE resolved=0 AND notified<4 AND next_prompt<=?",time)) {
      if(s.world==="zaydark" || s.notified<3) {
        addNotice(db,s.owner,s.world==="ridez"?"ride":"zaydark",String(s.target),"Safety check-in due","Open your check-in to confirm you are safe.");
      } else {
        const trusted=sql(`SELECT c.target FROM ridez_watch_contacts c
          JOIN ridez_follows mine ON mine.owner=c.owner AND mine.target=c.target
          JOIN ridez_follows theirs ON theirs.owner=c.target AND theirs.target=c.owner WHERE c.owner=? AND c.ride=?`,s.owner,s.target);
        const person=one("SELECT handle FROM account_profiles WHERE id=?",s.owner);
        for(const c of trusted.filter(c=>!membersBlocked(db,s.owner,c.target))) addNotice(db,c.target,"ride","contacts","Ride check-in overdue","@"+person.handle+" missed three check-in prompts.");
      }
      run("UPDATE world_safety SET notified=?,next_prompt=? WHERE owner=? AND world=? AND target=?",s.world==="zaydark"?4:s.notified+1,time+60000,s.owner,s.world,s.target);
    }
    if(invitationsOpen(time)) {
      for(const g of sql(`SELECT g.id,g.guest,r.id AS room,r.name FROM afterz_guests g JOIN afterz_rooms r ON g.room=r.id WHERE g.status='reminded' AND r.closes>?`,time)) {
        if(!one("SELECT id FROM afterz_reminders WHERE id=?",g.id)) {
          addNotice(db,g.guest,"afterz",String(g.room),"Afterz requests are open",g.name);
          run("INSERT INTO afterz_reminders(id) VALUES(?)",g.id);
        }
      }
    }
  });
  db.exec("CREATE TABLE IF NOT EXISTS afterz_reminders(id INTEGER PRIMARY KEY)");
  const timer=setInterval(()=>{try{sweep.immediate(clock());}catch(error){console.error("World timer:",error.message);}},15000);
  timer.unref();
  const listeners=new Set();
  const chat=()=>sql("SELECT id,body,time FROM (SELECT id,body,time FROM dark_chat ORDER BY id DESC LIMIT 75) ORDER BY id");
  route("get","/zaydark",(req,time)=>{
    const uid=member(req);
    const presence=one("SELECT standout,radius,mode,expires FROM dark_presence WHERE owner=? AND expires>?",uid,time);
    return {presence:presence || null,check:safetyList(uid,"zaydark")[0] || null,chat:chat()};
  });
  route("get","/zaydark/dots",(req,time)=>{
    const viewer=one("SELECT lat,lng,radius FROM dark_presence WHERE owner=? AND expires>?",req.account.id,time);
    const dots=sql("SELECT lat,lng,max(standout) AS standOut FROM dark_presence WHERE expires>? GROUP BY lat,lng",time);
    if(!viewer) return dots;
    const lngMiles=69.17*Math.cos(viewer.lat*Math.PI/180);
    return dots.filter(p=>Math.hypot((p.lat-viewer.lat)*69.05,(p.lng-viewer.lng)*lngMiles)<=viewer.radius);
  });
  route("post","/zaydark/presence",(req,time)=>{
    const uid=member(req),b=req.body||{};
    if(b.visible===false) {
      run("DELETE FROM dark_presence WHERE owner=?",uid);
    } else {
      const lat=b.lat,lng=b.lng, radius=b.radius;
      if(!Number.isFinite(lat)||lat < -85||lat>85||!Number.isFinite(lng)||Math.abs(lng)>180) fail(400,"Choose a location to join the map.");
      if(!Number.isFinite(radius)||radius<0.5||radius>10) fail(400,"Choose a radius from 0.5 to 10 miles.");
      const mode=choose(b.mode,["LOOKING","CHILL","CHAT"],"the status"), expires=endTime(b.duration,time);
      // Accept only the coarse grid cell emitted by the client. Never persist coordinates from a device fix.
      const cellLat=Math.round(lat*20)/20,cellLng=Math.round(lng*20)/20;
      run(`INSERT INTO dark_presence(owner,lat,lng,standout,radius,mode,expires) VALUES(?,?,?,?,?,?,?)
        ON CONFLICT(owner) DO UPDATE SET lat=excluded.lat,lng=excluded.lng,standout=excluded.standout,radius=excluded.radius,mode=excluded.mode,expires=excluded.expires`,uid,cellLat,cellLng,b.standOut===true?1:0,radius,mode,expires);
    }
    return {ok:true};
  });
  app.get(ROOT+"/zaydark/stream",(req,res)=>{
    if(!req.account) return res.status(401).json({error:"Sign in for city chat."});
    res.set({"Content-Type":"text/event-stream","Cache-Control":"no-store","X-Accel-Buffering":"no"});
    res.flushHeaders();
    res.write("data: "+JSON.stringify(chat())+"\n\n");
    const send=()=>res.write("data: "+JSON.stringify(chat())+"\n\n");
    listeners.add(send);
    const ping=setInterval(()=>res.write(": keep-alive\n\n"),20000);
    const renew=setTimeout(()=>res.end(),60000);
    req.on("close",()=>{clearInterval(ping);clearTimeout(renew);listeners.delete(send);});
  });
  route("post","/zaydark/chat",(req,time)=>{
    member(req);
    const body=field(req.body?.body,240,"the message");
    run("INSERT INTO dark_chat(body,time) VALUES(?,?)",body,time);
    queueMicrotask(()=>{for(const send of listeners) send();});
    return {ok:true};
  });
  return {sweep:()=>sweep.immediate(clock()),close:()=>clearInterval(timer)};
}
