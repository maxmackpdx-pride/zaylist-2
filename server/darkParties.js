import {nightCohosts} from "./nightCohosts.js";
import {visibleDarkObject,consumeDarkAction} from "./darkProtection.js";
import {addNotice} from "./inbox.js";
import {installDarkBlocks,darkBlocked} from "./darkSafety.js";
const audiences=["Everyone 18+","Gay men","Bi/pan men","Couples","Women","Trans & enby folks","Bears","Kink folks"];
const consent="Consent is the whole night. Anything can be stopped by anyone at any time.";
function err(status,message){throw Object.assign(Error(message),{worldStatus:status});}
function short(v,max){return typeof v==="string" && v.trim().length<=max?v.trim():"";}
export function visibleDarkParty(db,r,uid){
  if(!r || darkBlocked(db,r.owner,uid) || !visibleDarkObject(db,"dark-party",r.id,uid))return false;
  const audience=JSON.parse(db.prepare("SELECT picks FROM dark_party_audiences WHERE owner=?").get(uid)?.picks || "[]");
  return r.owner===uid || r.audience==="Everyone 18+" || audience.includes(r.audience) || !!db.prepare("SELECT 1 FROM dark_party_guests WHERE party=? AND member=? AND status='accepted'").get(r.id,uid);
}
export function mountDarkParties(db,route){
  installDarkBlocks(db);
  db.exec(`CREATE TABLE IF NOT EXISTS dark_parties(id INTEGER PRIMARY KEY,owner INTEGER NOT NULL,title TEXT NOT NULL,starts INTEGER NOT NULL,ends INTEGER NOT NULL,area TEXT NOT NULL,meeting TEXT NOT NULL,description TEXT NOT NULL,rules TEXT NOT NULL,photo TEXT NOT NULL,capacity INTEGER NOT NULL,audience TEXT NOT NULL,kind TEXT NOT NULL,tags TEXT NOT NULL,nonce TEXT NOT NULL,UNIQUE(owner,nonce));
    CREATE TABLE IF NOT EXISTS dark_party_guests(party INTEGER NOT NULL,member INTEGER NOT NULL,status TEXT NOT NULL,role TEXT NOT NULL DEFAULT 'guest',PRIMARY KEY(party,member));
    CREATE TABLE IF NOT EXISTS dark_party_audiences(owner INTEGER PRIMARY KEY,picks TEXT NOT NULL);`);
  const cohosts=nightCohosts(db,"party");
  const one=(q,...args)=>db.prepare(q).get(...args),all=(q,...args)=>db.prepare(q).all(...args),run=(q,...args)=>db.prepare(q).run(...args);
  const picks=uid=>JSON.parse(one("SELECT picks FROM dark_party_audiences WHERE owner=?",uid)?.picks||"[]");
  const night=(uid,time)=>one("SELECT mode FROM dark_night WHERE owner=? AND ends>?",uid,time)?.mode;
  const name=(uid,time)=>night(uid,time)==="Profile"?one("SELECT persona FROM dark_profiles WHERE owner=?",uid)?.persona||"Anonymous":"Anonymous";
  const guest=(id,uid)=>one("SELECT * FROM dark_party_guests WHERE party=? AND member=?",id,uid);
  const manages=(r,uid)=>r.owner===uid||!!one("SELECT 1 FROM dark_party_guests WHERE party=? AND member=? AND role='cohost' AND status='accepted'",r.id,uid);
  const allowed=(r,uid)=>visibleDarkParty(db,r,uid);
  const spots=r=>Math.max(0,r.capacity-one("SELECT COUNT(*) n FROM dark_party_guests WHERE party=? AND status='accepted' AND role<>'cohost'",r.id).n);
  function project(r,uid,time){
    const mine=manages(r,uid),ask=guest(r.id,uid),inside=mine||ask?.status==="accepted";
    return {id:r.id,title:r.title,host:name(r.owner,time),area:r.area,starts:r.starts,ends:r.ends,audience:r.audience,kind:r.kind,tags:r.tags,rules:r.rules,photo:r.photo,description:r.description,spots:spots(r),mine,
      owner:r.owner===uid,cohost:cohosts.get(r.id)?.member===uid?cohosts.get(r.id).state:null,status:ask?.status||"",consent,
      ...(r.owner===uid?{cohostPeople:all("SELECT rowid AS id,member FROM dark_party_guests WHERE party=? AND status='accepted'",r.id).filter(g=>!darkBlocked(db,g.member,uid)).map(g=>({id:g.id,name:name(g.member,time)})),hasCohost:!!cohosts.get(r.id)}:{}),...(inside?{meeting:r.meeting}:{}),
      ...(mine?{requests:all("SELECT rowid AS id,member FROM dark_party_guests WHERE party=? AND status='pending'",r.id).filter(g=>!darkBlocked(db,g.member,uid)).map(g=>({id:g.id,name:name(g.member,time)}))}:{})};
  }
  route("get","/zaydark/parties",(req,time)=>{
    const uid=req.account.id;if(!night(uid,time))err(403,"Choose tonight’s mode to open parties.");
    return {cohostChoices:cohosts.candidates(uid,true,time).map(({key,name})=>({key,name})),picks:picks(uid),rows:all("SELECT * FROM dark_parties WHERE ends>? ORDER BY starts",time).filter(r=>allowed(r,uid)).map(r=>project(r,uid,time))};
  });
  route("post","/zaydark/parties/preferences",req=>{
    const list=req.body?.picks;if(!Array.isArray(list)||!list.every(v=>audiences.includes(v)))err(400,"Choose audiences from the list.");
    run("INSERT INTO dark_party_audiences VALUES(?,?) ON CONFLICT(owner) DO UPDATE SET picks=excluded.picks",req.account.id,JSON.stringify([...new Set(list)]));return {ok:true};
  });
  route("post","/zaydark/parties",(req,time)=>{
    const uid=req.account.id,b=req.body||{},title=short(b.title,70),area=short(b.area,70),meet=short(b.meeting,180),desc=short(b.description,600),photo=short(b.photo,180),nonce=short(b.nonce,64);
    if(!night(uid,time))err(403,"Choose tonight’s mode first.");
    if(!title||!area||!meet||!desc||!photo||!nonce||!Number.isSafeInteger(b.starts)||!Number.isSafeInteger(b.ends)||b.starts<=time||b.starts>time+10*86400000||b.ends<=b.starts||!Number.isSafeInteger(b.capacity)||b.capacity<1||!audiences.includes(b.audience)||!["My place","Adult venue","Other","On the go"].includes(b.kind))err(400,"Check the party details. Start within ten days and end after the start.");
    const existing=one("SELECT id FROM dark_parties WHERE owner=? AND nonce=?",uid,nonce);if(existing)return existing;
    consumeDarkAction(db,uid,"party",time);
    const id=Number(run("INSERT INTO dark_parties(owner,title,starts,ends,area,meeting,description,rules,photo,capacity,audience,kind,tags,nonce) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)",uid,title,b.starts,b.ends,area,meet,desc,short(b.rules,300),photo,b.capacity,b.audience,b.kind,short(b.tags,120),nonce).lastInsertRowid);
    const r=one("SELECT * FROM dark_parties WHERE id=?",id);
    cohosts.fromForm(b.cohost,uid,true,time,member=>allowed(r,member),id);
    return {id};
  });
  route("post","/zaydark/parties/:id/cohost",(req,time)=>{
    const uid=req.account.id,r=one("SELECT * FROM dark_parties WHERE id=? AND starts>?",req.params.id,time);
    if(!r||!night(uid,time)||!allowed(r,uid))err(404,"Party unavailable.");
    const b=req.body||{},prior=cohosts.get(r.id);
    if(b.action==="offer" && uid===r.owner && !prior){
      const g=one("SELECT member FROM dark_party_guests WHERE party=? AND rowid=? AND status='accepted'",r.id,b.guest??-1);
      if(!g||!allowed(r,g.member)||darkBlocked(db,uid,g.member))err(404,"Guest unavailable.");
      cohosts.offer(r.id,g.member,r.owner);
    }else if(b.action==="accept" && prior?.member===uid && prior.state==="pending"){
      cohosts.accept(r.id,uid);run("INSERT INTO dark_party_guests(party,member,status,role) VALUES(?,?,'accepted','cohost') ON CONFLICT(party,member) DO UPDATE SET status='accepted',role='cohost'",r.id,uid);
    }else if(b.action==="decline" && prior?.member===uid || b.action==="withdraw" && r.owner===uid && prior){
      run("UPDATE dark_party_guests SET role='guest' WHERE party=? AND member=?",r.id,prior.member);cohosts.clear(r.id);
    }else err(404,"Cohost invitation unavailable.");
    return {ok:true};
  });
  route("post","/zaydark/parties/:id/guest",(req,time)=>{
    const uid=req.account.id,r=one("SELECT * FROM dark_parties WHERE id=? AND starts>?",req.params.id,time);
    if(!r||!night(uid,time)||!allowed(r,uid)||r.owner===uid)err(404,"Party unavailable.");
    if(req.body.action==="withdraw"){if(cohosts.get(r.id)?.member===uid)cohosts.clear(r.id);run("DELETE FROM dark_party_guests WHERE party=? AND member=?",r.id,uid);return {ok:true};}
    if(req.body.action!=="request"||!spots(r))err(409,"This party is full or unavailable.");
    if(run("INSERT OR IGNORE INTO dark_party_guests(party,member,status) VALUES(?,?,'pending')",r.id,uid).changes)addNotice(db,r.owner,"zaydark","parties","Private party request","Open your party to respond.");
    return {ok:true};
  });
  route("post","/zaydark/parties/:id/decide",(req,time)=>{
    const uid=req.account.id,r=one("SELECT * FROM dark_parties WHERE id=? AND starts>?",req.params.id,time);
    if(!r||!allowed(r,uid)||!manages(r,uid)||!night(uid,time))err(404,"Party unavailable.");
    const g=one("SELECT * FROM dark_party_guests WHERE party=? AND rowid=? AND status='pending'",r.id,req.body.request||0);
    if(!g||darkBlocked(db,g.member,uid)||!["accepted","declined"].includes(req.body.status))err(409,"This request changed.");
    if(req.body.status==="accepted"&&!spots(r))err(409,"This party is full.");
    run("UPDATE dark_party_guests SET status=? WHERE party=? AND member=?",req.body.status,r.id,g.member);
    addNotice(db,g.member,"zaydark","parties",req.body.status==="accepted"?"Your request was accepted":"Not this time",req.body.status==="accepted"?"Open the party for your meeting point.":"Thanks for asking — have a good night out there.");return {ok:true};
  });
}
