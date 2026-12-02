import {randomUUID} from "node:crypto";
import {nightCohosts} from "./nightCohosts.js";
import {nightCatalogue,mountDarkEvents} from "./nightEvents.js";
import {afterzInvitations} from "./afterzInvitations.js";
import {mountDarkParties,visibleDarkParty} from "./darkParties.js";
import { mountDarkDeck } from "./darkDeck.js";
import { darkPeerKey } from "./rooms.js";
import { eligibleBirthDate } from "../src/shared/adultAge.js";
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
  const rideEvents=eventRides(db,snapshot),catalogue=nightCatalogue(snapshot);
  db.exec(`
    CREATE TABLE IF NOT EXISTS afterz_links(room INTEGER PRIMARY KEY,token TEXT UNIQUE NOT NULL);
    CREATE TABLE IF NOT EXISTS afterz_link_views(room INTEGER NOT NULL,member INTEGER NOT NULL,PRIMARY KEY(room,member));
    CREATE TABLE IF NOT EXISTS afterz_rides(id INTEGER PRIMARY KEY,room INTEGER NOT NULL,owner INTEGER NOT NULL,kind TEXT NOT NULL,area TEXT NOT NULL,seats INTEGER NOT NULL,UNIQUE(room,owner,kind));
    CREATE TABLE IF NOT EXISTS afterz_details(room INTEGER PRIMARY KEY,spec TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS afterz_audiences(owner INTEGER PRIMARY KEY,picks TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS afterz_discovery(owner INTEGER PRIMARY KEY);
    CREATE TABLE IF NOT EXISTS afterz_rooms(id INTEGER PRIMARY KEY, host INTEGER NOT NULL, name TEXT NOT NULL, meeting TEXT NOT NULL, seats INTEGER NOT NULL, closes INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS afterz_room_chat(id INTEGER PRIMARY KEY, room INTEGER NOT NULL, sender INTEGER NOT NULL, body TEXT NOT NULL, sent INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS afterz_guests(id INTEGER PRIMARY KEY, room INTEGER NOT NULL, guest INTEGER NOT NULL, status TEXT NOT NULL, second INTEGER NOT NULL DEFAULT 0, UNIQUE(room,guest));
    CREATE TABLE IF NOT EXISTS ridez_trips(id INTEGER PRIMARY KEY, owner INTEGER NOT NULL, kind TEXT NOT NULL, direction TEXT NOT NULL, destination TEXT NOT NULL, area TEXT NOT NULL, seats INTEGER NOT NULL, expires INTEGER NOT NULL, closed INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS ridez_tip_profiles(owner INTEGER PRIMARY KEY,cash TEXT NOT NULL,venmo TEXT NOT NULL,attach INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS ridez_tip_receipts(trip INTEGER NOT NULL,rider INTEGER NOT NULL,cash TEXT NOT NULL,venmo TEXT NOT NULL,PRIMARY KEY(trip,rider));
    CREATE TABLE IF NOT EXISTS ridez_matches(id INTEGER PRIMARY KEY, trip INTEGER NOT NULL, guest INTEGER NOT NULL, status TEXT NOT NULL, UNIQUE(trip,guest));
    CREATE TABLE IF NOT EXISTS ridez_follows(owner INTEGER NOT NULL, target INTEGER NOT NULL, PRIMARY KEY(owner,target));
    CREATE TABLE IF NOT EXISTS ridez_watch_contacts(owner INTEGER NOT NULL, ride INTEGER NOT NULL, target INTEGER NOT NULL, PRIMARY KEY(owner,ride,target));
    CREATE TABLE IF NOT EXISTS world_safety(owner INTEGER NOT NULL, world TEXT NOT NULL, target INTEGER NOT NULL, due INTEGER NOT NULL, resolved INTEGER NOT NULL DEFAULT 0, notified INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(owner,world,target));
    CREATE TABLE IF NOT EXISTS dark_adult_consent_v2(owner INTEGER PRIMARY KEY, acknowledged INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS dark_presence(owner INTEGER PRIMARY KEY, lat REAL NOT NULL, lng REAL NOT NULL, standout INTEGER NOT NULL, radius REAL NOT NULL, mode TEXT NOT NULL, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS dark_chat(id INTEGER PRIMARY KEY, body TEXT NOT NULL, time INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS afterz_active ON afterz_rooms(closes);
    CREATE INDEX IF NOT EXISTS ridez_active ON ridez_trips(expires);
  `);
  if (!db.prepare("PRAGMA table_info(world_safety)").all().some(c=>c.name==="next_prompt")) {
    db.exec("ALTER TABLE world_safety ADD COLUMN next_prompt INTEGER; UPDATE world_safety SET next_prompt=due WHERE next_prompt IS NULL");
  }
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
  const discovers=uid=>!!(uid && !invites.banned(uid,clock()) && one("SELECT 1 FROM afterz_discovery WHERE owner=?",uid));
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
  function sharedRoom(token,viewer,time){
    const r=one("SELECT r.* FROM afterz_rooms r JOIN afterz_links l ON l.room=r.id WHERE l.token=? AND r.closes>?",token,time);
    if(!r||invites.banned(r.host,time)||viewer && (invites.banned(viewer,time)||invites.blocked(r,viewer)) || spec(r).theme==="Sex Party" && !(viewer&&discovers(viewer)&&visibleRoom(r,viewer,time,true)))fail(404,"This invitation is unavailable.");
    return r;
  }
  route("get","/afterz/share/:token",(req,time)=>{
    const r=sharedRoom(req.params.token,req.account?.id,time),dark=spec(r).profileMode==="ZayDark";
    const host=dark?one("SELECT persona AS name FROM dark_profiles WHERE owner=?",r.host):one("SELECT display_name AS name FROM account_profiles WHERE id=?",r.host);
    return {title:r.name,host:host?.name||"Host",closes:r.closes};
  });
  app.use(ROOT+"/afterz",(req,res,next)=> req.method==="GET" && req.path==="/"?next():afterzOnly(req,res,next));
  app.use("/api/board/afterz",afterzOnly);
  app.use("/api/sandbox/board",(req,res,next)=>String(req.body?.world||"").toLowerCase()==="afterz"?afterzOnly(req,res,next):next());
  const audiences=["Everyone 18+","Gay men","Bi/pan men","Couples","Women","Trans & enby folks","Bears","Kink folks"];
  const picks=uid=>JSON.parse(one("SELECT picks FROM afterz_audiences WHERE owner=?",uid)?.picks||"[]");
  const spec=r=>JSON.parse(one("SELECT spec FROM afterz_details WHERE room=?",r.id)?.spec||"{}");
  function visibleRoom(r,uid,time=clock(),skipLink=false){
    if(!uid || invites.banned(uid,time) || invites.banned(r.host,time) || invites.blocked(r,uid))return false;
    const s=spec(r);
    if(!skipLink && s.linkOnly && r.host!==uid && !one("SELECT 1 FROM afterz_link_views WHERE room=? AND member=? UNION SELECT 1 FROM afterz_invites WHERE room=? AND member=? AND state='pending' UNION SELECT 1 FROM afterz_guests WHERE room=? AND guest=? UNION SELECT 1 FROM night_cohosts WHERE world='afterz' AND room=? AND member=?",r.id,uid,r.id,uid,r.id,uid,r.id,uid))return false;
    if(s.eventId && !catalogue.get(s.eventId,time) && r.host!==uid && !one("SELECT 1 FROM afterz_guests WHERE room=? AND guest=? AND status='accepted'",r.id,uid))return false;
    return r.host===uid || !s.audience || s.audience==="Everyone 18+" || picks(uid).includes(s.audience);
  }
  const cohosts=nightCohosts(db,"afterz");
  const invites=afterzInvitations(db,route,{room,spec,visible:(r,uid,time)=>visibleRoom(r,uid,time,true),seatsLeft,catalogue});
  app.locals.afterzVisible=(id,uid)=>{const r=one("SELECT * FROM afterz_rooms WHERE id=? AND closes>?",id,clock());return !!(r && discovers(uid) && visibleRoom(r,uid));};
  app.locals.nightInviteVisible=(n,uid)=>{
    const time=clock();
    if(n.world==="afterz"&&!app.locals.afterzVisible(n.room,uid))return false;
    if(n.world==="party"){
      const r=one("SELECT * FROM dark_parties WHERE id=? AND starts>?",n.room,time);
      if(!r||!one("SELECT 1 FROM dark_adult_consent_v2 WHERE owner=?",uid)||!one("SELECT 1 FROM dark_night WHERE owner=? AND ends>?",uid,time)||!visibleDarkParty(db,r,uid))return false;
    }
    if(n.purpose==="cohost")return !!one("SELECT 1 FROM night_cohosts WHERE world=? AND room=? AND member=? AND state='pending'",n.world,n.room,uid);
    return !!invites.source(n.room,uid) && !one("SELECT 1 FROM afterz_guests WHERE room=? AND guest=? AND status IN ('accepted','revoked','declined')",n.room,uid);
  };
  route("post","/afterz/audiences",req=>{
    const selected=req.body?.picks;
    if(!Array.isArray(selected)||selected.some(s=>!audiences.includes(s)))fail(400,"Choose audiences from the list.");
    run("INSERT INTO afterz_audiences VALUES(?,?) ON CONFLICT(owner) DO UPDATE SET picks=excluded.picks",member(req),JSON.stringify([...new Set(selected)]));return {ok:true};
  });
  function room(id, time) {
    const r = one("SELECT * FROM afterz_rooms WHERE id=? AND closes>?", id, time);
    if (!r) fail(404, "This room is closed.");
    return r;
  }
  function seatsLeft(r) { return Math.max(0,r.seats - one("SELECT COUNT(*) AS n FROM afterz_guests WHERE room=? AND status='accepted'", r.id).n); }
  function afterzRoom(r, uid) {
    const mine = r.host === uid, chair=cohosts.get(r.id), manage=mine || chair?.member===uid && chair.state==="accepted";
    const guest = uid && one("SELECT status,second FROM afterz_guests WHERE room=? AND guest=?",r.id,uid);
    const result = {...spec(r),id:r.id,name:r.name,mine,manage,cohost:chair?.member===uid?chair.state:null,...(mine?{hasCohost:!!chair}:{}),spots:seatsLeft(r),status:guest?.status || null,second:!!guest?.second,closes:r.closes};
    if(mine)result.share=one("SELECT token FROM afterz_links WHERE room=?",r.id)?.token;
    const offer=invites.source(r.id,uid);if(offer && !["accepted","revoked","declined"].includes(guest?.status))result.invite=offer;
    if (mine || guest?.status === "accepted") {
      result.meeting = r.meeting;
      result.chat = sql(`SELECT * FROM (SELECT c.id,c.body,p.display_name AS name FROM afterz_room_chat c JOIN account_profiles p ON p.id=c.sender WHERE room=? ORDER BY c.id DESC LIMIT 60) ORDER BY id`,r.id);
    }
    if (manage) result.requests = sql("SELECT g.id,g.status,g.second,p.display_name AS name FROM afterz_guests g JOIN account_profiles p ON p.id=g.guest WHERE g.room=? AND g.status IN ('requested','waitlist','accepted') ORDER BY g.id", r.id);
    if(result.profileMode==="ZayDark") {
      if(result.chat)result.chat=sql("SELECT c.id,c.body,COALESCE(d.persona,'Anonymous') AS name FROM afterz_room_chat c LEFT JOIN dark_profiles d ON d.owner=c.sender WHERE c.room=? ORDER BY c.id DESC LIMIT 60",r.id).reverse();
      if(manage)result.requests=sql("SELECT g.id,g.status,g.second,COALESCE(d.persona,'Anonymous') AS name FROM afterz_guests g LEFT JOIN dark_profiles d ON d.owner=g.guest WHERE g.room=? AND g.status IN ('requested','waitlist','accepted') ORDER BY g.id",r.id);
    }
    if(result.requests)result.requests=result.requests.filter(g=>{const target=one("SELECT guest FROM afterz_guests WHERE id=?",g.id).guest;return visibleRoom(r,target);});
    if(result.chat && app.locals.roomChat)result.chat=app.locals.roomChat.read("afterz",r.id,uid).map(({id,name,body})=>({id,name,body}));
    return result;
  }
  route("get", "/afterz", (req,time) => ({
    canModerate:req.account?.role==="owner",signedIn:!!req.account, discovery:discovers(req.account?.id),open:invitationsOpen(time),audiences:req.account?picks(req.account.id):[],
    events:discovers(req.account?.id)?catalogue.eligible(time):[],
    rooms:!discovers(req.account?.id)?[]:sql("SELECT * FROM afterz_rooms WHERE closes>? ORDER BY id DESC", time).filter(r=>visibleRoom(r,req.account?.id)).map(r=>afterzRoom(r,req.account?.id)),
  }));
  route("post", "/afterz", (req,time) => {
    const uid=member(req), b=req.body||{};
    const name=field(b.name,60,"the room name"), meet=field(b.meeting,200,"the private meeting point"), seats=integer(b.seats,1,500,"the number of guest spots");
    const prior=one("SELECT id FROM afterz_rooms WHERE host=? AND name=? AND closes>?",uid,name,time);
    if (prior) fail(409,"You already have an open room with this name.");
    const theme=choose(b.theme??"Chill",["Chill","Cozy","Sex Party","Keep Dancing","Sunrise"],"a theme"),adult=theme==="Sex Party";
    const optional=(v,max,name)=>v?field(v,max,name):"";
    const event=Number.isSafeInteger(b.eventId)?catalogue.get(b.eventId,time):null;
    if((b.eventId!=null && (!Number.isSafeInteger(b.eventId)||!event||event.occurrence!==b.occurrence)) || (!event&&b.eventName))fail(400,"Choose an eligible public event occurrence.");
    const starts=event?.ends??(b.starts?integer(b.starts,time,time+3*PER_DAY,"the start within three days"):time);
    const details={theme,starts,linkOnly:!event&&b.linkOnly===true,eventName:event?.title||"",...(event?{eventId:event.id,occurrence:event.occurrence}:{}),area:optional(b.area,70,"the public area"),bring:optional(b.bring,160,"Please bring"),tone:optional(b.tone,180,"the tone"),
      atMax:choose(b.atMax??"Waiting list",["Request only","Waiting list"],"the capacity rule"),
      audience:adult?choose(b.audience,audiences,"the audience"):"Everyone 18+",profileMode:adult?choose(b.profileMode,["ZayDark","Zaylist"],"the profile mode"):"Zaylist",photoPolicy:adult?field(b.photoPolicy,160,"the photo policy"):""};
    if(details.profileMode==="ZayDark" && !one("SELECT 1 FROM dark_profiles WHERE owner=?",uid))fail(409,"Create a ZayDark profile before hosting in this mode.");
    const id=Number(run("INSERT INTO afterz_rooms(host,name,meeting,seats,closes) VALUES(?,?,?,?,?)",uid,name,meet,seats,nextSix(starts)).lastInsertRowid);
    run("INSERT INTO afterz_details VALUES(?,?)",id,JSON.stringify(details));const r=room(id,time);run("INSERT INTO afterz_links VALUES(?,?)",id,randomUUID());invites.defaults(r,time);
    if(b.cohost){if(!adult)fail(400,"A cohost is available for a Sex Party.");cohosts.fromForm(b.cohost,uid,details.profileMode==="ZayDark",time,target=>discovers(target)&&visibleRoom(r,target,time,true),id);}
    return {id};
  });
  route("post","/afterz/share/:token",(req,time)=>{
    const uid=member(req),r=sharedRoom(req.params.token,uid,time);if(!visibleRoom(r,uid,time,true))fail(404,"This invitation is unavailable.");
    run("INSERT OR IGNORE INTO afterz_link_views VALUES(?,?)",r.id,uid);return {id:r.id};
  });
  route("get","/afterz/cohost-choices",(req,time)=>{
    const dark=req.query.mode==="ZayDark";return {choices:cohosts.candidates(member(req),dark,time).filter(p=>discovers(p.member)).map(({key,name})=>({key,name}))};
  });
  route("post","/afterz/:id/cohost",(req,time)=>{
    const uid=member(req),r=room(req.params.id,time),b=req.body||{},prior=cohosts.get(r.id);
    if(spec(r).theme!=="Sex Party"||!visibleRoom(r,uid))fail(404,"Room unavailable.");
    if(b.action==="offer" && r.host===uid && !prior){
      const g=one("SELECT guest FROM afterz_guests WHERE room=? AND id=? AND status='accepted'",r.id,b.guest??-1);
      if(!g||!visibleRoom(r,g.guest))fail(404,"Guest unavailable.");cohosts.offer(r.id,g.guest,r.host);
    }else if(b.action==="accept" && prior?.member===uid && prior.state==="pending"){
      cohosts.accept(r.id,uid);run("INSERT INTO afterz_guests(room,guest,status) VALUES(?,?,'accepted') ON CONFLICT(room,guest) DO UPDATE SET status='accepted'",r.id,uid);
    }else if(b.action==="decline" && prior?.member===uid || b.action==="withdraw" && r.host===uid && prior)cohosts.clear(r.id);
    else fail(404,"Cohost invitation unavailable.");
    return {ok:true};
  });
  function admittedRideRoom(req,time){
    const uid=member(req),r=room(req.params.id,time);
    if(!visibleRoom(r,uid) || (r.host!==uid && !one("SELECT 1 FROM afterz_guests WHERE room=? AND guest=? AND status='accepted'",r.id,uid)))fail(404,"Guest rides unavailable.");
    return r;
  }
  route("get","/afterz/:id/rides",(req,time)=>{
    const r=admittedRideRoom(req,time),dark=spec(r).profileMode==="ZayDark";
    return sql(`SELECT x.id,x.kind,x.area,x.seats,CASE WHEN ? THEN coalesce(d.persona,'Anonymous') ELSE p.display_name END AS name
      FROM afterz_rides x JOIN account_profiles p ON p.id=x.owner LEFT JOIN dark_profiles d ON d.owner=x.owner
      WHERE room=? AND (x.owner=? OR EXISTS(SELECT 1 FROM afterz_guests g WHERE g.room=x.room AND g.guest=x.owner AND g.status='accepted')) ORDER BY x.id DESC`,Number(dark),r.id,r.host);
  });
  route("post","/afterz/:id/rides",(req,time)=>{
    const r=admittedRideRoom(req,time),uid=member(req),b=req.body||{};
    run("INSERT INTO afterz_rides(room,owner,kind,area,seats) VALUES(?,?,?,?,?) ON CONFLICT(room,owner,kind) DO UPDATE SET area=excluded.area,seats=excluded.seats",r.id,uid,choose(b.kind,["Offer a ride","Need a ride"],"the ride type"),field(b.area,80,"the neighborhood"),integer(b.seats,1,8,"the seats"));
    return {ok:true};
  });
  route("post","/afterz/:id/chat",(req,time)=>{
    const uid=member(req),r=room(req.params.id,time);
    if(!visibleRoom(r,uid) || (r.host!==uid && !one("SELECT 1 FROM afterz_guests WHERE room=? AND guest=? AND status='accepted'",r.id,uid))) fail(404,"Room chat unavailable.");
    if(app.locals.roomChat)return app.locals.roomChat.send("afterz",r.id,uid,field(req.body?.body,500,"the message"),req.body?.requestId);
    run("INSERT INTO afterz_room_chat(room,sender,body,sent) VALUES(?,?,?,?)",r.id,uid,field(req.body?.body,500,"the message"),time);
    return {ok:true};
  });
  function purgeAfterz(id){
    run("DELETE FROM afterz_reminders WHERE id IN (SELECT id FROM afterz_guests WHERE room=?)",id);
    for(const table of ["afterz_guests","afterz_room_chat","afterz_rides","afterz_invites","afterz_links","afterz_link_views"])run("DELETE FROM "+table+" WHERE room=?",id);
    run("DELETE FROM night_cohosts WHERE world='afterz' AND room=?",id);
    if(one("SELECT 1 FROM sqlite_master WHERE name='conversation_messages'"))run("DELETE FROM conversation_messages WHERE kind='afterz' AND ref=?",String(id));
    run("DELETE FROM inbox_notices WHERE id IN (SELECT notice FROM night_invite_notices WHERE world='afterz' AND room=?)",id);
    run("UPDATE afterz_rooms SET meeting='' WHERE id=?",id);
  }
  route("post","/afterz/:id/close",(req,time)=>{
    const uid=member(req),r=room(req.params.id,time);
    if(r.host!==uid) fail(404,"Room unavailable.");
    run("UPDATE afterz_rooms SET closes=? WHERE id=?",time,r.id);
    for(const g of sql("SELECT guest FROM afterz_guests WHERE room=? AND status IN ('accepted','waitlist','requested','reminded')",r.id)) {
      addNotice(db,g.guest,"afterz",String(r.id),"Afterz room closed",r.name);
    }
    purgeAfterz(r.id);return {ok:true};
  });
  route("post", "/afterz/:id/guest", (req,time) => {
    const uid=member(req), r=room(req.params.id,time), action=req.body?.action;
    if(!visibleRoom(r,uid))fail(404,"Room unavailable.");
    if (uid===r.host) fail(409,"You host this room.");
    const old=one("SELECT * FROM afterz_guests WHERE room=? AND guest=?",r.id,uid);
    if (action==="cancel") {
      if(cohosts.get(r.id)?.member===uid)cohosts.clear(r.id);
      if(old) run("DELETE FROM afterz_reminders WHERE id=?",old.id);
      run("DELETE FROM afterz_guests WHERE room=? AND guest=?",r.id,uid);
      return {ok:true};
    }
    if (action==="remind") {
      run("INSERT OR IGNORE INTO afterz_guests(room,guest,status) VALUES(?,?,'reminded')",r.id,uid);
    } else {
      if (!invitationsOpen(time)) fail(409,"Requests open at 9 PM Portland time.");
      if(action==="request" && (!old || old.status==="reminded")) {
        if(spec(r).profileMode==="ZayDark" && !one("SELECT 1 FROM dark_profiles WHERE owner=?",uid))fail(409,"Create a ZayDark profile to request.");
        run("INSERT INTO afterz_guests(room,guest,status) VALUES(?,?,?) ON CONFLICT(room,guest) DO UPDATE SET status=excluded.status",r.id,uid,seatsLeft(r)>0||spec(r).atMax==="Request only"?"requested":"waitlist");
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
    const chair=cohosts.get(r.id);if(!visibleRoom(r,uid) || (r.host!==uid && !(chair?.member===uid && chair.state==="accepted")))fail(404,"Request unavailable.");
    if (!invitationsOpen(time)) fail(409,"Invitations open at 9 PM Portland time.");
    const g=one("SELECT * FROM afterz_guests WHERE room=? AND id=?",r.id,req.params.guest);
    if (!g||!visibleRoom(r,g.guest)) fail(404,"Request unavailable.");
    const status=choose(req.body?.status,["accepted","waitlist","declined","revoked"],"the invitation decision");
    if(status==="revoked"?g.status!=="accepted":!["requested","waitlist"].includes(g.status)) fail(409,"This request has changed.");
    if (status==="accepted" && seatsLeft(r)<1) fail(409,"This room is full.");
    run("UPDATE afterz_guests SET status=? WHERE id=?",status,g.id);if(status==="revoked" && cohosts.get(r.id)?.member===g.guest)cohosts.clear(r.id);
    addNotice(db,g.guest,"afterz",String(r.id),status==="accepted"?"You’re in":status==="waitlist"?"You’re on the waitlist":status==="revoked"?"Invitation revoked":"Request declined",r.name);
    if (status==="accepted" && seatsLeft(r)===0 && spec(r).atMax!=="Request only") {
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
    if(!recipient || recipient===uid) fail(404,"Member unavailable.");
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
  route("post","/ridez/check-in",(req,time)=>rideEvents.check(member(req),time,req.body||{}));
  route("post","/ridez/tip-profile",req=>{
    const owner=member(req),{cash="",venmo="",attach=false}=req.body||{};
    if(typeof cash!=="string" || typeof venmo!=="string" || cash.length+venmo.length>500 || typeof attach!=="boolean") fail(400,"Enter up to 500 characters of handles or links.");
    run("INSERT INTO ridez_tip_profiles VALUES(?,?,?,?) ON CONFLICT(owner) DO UPDATE SET cash=excluded.cash,venmo=excluded.venmo,attach=excluded.attach",owner,cash,venmo,Number(attach));
    return {ok:true};
  });
  route("get","/ridez",(req,time)=>{
    const uid=req.account?.id;
    if (!uid) return {signedIn:false,trips:[],checks:[],contacts:[]};
    const trips=sql(`SELECT * FROM ridez_trips t WHERE (expires>? AND closed=0) OR
      (expires>? AND (owner=? OR EXISTS(SELECT 1 FROM ridez_matches m WHERE m.trip=t.id AND guest=?))) ORDER BY id DESC`,time,time-7*PER_DAY,uid,uid)
      .filter(t=>{const scope=rideEvents.scopeFor(t.id);return rideEvents.canAccess(scope,uid,time,t.direction==="departing") && rideEvents.canAccess(scope,t.owner,time,t.direction==="departing");})
      .map(t=>{
        const mine=t.owner===uid;
        const event=rideEvents.scopeFor(t.id);
        const myMatch=one("SELECT id,status FROM ridez_matches WHERE trip=? AND guest=?",t.id,uid);
        return {id:t.id,mine,ownerName:one("SELECT display_name FROM account_profiles WHERE id=?",t.owner)?.display_name || "Member",kind:t.kind,direction:t.direction,destination:t.destination,area:t.area,seatsLeft:available(t),closed:!!t.closed || t.expires<=time,
          eventId:event?.event_id??null,occurrence:event?.occurrence??null,
          ...(!t.closed && t.expires>time && (mine || (myMatch?.status==="accepted" && shareMeeting(t.owner))) ? {meeting:rideEvents.getPickup(t.id)||null} : {}),
          ...(t.closed && myMatch?.status==="accepted" && t.kind==="offer" ? {closingTips:one("SELECT cash,venmo FROM ridez_tip_receipts WHERE trip=? AND rider=?",t.id,uid) || null} : {}),
          match:myMatch || null,...(mine?{requests:sql("SELECT m.id,m.status,p.display_name AS name FROM ridez_matches m JOIN account_profiles p ON p.id=m.guest WHERE m.trip=? ORDER BY m.id",t.id)}:{})};
      });
    return {signedIn:true,trips,tipProfile:one("SELECT cash,venmo,attach FROM ridez_tip_profiles WHERE owner=?",uid)||null,shareMeeting:shareMeeting(uid),events:rideEvents.mine(uid,time),checks:safetyList(uid,"ridez"),contacts:contacts(uid)};
  });
  route("post","/ridez",(req,time)=>{
    const uid=member(req), b=req.body||{};
    const kind=choose(b.kind,["request","offer"],"the ride type"), direction=choose(b.direction,["going","departing"],"the ride direction");
    const event=b.eventId==null?null:rideEvents.validate(b.eventId,b.occurrence,uid,time,direction==="departing");
    const destination=event?String(event.venue_name||event.title):field(b.destination,70,"the destination"), area=field(b.area,70,"the neighborhood");
    const meeting=b.meeting?field(b.meeting,140,"the private meeting point"):null;
    if(meeting && !shareMeeting(uid)) fail(403,"Turn on Share my location in Settings to share a meeting point.");
    const seats=kind==="offer"?integer(b.seats,1,8,"available seats"):1;
    const old=one(`SELECT t.id FROM ridez_trips t LEFT JOIN ridez_event_trips e ON e.trip=t.id
      WHERE owner=? AND kind=? AND direction=? AND destination=? AND area=? AND closed=0 AND expires>?
      AND e.event_id IS ? AND e.occurrence IS ?`,uid,kind,direction,destination,area,time,event?.id??null,event?.date_start??null);
    if (old) fail(409,"This route is already posted.");
    const id=Number(run("INSERT INTO ridez_trips(owner,kind,direction,destination,area,seats,expires) VALUES(?,?,?,?,?,?,?)",uid,kind,direction,destination,area,seats,event?rideEvents.expiresAt(event):time+PER_DAY).lastInsertRowid);
    if(event)run("INSERT INTO ridez_event_trips VALUES(?,?,?)",id,event.id,event.date_start);
    if(meeting)run("INSERT INTO ridez_pickups VALUES(?,?)",id,meeting);
    return {id};
  });
  route("post","/ridez/:id/respond",(req,time)=>{
    const uid=member(req), t=trip(req.params.id,time);
    const scope=rideEvents.scopeFor(t.id);
    if (!rideEvents.canAccess(scope,uid,time,t.direction==="departing") || !rideEvents.canAccess(scope,t.owner,time,t.direction==="departing")) fail(404,"Ride unavailable.");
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
    if(status==="accepted" && (!rideEvents.canAccess(scope,uid,time,t.direction==="departing") || !rideEvents.canAccess(scope,m.guest,time,t.direction==="departing"))) fail(409,"Both members must still be eligible for this event ride.");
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
      if(t.kind==="offer")run(`INSERT OR IGNORE INTO ridez_tip_receipts(trip,rider,cash,venmo)
        SELECT m.trip,m.guest,p.cash,p.venmo FROM ridez_matches m JOIN ridez_tip_profiles p ON p.owner=?
        WHERE m.trip=? AND m.status='accepted' AND p.attach=1`,uid,t.id);
      for(const m of sql("SELECT guest FROM ridez_matches WHERE trip=? AND status IN ('pending','accepted')",t.id)) {
        addNotice(db,m.guest,"ride",String(t.id),"Ride closed",t.destination);
      }
    }
    return {ok:true};
  });

  function safetyList(uid, world) {
    return sql("SELECT target,due,resolved FROM world_safety WHERE owner=? AND world=? ORDER BY due DESC",uid,world);
  }
  route("get","/zaydark/consent",req=>({signedIn:!!req.account, acknowledged:!!(req.account && one("SELECT 1 FROM dark_adult_consent_v2 WHERE owner=?",req.account.id))}));
  route("post","/zaydark/consent",(req,time)=>{
    const uid=member(req);
    if(req.body?.adult!==true || !eligibleBirthDate(req.body?.birthDate,time)) fail(400,"A valid date of birth and 18+ confirmation are required.");
    run("INSERT OR IGNORE INTO dark_adult_consent_v2 VALUES(?,?)",uid,time);
    return {acknowledged:true};
  });
  app.use(ROOT+"/zaydark",(req,res,next)=>{
    if(!req.account) return res.status(401).json({error:"Sign in to enter ZayDark."});
    if(!one("SELECT 1 FROM dark_adult_consent_v2 WHERE owner=?",req.account.id)) return res.status(403).json({error:"Confirm you are 18 or older to enter."});
    next();
  });
  mountDarkDeck(db,route,darkPeerKey);
  mountDarkParties(db,route);
  const sweepDarkEvents=mountDarkEvents(db,route,catalogue);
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
        if(ids.some(id=>!id)) fail(400,"Choose one to three members you mutually follow.");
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
    sweepDarkEvents(time);
    run("DELETE FROM afterz_event_attendees WHERE expires<=?",time);
    for(const {id} of sql("SELECT id FROM afterz_rooms WHERE closes<=? AND meeting<>''",time))purgeAfterz(id);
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
        for(const c of trusted) addNotice(db,c.target,"ride","contacts","Ride check-in overdue","@"+person.handle+" missed three check-in prompts.");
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
  const chat=uid=>app.locals.roomChat?app.locals.roomChat.cityFeed(uid):sql("SELECT id,body,time FROM (SELECT id,body,time FROM dark_chat ORDER BY id DESC LIMIT 75) ORDER BY id");
  route("get","/zaydark",(req,time)=>{
    const uid=member(req);
    const presence=one("SELECT standout,radius,mode,expires FROM dark_presence WHERE owner=? AND expires>?",uid,time);
    return {presence:presence || null,check:safetyList(uid,"zaydark")[0] || null,chat:chat(uid)};
  });
  route("get","/zaydark/dots",(req,time)=>{
    const viewer=one("SELECT lat,lng,radius FROM dark_presence WHERE owner=? AND expires>?",req.account.id,time);
    const dots=sql(`SELECT lat,lng,max(standout) AS standOut FROM dark_presence p WHERE expires>?
      AND NOT EXISTS(SELECT 1 FROM dark_flags f WHERE f.author=p.owner AND f.urgent=1 AND f.status IN ('pending','remove'))
      AND NOT EXISTS(SELECT 1 FROM dark_blocks b WHERE (b.blocker=? AND b.blocked=p.owner) OR (b.blocked=? AND b.blocker=p.owner))
      AND NOT EXISTS(SELECT 1 FROM member_blocks b WHERE (b.blocker=? AND b.blocked=p.owner) OR (b.blocked=? AND b.blocker=p.owner))
      GROUP BY lat,lng`,time,req.account.id,req.account.id,req.account.id,req.account.id);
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
    res.write("data: "+JSON.stringify(chat(req.account.id))+"\n\n");
    const send=()=>res.write("data: "+JSON.stringify(chat(req.account.id))+"\n\n");
    listeners.add(send);
    const ping=setInterval(()=>res.write(": keep-alive\n\n"),20000);
    const renew=setTimeout(()=>res.end(),60000);
    req.on("close",()=>{clearInterval(ping);clearTimeout(renew);listeners.delete(send);});
  });
  route("post","/zaydark/chat",(req,time)=>{
    member(req);
    const body=field(req.body?.body,240,"the message");
    if(app.locals.roomChat)app.locals.roomChat.send("dark","city",req.account.id,body,req.body?.requestId);
    else run("INSERT INTO dark_chat(body,time) VALUES(?,?)",body,time);
    queueMicrotask(()=>{for(const send of listeners) send();});
    return {ok:true};
  });
  return {sweep:()=>sweep.immediate(clock()),close:()=>clearInterval(timer)};
}
