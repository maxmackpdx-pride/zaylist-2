// Manual event updates use the same account scope and private notification delivery as the guest list.
import { addNotice } from "./inbox.js";

export function mountEventPush(app, db, { team, active, mutation, fail, key }) {
  db.exec(`CREATE TABLE IF NOT EXISTS push_account_tiers(member INTEGER PRIMARY KEY,tier TEXT NOT NULL CHECK(tier IN ('standard','paid')));
    CREATE TABLE IF NOT EXISTS event_updates(id INTEGER PRIMARY KEY,event INTEGER NOT NULL,actor INTEGER NOT NULL,
      audience TEXT NOT NULL,title TEXT NOT NULL,body TEXT NOT NULL,at INTEGER NOT NULL,reached INTEGER NOT NULL,
      request_id TEXT NOT NULL, UNIQUE(actor,request_id));
    CREATE INDEX IF NOT EXISTS event_update_limits ON event_updates(event,actor,at);`);
  const lists = {
    list: "SELECT member AS recipient FROM pass_spots WHERE event=? AND state IN ('pending','accepted','redeemed')",
    rsvps: "SELECT account_id AS recipient FROM rsvps WHERE event_id=?",
    followers: "SELECT account_id AS recipient FROM hearts WHERE kind='event' AND ref_id=?",
  };
  function audiences(rights) {
    return rights.role === "promoter" ? ["list"] : Object.keys(lists);
  }
  function audience(req, id, rights, kind) {
    if (!audiences(rights).includes(kind)) fail("Choose an available audience.", 400);
    const own = rights.role === "promoter";
    const statement = lists[kind] + (own ? " AND authority=?" : "");
    return db
      .prepare(
        `SELECT DISTINCT r.recipient FROM (${statement}) r JOIN account_settings s ON s.id=r.recipient
      WHERE s.notify_events=1 AND r.recipient<>? AND NOT EXISTS
      (SELECT 1 FROM member_blocks b WHERE (b.blocker=? AND b.blocked=r.recipient) OR (b.blocked=? AND b.blocker=r.recipient))`,
      )
      .all(id, ...(own ? [req.account.id] : []), req.account.id, req.account.id, req.account.id);
  }
  function limit(req, id) {
    if (req.account.role === "owner") return { tier: "owner", remaining: null };
    const paid =
      db.prepare("SELECT tier FROM push_account_tiers WHERE member=?").get(req.account.id)?.tier === "paid";
    const cap = paid ? 1 : 2,
      span = (paid ? 1 : 7) * 86400000;
    const used = db
      .prepare("SELECT count(*) AS n FROM event_updates WHERE event=? AND actor=? AND at>?")
      .get(id, req.account.id, Date.now() - span).n;
    return { tier: paid ? "paid" : "standard", remaining: Math.max(0, cap - used) };
  }
  app.get("/api/passes/team/:id/push", (req, res, next) => {
    try {
      const { id, e, rights } = team(req);
      active(e);
      const targets = audiences(rights),
        chosen = req.query.audience ?? targets[0];
      res.json({
        targets,
        audience: chosen,
        count: audience(req, id, rights, chosen).length,
        ...limit(req, id),
      });
    } catch (err) {
      if (err.status) res.status(err.status).json({ error: err.message });
      else next(err);
    }
  });
  mutation("/team/:id/push", (req) => {
    const { id, e, rights } = team(req);
    active(e);
    const { requestId, audience: target, reviewedCount } = req.body;
    const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
    const body = typeof req.body.body === "string" ? req.body.body.trim() : "";
    if (!key(requestId) || !title || title.length > 80 || !body || body.length > 500)
      fail("Enter a title and message.", 400);
    const prior = db
      .prepare("SELECT * FROM event_updates WHERE actor=? AND request_id=?")
      .get(req.account.id, requestId);
    if (prior) {
      if (prior.event !== id || prior.title !== title || prior.body !== body || prior.audience !== target)
        fail("Review the changed message.");
      return { reached: prior.reached };
    }
    if (limit(req, id).remaining === 0) fail("Your event update limit has been reached.", 429);
    const members = audience(req, id, rights, target);
    if (members.length !== reviewedCount) fail("Your audience has changed. Review again.");
    if (!members.length) fail("Nobody in this audience has opted in.", 400);
    const update = db
      .prepare(
        "INSERT INTO event_updates(event,actor,audience,title,body,at,reached,request_id) VALUES(?,?,?,?,?,?,?,?)",
      )
      .run(id, req.account.id, target, title, body, Date.now(), members.length, requestId);
    for (const { recipient } of members) addNotice(db, recipient, "event", id, title, body);
    return { reached: members.length, id: Number(update.lastInsertRowid) };
  });
}
