import {housingIntroductions} from "./housingIntroductions.js";
import {mountHousingManagement} from "./housingManagement.js";
import {initializeLocalMapPins,saveLocalMapPin} from "./mapPlacements.js";
import {addNotice} from "./inbox.js";
import {housingFields} from "./snapshot.js";

const types={housing:["LOOKING","OFFERING","FORMING","MANAGED"],gig:["POSTING_GIG","LOOKING_FOR_WORK"]};
const gigFields="id,type,title,name,role,description,pay,compensation,location,gig_date,gig_time,status,created_at";
function reject(code,text){throw Object.assign(new Error(text),{listingStatus:code});}
function value(input,max,required=false){
  const s=typeof input==="string"?input.trim():"";
  if(s.length>max || (required && !s)) reject(400,"Check the required fields and their lengths.");
  return s;
}
function auth(req){if(!req.account)reject(401,"Sign in to continue.");return req.account.id;}

export function mountListings(app,db,snap){
  initializeLocalMapPins(db);
  db.exec(`
    CREATE TABLE IF NOT EXISTS local_listings (id INTEGER PRIMARY KEY, kind TEXT NOT NULL, owner INTEGER NOT NULL,
      type TEXT NOT NULL,title TEXT NOT NULL,body TEXT NOT NULL,area TEXT NOT NULL,price TEXT NOT NULL,move_date TEXT NOT NULL,
      openings INTEGER NOT NULL DEFAULT 1,photo TEXT NOT NULL DEFAULT '',created_at TEXT NOT NULL,archived INTEGER NOT NULL DEFAULT 0);
    CREATE INDEX IF NOT EXISTS local_listing_feed ON local_listings(kind,archived,id DESC);
    CREATE TABLE IF NOT EXISTS listing_asks (id INTEGER PRIMARY KEY, listing INTEGER NOT NULL, sender INTEGER NOT NULL,kind TEXT NOT NULL,status TEXT NOT NULL,
      note TEXT NOT NULL,thread INTEGER,created_at INTEGER NOT NULL,nudged INTEGER NOT NULL DEFAULT 0, UNIQUE(listing,sender));
    CREATE TABLE IF NOT EXISTS housing_workspace (id INTEGER PRIMARY KEY, listing INTEGER NOT NULL, owner INTEGER NOT NULL, kind TEXT NOT NULL, title TEXT NOT NULL, detail TEXT NOT NULL);
  `);
  if(!db.prepare("PRAGMA table_info(local_listings)").all().some(c=>c.name==="source_url"))db.exec("ALTER TABLE local_listings ADD COLUMN source_url TEXT");
  const all=(q,...p)=>db.prepare(q).all(...p),one=(q,...p)=>db.prepare(q).get(...p),run=(q,...p)=>db.prepare(q).run(...p);
  function route(verb,path,op) {
    app[verb](path,(req,res,next)=>{try{
      const result=verb==="get"?op(req):db.transaction(()=>op(req)).immediate();
      res.set("Cache-Control","private, no-store").json(result);
    }catch(e){if(e.listingStatus)res.status(e.listingStatus).json({error:e.message});else next(e);}});
  }
  const management=mountHousingManagement(db,route);
  const intros=housingIntroductions(db,route,auth,reject,direct);
  app.locals.housingIntroRows=intros.rows;
  function shape(row){
    const common={id:-row.id,type:row.type,created_at:row.created_at,sandbox:true};
    if(row.kind==="gig") return {...common,title:row.title,description:row.body,location:row.area,compensation:row.price,gig_date:row.move_date,status:"LIVE"};
    return {...common,headline:row.title,body:row.body,areas:JSON.stringify(row.area?[row.area]:[]),move_in:row.move_date,
      rent:["OFFERING","MANAGED"].includes(row.type)?row.price:null,budget:["LOOKING","FORMING"].includes(row.type)?row.price:null,seeking:row.type==="FORMING"?row.openings:null,
      is_full:row.type==="FORMING" && row.openings===0,photo_urls:JSON.stringify(row.photo?["/api/listings/housing/"+(-row.id)+"/photo"]:[])};
  }
  const snapshotHousing=`SELECT ${housingFields.join(",")} FROM housing_posts WHERE status='ACTIVE' AND coalesce(hidden,0)=0 AND coalesce(gone,0)=0`;
  const snapshotGigs=`SELECT ${gigFields} FROM gig_posts WHERE status IN ('APPROVED','LIVE')`;
  const original=(kind,id)=>snap.prepare((kind==="housing"?snapshotHousing:snapshotGigs)+" AND id=?").get(id);
  for(const kind of Object.keys(types)){
    route("get",kind==="housing"?"/api/housing":"/api/gigs",()=>{
      const rows=all("SELECT * FROM local_listings WHERE kind=? AND archived=0 ORDER BY id DESC",kind);
      const base=snap.prepare((kind==="housing"?snapshotHousing:snapshotGigs)+" ORDER BY created_at DESC").all();
      return [...rows.map(shape),...base];
    });
  }
  function target(req){
    const kind=req.params.kind,id=Number(req.params.id);
    if(!Object.hasOwn(types,kind)||!Number.isSafeInteger(id)||id===0)reject(404,"Listing unavailable.");
    if(id>0){const record=original(kind,id);if(!record)reject(404,"Listing unavailable.");return {record,local:false};}
    const record=one("SELECT * FROM local_listings WHERE id=? AND kind=? AND archived=0",-id,kind);
    if(!record)reject(404,"Listing unavailable.");return {record,local:true};
  }
  function ownedRow(req){
    const uid=auth(req),{record,local}=target(req);
    if(!local)reject(409,"This snapshot has no linked sandbox poster.");
    if(record.owner!==uid)reject(404,"Listing unavailable.");
    return record;
  }
  function fields(kind,b){
    if(!Object.hasOwn(types,kind)||!types[kind].includes(b.type))reject(400,"Choose a supported listing type.");
    if(kind==="gig" && b.acceptRules!==true)reject(400,"Accept the Gigz posting rules.");
    const title=value(b.title,120,true),body=value(b.body,4000,true),area=value(b.area,80),price=value(b.price,80),date=value(b.date,80);
    const openings=kind==="housing"&&b.type==="FORMING"?b.openings:1;
    if(!Number.isInteger(openings)||openings<0||openings>12)reject(400,"Choose between 0 and 12 household openings.");
    const photo=value(b.photo,850000);
    if(photo && !/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/=]+$/.test(photo))reject(400,"Choose a JPEG photo.");
    if(kind==="housing" && ["LOOKING","OFFERING"].includes(b.type) && !photo)reject(400,"Add a photo for this housing post.");
    return {title,body,area,price,date,openings,photo};
  }
  route("post","/api/listings/:kind",req=>{
    const uid=auth(req),kind=req.params.kind,b=req.body||{},f=fields(kind,b);
    let sourceUrl=null;
    if(kind==="housing" && b.type==="MANAGED"){management.requirePublishing(uid);sourceUrl=management.sourceFor(uid,b.sourceUrl);}
    const id=run("INSERT INTO local_listings(kind,owner,type,title,body,area,price,move_date,openings,photo,created_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)",
      kind,uid,b.type,f.title,f.body,f.area,f.price,f.date,f.openings,f.photo,new Date().toISOString()).lastInsertRowid;
    if(sourceUrl)run("UPDATE local_listings SET source_url=? WHERE id=?",sourceUrl,id);
    saveLocalMapPin(db,snap,id,b.mapVenue);
    if(kind==="housing")intros.match(id,b.householdSize);
    return {id:-Number(id)};
  });
  // A photo is served only for the same visible record as its public card.
  app.get("/api/listings/housing/:id/photo",(req,res)=>{
    const id=Number(req.params.id);
    const p=Number.isSafeInteger(id)&&id<0&&one("SELECT photo FROM local_listings WHERE id=? AND kind='housing' AND archived=0",-id);
    if(!p?.photo)return res.sendStatus(404);
    res.set({"Content-Type":"image/jpeg","Cache-Control":"private,no-store","X-Content-Type-Options":"nosniff"}).send(Buffer.from(p.photo.slice(p.photo.indexOf(",")+1),"base64"));
  });
  function mineRequest(id,uid) {
    return uid?one("SELECT id,kind,status,note,thread,nudged,created_at AS createdAt FROM listing_asks WHERE listing=? AND sender=?",id,uid):null;
  }
  const member=(r,uid)=>!!uid && (r.owner===uid || !!one("SELECT id FROM listing_asks WHERE listing=? AND sender=? AND kind='JOIN' AND status='ACCEPTED'",r.id,uid));
  route("get","/api/listings/:kind/:id",req=>{
    const uid=req.account?.id,{record:r,local}=target(req);
    if(!local) return {signedIn:!!uid,local:false,type:r.type,sourceUrl:/^https?:\/\//i.test(r.source_url||"")?r.source_url:(req.params.kind==="housing"?"https://zaylist.com/boardz?board=housing&post=housing:":"https://zaylist.com/gigz?post=")+r.id};
    const mine=r.owner===uid,canReview=mine || management.coLead(r.id,uid),ask=mineRequest(r.id,uid)||null;
    const data={local:true,signedIn:!!uid,mine,canReview,type:r.type,openings:r.openings,ask,member:member(r,uid)};
    if(r.type==="MANAGED")data.sourceUrl=r.source_url;
    if(mine) {
      data.edit={householdSize:r.household_size,sourceUrl:r.source_url||"",mapVenue:one("SELECT venue_id FROM listing_map_locations WHERE listing_id=? AND expires_at>?",r.id,Date.now())?.venue_id??null,title:r.title,body:r.body,type:r.type,area:r.area,price:r.price,date:r.move_date,openings:r.openings,hasPhoto:!!r.photo};
    }
    if(canReview){
      data.requests=all("SELECT a.id,a.status,a.kind,a.note,a.thread,p.display_name AS name FROM listing_asks a JOIN account_profiles p ON p.id=a.sender WHERE a.listing=? AND a.status!='WITHDRAWN' ORDER BY a.id",r.id);
    }
    if(canReview && !mine) data.requests=data.requests.map(a=>({...a,thread:null}));
    if(data.member && r.kind==="housing" && r.type==="FORMING"){
      data.workspace=all("SELECT id,kind,title,detail FROM housing_workspace WHERE listing=? ORDER BY id DESC",r.id);
      data.members=management.roster(r);
    }
    return data;
  });
  route("post","/api/listings/:kind/:id/edit",req=>{
    const r=ownedRow(req),b=req.body||{};
    if(b.type!==r.type)reject(400,"The post type is fixed after publication.");
    const f=fields(r.kind,{...b,photo:b.photo || r.photo});
    run("UPDATE local_listings SET title=?,body=?,area=?,price=?,move_date=?,openings=?,photo=? WHERE id=?",f.title,f.body,f.area,f.price,f.date,f.openings,f.photo,r.id);
    if(r.type==="MANAGED")run("UPDATE local_listings SET source_url=? WHERE id=?",management.sourceFor(r.owner,b.sourceUrl),r.id);
    saveLocalMapPin(db,snap,r.id,b.mapVenue);
    if(r.kind==="housing")intros.match(r.id,b.householdSize);
    return {ok:true};
  });
  route("post","/api/listings/:kind/:id/archive",req=>{
    const r=ownedRow(req);run("UPDATE local_listings SET archived=1 WHERE id=?",r.id);
    return {ok:true};
  });
  function contactThread(sender,recipient){
    const pair=[Math.min(sender,recipient),Math.max(sender,recipient)];
    run("INSERT OR IGNORE INTO direct_threads(first_member,second_member) VALUES(?,?)",...pair);
    return one("SELECT id FROM direct_threads WHERE first_member=? AND second_member=?",...pair).id;
  }
  function direct(sender,recipient,body,key){
    const thread=contactThread(sender,recipient);
    const sent=one("SELECT thread_id,body FROM direct_messages WHERE sender=? AND request_id=?",sender,key);
    if(sent && (sent.thread_id!==thread || sent.body!==body))reject(409,"This message changed. Send it again.");
    if(!sent){
      run("INSERT INTO direct_messages(thread_id,sender,body,sent_at,request_id) VALUES(?,?,?,?,?)",thread,sender,body,new Date().toISOString(),key);
      addNotice(db,recipient,"message",thread,"New message","Open conversation");
    }
    return thread;
  }
  route("post","/api/listings/:kind/:id/request",req=>{
    const uid=auth(req),{record:r,local}=target(req);
    if(!local)reject(409,"This snapshot has no linked sandbox poster.");
    if(r.type==="MANAGED")reject(400,"Managed listings link to the property manager’s rental website.");
    if(r.owner===uid)reject(400,"This is your own post.");
    const b=req.body||{},note=value(b.note,1000,true);
    if(r.kind==="gig"){
      if(!/^[0-9a-f-]{36}$/i.test(b.key||""))reject(400,"Choose a message to send.");
      return {thread:direct(uid,r.owner,r.title+"\n"+note,b.key)};
    }
    const kind=r.type==="FORMING" && b.intent==="JOIN"?(r.openings>0?"JOIN":"WAITLIST"):"CHAT";
    const old=mineRequest(r.id,uid);
    if(old && old.status!=="WITHDRAWN")return {id:old.id,status:old.status,thread:old.thread};
    run(`INSERT INTO listing_asks(listing,sender,kind,status,note,created_at) VALUES(?,?,?,'PENDING',?,?)
      ON CONFLICT(listing,sender) DO UPDATE SET kind=excluded.kind,status='PENDING',note=excluded.note,created_at=excluded.created_at,thread=NULL,nudged=0`,r.id,uid,kind,note,Date.now());
    addNotice(db,r.owner,"house",-r.id,"New housing request",r.title);
    const request=mineRequest(r.id,uid);
    return {ok:true,id:request.id,status:request.status,thread:request.thread};
  });
  route("post","/api/listings/housing/:id/requests/:ask",req=>{
    req.params.kind="housing";
    const uid=auth(req),{record:r,local}=target(req);
    const a=local&&one("SELECT * FROM listing_asks WHERE id=? AND listing=?",req.params.ask,r.id);
    const owner=local && (uid===r.owner || management.coLead(r.id,uid));
    if(!a || (uid!==a.sender && !owner))reject(404,"Request unavailable.");
    const action=req.body?.action;
    if(action==="nudge" && !owner && a.status==="PENDING" && !a.nudged && Date.now()-a.created_at>=2*86400000) {
      run("UPDATE listing_asks SET nudged=1 WHERE id=?",a.id);addNotice(db,r.owner,"house",-r.id,"Still interested",r.title);return {ok:true};
    }
    if(action==="withdraw" && !owner && (a.status==="PENDING" || (a.status==="ACCEPTED" && a.kind==="WAITLIST"))){
      run("UPDATE listing_asks SET status='WITHDRAWN' WHERE id=?",a.id);return {ok:true};
    }
    if(!owner || !["accept","decline"].includes(action) || a.status!=="PENDING")reject(409,"This request has changed.");
    let kind=a.kind,thread=null;
    if(action==="accept"){
      if(kind==="JOIN" && r.openings===0)kind="WAITLIST";
      if(kind==="JOIN")run("UPDATE local_listings SET openings=openings-1 WHERE id=?",r.id);
      const receiptThread=direct(uid,a.sender,"Housing request accepted · "+r.title,"listing-ask-"+a.id);
      thread=uid===r.owner?receiptThread:contactThread(r.owner,a.sender);
    }
    const status=action==="accept"?"ACCEPTED":"DECLINED";
    run("UPDATE listing_asks SET status=?,kind=?,thread=? WHERE id=?",status,kind,thread,a.id);
    addNotice(db,a.sender,"house",-r.id,"Housing request "+status.toLowerCase(),r.title);
    return {ok:true};
  });
  route("post","/api/listings/housing/:id/workspace",req=>{
    req.params.kind="housing";
    const uid=auth(req),{record:r,local}=target(req),b=req.body||{};
    if(!local || r.type!=="FORMING" || !member(r,uid))reject(404,"Household workspace unavailable.");
    if(!["place","date"].includes(b.kind))reject(400,"Choose a place or date.");
    const title=value(b.title,120,true),detail=value(b.detail,120,true);
    if(b.kind==="date" && !/^\d{4}-\d{2}-\d{2}$/.test(detail))reject(400,"Choose a valid date.");
    run("INSERT INTO housing_workspace(listing,owner,kind,title,detail) VALUES(?,?,?,?,?)",r.id,uid,b.kind,title,detail);return {ok:true};
  });
  return {count(kind) {
    const source = kind === "housing" ? snapshotHousing : snapshotGigs;
    const catalogueCount = snap.prepare("SELECT COUNT(*) AS n FROM ("+source+")").get().n;
    return catalogueCount + one("SELECT COUNT(*) AS n FROM local_listings WHERE kind=? AND archived=0",kind).n;
  }};
}
