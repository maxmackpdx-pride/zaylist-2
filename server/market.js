import {awardDarkCredit,installDarkCredits} from "./darkCredits.js";
// The snapshot has no account mapping to the sandbox. Only a listing created
// here can receive offers, be edited or share private pickup information.
import { addNotice, deliverDirectMessage } from "./inbox.js";
import { membersBlocked } from "./members.js";
import { randomUUID } from "node:crypto";
const families=new Set(["artitz","giftz","sellz"]);
const field=(v,n)=> typeof v==="string" && v.trim().length<=n ? v.trim() : "";
const daysFromNow=n=>new Date(Date.now()+n*86400000).toISOString();
const memberId=id=>/^member-[1-9]\d*$/.test(id) ? Number(id.slice(7)):null;
const keyOk=v=>typeof v==="string" && /^[A-Za-z0-9-]{16,64}$/.test(v);
function coords(lat,lng){
  if(lat==null && lng==null) return [null,null];
  return typeof lat==="number" && Number.isFinite(lat) && Math.abs(lat)<=85 && typeof lng==="number" && Number.isFinite(lng) && Math.abs(lng)<=180 ? [lat,lng]:null;
}
function photo(v){
  if(typeof v!=="string") return null;
  const m=/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/]+=*)$/.exec(v);
  if(!m || m[2].length>400000) return null;
  const b=Buffer.from(m[2],"base64"),sig=b.subarray(0,12);
  if(m[1]==="jpeg" && sig[0]===255 && sig[1]===216 && sig[2]===255 || m[1]==="png" && b.subarray(0,8).toString("hex")==="89504e470d0a1a0a" || m[1]==="webp"&&sig.toString("ascii",0,4)==="RIFF"&&sig.toString("ascii",8,12)==="WEBP") return {mime:"image/"+m[1],bytes:b};
  return null;
}
function safeSnapPhotos(text) {
  try{return JSON.parse(text||"[]").filter(v=>typeof v==="string" && (/^https:\/\//i.test(v) || /^\/(?!\/)/.test(v))).map(v=>v.startsWith("/")?"https://www.zaylist.com"+v:v);}catch{return [];}
}
function currentStatus(row) {
  return row.status==="open" && row.family!=="artitz" && row.expires_at<=new Date().toISOString() ? "expired" : row.status;
}
export function publicMarketPins(db) {
  return db.prepare("SELECT 'member-'||id AS id,family,title,lat,lng,expires_at AS expiresAt FROM market_listings WHERE family IN ('giftz','sellz') AND status='open' AND expires_at>? AND lat IS NOT NULL AND lng IS NOT NULL").all(new Date().toISOString());
}
export function mountMarket(app,db,snap) {
  installDarkCredits(db);
  db.exec("CREATE TABLE IF NOT EXISTS gift_receipts(listing INTEGER PRIMARY KEY,recipient INTEGER NOT NULL)");
  db.exec(`
    CREATE TABLE IF NOT EXISTS market_listings (id INTEGER PRIMARY KEY AUTOINCREMENT, family TEXT NOT NULL, owner INTEGER NOT NULL, title TEXT NOT NULL, description TEXT NOT NULL, type TEXT NOT NULL, category TEXT NOT NULL, condition TEXT NOT NULL, price_cents INTEGER, neighborhood TEXT NOT NULL, pickup TEXT NOT NULL, lat REAL,lng REAL, status TEXT NOT NULL DEFAULT 'open', selected INTEGER, created_at TEXT NOT NULL,expires_at TEXT,request_id TEXT NOT NULL, UNIQUE(owner,request_id));
    CREATE TABLE IF NOT EXISTS market_photos(id INTEGER PRIMARY KEY AUTOINCREMENT, listing INTEGER NOT NULL, mime TEXT NOT NULL, bytes BLOB NOT NULL);
    CREATE TABLE IF NOT EXISTS market_offers(id INTEGER PRIMARY KEY AUTOINCREMENT, listing INTEGER NOT NULL, member INTEGER NOT NULL,note TEXT NOT NULL,cents INTEGER, UNIQUE(listing,member));
    CREATE TABLE IF NOT EXISTS market_gift_holds(listing INTEGER PRIMARY KEY,member INTEGER NOT NULL,until TEXT NOT NULL);
    CREATE INDEX IF NOT EXISTS market_gift_holds_member ON market_gift_holds(member);
    CREATE TABLE IF NOT EXISTS market_handoff(id INTEGER PRIMARY KEY AUTOINCREMENT,listing INTEGER NOT NULL,recipient INTEGER NOT NULL,sender INTEGER NOT NULL,body TEXT NOT NULL,lat REAL,lng REAL,created_at TEXT NOT NULL,request_id TEXT NOT NULL, UNIQUE(sender,request_id));
    CREATE TABLE IF NOT EXISTS market_reports(id INTEGER PRIMARY KEY AUTOINCREMENT,family TEXT NOT NULL,ref TEXT NOT NULL,reporter INTEGER NOT NULL,reason TEXT NOT NULL,outcome TEXT, UNIQUE(family,ref,reporter));
    CREATE TABLE IF NOT EXISTS market_follows(member INTEGER NOT NULL,family TEXT NOT NULL,PRIMARY KEY(member,family));
    CREATE TABLE IF NOT EXISTS market_saved(member INTEGER NOT NULL,family TEXT NOT NULL,ref TEXT NOT NULL,PRIMARY KEY(member,family,ref));
    CREATE TABLE IF NOT EXISTS market_settings(id INTEGER PRIMARY KEY CHECK (id=1),gift_posting INTEGER NOT NULL DEFAULT 1);
    INSERT OR IGNORE INTO market_settings(id) VALUES (1);
  `);
  function settleGiftHolds() {
    const now=new Date().toISOString();
    // Expiry closes private pickup before the next person can receive the hold.
    for (const hold of db.prepare("SELECT * FROM market_gift_holds WHERE until<=?").all(now)) {
      db.prepare("UPDATE market_listings SET selected=NULL,status='open' WHERE id=? AND status='reserved'").run(hold.listing);
      db.prepare("DELETE FROM market_offers WHERE listing=? AND member=?").run(hold.listing,hold.member);
      db.prepare("DELETE FROM market_gift_holds WHERE listing=?").run(hold.listing);
    }
    db.prepare("DELETE FROM market_gift_holds WHERE listing NOT IN (SELECT id FROM market_listings WHERE family='giftz' AND type='GIFT' AND status IN ('open','reserved') AND expires_at>?)").run(now);
    const waiting=db.prepare(`SELECT o.listing,o.member,l.owner,l.title FROM market_offers o JOIN market_listings l ON l.id=o.listing
      WHERE l.status='open' AND l.family='giftz' AND l.type='GIFT' AND l.expires_at>? AND NOT EXISTS(SELECT 1 FROM market_gift_holds h WHERE h.listing=l.id) ORDER BY o.id`).all(now);
    for(const row of waiting){
      if(membersBlocked(db,row.member,row.owner))continue;
      const inserted=db.prepare(`INSERT OR IGNORE INTO market_gift_holds(listing,member,until)
        SELECT ?,?,? WHERE (SELECT count(*) FROM market_gift_holds WHERE member=?)<3`).run(row.listing,row.member,daysFromNow(1),row.member);
      if(inserted.changes)addNotice(db,row.member,"giftz","member-"+row.listing,"Your 24-hour gift hold",row.title);
    }
  }
  const maintain=db.transaction(settleGiftHolds);
  const timer=setInterval(()=>{if(db.open)maintain.immediate();else clearInterval(timer);},60000);
  timer.unref();
  app.use("/api/market",(_req,res,next)=>{res.set("Cache-Control","no-store");maintain.immediate();next();});

  const auth=(req,res,next)=>req.account?next():res.status(401).json({error:"Sign in to participate."});
  const unavailable=res=>res.status(404).json({error:"Listing unavailable."});
  const getLive=(family,id)=>db.prepare("SELECT * FROM market_listings WHERE family=? AND id=? AND status<>'removed'").get(family,memberId(id));
  const posting=()=>!!db.prepare("SELECT gift_posting FROM market_settings WHERE id=1").get().gift_posting;
  const snapshots = {};
  for(const [family,table] of [["sellz","sellz_posts"],["giftz","gifting_posts"]]) {
    if(!snap.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name=?").get(table)) continue;
    // Never select member identity, pickup notes, selected interests, or the snapshot's reports.
    const cols = new Set(snap.prepare("PRAGMA table_info("+table+")").all().map(c=>c.name));
    const fields=["id","title","description","post_type","category","condition","price_cents","neighborhood","photo_urls","status","expires_at","created_at"].filter(k=>cols.has(k)).join(",");
    const filter=cols.has("status") ? "WHERE UPPER(status) IN ('ACTIVE','OPEN','RESERVED','PENDING','GIFTED','FOUND','SOLD')" : "";
    snapshots[family]=snap.prepare("SELECT "+fields+" FROM "+table+" "+filter+" ORDER BY id DESC");
  }
  const saved=(viewer,family,id)=>Boolean(viewer && db.prepare("SELECT 1 FROM market_saved WHERE member=? AND family=? AND ref=?").get(viewer,family,String(id)));
  function snapshotRows(family,viewer) {
    const hidden=new Set(db.prepare("SELECT ref FROM market_reports WHERE family=? AND outcome='remove'").all(family).map(r=>r.ref));
    return (snapshots[family]?.all()||[]).filter(row=>!hidden.has(String(row.id))).map(row=>({
      id:String(row.id),family,source:"snapshot",title:row.title,description:row.description||"",type:row.post_type || "", category:row.category||"",condition:row.condition||"",
      cents:row.price_cents??null,neighborhood:row.neighborhood||"",photos:safeSnapPhotos(row.photo_urls),status:row.expires_at && row.expires_at<new Date().toISOString()?"expired":String(row.status||"open").toLowerCase(),
      saved:saved(viewer,family,row.id),mine:false,createdAt:row.created_at||"",publicLocation:null,artist:null
    }));
  }
  function shape(row,user,detail=false){
    const id="member-"+row.id,mine=user===row.owner,status=currentStatus(row);
    const artist=row.family==="artitz" ? db.prepare("SELECT display_name AS name,handle FROM account_profiles WHERE id=?").get(row.owner) : null;
    const offers=db.prepare("SELECT count(*) n FROM market_offers WHERE listing=?").get(row.id).n;
    const response={id,family:row.family,source:"sandbox",title:row.title,description:row.description,type:row.type,category:row.category,condition:row.condition,cents:row.price_cents,
      neighborhood:row.neighborhood,photos:db.prepare("SELECT id FROM market_photos WHERE listing=? ORDER BY id").all(row.id).map(x=>"/api/market/art/"+x.id),
      artist:artist?.name ?? null,artistHandle:artist?.handle ?? null,status,createdAt:row.created_at,
      mine,saved:saved(user,row.family,id),publicLocation:row.lat==null ? null:{lat:row.lat,lng:row.lng},offerCount:offers};
    if(detail) {
      if(row.family==="giftz" && row.type==="GIFT"){
        const hold=db.prepare("SELECT member,until FROM market_gift_holds WHERE listing=?").get(row.id);
        response.holdUntil=hold?.until ?? null;
        response.holdsGift=Boolean(hold && user===hold.member);
        response.queuePosition=user ? db.prepare("SELECT pos FROM (SELECT member,row_number() OVER(ORDER BY id) pos FROM market_offers WHERE listing=?) WHERE member=?").get(row.id,user)?.pos ?? null : null;
        if(mine)response.holdOfferId=hold ? db.prepare("SELECT id FROM market_offers WHERE listing=? AND member=?").get(row.id,hold.member)?.id : null;
      }

      const selected=row.selected!=null && row.selected===user;
      if(row.family==="giftz" && row.type==="GIFT" && (mine||selected))response.received=!!db.prepare("SELECT 1 FROM gift_receipts WHERE listing=?").get(row.id);
      Object.assign(response,{selected,offered:!!(user && db.prepare("SELECT 1 FROM market_offers WHERE listing=? AND member=?").get(row.id,user)),pickup:row.pickup});
      if(mine) response.offers=db.prepare("SELECT o.id,p.display_name AS name,o.note,o.cents,o.member=? AS selected FROM market_offers o JOIN account_profiles p ON p.id=o.member WHERE listing=? ORDER BY o.id").all(row.selected,row.id);
      if(row.selected!=null && (mine||selected)) response.handoff=db.prepare("SELECT id,sender=? AS mine,body,lat,lng,created_at AS sentAt FROM market_handoff WHERE listing=? AND recipient=? ORDER BY id").all(user,row.id,row.selected);
    }
    return response;
  }
  app.get("/api/market/pins",(_req,res)=>res.json(publicMarketPins(db)));
  app.get("/api/market/art/:id",(req,res)=>{
    const r=db.prepare("SELECT p.mime,p.bytes FROM market_photos p JOIN market_listings l ON l.id=p.listing WHERE p.id=? AND l.status<>'removed'").get(req.params.id);
    if(!r)return unavailable(res);
    res.set("X-Content-Type-Options","nosniff").type(r.mime).send(r.bytes);
  });
  app.get("/api/market/settings",(req,res)=>res.json({giftsOpen:posting(),manage:req.account?.role==="owner"}));
  app.put("/api/market/settings",auth,(req,res)=>{
    if(req.account.role!=="owner")return res.sendStatus(403);
    if(typeof req.body.giftsOpen!=="boolean")return res.sendStatus(400);
    db.prepare("UPDATE market_settings SET gift_posting=? WHERE id=1").run(Number(req.body.giftsOpen));res.json({giftsOpen:posting(),manage:true});
  });
  app.get("/api/market/moderation",auth,(req,res)=>{
    if(req.account.role!=="owner")return res.sendStatus(403);
    res.json(db.prepare("SELECT id,family,ref,reason FROM market_reports WHERE outcome IS NULL ORDER BY id").all());
  });
  app.post("/api/market/moderation/:id",auth,(req,res)=>{
    if(req.account.role!=="owner")return res.sendStatus(403);
    const report=db.prepare("SELECT * FROM market_reports WHERE id=? AND outcome IS NULL").get(req.params.id), outcome=req.body.outcome;
    if(!report || !["remove","dismiss"].includes(outcome))return unavailable(res);
    db.transaction(()=>{
      if(outcome==="remove" && memberId(report.ref)) db.prepare("UPDATE market_listings SET status='removed' WHERE id=? AND family=?").run(memberId(report.ref),report.family);
      db.prepare("UPDATE market_reports SET outcome=? WHERE family=? AND ref=? AND outcome IS NULL").run(outcome,report.family,report.ref);
    })();res.json({ok:true});
  });
  app.get("/api/market/search",(req,res)=>{
    const term=field(req.query.q,100).toLowerCase();
    if(!term)return res.json([]);
    const matches=db.prepare(`
      SELECT 'member-'||l.id id,l.family,l.title,l.neighborhood FROM market_listings l
      LEFT JOIN account_profiles p ON p.id=l.owner AND l.family='artitz'
      WHERE l.status IN ('open','reserved') AND (l.family='artitz' OR l.expires_at>?)
        AND instr(lower(l.title||' '||l.neighborhood||' '||l.category||' '||coalesce(p.display_name,'')),?)>0
      ORDER BY l.id DESC LIMIT 8`).all(new Date().toISOString(),term);
    for (const family of ["sellz","giftz"]) {
      if(matches.length>=8)break;
      const rows=snapshotRows(family,null);
      for(const row of rows) {
        if(!["active","open","reserved","pending","snapshot"].includes(row.status))continue;
        if(![row.title,row.neighborhood,row.category].join(" ").toLowerCase().includes(term))continue;
        matches.push({id:row.id,family,title:row.title,neighborhood:row.neighborhood});
        if(matches.length===8)break;
      }
    }
    res.json(matches);
  });
  app.get("/api/market/:family/follow",auth,(req,res)=>{
    if(!families.has(req.params.family))return unavailable(res);
    res.json({following:!!db.prepare("SELECT 1 FROM market_follows WHERE member=? AND family=?").get(req.account.id,req.params.family)});
  });
  app.put("/api/market/:family/follow",auth,(req,res)=>{
    if(!families.has(req.params.family)||typeof req.body.following!=="boolean")return res.sendStatus(400);
    if(req.body.following)db.prepare("INSERT OR IGNORE INTO market_follows VALUES (?,?)").run(req.account.id,req.params.family);
    else db.prepare("DELETE FROM market_follows WHERE member=? AND family=?").run(req.account.id,req.params.family);
    res.json({following:req.body.following});
  });
  app.get("/api/market/:family",(req,res)=>{
    const {family}=req.params,user=req.account?.id;if(!families.has(family))return unavailable(res);
    const own=db.prepare("SELECT * FROM market_listings WHERE family=? AND status<>'removed' ORDER BY id DESC").all(family).map(r=>shape(r,user));
    res.json(own.concat(snapshotRows(family,user)));
  });
  app.get("/api/market/:family/:id",(req,res)=>{
    const {family,id}=req.params,user=req.account?.id;if(!families.has(family))return unavailable(res);
    const row=getLive(family,id),item=row ? shape(row,user,true):snapshotRows(family,user).find(x=>x.id===id);
    return item?res.json(item):unavailable(res);
  });
  function values(body,family){
    const title=field(body.title,100), description=field(body.description,1200), type=family==="giftz"?body.type:"", category=field(body.category,60),condition=field(body.condition,50);
    const cents=family==="sellz"?body.cents:null;
    const location=coords(body.lat,body.lng);
    if(!title || !description || !location || family==="giftz"&&!["GIFT","ISO"].includes(type) || family==="sellz" && (!Number.isSafeInteger(cents)||cents<0||cents>999999999)) return null;
    return [title,description,type,category,condition,cents,field(body.neighborhood,80),field(body.pickup,100),...location];
  }
  app.post("/api/market/:family",auth,(req,res)=>{
    const family=req.params.family,user=req.account.id, v=values(req.body,family);
    if(!families.has(family))return unavailable(res);
    if(!v || !keyOk(req.body.requestId))return res.status(400).json({error:"Check the title, description, price and shared location."});
    const old=db.prepare("SELECT * FROM market_listings WHERE owner=? AND request_id=?").get(user,req.body.requestId);
    if(old) return old.family===family && old.title===v[0] ? res.json(shape(old,user,true)):res.status(409).json({error:"Start a new listing."});
    if(family==="giftz"&&!posting())return res.status(409).json({error:"New Giftz posts are paused."});
    const photos=Array.isArray(req.body.photos) ? req.body.photos.map(photo):[];
    if(photos.some(p=>!p) || photos.length>(family==="giftz"?2:6) || (!photos.length && family!=="giftz"))return res.status(400).json({error:"Add a valid photo. Sellz and Artitz take one to six photos; Giftz takes up to two."});
    const id=db.transaction(()=>{
      const key=db.prepare("INSERT INTO market_listings(family,owner,title,description,type,category,condition,price_cents,neighborhood,pickup,lat,lng,created_at,expires_at,request_id) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)").run(family,user,...v,daysFromNow(0),family==="artitz"?null:daysFromNow(30),req.body.requestId).lastInsertRowid;
      const add=db.prepare("INSERT INTO market_photos(listing,mime,bytes) VALUES (?,?,?)");for(const p of photos)add.run(key,p.mime,p.bytes);return key;
    })();res.status(201).json(shape(getLive(family,"member-"+id),user,true));
  });
  app.put("/api/market/:family/:id",auth,(req,res)=>{
    const {family,id}=req.params,row=getLive(family,id);if(!row||row.owner!==req.account.id)return unavailable(res);
    const v=values(req.body,family);if(!v)return res.status(400).json({error:"Check the listing fields."});
    if(currentStatus(row)!=="open")return res.status(409).json({error:"Reopen the listing before editing."});
    const photos=Array.isArray(req.body.photos)?req.body.photos.map(photo):[];
    if(photos.some(p=>!p)||photos.length>(family==="giftz"?2:6))return res.status(400).json({error:"Check these replacement photos."});
    db.transaction(()=>{
      db.prepare("UPDATE market_listings SET title=?,description=?,type=?,category=?,condition=?,price_cents=?,neighborhood=?,pickup=?,lat=?,lng=? WHERE id=?").run(...v,row.id);
      if(photos.length){
        db.prepare("DELETE FROM market_photos WHERE listing=?").run(row.id);
        const add=db.prepare("INSERT INTO market_photos(listing,mime,bytes) VALUES (?,?,?)");
        for(const p of photos)add.run(row.id,p.mime,p.bytes);
      }
    })();
    res.json(shape(getLive(family,id),req.account.id,true));
  });
  app.post("/api/market/:family/:id/:action",auth,(req,res)=>{
    const {family,id,action}=req.params,user=req.account.id;
    if(!families.has(family))return unavailable(res);
    const row=getLive(family,id),snapRecord=!row && snapshotRows(family,user).find(x=>x.id===id);
    if(!row && !snapRecord)return unavailable(res);
    if(action==="save"){
      if(typeof req.body.saved!=="boolean")return res.sendStatus(400);
      if(req.body.saved) db.prepare("INSERT OR IGNORE INTO market_saved VALUES (?,?,?)").run(user,family,id);
      else db.prepare("DELETE FROM market_saved WHERE member=? AND family=? AND ref=?").run(user,family,id);
      return res.json({saved:req.body.saved});
    }
    if(action==="report"){
      const reason=field(req.body.reason,240);if(!reason)return res.status(400).json({error:"Enter a reason for your report."});
      db.prepare("INSERT OR IGNORE INTO market_reports(family,ref,reporter,reason) VALUES (?,?,?,?)").run(family,id,user,reason);
      return res.json({ok:true});
    }
    if(!row)return unavailable(res);
    const mine=row.owner===user, status=currentStatus(row);
    if(!mine && membersBlocked(db,user,row.owner))return unavailable(res);
    if(action==="confirm-receipt"){
      if(mine||family!=="giftz"||row.type!=="GIFT"||row.selected!==user||!["gifted","reserved"].includes(status))return unavailable(res);
      db.transaction(()=>{
        db.prepare("INSERT OR IGNORE INTO gift_receipts VALUES(?,?)").run(row.id,user);
        awardDarkCredit(db,row.owner,"gift",String(row.id));
        db.prepare("UPDATE market_listings SET status='gifted' WHERE id=?").run(row.id);
        db.prepare("DELETE FROM market_gift_holds WHERE listing=?").run(row.id);
      }).immediate();return res.json({ok:true});
    }
    if(action==="message"){
      const note=field(req.body.note,1000);
      if(mine || !note || !keyOk(req.body.requestId))return res.status(400).json({error:"Add a message."});
      const result=db.transaction(()=>deliverDirectMessage(db,user,row.owner,row.title+" · "+note,req.body.requestId)).immediate();
      if(!result)return unavailable(res);
      return result.conflict?res.status(409).json({error:"Start a new message."}):res.json(result);
    }
    if(action==="offer" || action==="withdraw"){
      if(mine || family==="artitz")return unavailable(res);
      if(status!=="open" && !(family==="giftz" && row.type==="GIFT" && status==="reserved" && row.selected!==user))return res.status(409).json({error:"This listing is no longer open."});
      if(action==="withdraw"){
        db.transaction(()=>{
          db.prepare("DELETE FROM market_offers WHERE listing=? AND member=?").run(row.id,user);
          db.prepare("DELETE FROM market_gift_holds WHERE listing=? AND member=?").run(row.id,user);
          settleGiftHolds();
        }).immediate();
      }
      else {
        const note=field(req.body.note,400), cents=req.body.cents??null;
        if(!note || cents!=null&&(family!=="sellz" || !Number.isSafeInteger(cents) || cents<0 || cents>999999999))return res.status(400).json({error:"Add a short note and a valid offer."});
        const old=db.prepare("SELECT id FROM market_offers WHERE listing=? AND member=?").get(row.id,user);
        if(!old && family==="giftz" && row.type==="GIFT" && db.prepare("SELECT count(*) AS n FROM market_gift_holds WHERE member=?").get(user).n>=3)return res.status(409).json({error:"You have three active gift holds. Finish or release a hold to claim another."});
        db.transaction(()=>{
          db.prepare("INSERT INTO market_offers(listing,member,note,cents) VALUES (?,?,?,?) ON CONFLICT(listing,member) DO UPDATE SET note=excluded.note,cents=excluded.cents").run(row.id,user,note,cents);
          if(!old){
            deliverDirectMessage(db,user,row.owner,row.title+" · "+note,randomUUID());
            addNotice(db,row.owner,family,id,family==="giftz"?"Giftz response":"Sellz offer",row.title);
          }
          settleGiftHolds();
        }).immediate();
      }
    } else if(action==="handoff"){
      if(row.selected==null || (!mine && row.selected!==user) || status!=="reserved") return unavailable(res);
      const body=field(req.body.body,500),location=coords(req.body.lat,req.body.lng);
      if(!body || !location || !keyOk(req.body.requestId))return res.status(400).json({error:"Add a pickup message and valid optional coordinates."});
      const old=db.prepare("SELECT listing,recipient,body,lat,lng FROM market_handoff WHERE sender=? AND request_id=?").get(user,req.body.requestId);
      if(old && (old.listing!==row.id||old.recipient!==row.selected||old.body!==body||old.lat!==location[0]||old.lng!==location[1]))return res.status(409).json({error:"Start a new pickup message."});
      if(!old)db.transaction(()=>{
        db.prepare("INSERT INTO market_handoff(listing,recipient,sender,body,lat,lng,created_at,request_id) VALUES (?,?,?,?,?,?,?,?)").run(row.id,row.selected,user,body,...location,daysFromNow(0),req.body.requestId);
        deliverDirectMessage(db,user,mine?row.selected:row.owner,row.title+" · "+body,randomUUID());
        addNotice(db,mine?row.selected:row.owner,family,id,"Pickup message",row.title);
      })();
    } else {
      if(!mine)return unavailable(res);
      if(action==="choose"){
        const offer=db.prepare("SELECT member FROM market_offers WHERE id=? AND listing=?").get(req.body.offerId,row.id);
        const hold=family==="giftz" && row.type==="GIFT" ? db.prepare("SELECT member FROM market_gift_holds WHERE listing=?").get(row.id):null;
        if(!offer || (hold && offer.member!==hold.member) || status!=="open")return res.status(409).json({error:"Choose a current offer on an open listing."});
        db.transaction(()=>{
          db.prepare("UPDATE market_listings SET selected=?,status='reserved' WHERE id=?").run(offer.member,row.id);
          addNotice(db,offer.member,family,id,"Selected for pickup",row.title);
        })();
      } else if(action==="reserve" && family==="sellz" && status==="open"){
        db.prepare("UPDATE market_listings SET status='reserved' WHERE id=?").run(row.id);
      } else if(action==="finish" && family!=="artitz" && (status==="reserved" || status==="open")){
        db.prepare("UPDATE market_listings SET status=? WHERE id=?").run(family==="sellz"?"sold":row.type==="ISO"?"found":"gifted",row.id);
        db.prepare("DELETE FROM market_gift_holds WHERE listing=?").run(row.id);
        db.prepare("DELETE FROM market_offers WHERE listing=?").run(row.id);
        settleGiftHolds();
      } else if(action==="reopen" && family!=="artitz" && status!=="open"){
        db.prepare("UPDATE market_listings SET status='open',expires_at=?,selected=NULL WHERE id=?").run(daysFromNow(30),row.id);
      } else if(action==="renew" && family!=="artitz" && ["open","expired"].includes(status)){
        db.prepare("UPDATE market_listings SET expires_at=? WHERE id=?").run(daysFromNow(30),row.id);
      } else if(action==="remove"){
        db.prepare("UPDATE market_listings SET status='removed' WHERE id=?").run(row.id);return res.json({removed:true});
      } else return res.status(409).json({error:"That action is unavailable for this listing."});
    }
    res.json(shape(getLive(family,id),user,true));
  });
  return {count(family) {
    return snapshotRows(family,null).length + db.prepare("SELECT COUNT(*) AS n FROM market_listings WHERE family=? AND status<>'removed'").get(family).n;
  }};
}
