import {addNotice} from "./inbox.js";
const modes=["Nude-friendly","Either way","Keep it clothed"];
const trim=(v,max)=>typeof v==="string" && v.trim().length<=max?v.trim():"";
function reject(status,text){throw Object.assign(Error(text),{status});}
export function mountOutdoorInvites(app,db,places){
  db.exec(`CREATE TABLE IF NOT EXISTS outdoor_invites(id INTEGER PRIMARY KEY,owner INTEGER NOT NULL,place TEXT NOT NULL,kind TEXT NOT NULL,title TEXT NOT NULL,starts INTEGER NOT NULL,capacity INTEGER NOT NULL,clothing TEXT NOT NULL,difficulty TEXT NOT NULL,turnaround TEXT NOT NULL,meet TEXT NOT NULL,nonce TEXT NOT NULL,UNIQUE(owner,nonce));
    CREATE TABLE IF NOT EXISTS outdoor_guests(id INTEGER PRIMARY KEY,invite INTEGER NOT NULL,guest INTEGER NOT NULL,status TEXT NOT NULL,UNIQUE(invite,guest));`);
  const path="/api/community/outdoor-invites",active=id=>db.prepare("SELECT * FROM outdoor_invites WHERE id=? AND starts>?").get(id,Date.now());
  const seats=r=>r.capacity-db.prepare("SELECT count(*) n FROM outdoor_guests WHERE invite=? AND status='Accepted'").get(r.id).n;
  const visible=(r,uid)=>!db.prepare("SELECT 1 FROM member_blocks WHERE (blocker=? AND blocked=?) OR (blocker=? AND blocked=?)").get(r.owner,uid,uid,r.owner);
  const project=(r,uid)=>{
    const mine=r.owner===uid,ask=db.prepare("SELECT status FROM outdoor_guests WHERE invite=? AND guest=?").get(r.id,uid);
    return {id:r.id,title:r.title,kind:r.kind,place:r.place,area:places.get(r.place)?.name||"Outzide",starts:r.starts,clothing:r.clothing,difficulty:r.difficulty,turnaround:r.turnaround,
      spots:seats(r),mine,status:ask?.status,...(mine||ask?.status==="Accepted"?{meet:r.meet}:{}),...(mine?{requests:db.prepare("SELECT g.id,g.status,p.display_name name FROM outdoor_guests g JOIN account_profiles p ON p.id=g.guest WHERE g.invite=? AND g.status='Pending'").all(r.id)}:{})};
  };
  function post(url,fn){app.post(path+url,(req,res,next)=>{try{res.json(db.transaction(()=>fn(req,req.account.id)).immediate());}catch(e){if(e.status)res.status(e.status).json({error:e.message});else next(e);}});}
  app.get(path,(req,res)=>res.json(db.prepare("SELECT * FROM outdoor_invites WHERE starts>? ORDER BY starts").all(Date.now()).filter(r=>visible(r,req.account.id)).map(r=>project(r,req.account.id))));
  post("",(req,uid)=>{
    const b=req.body||{},place=places.get(b.place),title=trim(b.title,120),meet=trim(b.meet,180),difficulty=trim(b.difficulty,100),turnaround=trim(b.turnaround,120),nonce=trim(b.nonce,80);
    if(!place||!title||!meet||!nonce||!modes.includes(b.clothing)||!["Buddy","Outing"].includes(b.kind)||!Number.isSafeInteger(b.starts)||b.starts<=Date.now()||!Number.isSafeInteger(b.capacity)||b.capacity<1||b.capacity>100||!difficulty||!turnaround)reject(400,"Check the outing details and future start time.");
    const exists=db.prepare("SELECT id FROM outdoor_invites WHERE owner=? AND nonce=?").get(uid,nonce);if(exists)return exists;
    const id=Number(db.prepare("INSERT INTO outdoor_invites(owner,place,kind,title,starts,capacity,clothing,difficulty,turnaround,meet,nonce) VALUES(?,?,?,?,?,?,?,?,?,?,?)").run(uid,b.place,b.kind,title,b.starts,b.capacity,b.clothing,difficulty,turnaround,meet,nonce).lastInsertRowid);
    if(b.kind==="Outing")db.prepare("INSERT INTO outings(account_id,dest_id,title,starts_at,request_id) VALUES(?,?,?,?,?)").run(uid,b.place,title,new Date(b.starts).toISOString(),"outdoor-"+nonce);
    return {id};
  });
  post("/:id/request",(req,uid)=>{
    const r=active(req.params.id);if(!r||!visible(r,uid)||r.owner===uid)reject(404,"This invitation is unavailable.");
    if(!seats(r))reject(409,"All spots are taken.");
    if(db.prepare("INSERT OR IGNORE INTO outdoor_guests(invite,guest,status) VALUES(?,?,'Pending')").run(r.id,uid).changes)addNotice(db,r.owner,"outzide",r.place,"New outing request",r.title);
    return {ok:true};
  });
  post("/:id/decision",(req,uid)=>{
    const r=active(req.params.id);
    if(!r||r.owner!==uid)reject(404,"Invitation unavailable.");
    const a=db.prepare("SELECT * FROM outdoor_guests WHERE invite=? AND id=? AND status='Pending'").get(r.id,req.body.request||0);
    if(!a||!["Accepted","Declined"].includes(req.body.status))reject(409,"This request changed.");
    if(req.body.status==="Accepted"&&!seats(r))reject(409,"All spots are taken.");
    db.prepare("UPDATE outdoor_guests SET status=? WHERE id=?").run(req.body.status,a.id);
    addNotice(db,a.guest,"outzide",r.place,req.body.status==="Accepted"?"Your outing request was accepted":"Thanks for asking — not this time",r.title);
    return {ok:true};
  });
}
