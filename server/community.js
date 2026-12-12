import {mountOutdoorInvites} from "./outdoorInvites.js";
import { addNotice } from "./inbox.js";
import { checkinExpiresAt } from "../src/shared/pacificTime.js";

const clean = (value, limit) => typeof value === "string" && value.trim().length <= limit ? value.trim() : "";
const now = () => new Date().toISOString();
const reportTables = { mizzed: "mizzed_posts", reply: "mizzed_replies", waypoint: "waypoints", board: "board_posts" };
const reportReasons = ["Privacy", "Harassment", "Unsafe information", "Spam", "Other"];
const reportTable = kind => Object.hasOwn(reportTables, kind) ? reportTables[kind] : null;

// Production's River Brats check-in window closes twelve hours after the
// end of the selected Pacific day. Here check-in selects the current day.
export function destinationCheckedIn(db, destId, accountId, clock=Date.now()) {
  if (!accountId) return false;
  const row=db.prepare("SELECT * FROM checkins WHERE account_id=? AND dest_id=?").get(accountId,destId);
  if(row?.verified===0)return false;
  const checked=Date.parse(row?.created_at);
  if (!Number.isFinite(checked)) return false;
  return clock<checkinExpiresAt(checked);
}

export function communityEvents(db, places, { query = "", id, destId } = {}) {
  const records = id == null
    ? db.prepare("SELECT * FROM outings WHERE starts_at >= ? AND (? IS NULL OR dest_id=?) ORDER BY starts_at").all(now(), destId ?? null, destId ?? null)
    : db.prepare("SELECT * FROM outings WHERE id=?").all(-Number(id));
  return records.flatMap(row => {
    const place = places.get(row.dest_id);
    if (!place || (query && ![row.title, place.name].some(v => v.toLowerCase().includes(query.toLowerCase())))) return [];
    return [{ id: -row.id, title: row.title, description: "", venue_name: place.name, address: null,
      neighborhood: place.region, lat: place.lat, lng: place.lng, date_start: row.starts_at, date_end: null,
      day_of_week: null, age_requirement: "", event_types: "Outing", admission: "", ticket_url: null,
      poster_image_url: null, going: db.prepare("SELECT count(*) AS n FROM rsvps WHERE event_id=?").get(-row.id).n,
      destId: row.dest_id }];
  });
}

export function mountCommunity(app, db, { places, snapshot }) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS conversation_reads(member INTEGER NOT NULL,kind TEXT NOT NULL,ref TEXT NOT NULL,through INTEGER NOT NULL,PRIMARY KEY(member,kind,ref));
    CREATE TABLE IF NOT EXISTS conversation_hidden(member INTEGER NOT NULL,kind TEXT NOT NULL,ref TEXT NOT NULL,through INTEGER NOT NULL,PRIMARY KEY(member,kind,ref));
    CREATE TABLE IF NOT EXISTS club_follows(member INTEGER NOT NULL, club INTEGER NOT NULL, notify INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(member,club));
    CREATE TABLE IF NOT EXISTS club_roster(club_id INTEGER NOT NULL, account_id INTEGER NOT NULL, title TEXT NOT NULL DEFAULT '', PRIMARY KEY(club_id,account_id));
    CREATE TABLE IF NOT EXISTS room_messages(id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, ref TEXT NOT NULL, account_id INTEGER NOT NULL, body TEXT NOT NULL, sent_at TEXT NOT NULL, request_id TEXT NOT NULL, UNIQUE(account_id, request_id));
    CREATE INDEX IF NOT EXISTS room_records ON room_messages(kind,ref,id DESC);
    CREATE TABLE IF NOT EXISTS destination_plans(account_id INTEGER NOT NULL, dest_id TEXT NOT NULL, day TEXT NOT NULL, note TEXT NOT NULL, PRIMARY KEY(account_id,dest_id));
    CREATE TABLE IF NOT EXISTS outings(id INTEGER PRIMARY KEY AUTOINCREMENT, account_id INTEGER NOT NULL, dest_id TEXT NOT NULL, title TEXT NOT NULL, starts_at TEXT NOT NULL, request_id TEXT NOT NULL, UNIQUE(account_id,request_id));
    CREATE TABLE IF NOT EXISTS mizzed_threads(id INTEGER PRIMARY KEY AUTOINCREMENT, post_id INTEGER NOT NULL, poster INTEGER NOT NULL, responder INTEGER NOT NULL, poster_reveal INTEGER NOT NULL DEFAULT 0, responder_reveal INTEGER NOT NULL DEFAULT 0, UNIQUE(post_id,responder));
    CREATE TABLE IF NOT EXISTS review_claims(kind TEXT NOT NULL,item INTEGER NOT NULL,member INTEGER,escalated INTEGER DEFAULT 0,PRIMARY KEY(kind,item));
    CREATE TABLE IF NOT EXISTS community_reports(id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, item_id INTEGER NOT NULL, account_id INTEGER NOT NULL, reason TEXT NOT NULL, created_at TEXT NOT NULL, outcome TEXT, UNIQUE(kind,item_id,account_id));
  `);
  const replyCols = new Set(db.prepare("PRAGMA table_info(mizzed_replies)").all().map(x => x.name));
  if (!replyCols.has("thread_id")) db.exec("ALTER TABLE mizzed_replies ADD COLUMN thread_id INTEGER");
  if (!replyCols.has("request_id")) db.exec("ALTER TABLE mizzed_replies ADD COLUMN request_id TEXT");
  db.exec("CREATE UNIQUE INDEX IF NOT EXISTS mizzed_message_request ON mizzed_replies(account_id,request_id) WHERE request_id IS NOT NULL");

  // The older Owner Desk deletion route and report resolution share these
  // children. Clear links before SQLite can reuse an older integer post ID.
  db.exec(`
    CREATE TRIGGER IF NOT EXISTS community_removed_post AFTER DELETE ON mizzed_posts BEGIN
      DELETE FROM mizzed_replies WHERE post_id=OLD.id;
      DELETE FROM mizzed_threads WHERE post_id=OLD.id;
      DELETE FROM inbox_notices WHERE kind='mizzed' AND ref_id=CAST(OLD.id AS TEXT);
      UPDATE community_reports SET outcome='remove' WHERE kind='mizzed' AND item_id=OLD.id AND outcome IS NULL;
    END;
    CREATE TRIGGER IF NOT EXISTS community_removed_reply AFTER DELETE ON mizzed_replies BEGIN
      UPDATE community_reports SET outcome='remove' WHERE kind='reply' AND item_id=OLD.id AND outcome IS NULL;
    END;
    CREATE TRIGGER IF NOT EXISTS community_removed_waypoint AFTER DELETE ON waypoints BEGIN
      UPDATE community_reports SET outcome='remove' WHERE kind='waypoint' AND item_id=OLD.id AND outcome IS NULL;
    END;
  `);
  const signedIn = (req, res, next) => {
    res.set("Cache-Control", "no-store");
    return req.account ? next() : res.status(401).json({error:"Sign in to participate."});
  };
  app.use(["/api/mizzed","/api/sandbox/mizzed","/api/community/mizzed"], (_req,_res,next) => {
    // Re-evaluate older seven-day records as well as newly expired posts.
    const cutoff=new Date(Date.now()-30*86400000).toISOString();
    db.prepare("UPDATE mizzed_posts SET expired=(created_at<=@cutoff) WHERE sample=0 AND expired<>(created_at<=@cutoff)").run({cutoff});
    next();
  });
  app.use("/api/community", signedIn);
  mountOutdoorInvites(app,db,places);
  const unavailable = res => res.status(404).json({ error: "This conversation is unavailable." });
  const requestId = body => typeof body?.requestId === "string" && /^[a-z0-9-]{16,64}$/i.test(body.requestId) ? body.requestId : null;
  const clubExists = id => snapshot.prepare("SELECT 1 FROM businesses WHERE id=? AND type='group' AND active=1").get(id);
  const hasRoom = (kind, ref, user) => {
    if (kind === "club") return clubExists(ref) && db.prepare("SELECT 1 FROM club_roster WHERE club_id=? AND account_id=?").get(ref,user);
    if (!places.has(ref)) return false;
    if (kind === "destination") return destinationCheckedIn(db,ref,user);
    if (kind === "buddy") return db.prepare("SELECT 1 FROM buddy_marks WHERE dest_id=? AND account_id=?").get(ref,user);
    return false;
  };

  app.get("/api/community/rooms/:kind/:ref", (req, res) => {
    const {kind,ref} = req.params;
    if (!hasRoom(kind,ref,req.account.id)) return unavailable(res);
    if(app.locals.roomChat && ["destination","club","buddy"].includes(kind)){
      const family=kind==="destination" && ["rooster-rock","collins-beach","sauvie-island"].includes(ref)?"beach":kind;
      try{const messages=app.locals.roomChat.read(family,ref,req.account.id);return res.json({messages,older:false});}
      catch(e){if(e.status)return res.status(e.status).json({error:e.message});throw e;}
    }
    const before = Number(req.query.before) || Number.MAX_SAFE_INTEGER;
    const messages = db.prepare(`SELECT m.id,m.body,m.sent_at AS sentAt,p.display_name AS name,m.account_id=? AS mine
      FROM room_messages m LEFT JOIN account_profiles p ON p.id=m.account_id WHERE m.kind=? AND m.ref=? AND m.id<? ORDER BY m.id DESC LIMIT 51`).all(req.account.id,kind,ref,before);
    res.json({messages:messages.slice(0,50).reverse(),older:messages.length > 50});
  });
  app.post("/api/community/rooms/:kind/:ref", (req,res) => {
    const {kind,ref} = req.params;
    if (!hasRoom(kind,ref,req.account.id)) return unavailable(res);
    const body = clean(req.body.body, 500), key = requestId(req.body);
    if (!body || !key) return res.status(400).json({error:"Write a message of up to 500 characters."});
    if(app.locals.roomChat && ["destination","club","buddy"].includes(kind)){
      const family=kind==="destination" && ["rooster-rock","collins-beach","sauvie-island"].includes(ref)?"beach":kind;
      try{return res.json(app.locals.roomChat.send(family,ref,req.account.id,body,key));}
      catch(e){if(e.status)return res.status(e.status).json({error:e.message});throw e;}
    }
    const old = db.prepare("SELECT kind,ref,body FROM room_messages WHERE account_id=? AND request_id=?").get(req.account.id,key);
    if (old && (old.kind!==kind || old.ref!==ref || old.body!==body)) return res.status(409).json({error:"Start a new message and try again."});
    if (!old) db.prepare("INSERT INTO room_messages(kind,ref,account_id,body,sent_at,request_id) VALUES (?,?,?,?,?,?)").run(kind,ref,req.account.id,body,now(),key);
    res.json({ok:true});
  });

  const clubView = (req,res) => {
    const clubId=Number(req.params.id);
    if (!clubExists(clubId)) return res.status(404).json({error:"Club unavailable."});
    const member=!!db.prepare("SELECT 1 FROM club_roster WHERE club_id=? AND account_id=?").get(clubId,req.account.id);
    const manage=req.account.role==="owner";
    const roster = member || manage ? db.prepare(`SELECT p.display_name AS name,r.title ${manage ? ",r.account_id AS memberId" : ""} FROM club_roster r JOIN account_profiles p ON p.id=r.account_id WHERE r.club_id=? ORDER BY p.display_name`).all(clubId) : [];
    res.json({member,manage,roster});
  };
  app.get("/api/community/clubs/:id", clubView);
  app.put("/api/community/clubs/:id/membership", (req,res) => {
    const clubId=Number(req.params.id);
    if (!clubExists(clubId)) return res.status(404).json({error:"Club unavailable."});
    if (typeof req.body.joined!=="boolean") return res.status(400).json({error:"Choose join or leave."});
    const {joined, notify} = req.body;
    if (notify!==undefined && typeof notify!=="boolean") return res.status(400).json({error:"Choose a notification preference."});
    db.transaction(()=>{
      if (joined) {
        db.prepare("INSERT OR IGNORE INTO club_roster(club_id,account_id) VALUES (?,?)").run(clubId,req.account.id);
        if (notify!==undefined) db.prepare("INSERT INTO club_follows(member,club,notify) VALUES(?,?,?) ON CONFLICT(member,club) DO UPDATE SET notify=excluded.notify").run(req.account.id,clubId,+notify);
      } else db.prepare("DELETE FROM club_roster WHERE club_id=? AND account_id=?").run(clubId,req.account.id);
    }).immediate();
    clubView(req,res);
  });
  app.put("/api/community/clubs/:id/title", (req,res) => {
    if (req.account.role!=="owner") return res.sendStatus(403);
    if (!clubExists(req.params.id) || !Number.isSafeInteger(req.body.memberId) || typeof req.body.title!=="string" || req.body.title.length>60) return res.status(400).json({error:"Choose a current member and a title of up to 60 characters."});
    const result=db.prepare("UPDATE club_roster SET title=? WHERE club_id=? AND account_id=?").run(req.body.title.trim(),req.params.id,req.body.memberId);
    if (!result.changes) return res.status(404).json({error:"This person has left the club."});
    clubView(req,res);
  });

  app.get("/api/community/destinations/:id/plan", (req,res) => {
    if (!places.has(req.params.id)) return res.sendStatus(404);
    res.json(db.prepare("SELECT day,note FROM destination_plans WHERE account_id=? AND dest_id=?").get(req.account.id,req.params.id) || null);
  });
  app.put("/api/community/destinations/:id/plan", (req,res) => {
    const {day,note=""}=req.body;
    const stamp=typeof day==="string" && /^\d{4}-\d{2}-\d{2}$/.test(day) ? Date.parse(day+"T12:00:00Z") : NaN;
    if (!places.has(req.params.id) || !Number.isFinite(stamp) || new Date(stamp).toISOString().slice(0,10)!==day || typeof note!=="string" || note.length>280)
      return res.status(400).json({error:"Choose a valid date and up to 280 characters of notes."});
    db.prepare("INSERT INTO destination_plans VALUES (?,?,?,?) ON CONFLICT(account_id,dest_id) DO UPDATE SET day=excluded.day,note=excluded.note").run(req.account.id,req.params.id,day,note.trim());
    res.json({day,note:note.trim()});
  });
  app.delete("/api/community/destinations/:id/plan", (req,res) => {
    db.prepare("DELETE FROM destination_plans WHERE account_id=? AND dest_id=?").run(req.account.id,req.params.id);
    res.json({ok:true});
  });
  app.post("/api/community/destinations/:id/outings", (req,res) => {
    const title=clean(req.body.title,120), key=requestId(req.body), starts=Date.parse(req.body.startsAt), place=places.get(req.params.id);
    if (!place || !title || !Number.isFinite(starts) || !key) return res.status(400).json({error:"Give your outing a title and a future start time."});
    const startsAt=new Date(starts).toISOString();
    const old=db.prepare("SELECT * FROM outings WHERE account_id=? AND request_id=?").get(req.account.id,key);
    if(old && (old.title!==title || old.dest_id!==place.id || old.starts_at!==startsAt)) return res.status(409).json({error:"Start a new outing and try again."});
    if (!old && starts<=Date.now()) return res.status(400).json({error:"Choose a future start time."});
    const id=old?.id ?? db.prepare("INSERT INTO outings(account_id,dest_id,title,starts_at,request_id) VALUES (?,?,?,?,?)").run(req.account.id,place.id,title,startsAt,key).lastInsertRowid;
    res.json({eventId:-Number(id)});
  });

  function visibleThread(id, user) {
    return db.prepare(`SELECT t.* FROM mizzed_threads t JOIN mizzed_posts p ON p.id=t.post_id WHERE t.id=? AND (t.poster=? OR t.responder=?)`).get(id,user,user);
  }
  function threadShape(thread,user) {
    const mine=thread.poster===user ? "poster" : "responder";
    const both=!!thread.poster_reveal && !!thread.responder_reveal;
    const other=thread[mine==="poster" ? "responder" : "poster"];
    return {id:thread.id,consented:!!thread[mine+"_reveal"],name:both ? db.prepare("SELECT display_name FROM account_profiles WHERE id=?").get(other)?.display_name || "Member" : null};
  }
  app.get("/api/community/mizzed/:post/threads", (req,res) => {
    const post=db.prepare("SELECT account_id,sample,expired FROM mizzed_posts WHERE id=?").get(req.params.post);
    if (!post) return res.status(404).json({error:"Post unavailable."});
    const rows=db.prepare("SELECT * FROM mizzed_threads WHERE post_id=? AND (poster=? OR responder=?) AND NOT EXISTS(SELECT 1 FROM conversation_hidden h WHERE h.kind='mizzed' AND h.ref=CAST(mizzed_threads.id AS TEXT) AND h.member=? AND NOT EXISTS(SELECT 1 FROM mizzed_replies m WHERE m.thread_id=mizzed_threads.id AND m.id>h.through)) ORDER BY id DESC").all(req.params.post,req.account.id,req.account.id,req.account.id);
    res.json({canReply:!!post.account_id && post.account_id!==req.account.id && !post.expired, threads:rows.map(row=>threadShape(row,req.account.id))});
  });
  app.get("/api/community/mizzed/threads/:id/messages", (req,res) => {
    const t=visibleThread(req.params.id,req.account.id);
    if (!t) return unavailable(res);
    const before=Number(req.query.before) || Number.MAX_SAFE_INTEGER;
    const rows=db.prepare("SELECT id,body,created_at AS sentAt,account_id=? AS mine FROM mizzed_replies WHERE thread_id=? AND id<? AND id>coalesce((SELECT through FROM conversation_hidden WHERE kind='mizzed' AND ref=? AND member=?),0) ORDER BY id DESC LIMIT 51").all(req.account.id,t.id,before,String(t.id),req.account.id);
    if(rows.length)db.prepare("INSERT INTO conversation_reads VALUES(?,'mizzed',?,?) ON CONFLICT(member,kind,ref) DO UPDATE SET through=max(through,excluded.through)").run(req.account.id,String(t.id),rows[0].id);
    res.json({thread:threadShape(t,req.account.id),messages:rows.slice(0,50).reverse(),older:rows.length>50});
  });
  app.post("/api/community/mizzed/threads/:id/reveal", (req,res) => {
    const t=visibleThread(req.params.id,req.account.id);
    if (!t) return unavailable(res);
    if (typeof req.body.reveal !== "boolean") return res.status(400).json({error:"Choose whether to share your name."});
    const col=t.poster===req.account.id?"poster_reveal":"responder_reveal";
    db.prepare("UPDATE mizzed_threads SET "+col+"=? WHERE id=?").run(Number(req.body.reveal),t.id);
    res.json(threadShape({...t,[col]:Number(req.body.reveal)},req.account.id));
  });

  function sendMizzed(req,res) {
    const actor=req.account.id, body=clean(req.body.body,400), key=requestId(req.body);
    if (!body || !key) return res.status(400).json({error:"Write a reply of up to 400 characters."});
    const write = db.transaction(() => {
      let t;
      if (req.params.thread) {
        t=visibleThread(req.params.thread,actor);
        if (!t) return null;
      } else {
        const p=db.prepare("SELECT id,account_id,expired FROM mizzed_posts WHERE id=?").get(req.params.id);
        if(!p || !p.account_id || p.expired || p.account_id===actor) return null;
        db.prepare("INSERT OR IGNORE INTO mizzed_threads(post_id,poster,responder) VALUES (?,?,?)").run(p.id,p.account_id,actor);
        t=db.prepare("SELECT * FROM mizzed_threads WHERE post_id=? AND responder=?").get(p.id,actor);
      }
      const old=db.prepare("SELECT thread_id,body FROM mizzed_replies WHERE account_id=? AND request_id=?").get(actor,key);
      if(old && (old.thread_id!==t.id || old.body!==body)) return {conflict:true};
      if (!old) {
        db.prepare("INSERT INTO mizzed_replies(post_id,account_id,thread_id,body,created_at,request_id) VALUES (?,?,?,?,?,?)").run(t.post_id,actor,t.id,body,now(),key);
        addNotice(db,t.poster===actor?t.responder:t.poster,"mizzed",t.post_id,"Mizzed reply","Open your private conversation",actor);
      }
      return {threadId:t.id,replies:db.prepare("SELECT count(*) AS n FROM mizzed_replies m JOIN mizzed_threads t ON t.id=m.thread_id WHERE m.post_id=? AND (t.poster=? OR t.responder=?)").get(t.post_id,actor,actor).n};
    });
    const result=write();
    if (!result) return unavailable(res);
    if (result.conflict) return res.status(409).json({error:"Start a new reply and try again."});
    res.json(result);
  }
  app.post("/api/community/mizzed/threads/:thread/messages",sendMizzed);
  app.post("/api/sandbox/mizzed/:id/reply",signedIn,sendMizzed);

  app.post("/api/community/reports", (req,res) => {
    const {kind,id,reason}=req.body,table=reportTable(kind);
    if (!table || !Number.isSafeInteger(id) || !reportReasons.includes(reason)) return res.status(400).json({error:"Choose a report reason."});
    const row=db.prepare("SELECT * FROM "+table+" WHERE id=?").get(id);
    if(!row || (kind==="reply" && !visibleThread(row.thread_id,req.account.id))) return res.status(404).json({error:"Item unavailable."});
    db.prepare("INSERT INTO community_reports(kind,item_id,account_id,reason,created_at) VALUES (?,?,?,?,?) ON CONFLICT(kind,item_id,account_id) DO UPDATE SET reason=excluded.reason,created_at=excluded.created_at,outcome=NULL WHERE community_reports.outcome IS NOT NULL").run(kind,id,req.account.id,reason,now());
    res.json({ok:true});
  });
  app.use("/api/community/moderation",(req,res,next)=> req.account.role==="owner" || app.locals.canReview?.(req.account,"reports") ? next() : res.sendStatus(403));
  // All reports on a post share one assignment. Private messages stay with the site owner.
  function assignment(kind,id){
    return db.prepare("SELECT * FROM review_claims WHERE kind=? AND item=?").get(kind,id);
  }
  function reviewable(req,kind,item){
    if(req.account.role==="owner")return true;
    if(kind==="reply" || assignment(kind,item)?.escalated)return false;
    if(db.prepare("SELECT 1 FROM community_reports WHERE kind=? AND item_id=? AND account_id=? AND outcome IS NULL").get(kind,item,req.account.id))return false;
    const content=db.prepare("SELECT * FROM "+reportTable(kind)+" WHERE id=?").get(item);
    return !!content && content.account_id!==req.account.id;
  }
  app.get("/api/community/moderation", (req,res) => {
    const reports=db.prepare("SELECT id,kind,item_id AS itemId,reason,created_at AS createdAt FROM community_reports WHERE outcome IS NULL ORDER BY id").all();
    res.json(reports.flatMap(report=>{
      if(!reviewable(req,report.kind,report.itemId))return [];
      const row=db.prepare("SELECT "+(report.kind==="waypoint"?"tip":"body")+" AS text FROM "+reportTable(report.kind)+" WHERE id=?").get(report.itemId);
      const a=assignment(report.kind,report.itemId);
      return row ? [{...report,text:row.text,assigned:!!a?.member,mine:a?.member===req.account.id,escalated:!!a?.escalated,owner:req.account.role==="owner"}] : [];
    }));
  });
  app.post("/api/community/moderation/:id", (req,res)=>{
    const {outcome}=req.body;
    if(!["remove","dismiss","claim","release","escalate"].includes(outcome)) return res.status(400).json({error:"Choose a review action."});
    const report=db.prepare("SELECT * FROM community_reports WHERE id=? AND outcome IS NULL").get(req.params.id);
    if (!report || !reviewable(req,report.kind,report.item_id)) return res.status(404).json({error:"Report unavailable."});
    const key=[report.kind,report.item_id], a=assignment(...key), mine=a?.member===req.account.id;
    if(req.account.role!=="owner" && (outcome==="claim"?a?.member&&!mine:!mine))
      return res.status(409).json({error:"Claim this case before deciding. Another reviewer may have it."});
    if(["claim","release","escalate"].includes(outcome)){
      if(outcome==="release")db.prepare("DELETE FROM review_claims WHERE kind=? AND item=?").run(...key);
      else db.prepare("INSERT OR REPLACE INTO review_claims VALUES(?,?,?,?)").run(...key,outcome==="claim"?req.account.id:null,Number(outcome==="escalate"));
      return res.json({ok:true});
    }
    db.transaction(()=>{
      if(outcome==="remove") {
        if(report.kind==="mizzed") {
          db.prepare("DELETE FROM mizzed_replies WHERE post_id=?").run(report.item_id);
          db.prepare("DELETE FROM mizzed_threads WHERE post_id=?").run(report.item_id);
        }
        db.prepare("DELETE FROM "+reportTable(report.kind)+" WHERE id=?").run(report.item_id);
      }
      db.prepare("DELETE FROM review_claims WHERE kind=? AND item=?").run(...key);
      db.prepare("UPDATE community_reports SET outcome=? WHERE kind=? AND item_id=? AND outcome IS NULL").run(outcome,report.kind,report.item_id);
    })();
    res.json({ok:true});
  });
}
