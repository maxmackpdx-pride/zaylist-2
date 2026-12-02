import {visibleDarkObject} from "./darkProtection.js";
import {completeDarkProfile,installDarkMedia} from "./darkMedia.js";
import {bank,installDarkCredits,spendBanked} from "./darkCredits.js";

import {installDarkBlocks,darkBlocked} from "./darkSafety.js";
const intents=["Hookup","Dates","Friends","Chat","Buddy"];
const daily=(at)=>new Intl.DateTimeFormat("en-CA",{timeZone:"America/Los_Angeles",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(at));
function reject(status,message){throw Object.assign(Error(message),{worldStatus:status,status});}
function options(value,allowed){return Array.isArray(value)&&value.length<=allowed.length&&value.every(x=>allowed.includes(x))?[...new Set(value)]:null;}
function night(db,id,at){return db.prepare("SELECT * FROM dark_night WHERE owner=? AND ends>?").get(id,at);}
function profile(db,id){return db.prepare("SELECT * FROM dark_profiles WHERE owner=?").get(id);}
export function eligible(db,viewer,peer,at){
  if(viewer===peer || !night(db,viewer,at) || !night(db,peer,at))return false;
  const a=profile(db,viewer),b=profile(db,peer);
  if(!a||!b||!a.discoverable||!b.discoverable||!completeDarkProfile(db,viewer)||!completeDarkProfile(db,peer))return false;
  if(darkBlocked(db,viewer,peer))return false;
  const peerKey=db.prepare("SELECT peer_key FROM dark_peer_keys WHERE member=?").get(peer)?.peer_key;
  if(peerKey && !visibleDarkObject(db,"dark-profile",peerKey,viewer))return false;
  const tags=JSON.parse(a.intents);return JSON.parse(b.intents).some(v=>tags.includes(v));
}
function remaining(db,id,day){const used=db.prepare("SELECT action,COUNT(*) used FROM dark_swipes WHERE viewer=? AND day=? GROUP BY action").all(id,day);
  return {likes:Math.max(0,8-(used.find(x=>x.action==="like")?.used||0))+bank(db,id),passes:Math.max(0,5-(used.find(x=>x.action==="pass")?.used||0))};}
export function takeDarkSwipe(db,viewer,peer,action,at=Date.now()){
  if(!eligible(db,viewer,peer,at))reject(404,"This match is unavailable.");
  const day=daily(at);
  const old=db.prepare("SELECT action FROM dark_swipes WHERE viewer=? AND peer=? AND day=?").get(viewer,peer,day);
  if(old){if(old.action===action)return;reject(409,"This profile already has a decision today.");}
  if(!remaining(db,viewer,day)[action==="pass"?"passes":"likes"])reject(409,"Your daily allowance is used.");
  if(action==="like" && remaining(db,viewer,day).likes<=bank(db,viewer))spendBanked(db,viewer);
  db.prepare("INSERT INTO dark_swipes VALUES(?,?,?,?)").run(viewer,peer,day,action);
}
export function mountDarkDeck(db,route,keyFor){
  installDarkMedia(db);
  installDarkCredits(db);
  installDarkBlocks(db);
  db.exec(`CREATE TABLE IF NOT EXISTS dark_profiles(owner INTEGER PRIMARY KEY,persona TEXT NOT NULL,description TEXT NOT NULL,intents TEXT NOT NULL,discoverable INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS dark_night(owner INTEGER PRIMARY KEY,mode TEXT NOT NULL,ends INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS dark_swipes(viewer INTEGER NOT NULL,peer INTEGER NOT NULL,day TEXT NOT NULL,action TEXT NOT NULL,PRIMARY KEY(viewer,peer,day));`);
  route("post","/zaydark/profile",(req)=>{
    const b=req.body||{},list=options(b.intents,intents);
    if(typeof b.persona!=="string"||!b.persona.trim()||b.persona.trim().length>48||typeof b.description!=="string"||b.description.length>400||!list?.length)reject(400,"Enter your persona and choose what you’re here for.");
    const tags=Array.isArray(b.tags)?[...new Set(b.tags.map(t=>typeof t==="string"?t.trim():"").filter(Boolean))]:[];
    if(tags.length>12 || tags.some(t=>t.length>40) || ["gender","identity","pronouns"].some(k=>b[k]!=null && (typeof b[k]!=="string" || b[k].length>80)))reject(400,"Use up to 12 tags and short identity details.");
    db.prepare("INSERT INTO dark_profile_detail(owner,tags,gender,identity,pronouns,matches_only) VALUES(?,?,?,?,?,?) ON CONFLICT(owner) DO UPDATE SET tags=excluded.tags,gender=excluded.gender,identity=excluded.identity,pronouns=excluded.pronouns,matches_only=excluded.matches_only")
      .run(req.account.id,JSON.stringify(tags),b.gender?.trim()||"",b.identity?.trim()||"",b.pronouns?.trim()||"",Number(b.matchesOnly!==false));
    db.prepare("INSERT INTO dark_profiles VALUES(?,?,?,?,?) ON CONFLICT(owner) DO UPDATE SET persona=excluded.persona,description=excluded.description,intents=excluded.intents,discoverable=excluded.discoverable")
      .run(req.account.id,b.persona.trim(),b.description.trim(),JSON.stringify(list),Number(b.discoverable===true));
    return {ok:true};
  });
  route("post","/zaydark/tonight",(req,at)=>{
    const duration={"30 min":30,"1 hr":60,"2 hrs":120}[req.body.duration];
    if(!["Anonymous","Profile"].includes(req.body.mode)||(!duration&&req.body.duration!=="Until 6 AM"))reject(400,"Choose tonight’s mode and duration.");
    if(req.body.mode==="Profile"&&!completeDarkProfile(db,req.account.id))reject(409,"Finish your first photo, looking-for choices and at least one tag.");
    // Find the next 6 AM in Portland, including both daylight-saving offsets.
    const localHour=t=>new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",hourCycle:"h23",hour:"2-digit"}).format(new Date(t));
    let ends=at+(duration||0)*60000;
    if(!duration){ends=Math.floor(at/3600000)*3600000+3600000;while(localHour(ends)!=="06")ends+=3600000;}
    if(req.body.mode==="Anonymous")db.prepare("DELETE FROM dark_event_visits WHERE member=?").run(req.account.id);
    db.prepare("INSERT INTO dark_night VALUES(?,?,?) ON CONFLICT(owner) DO UPDATE SET mode=excluded.mode,ends=excluded.ends").run(req.account.id,req.body.mode,ends);
    return {ok:true,ends};
  });
  route("get","/zaydark/deck",(req,at)=>{
    const id=req.account.id,self=profile(db,id),current=night(db,id,at),day=daily(at);
    const choices=db.prepare(`SELECT p.owner,p.persona,p.description,p.intents,n.mode FROM dark_profiles p JOIN dark_night n ON n.owner=p.owner
      WHERE n.ends>? AND p.owner<>? AND p.discoverable=1 AND NOT EXISTS(SELECT 1 FROM dark_swipes s WHERE s.viewer=? AND s.peer=p.owner AND s.day=?) ORDER BY p.owner`).all(at,id,id,day);
    const extra=db.prepare("SELECT tags,gender,identity,pronouns,matches_only FROM dark_profile_detail WHERE owner=?").get(id)||{};
    return {self:self?{persona:self.persona,description:self.description,tags:JSON.parse(extra.tags||"[]"),gender:extra.gender,identity:extra.identity,pronouns:extra.pronouns,matchesOnly:extra.matches_only!==0,complete:completeDarkProfile(db,id),intents:JSON.parse(self.intents),discoverable:!!self.discoverable}:null,
      night:current?{mode:current.mode,ends:current.ends}:null,...remaining(db,id,day),
      peers:choices.filter(p=>eligible(db,id,p.owner,at)).map(p=>({id:keyFor(db,p.owner),name:p.mode==="Profile"?p.persona:"Anonymous",description:p.mode==="Profile"?p.description:"",intents:JSON.parse(p.intents)}))};
  });
  route("post","/zaydark/deck/pass",(req,at)=>{
    const peer=db.prepare("SELECT owner FROM dark_profiles WHERE discoverable=1").all().find(p=>keyFor(db,p.owner)===req.body?.member);
    if(!peer)reject(404,"This profile is unavailable.");takeDarkSwipe(db,req.account.id,peer.owner,"pass",at);return {ok:true};
  });
}
