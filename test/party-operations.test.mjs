import assert from "node:assert/strict";
import test from "node:test";
import { once } from "node:events";
import { randomUUID } from "node:crypto";
import express from "express";
import Database from "better-sqlite3";
import { mountPasses } from "../server/passes.js";

test("event tasks, SOP audiences and saved party editions respect the current roster", async (t) => {
  const db = new Database(":memory:"),
    snap = new Database(":memory:");
  db.exec(`CREATE TABLE accounts(id INTEGER PRIMARY KEY);
    CREATE TABLE account_profiles(id INTEGER PRIMARY KEY, handle TEXT, display_name TEXT);
    INSERT INTO accounts VALUES(1),(2),(3),(4),(5),(6);
    INSERT INTO account_profiles VALUES(1,'owner','Owner'),(2,'staff','Floor'),(3,'promo','Promoter'),(4,'guest','Guest'),(5,'other','Other'),(6,'full','Full');`);
  snap.exec(`CREATE TABLE events(id INTEGER PRIMARY KEY,title TEXT,venue_name TEXT,date_start TEXT,date_end TEXT,ticket_url TEXT,admission TEXT,status TEXT,is_public INTEGER,is_private INTEGER);
    INSERT INTO events VALUES(11,'Party one','V','2099-11-01','2099-11-02',NULL,NULL,'LIVE',1,0),
    (12,'Next edition','V','2099-12-01','2099-12-02',NULL,NULL,'LIVE',1,0),(13,'Other party','Z','2099-11-01','2099-11-02',NULL,NULL,'LIVE',1,0);`);
  const app = express();
  app.use(express.json());
  app.use((req, res, next) => {
    const id = Number(req.headers.member);
    if (id) req.account = { id, role: id === 1 ? "owner" : "guest" };
    next();
  });
  mountPasses(app, db, snap);
  const listen = app.listen(0, "127.0.0.1");
  await once(listen, "listening");
  t.after(() => {
    listen.closeAllConnections();
    listen.close();
    db.close();
    snap.close();
  });
  const api = async (member, event, action = "", body, status = 200) => {
    const res = await fetch(
      "http://127.0.0.1:" + listen.address().port + "/api/passes/team/" + event + "/operations" + action,
      {
        method: body ? "POST" : "GET",
        headers: { member: String(member), "Content-Type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
      },
    );
    const out = await res.json();
    assert.equal(res.status, status, JSON.stringify(out));
    return out;
  };
  db.exec(`INSERT INTO pass_lists(event,owner,capacity,general,talent) VALUES(11,1,12,'Enter west','Stage left'),(12,1,5,'',''),(13,5,19,'','');
    INSERT INTO pass_team VALUES(11,2,'staff',0,0),(11,3,'promoter',0,0),(11,6,'full',0,0);`);
  await api(0, 11, "", null, 401);
  await api(4, 11, "", null, 404);
  await api(3, 13, "", null, 404);
  const task = { title: "Set the doors", member: 2, requestId: randomUUID() };
  await api(3, 11, "/assign", task, 403);
  await api(1, 11, "/assign", { ...task, member: 4 }, 400);
  await api(1, 11, "/assign", task);
  await api(1, 11, "/assign", task);
  const tasks = (await api(2, 11)).tasks;
  assert.equal(tasks.length, 1);
  assert.equal(tasks[0].mine, 1);
  assert.equal((await api(3, 11)).tasks.length, 0);
  await api(3, 11, "/complete", { task: tasks[0].id }, 404);
  await api(2, 11, "/complete", { task: tasks[0].id });
  assert.equal((await api(1, 11)).tasks[0].done, 1);
  const write = (audience, who = 1) =>
    api(who, 11, "/procedure", { title: audience + " brief", body: "Setup details", audience });
  await write("team");
  await write("staff", 6);
  await write("promoter");
  assert.deepEqual((await api(2, 11)).procedures.map((p) => p.audience).sort(), ["staff", "team"]);
  assert.deepEqual((await api(3, 11)).procedures.map((p) => p.audience).sort(), ["promoter", "team"]);
  const preview = await api(1,11,"/preview/staff");
  assert.deepEqual(preview.procedures.map(p=>p.title).sort(), ["staff brief","team brief"]);
  assert.ok(preview.sections.includes("Door and bar"));
  assert.ok(!preview.sections.includes("Guest list settings"));
  assert.deepEqual(await api(1,11,"/preview/guest"), {title:"Party one",team:false,sections:[],procedures:[]});
  await api(6,11,"/preview/guest",null,403);
  await api(5,11,"/preview/staff",null,404);
  await api(1,13,"/preview/staff",null,404);
  await api(1,11,"/preview/missing",null,400);
  await api(2, 11, "/procedure", { title: "A", body: "Body", audience: "staff" }, 403);
  await api(1, 11, "/save-party", { title: "Monthly" });
  const tpl = (await api(1, 12)).templates[0];
  assert.equal(tpl.title, "Monthly");
  await api(5, 13, "/apply-party", { template: tpl.id }, 404);
  await api(1, 12, "/apply-party", { template: tpl.id });
  await api(1, 12, "/apply-party", { template: tpl.id });
  assert.equal((await api(1, 12)).procedures.length, 3);
  assert.equal((await api(1, 12)).tasks.length, 0);
  assert.equal(db.prepare("SELECT general FROM pass_lists WHERE event=12").get().general, "Enter west");
  assert.equal(db.prepare("SELECT count(*) n FROM pass_team WHERE event=12").get().n, 0);
  db.prepare("DELETE FROM pass_team WHERE event=11 AND member=2").run();
  await api(2, 11, "", null, 404);
  snap.prepare("UPDATE events SET is_private=1 WHERE id=11").run();
  await api(1, 11, "", null, 404);
});
