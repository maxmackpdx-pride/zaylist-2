// Source model: pdx-pride-guide/shared/pushCategories.ts and server/push/{dispatch,send,vapid}.ts.
import webpush from "web-push";
import {requireAccount} from "./auth.js";
import {publicEvent} from "./snapshot.js";

const minute = 60000;
const supportedKinds = new Set(["announcement","room","scenez","event","message","mizzed","giftz","sellz","house","gig","ride","afterz","pass","zaydark"]);
function supportedEndpoint(input) {
  if (typeof input !== "string" || input.length > 2048) return false;
  try {
    const u = new URL(input);
    const host = u.hostname;
    const provider = host === "fcm.googleapis.com" || host === "updates.push.services.mozilla.com" ||
      host === "push.services.mozilla.com" || host === "web.push.apple.com" || host.endsWith(".web.push.apple.com") ||
      host.endsWith(".notify.windows.com");
    return u.protocol === "https:" && !u.port && !u.username && !u.password && !u.hash && u.pathname.length > 1 && provider;
  } catch {return false;}
}
function keyBytes(value,size) {
  if (typeof value !== "string" || !/^[A-Za-z0-9_-]+$/.test(value)) return false;
  const bytes=Buffer.from(value,"base64url");
  return bytes.length===size && bytes.toString("base64url")===value && (size!==65 || bytes[0]===4);
}
function transportFromEnvironment() {
  const publicKey=process.env.SANDBOX_VAPID_PUBLIC_KEY;
  const privateKey=process.env.SANDBOX_VAPID_PRIVATE_KEY;
  const subject=process.env.SANDBOX_VAPID_SUBJECT;
  if (!publicKey || !privateKey || !subject) return null;
  try {
    webpush.setVapidDetails(subject,publicKey,privateKey);
    return {publicKey,send:(sub,payload)=>webpush.sendNotification(sub,JSON.stringify(payload),{TTL:120,timeout:8000})};
  } catch {return null;}
}
export function mountPush(app,db,{snapshot,transport=transportFromEnvironment(),interval=15000}={}) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS push_devices (
      id INTEGER PRIMARY KEY AUTOINCREMENT, account INTEGER NOT NULL, session TEXT NOT NULL, endpoint TEXT NOT NULL UNIQUE,
      p256dh TEXT NOT NULL, auth TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS push_message_prefs (account INTEGER PRIMARY KEY, direct INTEGER NOT NULL DEFAULT 1);
    CREATE TABLE IF NOT EXISTS push_hourly (account INTEGER NOT NULL, notice INTEGER NOT NULL, at INTEGER NOT NULL, PRIMARY KEY(account,notice));
    CREATE INDEX IF NOT EXISTS push_hourly_time ON push_hourly(at);
    CREATE TABLE IF NOT EXISTS push_outbox (
      device INTEGER NOT NULL, notice INTEGER NOT NULL, expires INTEGER NOT NULL, next_attempt INTEGER NOT NULL DEFAULT 0,
      attempts INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(device,notice)
    );
    CREATE INDEX IF NOT EXISTS push_queue_ready ON push_outbox(next_attempt);
    CREATE TRIGGER IF NOT EXISTS push_new_notice AFTER INSERT ON inbox_notices WHEN new.seen=0 BEGIN
      INSERT INTO push_outbox(device,notice,expires)
      SELECT id,new.id,(unixepoch()+3600)*1000 FROM push_devices WHERE account=new.account_id;
    END;
    CREATE TRIGGER IF NOT EXISTS push_remove_session AFTER DELETE ON account_sessions BEGIN
      DELETE FROM push_devices WHERE session=old.digest;
    END;
    CREATE TRIGGER IF NOT EXISTS push_remove_outbox AFTER DELETE ON push_devices BEGIN
      DELETE FROM push_outbox WHERE device=old.id;
    END;
  `);
  app.use("/api/push",requireAccount);
  const lookup=db.prepare("SELECT * FROM push_devices WHERE endpoint=?");
  const drop=db.prepare("DELETE FROM push_devices WHERE id=?");
  app.get("/api/push/config",(req,res)=>{
    const pref=db.prepare("SELECT direct FROM push_message_prefs WHERE account=?").get(req.account.id);
    res.json({publicKey:transport?.publicKey || null,direct:pref?.direct!==0});
  });
  app.put("/api/push/preferences",(req,res)=>{
    if(typeof req.body?.direct!=="boolean") return res.status(400).json({error:"Choose a direct message preference."});
    db.prepare("INSERT INTO push_message_prefs(account,direct) VALUES(?,?) ON CONFLICT(account) DO UPDATE SET direct=excluded.direct")
      .run(req.account.id,Number(req.body.direct));
    res.json({direct:req.body.direct});
  });
  app.post("/api/push/status",(req,res)=>{
    const row=typeof req.body?.endpoint==="string" ? lookup.get(req.body.endpoint) : null;
    res.json({subscribed:!!row && row.account===req.account.id && row.session===req.sessionDigest});
  });
  app.post("/api/push/subscribe",(req,res)=>{
    if(!transport) return res.status(503).json({error:"Device delivery needs sandbox push configuration."});
    const {endpoint,keys}=req.body || {};
    if(!supportedEndpoint(endpoint) || !keyBytes(keys?.p256dh,65) || !keyBytes(keys?.auth,16))
      return res.status(400).json({error:"Use a subscription created by this browser."});
    const ok=db.transaction(()=>{
      const existing=lookup.get(endpoint);
      if(existing) {
        if(existing.p256dh!==keys.p256dh || existing.auth!==keys.auth) return false;
        if(existing.account===req.account.id && existing.session===req.sessionDigest) return true;
        drop.run(existing.id);
      }
      db.prepare("INSERT INTO push_devices(account,session,endpoint,p256dh,auth) VALUES(?,?,?,?,?)")
        .run(req.account.id,req.sessionDigest,endpoint,keys.p256dh,keys.auth);
      return true;
    }).immediate();
    if(!ok) return res.status(409).json({error:"Refresh your browser subscription, then try again."});
    res.json({subscribed:true});
  });
  app.delete("/api/push/subscribe",(req,res)=>{
    const endpoint=req.body?.endpoint;
    if(typeof endpoint!=="string") return res.status(400).json({error:"Choose this device’s subscription."});
    db.prepare("DELETE FROM push_devices WHERE session=? AND account=? AND endpoint=?").run(req.sessionDigest,req.account.id,endpoint);
    res.json({subscribed:false});
  });
  const visibleEvent=snapshot?.prepare(`SELECT 1 FROM events WHERE id=? AND ${publicEvent}`);
  const erase=db.prepare("DELETE FROM push_outbox WHERE device=? AND notice=?");
  const claim=db.transaction(()=>{
    const now=Date.now();
    db.prepare("DELETE FROM push_outbox WHERE expires<=?").run(now);
    db.prepare("DELETE FROM push_devices WHERE NOT EXISTS(SELECT 1 FROM account_sessions s WHERE s.digest=push_devices.session AND s.account_id=push_devices.account AND s.expires>?)").run(now);
    const row=db.prepare(`SELECT q.device,q.notice,q.attempts,d.account,d.endpoint,d.p256dh,d.auth,n.kind,n.ref_id,n.seen,
        s.notify_events,s.notify_rides,s.notify_replies,coalesce(p.direct,1) AS direct,
        EXISTS(SELECT 1 FROM account_restrictions r WHERE r.account_id=d.account AND (r.until_at IS NULL OR r.until_at>?)) AS restricted
      FROM push_outbox q JOIN push_devices d ON d.id=q.device JOIN inbox_notices n ON n.id=q.notice AND n.account_id=d.account
      JOIN account_settings s ON s.id=d.account LEFT JOIN push_message_prefs p ON p.account=d.account
      WHERE q.next_attempt<=? ORDER BY q.notice,q.device LIMIT 1`).get(now,now);
    if(row) db.prepare("UPDATE push_outbox SET next_attempt=?,attempts=attempts+1 WHERE device=? AND notice=?").run(now+minute,row.device,row.notice);
    return row;
  });
  function eligible(row) {
    if(row.seen || row.restricted || !supportedKinds.has(row.kind)) return false;
    if((row.kind==="room" || row.kind==="message") && db.prepare("SELECT 1 FROM inbox_sources i JOIN member_blocks b ON (b.blocker=i.sender AND b.blocked=?) OR (b.blocked=i.sender AND b.blocker=?) WHERE i.notice=?").get(row.account,row.account,row.notice))return false;
    if(row.kind==="room" && row.ref_id.startsWith("dark/") && db.prepare("SELECT 1 FROM inbox_sources i JOIN dark_blocks b ON (b.blocker=i.sender AND b.blocked=?) OR (b.blocked=i.sender AND b.blocker=?) WHERE i.notice=?").get(row.account,row.account,row.notice))return false;
    if(row.kind==="room")return !!row.notify_replies && !!app.locals.roomChat?.rows(row.account).some(r=>r.kind+"/"+r.refId===row.ref_id);
    if(row.kind==="message") return !!row.direct;
    if(row.kind==="ride" || row.kind==="zaydark") return !!row.notify_rides;
    if(row.kind==="pass" && visibleEvent) {
      const spot=db.prepare("SELECT event FROM pass_spots WHERE id=? AND member=?").get(row.ref_id,row.account);
      if(!spot || !visibleEvent.get(spot.event)) return false;
    }
    return !!(["announcement","event","pass","afterz"].includes(row.kind)?row.notify_events:row.notify_replies);
  }
  let busy=false;
  async function flush(){
    if(!transport || busy) return;
    busy=true;
    try {
      for(let i=0;i<25;i++){
        const row=claim.immediate();
        if(!row) break;
        if(!eligible(row)){erase.run(row.device,row.notice);continue;}
        const withinBudget=db.transaction(()=>{
          const time=Date.now();
          db.prepare("DELETE FROM push_hourly WHERE at<=?").run(time-3600000);
          if(db.prepare("SELECT 1 FROM push_hourly WHERE account=? AND notice=?").get(row.account,row.notice))return true;
          if(db.prepare("SELECT count(*) AS n FROM push_hourly WHERE account=?").get(row.account).n>=20)return false;
          db.prepare("INSERT INTO push_hourly VALUES(?,?,?)").run(row.account,row.notice,time);
          return true;
        }).immediate();
        if(!withinBudget){erase.run(row.device,row.notice);continue;}
        const thread=row.kind==="message" && /^\d+$/.test(row.ref_id) ? Number(row.ref_id) : null;
        try {
          // No names, locations, pass codes or message text on a lock screen.
          await transport.send({endpoint:row.endpoint,keys:{auth:row.auth,p256dh:row.p256dh}},{kind:"inbox",thread});
          erase.run(row.device,row.notice);
        } catch(error){
          if([404,410].includes(error.statusCode)) drop.run(row.device);
          else if(row.attempts>=4 || (error.statusCode>=400 && error.statusCode<500 && error.statusCode!==429))
            erase.run(row.device,row.notice);
          else db.prepare("UPDATE push_outbox SET next_attempt=? WHERE device=? AND notice=?")
            .run(Date.now()+minute*2**row.attempts,row.device,row.notice);
        }
      }
    } finally {busy=false;}
  }
  const timer=transport && interval>0 ? setInterval(()=>flush().catch(()=>{}),interval) : null;
  timer?.unref();
  return {flush,close:()=>clearInterval(timer)};
}
