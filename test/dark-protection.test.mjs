import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import Database from "better-sqlite3";
import express from "express";
import { mountInbox } from "../server/inbox.js";
import { mountMemberIntake } from "../server/memberIntake.js";
import { chatModeration } from "../server/chatModeration.js";
import {
  installProtection,
  consumeDarkAction,
  newMemberLimits,
  recordDarkFlag,
  visibleDarkMessage,
  visibleDarkObject,
} from "../server/darkProtection.js";

test("new-account ZayDark limits count only committed activity and expire", () => {
  const db = new Database(":memory:"),
    at = 1700000000000,
    day = 86400000;
  db.exec("CREATE TABLE accounts(id INTEGER PRIMARY KEY,created_at INTEGER)");
  installProtection(db);
  db.prepare("INSERT INTO accounts VALUES(1,?),(2,?)").run(at, at - 8 * day);
  for (const action of ["party", "message"]) {
    assert.throws(
      db.transaction(() => {
        consumeDarkAction(db, 1, action, at);
        throw Error("rollback");
      }),
    );
    for (let n = 0; n < newMemberLimits[action]; n++) consumeDarkAction(db, 1, action, at);
    assert.throws(() => consumeDarkAction(db, 1, action, at), { status: 429 });
    consumeDarkAction(db, 2, action, at);
    consumeDarkAction(db, 1, action, at + day);
  }
  db.close();
});

test("flags mask reports, quotes and counts, priority reaches the owner, and human decisions can be appealed", async (t) => {
  const db = new Database(":memory:"),
    app = express(),
    at = 1700000000000;
  app.use(express.json());
  app.use((req, res, next) => {
    const id = Number(req.get("x-user"));
    if (id) req.account = { id, role: id === 9 ? "owner" : "guest" };
    next();
  });
  db.exec(`CREATE TABLE accounts(id INTEGER PRIMARY KEY,role TEXT,created_at INTEGER);
    INSERT INTO accounts VALUES (1,'guest',0),(2,'guest',0),(3,'guest',0),(9,'owner',0);
    CREATE TABLE conversation_messages(id INTEGER PRIMARY KEY,kind TEXT,ref TEXT);
    INSERT INTO conversation_messages VALUES(20,'dark','city'),(21,'dark','city');`);
  mountInbox(app, db);
  chatModeration(db, () => at);
  mountMemberIntake(app, db);
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => {
    server.closeAllConnections();
    server.close();
    db.close();
  });
  const api = async (id, url, body) =>
    fetch("http://127.0.0.1:" + server.address().port + "/api/feedback/" + url, {
      method: body ? "POST" : "GET",
      headers: { "x-user": String(id), "content-type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
  const visible = (viewer) =>
    db
      .prepare(`SELECT id FROM conversation_messages m WHERE ${visibleDarkMessage("m")} ORDER BY id`)
      .all({ viewer })
      .map((r) => r.id);
  function report(kind, ref, message, reporter, reason) {
    const id = db
      .prepare(
        "INSERT INTO chat_reports(kind,ref,message,reporter,reason,excerpt,created) VALUES(?,?,?,?,?,'reported content',?)",
      )
      .run(kind, ref, message, reporter, reason, at).lastInsertRowid;
    recordDarkFlag(db, { kind, ref, message, author: 1, reporter, at });
    return Number(id);
  }
  const r = report("dark", "city", 20, 2, "Harassment — private witness notes");
  assert.deepEqual(visible(2), [21]);
  assert.deepEqual(visible(3), [20, 21]);
  report("dark", "city", 20, 3, "Harassment");
  assert.deepEqual(visible(1), [21]);
  assert.deepEqual(visible(9), [21]);
  const urgent = report("dark-profile", "opaque-key", 0, 3, "Non-consensual behavior");
  assert.equal(visibleDarkObject(db, "dark-profile", "opaque-key", 2), false);
  assert.equal((await api(2, "desk")).status, 403);
  assert.equal((await (await api(9, "desk")).json()).reports[0].id, urgent);
  assert.ok(db.prepare("SELECT 1 FROM inbox_notices WHERE account_id=9 AND title LIKE 'Urgent%'").get());
  assert.equal(
    (await api(9, "desk/" + urgent, { action: "dismiss", reply: "Reviewed and released." })).status,
    200,
  );
  assert.equal(visibleDarkObject(db, "dark-profile", "opaque-key", 2), true);
  assert.equal(
    (await api(9, "desk/" + r, { action: "remove", reply: "The message violated the harassment rule." }))
      .status,
    200,
  );
  assert.deepEqual(visible(1), [21]);
  assert.deepEqual(await (await api(2, "dark-decisions")).json(), []);
  const decisions = await (await api(1, "dark-decisions")).json();
  assert.equal(decisions[0].rule, "Harassment");
  assert.ok(!JSON.stringify(decisions).includes("witness"));
  assert.equal((await api(3, "dark-decisions/" + r + "/appeal", { body: "Unauthorized" })).status, 404);
  const { ticket } = await (
    await api(1, "dark-decisions/" + r + "/appeal", { body: "Please reconsider this decision." })
  ).json();
  assert.equal(
    (await (await api(1, "dark-decisions/" + r + "/appeal", { body: "Retry" })).json()).ticket,
    ticket,
  );
  assert.equal(
    (await api(9, "desk/" + ticket, { action: "restore", reply: "Your appeal was accepted." })).status,
    200,
  );
  assert.deepEqual(visible(1), [20, 21]);
  assert.deepEqual(visible(2), [20, 21]);
  for (const uid of [2, 3])
    assert.ok(
      db
        .prepare("SELECT 1 FROM inbox_notices WHERE account_id=? AND title='Response to your ZayDark report'")
        .get(uid),
    );
});
