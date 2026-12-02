import {publicEvent} from "./snapshot.js";
import {parsePacificDateTime} from "../src/shared/pacificTime.js";
import {distanceMeters,safeVenue} from "./rideEvents.js";
import {awardDarkCredit} from "./darkCredits.js";

const hour=3600000;
export const darkCategories=["Gay favorites","BDSM","Swinger","Lesbian naughty"];
const reject=(code,message)=>{throw Object.assign(Error(message),{worldStatus:code});};

export function nightCatalogue(snapshot){
  const fields="id,title,venue_name,address,lat,lng,is_house_party,date_start,date_end";
  const byId=snapshot?.prepare("SELECT "+fields+" FROM events WHERE id=? AND "+publicEvent+" AND coalesce(is_house_party,0)=0");
  const rows=snapshot?.prepare("SELECT "+fields+" FROM events WHERE "+publicEvent+" AND coalesce(is_house_party,0)=0 ORDER BY date_start");
  function occurrence(row){
    if(!row)return null;
    const starts=parsePacificDateTime(row.date_start),ends=parsePacificDateTime(row.date_end);
    return starts!=null && ends!=null && starts<=ends?{id:row.id,title:row.title,venue:row.venue_name,occurrence:row.date_start,starts,ends}:null;
  }
  const eligible=(e,now)=>e && now>=e.starts-72*hour && now<e.ends+hour/2;
  return {row:id=>byId?.get(id),get(id,now){const e=occurrence(byId?.get(id));return eligible(e,now)?e:null;},
    eligible:now=>(rows?.all()||[]).map(occurrence).filter(e=>eligible(e,now)),occurrence};
}

export function mountDarkEvents(db,route,catalogue){
  db.exec(`CREATE TABLE IF NOT EXISTS dark_event_policies(event INTEGER NOT NULL,occurrence TEXT NOT NULL,category TEXT NOT NULL,photo TEXT NOT NULL,PRIMARY KEY(event,occurrence));
    CREATE TABLE IF NOT EXISTS dark_event_visits(event INTEGER NOT NULL,occurrence TEXT NOT NULL,member INTEGER NOT NULL,ends INTEGER NOT NULL,PRIMARY KEY(event,occurrence,member));`);
  const one=(q,...p)=>db.prepare(q).get(...p),all=(q,...p)=>db.prepare(q).all(...p);
  function mode(uid,now){
    const n=one("SELECT * FROM dark_night WHERE owner=? AND ends>?",uid,now);if(!n)reject(403,"Choose tonight’s mode first.");return n;
  }
  const canEdit=(req,id)=>req.account.role==="owner" || ["host_event_roles","pass_lists"].some(table=>{
    if(!one("SELECT 1 FROM sqlite_master WHERE name=?",table))return false;
    return !!one("SELECT 1 FROM "+table+" WHERE event=? AND "+(table==="pass_lists"?"owner":"member")+"=?",id,req.account.id);
  });
  function project(p,now){
    const row=catalogue.row(p.event),e=catalogue.occurrence(row);
    return e && e.occurrence===p.occurrence && e.ends+hour/2>now && safeVenue(row) && e.venue?{...e,photo:p.photo,category:p.category,canCheck:now>=e.starts-hour/2}:null;
  }
  route("get","/zaydark/events",(req,now)=>{
    const uid=req.account.id;mode(uid,now);
    const rows=all("SELECT * FROM dark_event_policies").map(p=>project(p,now)).filter(Boolean).map(e=>({...e,
      visibleCount:one(`SELECT count(*) n FROM dark_event_visits v JOIN dark_night n ON n.owner=v.member AND n.mode='Profile' AND n.ends>?
        WHERE v.event=? AND v.occurrence=? AND v.ends>? AND NOT EXISTS(SELECT 1 FROM dark_blocks b WHERE (b.blocker=v.member AND b.blocked=?) OR (b.blocker=? AND b.blocked=v.member))
        AND NOT EXISTS(SELECT 1 FROM member_blocks b WHERE (b.blocker=v.member AND b.blocked=?) OR (b.blocker=? AND b.blocked=v.member))`,now,e.id,e.occurrence,now,uid,uid,uid,uid).n,
      visibleCheck:!!one("SELECT 1 FROM dark_event_visits WHERE event=? AND occurrence=? AND member=? AND ends>?",e.id,e.occurrence,uid,now)})).sort((a,b)=>a.starts-b.starts);
    const editable=catalogue.eligible(now).filter(e=>e.venue && safeVenue(catalogue.row(e.id)) && canEdit(req,e.id));
    return {rows,...(editable.length?{editable}:{})};
  });
  route("post","/zaydark/events/:id/policy",(req,now)=>{
    const id=Number(req.params.id),row=catalogue.row(id),e=catalogue.occurrence(row);mode(req.account.id,now);
    if(!e||!canEdit(req,id)||!safeVenue(row)||!e.venue||req.body?.occurrence!==e.occurrence||e.ends<=now)reject(404,"Event unavailable.");
    const {category,photo}=req.body;
    if(!darkCategories.includes(category)||typeof photo!=="string"||!photo.trim()||photo.trim().length>240)reject(400,"Choose a category and state the venue’s photo policy.");
    db.prepare("INSERT INTO dark_event_policies VALUES(?,?,?,?) ON CONFLICT(event,occurrence) DO UPDATE SET category=excluded.category,photo=excluded.photo").run(id,e.occurrence,category,photo.trim());
    return {ok:true};
  });
  route("post","/zaydark/events/:id/check-in",(req,now)=>{
    const id=Number(req.params.id),b=req.body||{},uid=req.account.id,night=mode(uid,now);
    const policy=one("SELECT * FROM dark_event_policies WHERE event=? AND occurrence=?",id,String(b.occurrence||""));
    const e=policy&&project(policy,now);
    if(!e)reject(404,"Event unavailable.");
    if(b.leave===true){db.prepare("DELETE FROM dark_event_visits WHERE event=? AND occurrence=? AND member=?").run(id,e.occurrence,uid);return {ok:true};}
    if(!e.canCheck)reject(409,"Check-in opens 30 minutes before the event.");
    if(![b.lat,b.lng,b.accuracy].every(Number.isFinite)||Math.abs(b.lat)>90||Math.abs(b.lng)>180||b.accuracy<0||b.accuracy>150||distanceMeters(b,catalogue.row(id))>250)reject(400,"An accurate location near the venue is required.");
    if(night.mode==="Profile")db.prepare("INSERT OR REPLACE INTO dark_event_visits VALUES(?,?,?,?)").run(id,e.occurrence,uid,Math.min(night.ends,e.ends+hour/2));
    else db.prepare("DELETE FROM dark_event_visits WHERE event=? AND occurrence=? AND member=?").run(id,e.occurrence,uid);
    const earned=awardDarkCredit(db,uid,"event",id+":"+e.occurrence);
    return {ok:true,mode:night.mode,earned:earned?5:0};
  });
  return now=>db.prepare("DELETE FROM dark_event_visits WHERE ends<=? OR NOT EXISTS(SELECT 1 FROM dark_night WHERE owner=member AND mode='Profile' AND dark_night.ends>?)").run(now,now);
}
