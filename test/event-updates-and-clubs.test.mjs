import assert from "node:assert/strict";
import { once } from "node:events";
import test from "node:test";
import express from "express";
import Database from "better-sqlite3";
import { mountEventPush } from "../server/eventPush.js";
import { mountScenez } from "../server/scenez.js";

test("event limits, idempotency, audience consent and club visibility respect the viewing member", async (t) => {
  const db = new Database(":memory:"),
    app = express();
  db.exec(`CREATE TABLE accounts(id INTEGER PRIMARY KEY);
    CREATE TABLE account_profiles(id INTEGER PRIMARY KEY,display_name TEXT);
    CREATE TABLE account_settings(id INTEGER PRIMARY KEY,notify_events INTEGER);
    CREATE TABLE businesses(id INTEGER PRIMARY KEY,type TEXT,active INTEGER,name TEXT);
    CREATE TABLE club_follows(member INTEGER,club INTEGER,notify INTEGER,PRIMARY KEY(member,club));
    CREATE TABLE club_roster(account_id INTEGER,club_id INTEGER);
    CREATE TABLE board_posts(id INTEGER PRIMARY KEY,world TEXT,kind TEXT,body TEXT,author TEXT,created_at TEXT,account_id INTEGER);
    CREATE TABLE inbox_notices(account_id INTEGER, kind TEXT,ref_id TEXT,title TEXT,sub TEXT);
    CREATE TABLE member_blocks(blocker INTEGER,blocked INTEGER);
    CREATE TABLE rsvps(account_id INTEGER,event_id INTEGER);
    CREATE TABLE pass_spots(member INTEGER,event INTEGER,state TEXT,authority INTEGER);
    INSERT INTO account_settings VALUES(1,1),(2,1),(3,0),(4,1);
    INSERT INTO rsvps VALUES(1,7),(2,7),(3,7),(4,7);
    INSERT INTO member_blocks VALUES(4,1);
    INSERT INTO businesses VALUES(11,'group',1,'Community choir');
    INSERT INTO club_roster VALUES(1,11);
    INSERT INTO club_follows VALUES(2,11,1),(4,11,1);`);
  app.use(express.json());
  app.use((req, res, next) => {
    const id = Number(req.get("member"));
    req.account = id ? { id, role: "guest" } : null;
    next();
  });
  const fail = (message, status = 409) => {
    throw Object.assign(new Error(message), { status });
  };
  mountEventPush(app, db, {
    team: (req) => {
      if (req.account?.id !== 1) fail("Unavailable", 403);
      return { id: 7, e: {}, rights: { role: "staff" } };
    },
    active: () => {},
    key: (id) => typeof id === "string" && id.length === 36,
    fail,
    mutation: (path, handler) =>
      app.post("/api/passes" + path, (req, res, next) => {
        try {
          res.json(db.transaction(() => handler(req)).immediate());
        } catch (e) {
          next(e);
        }
      }),
  });
  mountScenez(app, db, db);
  app.use((err, req, res, next) => res.status(err.status || 500).json({ error: err.message }));
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    db.close();
  });
  async function call(id, path, body, status = 200, method = body ? "POST" : "GET") {
    const r = await fetch("http://127.0.0.1:" + server.address().port + path, {
      method,
      headers: { member: String(id), "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
    const result = await r.json();
    assert.equal(r.status, status, JSON.stringify(result));
    return result;
  }
  const push = "/api/passes/team/7/push",
    news = "/api/scenez/11/news";
  const draft = {
    title: "Venue update",
    body: "New opening time",
    audience: "rsvps",
    reviewedCount: 1,
    requestId: crypto.randomUUID(),
  };
  assert.equal((await call(1, push + "?audience=rsvps")).count, 1);
  await call(2, push + "?audience=rsvps", undefined, 403);
  await call(1, push, { ...draft, reviewedCount: 2 }, 409);
  await call(1, push, draft);
  await call(1, push, draft);
  assert.deepEqual(db.prepare("SELECT account_id FROM inbox_notices").pluck().all(), [2]);
  await call(1, push, { ...draft, requestId: crypto.randomUUID() });
  await call(1, push, { ...draft, requestId: crypto.randomUUID() }, 429);
  db.exec("UPDATE event_updates SET at=0;INSERT INTO push_account_tiers VALUES(1,'paid')");
  await call(1, push, { ...draft, requestId: crypto.randomUUID() });
  await call(1, push, { ...draft, requestId: crypto.randomUUID() }, 429);
  const post = { body: "Rehearsal on Friday", requestId: crypto.randomUUID() };
  await call(0, news, post, 401);
  await call(2, news, post, 403);
  const { id } = await call(1, news, post);
  assert.equal((await call(1, news, post)).id, id);
  assert.deepEqual(db.prepare("SELECT account_id FROM inbox_notices WHERE kind='scenez'").pluck().all(), [2]);
  assert.equal((await call(2, "/api/scenez/following")).news.length, 1);
  assert.equal((await call(4, "/api/scenez/following")).news.length, 0);
  assert.equal((await call(4, news)).length, 0);
  await call(2, news + "/" + id, { body: "Unauthorized edit" }, 404, "PUT");
  await call(1, news + "/" + id, { body: "Rehearsal on Saturday" }, 200, "PUT");
  assert.equal((await call(2, news))[0].body, "Rehearsal on Saturday");
});
