import assert from "node:assert/strict";
import { once } from "node:events";
import { randomUUID } from "node:crypto";
import test from "node:test";
import express from "express";
import Database from "better-sqlite3";
import { mountPasses, countPasses } from "../server/passes.js";
import { mountInbox } from "../server/inbox.js";

test("a private invitation reserves one spot and a redeemed pass admits once", async (t) => {
  const db = new Database(":memory:"),
    snapshot = new Database(":memory:");
  db.exec(`CREATE TABLE accounts(id INTEGER PRIMARY KEY);
    CREATE TABLE account_profiles(id INTEGER PRIMARY KEY,handle TEXT,display_name TEXT);
    CREATE TABLE rsvps(account_id INTEGER,event_id INTEGER);
    INSERT INTO accounts VALUES(1),(2),(3);
    INSERT INTO account_profiles VALUES(1,'host','Host'),(2,'guest','Guest'),(3,'door','Door');`);
  snapshot.exec(`CREATE TABLE events(id INTEGER PRIMARY KEY,title TEXT,venue_name TEXT,date_start TEXT,date_end TEXT,ticket_url TEXT,admission TEXT,status TEXT,is_public INTEGER,is_private INTEGER);
    INSERT INTO events VALUES(1,'Test event','Hall','2099-01-01T20:00','2099-01-02T01:00',NULL,'DOOR_FEE','LIVE',1,0);`);
  const app = express();
  app.use(express.json());
  const roles = new Map([
    [1, "owner"],
    [2, "guest"],
    [3, "staff"],
  ]);
  app.use((req, _res, next) => {
    const id = Number(req.get("test-member"));
    req.account = roles.has(id) ? { id, role: roles.get(id), email: id + "@example.invalid" } : null;
    next();
  });
  mountInbox(app, db);
  mountPasses(app, db, snapshot);
  const listener = app.listen(0, "127.0.0.1");
  await once(listener, "listening");
  t.after(() => {
    listener.closeAllConnections();
    listener.close();
    db.close();
    snapshot.close();
  });
  async function api(member, path, body, status = 200) {
    const result = await fetch("http://127.0.0.1:" + listener.address().port + "/api/passes" + path, {
      method: body ? "POST" : "GET",
      headers: { "Content-Type": "application/json", "test-member": String(member) },
      body: body ? JSON.stringify(body) : undefined,
    });
    const json = await result.json();
    assert.equal(result.status, status, JSON.stringify(json));
    return json;
  }
  await api(1, "/configure", { event: 1, capacity: 1 });
  const team = "/team/1";
  await api(1, team + "/roster", { handle: "door", role: "staff", allowance: 1, drinks: false });
  const { id, claim } = await api(3, team + "/contact", {
    kind: "email",
    contact: "2@example.invalid",
    delivery: "manual",
    requestId: randomUUID(),
  });
  assert.equal((await api(3, team)).remaining, 0);
  await api(1, "/claim", { claim }, 404);
  const rotated = await api(3, team + "/contact/" + id, { action: "link" });
  await api(2, "/claim", { claim }, 404);
  const { spot } = await api(2, "/claim", { claim: rotated.claim });
  assert.equal((await api(2, "/claim", { claim: rotated.claim })).spot, spot);
  await api(2, "/spot/" + spot, { action: "accept" });
  assert.deepEqual(await api(2,"/events/1/mine"), {spot:{id:spot,state:"accepted"}});
  assert.deepEqual(await api(1,"/events/1/mine"), {spot:null});
  const pass = (await api(2, "")).spots[0];
  assert.ok(pass.token);
  assert.equal(countPasses(db, 2, snapshot), 1);
  await api(1, team + "/entry", { spot, action: "drinks", drinks: 2 });
  await api(3, team + "/entry", { spot, action: "drinks", drinks: 3 }, 403);
  const admission = { token: pass.token, action: "admit" };
  const receipts = await Promise.all([api(3, team + "/scan", admission), api(3, team + "/scan", admission)]);
  assert.equal(receipts.filter((r) => r.message === "Admitted.").length, 1);
  assert.ok(receipts.some((r) => r.message.includes("Already admitted by Door")));
  const drink = { token: pass.token, action: "drink", requestId: randomUUID() };
  const repeat = await Promise.all([api(3, team + "/scan", drink), api(3, team + "/scan", drink)]);
  assert.deepEqual(
    repeat.map((r) => r.remaining),
    [1, 1],
  );
  await api(1, team + "/roster", { handle: "door", role: "remove" });
  await api(3, team, undefined, 404);
  snapshot.prepare("UPDATE events SET is_public=0").run();
  assert.equal((await api(2, "")).spots.length, 0);
  assert.equal(countPasses(db, 2, snapshot), 0);
});
