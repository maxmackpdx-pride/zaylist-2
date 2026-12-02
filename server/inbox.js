import {visibleDarkMessage} from "./darkProtection.js";
import {installDarkBlocks} from "./darkSafety.js";
import { installMemberRelations, membersBlocked } from "./members.js";
import { publicEvent } from "./snapshot.js";

// Only the receiving account can read a notice. Object routes recheck access.
export function addNotice(db, accountId, kind, refId, title, sub = "", sender = null) {
  const notice=db.prepare("INSERT INTO inbox_notices (account_id, kind, ref_id, title, sub) VALUES (?,?,?,?,?)")
    .run(accountId, kind, String(refId), title, sub);
  if(sender!=null)db.prepare("INSERT INTO inbox_sources(notice,sender) VALUES(?,?)").run(notice.lastInsertRowid,sender);
  return notice.lastInsertRowid;
}

export function sendNightInvite(db,accountId,world,room,kind,host) {
  // Refresh a withdrawn offer without reviving a previous unread badge.
  db.prepare("DELETE FROM inbox_notices WHERE id IN (SELECT notice FROM night_invite_notices WHERE member=? AND world=? AND room=? AND purpose=?)")
    .run(accountId,world,room,kind);
  const notice=addNotice(db,accountId,world==="party"?"zaydark":"afterz",room,kind==="cohost"?"Cohost invitation":"You have an Afterz invitation",world==="party"?"Open Private parties in ZayDark.":"Open Afterz to decide.",host);
  db.prepare("INSERT INTO night_invite_notices VALUES(?,?,?,?,?)").run(notice,accountId,world,room,kind);
}

// Caller supplies an authorized recipient and an idempotency key inside its write transaction.
export function deliverDirectMessage(db,user,recipient,body,key) {
  if (!recipient || recipient===user || membersBlocked(db,user,recipient)) return null;
  const members=[Math.min(user,recipient),Math.max(user,recipient)];
  let thread=db.prepare("SELECT id FROM direct_threads WHERE first_member=? AND second_member=?").get(...members);
  const before=db.prepare("SELECT thread_id,body FROM direct_messages WHERE sender=? AND request_id=?").get(user,key);
  if (before) return before.thread_id===thread?.id && before.body===body?{threadId:before.thread_id}:{conflict:true};
  if (!thread) {
    const row = db.prepare("INSERT INTO direct_threads(first_member,second_member) VALUES (?,?)").run(...members);
    thread = {id:Number(row.lastInsertRowid)};
  }
  db.prepare("INSERT INTO direct_messages(thread_id,sender,body,sent_at,request_id) VALUES (?,?,?,?,?)").run(thread.id,user,body,new Date().toISOString(),key);
  addNotice(db,recipient,"message",thread.id,"Direct message","Open conversation",user);
  return {threadId:thread.id};
}

export function mountInbox(app, db, snapshot) {
  installMemberRelations(db);
  installDarkBlocks(db);
  db.exec(`
    CREATE TABLE IF NOT EXISTS inbox_notices (id INTEGER PRIMARY KEY, account_id INTEGER NOT NULL,
      kind TEXT NOT NULL, ref_id TEXT NOT NULL, title TEXT NOT NULL, sub TEXT NOT NULL, seen INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS night_invite_notices(notice INTEGER PRIMARY KEY REFERENCES inbox_notices(id) ON DELETE CASCADE,member INTEGER NOT NULL,world TEXT NOT NULL,room INTEGER NOT NULL,purpose TEXT NOT NULL);
    CREATE INDEX IF NOT EXISTS night_invite_member ON night_invite_notices(member);
    CREATE TRIGGER IF NOT EXISTS night_invite_cleanup AFTER DELETE ON inbox_notices BEGIN DELETE FROM night_invite_notices WHERE notice=OLD.id; END;
    CREATE TABLE IF NOT EXISTS inbox_sources(notice INTEGER PRIMARY KEY REFERENCES inbox_notices(id) ON DELETE CASCADE,sender INTEGER NOT NULL);
    CREATE TRIGGER IF NOT EXISTS inbox_source_cleanup AFTER DELETE ON inbox_notices BEGIN DELETE FROM inbox_sources WHERE notice=OLD.id; END;
    CREATE INDEX IF NOT EXISTS inbox_recipient ON inbox_notices(account_id,id DESC);
    CREATE TABLE IF NOT EXISTS direct_threads (id INTEGER PRIMARY KEY, first_member INTEGER NOT NULL,
      second_member INTEGER NOT NULL, UNIQUE(first_member,second_member), CHECK(first_member < second_member));
    CREATE TABLE IF NOT EXISTS direct_messages (id INTEGER PRIMARY KEY, thread_id INTEGER NOT NULL,
      sender INTEGER NOT NULL, body TEXT NOT NULL, sent_at TEXT NOT NULL, request_id TEXT NOT NULL, UNIQUE(sender,request_id));
    CREATE TABLE IF NOT EXISTS direct_hidden (thread INTEGER NOT NULL, member INTEGER NOT NULL, through INTEGER NOT NULL, PRIMARY KEY(thread,member));
    CREATE INDEX IF NOT EXISTS direct_thread_messages ON direct_messages(thread_id,id DESC);
    CREATE TRIGGER IF NOT EXISTS direct_messages_respect_blocks BEFORE INSERT ON direct_messages
      WHEN EXISTS(SELECT 1 FROM direct_threads t JOIN member_blocks b
        ON (b.blocker=t.first_member AND b.blocked=t.second_member) OR (b.blocker=t.second_member AND b.blocked=t.first_member)
        WHERE t.id=NEW.thread_id)
      BEGIN SELECT RAISE(ABORT,'Conversation unavailable'); END;

  `);
  app.use("/api/inbox", (req,res,next) => {
    res.set("Cache-Control","no-store");
    if (!req.account) return res.status(401).json({error:"Sign in to open your inbox."});
    next();
  });
  const visibleEvent = snapshot?.prepare(`SELECT 1 FROM events WHERE id=? AND ${publicEvent}`);
  const visibleNotices = "account_id=@account AND (kind<>'afterz' OR @afterzIds IS NULL OR ref_id IN (SELECT value FROM json_each(@afterzIds))) AND NOT EXISTS(SELECT 1 FROM night_invite_notices n WHERE n.notice=inbox_notices.id AND n.notice NOT IN (SELECT value FROM json_each(@nightIds))) AND (kind<>'room' OR ref_id NOT LIKE 'dark/%' OR NOT EXISTS(SELECT 1 FROM inbox_sources i JOIN dark_blocks b ON (b.blocker=i.sender AND b.blocked=@account) OR (b.blocked=i.sender AND b.blocker=@account) WHERE i.notice=inbox_notices.id)) AND NOT EXISTS(SELECT 1 FROM inbox_sources i JOIN member_blocks b ON (b.blocker=i.sender AND b.blocked=@account) OR (b.blocked=i.sender AND b.blocker=@account) WHERE i.notice=inbox_notices.id) AND (kind<>'room' OR ref_id IN (SELECT value FROM json_each(@rooms))) AND (kind<>'message' OR NOT EXISTS (SELECT 1 FROM direct_hidden h WHERE h.member=@account AND h.thread=CAST(ref_id AS INTEGER) AND NOT EXISTS(SELECT 1 FROM direct_messages m WHERE m.thread_id=h.thread AND m.id>h.through))) AND (kind<>'pass' OR @passIds IS NULL OR ref_id IN (SELECT value FROM json_each(@passIds)))" + ` AND NOT EXISTS(SELECT 1 FROM dark_notice_messages m WHERE m.notice=inbox_notices.id AND NOT ${visibleDarkMessage("m","message","@account")})`;
  const latestNotices = db.prepare(`SELECT id,kind,ref_id AS refId,title,sub,seen FROM inbox_notices WHERE ${visibleNotices} AND (@notifications=0 OR kind<>'message') ORDER BY id DESC LIMIT 100`);
  const unreadNotices = db.prepare(`SELECT count(*) AS unread, count(*) FILTER (WHERE kind='message') AS mailUnread, max(id) FILTER (WHERE kind='message') AS latestMail FROM inbox_notices WHERE seen=0 AND ${visibleNotices}`);
  app.get("/api/inbox", (req,res) => {
    const account = req.account.id;
    // The catalogue and member activity use separate databases. Check each held
    // pass against the current public catalogue before returning its notification.
    const spots = visibleEvent ? db.prepare("SELECT id,event FROM pass_spots WHERE member=?").all(account) : null;
    const passIds = spots && JSON.stringify(spots.filter(spot => visibleEvent.get(spot.event)).map(spot => String(spot.id)));
    const rooms=app.locals.roomChat?.rows(account).map(r=>r.kind+"/"+r.refId)||[];
    const offers=db.prepare("SELECT notice,world,room,purpose FROM night_invite_notices WHERE member=?").all(account);
    const nightIds=offers.filter(n=>app.locals.nightInviteVisible?.(n,account)).map(n=>n.notice);
    const afterzIds=app.locals.afterzVisible?JSON.stringify(db.prepare("SELECT DISTINCT ref_id AS id FROM inbox_notices WHERE account_id=? AND kind='afterz'").all(account).filter(r=>app.locals.afterzVisible(r.id,account)).map(r=>r.id)):null;
    const params = {account, passIds, afterzIds, rooms:JSON.stringify(rooms),nightIds:JSON.stringify(nightIds)};
    res.json({rows:latestNotices.all({...params, notifications:Number(req.query.channel==="notifications")}), ...unreadNotices.get(params)});
  });
  app.post("/api/inbox/seen", (req,res) => {
    const through=Number(req.body.through);
    if (!Number.isSafeInteger(through) || through < 1) return res.status(400).json({error:"Choose a notification."});
    const channel = req.body.channel ?? "all";
    if (!["all","mail","notifications"].includes(channel)) return res.status(400).json({error:"Choose an inbox channel."});
    db.prepare("UPDATE inbox_notices SET seen=1 WHERE account_id=? AND id<=? AND (?='all' OR (kind='message')=(?='mail'))")
      .run(req.account.id,through,channel,channel);
    res.json({ok:true});
  });
  function threadFor(id, user) {
    return db.prepare(`SELECT t.id, p.display_name AS name, p.handle,
      NOT EXISTS(SELECT 1 FROM member_blocks b WHERE (b.blocker=t.first_member AND b.blocked=t.second_member) OR (b.blocker=t.second_member AND b.blocked=t.first_member)) AS canSend,
      EXISTS(SELECT 1 FROM member_publications m WHERE m.member=p.id AND m.published=1) AND
        NOT EXISTS(SELECT 1 FROM member_blocks b WHERE (b.blocker=t.first_member AND b.blocked=t.second_member) OR (b.blocker=t.second_member AND b.blocked=t.first_member)) AND
        NOT EXISTS(SELECT 1 FROM account_restrictions r WHERE r.account_id=p.id AND (r.until_at IS NULL OR r.until_at>?)) AS profileAvailable
      FROM direct_threads t
      JOIN account_profiles p ON p.id=CASE WHEN t.first_member=? THEN t.second_member ELSE t.first_member END
      WHERE t.id=? AND (t.first_member=? OR t.second_member=?)`).get(Date.now(),user,id,user,user);
  }
  app.get("/api/inbox/threads", (req,res) => {
    const user=req.account.id;
    const rows=db.prepare(`SELECT t.id, p.handle, p.display_name AS name,
      (SELECT sent_at FROM direct_messages WHERE thread_id=t.id ORDER BY id DESC LIMIT 1) AS latest
      FROM direct_threads t JOIN account_profiles p ON p.id=CASE WHEN t.first_member=? THEN t.second_member ELSE t.first_member END
      WHERE (t.first_member=? OR t.second_member=?) AND NOT EXISTS(SELECT 1 FROM direct_hidden h WHERE h.member=? AND h.thread=t.id AND NOT EXISTS(SELECT 1 FROM direct_messages m WHERE m.thread_id=t.id AND m.id>h.through)) ORDER BY latest DESC`).all(user,user,user,user);
    res.json(rows);
  });
  app.get("/api/inbox/threads/:id", (req,res) => {
    const user=req.account.id, thread=threadFor(req.params.id,user);
    if (!thread) return res.status(404).json({error:"Conversation unavailable."});
    const upper=Number(req.query.before) || Number.MAX_SAFE_INTEGER;
    const page=db.prepare("SELECT id, sender=? AS mine, body, sent_at AS sentAt FROM direct_messages WHERE thread_id=? AND id<? AND id>coalesce((SELECT through FROM direct_hidden WHERE thread=? AND member=?),0) ORDER BY id DESC LIMIT 101")
      .all(user,thread.id,upper,thread.id,user);
    res.json({thread, older:page.length>100, messages:page.slice(0,100).reverse()});
  });
  app.post("/api/inbox/threads/:id/report",(req,res)=>{
    const user=req.account.id,thread=threadFor(req.params.id,user);
    const reason=typeof req.body.reason==="string"?req.body.reason.trim():"";
    if(!reason || reason.length>240)return res.status(400).json({error:"Explain what happened in 240 characters or fewer."});
    const msg=thread && db.prepare("SELECT id,body FROM direct_messages WHERE thread_id=? AND sender<>? AND id=? AND id>coalesce((SELECT through FROM direct_hidden WHERE thread=? AND member=?),0)").get(thread.id,user,Number(req.body.id)||0,thread.id,user);
    if(!msg)return res.status(404).json({error:"Message unavailable."});
    db.prepare("INSERT OR IGNORE INTO chat_reports(kind,ref,message,reporter,reason,excerpt,created) VALUES('dm',?,?,?,?,?,?)").run(String(thread.id),msg.id,user,reason,msg.body,Date.now());
    res.json({ok:true});
  });
  app.post("/api/inbox/threads/:id/hide",(req,res)=>{
    const user=req.account.id,thread=threadFor(req.params.id,user);
    if(!thread)return res.status(404).json({error:"Conversation unavailable."});
    db.transaction(()=>{
      const newest=db.prepare("SELECT max(id) AS id FROM direct_messages WHERE thread_id=?").get(thread.id).id||0;
      db.prepare("INSERT INTO direct_hidden VALUES(?,?,?) ON CONFLICT(thread,member) DO UPDATE SET through=max(through,excluded.through)").run(thread.id,user,newest);
      db.prepare("DELETE FROM inbox_notices WHERE account_id=? AND kind='message' AND ref_id=?").run(user,String(thread.id));
    }).immediate();
    res.json({ok:true});
  });
  app.post("/api/inbox/messages", (req,res) => {
    const user=req.account.id, body=typeof req.body.body==="string"?req.body.body.trim():"";
    const key=req.body.requestId;
    if (!body || body.length>2000 || typeof key!=="string" || !/^[a-z0-9-]{16,64}$/i.test(key))
      return res.status(400).json({error:"Write a message of up to 2,000 characters."});
    const result=db.transaction(() => {
      let recipient;
      if (req.body.threadId!=null) {
        const thread=threadFor(req.body.threadId,user);
        if (!thread) return null;
        recipient=db.prepare("SELECT CASE WHEN first_member=? THEN second_member ELSE first_member END AS id FROM direct_threads WHERE id=?").get(user,thread.id).id;
      } else {
        const handle=String(req.body.handle || "").trim().replace(/^@/,"");
        recipient=db.prepare("SELECT id FROM account_profiles WHERE handle=? COLLATE NOCASE").get(handle)?.id;
        if (!recipient || recipient===user) return null;
      }
      return deliverDirectMessage(db,user,recipient,body,key);
    }).immediate();
    if (!result) return res.status(404).json({error:"Conversation unavailable. Check the member’s handle."});
    if (result.conflict) return res.status(409).json({error:"Message changed. Try sending again."});
    res.json(result);
  });
}
