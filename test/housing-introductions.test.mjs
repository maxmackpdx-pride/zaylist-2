import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import Database from "better-sqlite3";

test("a private introduction requires each seeker's consent and sends one household request", async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "housing-intros-")),
    file = path.join(dir, "members.db");
  t.after(() => rm(dir, { recursive: true, force: true }));
  const processHandle = spawn(process.execPath, ["server/index.js"], {
    env: { ...process.env, ZAYLIST_SANDBOX_DB: file, PORT: "0" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  t.after(async () => {
    const end = once(processHandle, "exit");
    processHandle.kill();
    await end;
  });
  const port = await new Promise((resolve, reject) => {
    const errors = [];
    processHandle.stderr.on("data", (chunk) => errors.push(String(chunk)));
    processHandle.on("exit", () => reject(Error(errors.join(""))));
    processHandle.stdout.on("data", (chunk) => {
      const m = String(chunk).match(/127\.0\.0\.1:(\d+)/);
      if (m) resolve(m[1]);
    });
  });
  const db = new Database(file);
  t.after(() => db.close());
  async function api(who, url, body, status = 200) {
    const res = await fetch("http://127.0.0.1:" + port + "/api" + url, {
      method: body === undefined ? "GET" : "POST",
      headers: { Cookie: who?.cookie || "", "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = await res.json();
    assert.equal(res.status, status, url + " " + JSON.stringify(data));
    return data;
  }
  async function member(handle) {
    const r = await fetch("http://127.0.0.1:" + port + "/api/auth/register", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ handle, email: handle + "@example.test", password: "test-account password" }),
    });
    assert.equal(r.status, 201);
    return {
      id: db.prepare("SELECT id FROM account_profiles WHERE handle=?").get(handle).id,
      cookie: r.headers.getSetCookie()[0].split(";")[0],
    };
  }
  const [a, b, c, d, e, manager, outsider] = await Promise.all(
    ["alpha", "bravo", "charlie", "delta", "echoo", "manager", "visitor"].map(member),
  );
  const seeking = (member, budget, area = "Southeast", householdSize = 0) =>
    api(member, "/listings/housing", {
      type: "LOOKING",
      title: "Looking",
      body: "Room wanted",
      area,
      price: String(budget),
      date: "2027-01-15",
      photo: "data:image/jpeg;base64,/9j/AA==",
      householdSize,
    });
  const base = "/housing/introductions",
    list = async (who) => (await api(who, base)).rows;
  const publicListing = (owner, area, title, rent) =>
    db
      .prepare(
        "INSERT INTO local_listings(kind,owner,type,title,body,area,price,move_date,created_at) VALUES('housing',?,'MANAGED',?,'Managed',?,?,'2027-01-01',?)",
      )
      .run(owner.id, title, area, rent, new Date().toISOString()).lastInsertRowid;
  publicListing(manager, "Southeast", "Three on Belmont", "2450");
  await seeking(a, 900);
  await seeking(b, 850);
  const before = (await list(a))[0];
  assert.equal(before.people.length, 2);
  await seeking(c, 800);
  const intro = (await list(a))[0];
  assert.equal(intro.id, before.id);
  assert.equal(intro.people.length, 3);
  assert.equal(intro.total, 2550);
  assert.equal(intro.managed.rent, 2450);
  assert.equal((await api(a, "/inbox")).rows.filter((n) => n.refId === "introduction/" + intro.id).length, 1);
  const link = base + "/" + intro.id,
    room = "/inbox/rooms/introduction/" + intro.id;
  await api(outsider, link, undefined, 404);
  await api(manager, link, undefined, 404);
  await api(a, room + "/message", { action: "send", body: "Early", requestId: crypto.randomUUID() }, 404);
  for (const m of [a, b, c]) await api(m, link, { action: "accept" });
  await api(a, room + "/message", {
    action: "send",
    body: "Private group chat",
    requestId: crypto.randomUUID(),
  });
  assert.equal((await api(c, room + "/view")).messages.at(-1).body, "Private group chat");
  await api(a, link, { action: "propose", type: "forming", title: "Southeast household", capacity: 4 });
  await api(b, link, { action: "consent", revision: 1 });
  assert.equal((await api(c, link)).formed, null);
  await api(c, link, { action: "consent", revision: 0 }, 409);
  await api(c, link, { action: "consent", revision: 1 });
  const formed = (await api(c, link)).formed;
  const home = await api(b, "/listings/housing/" + formed);
  assert.equal(home.members.length, 3);
  assert.equal(home.openings, 1);
  assert.equal(home.member, true);
  const property = publicListing(manager, "North", "North two bedroom", "1650");
  await seeking(d, 800, "North", 2);
  await seeking(e, 900, "North", 2);
  const north = (await list(d))[0];
  const joint = base + "/" + north.id;
  for (const m of [d, e]) await api(m, joint, { action: "accept" });
  await api(d, joint, {
    action: "propose",
    type: "managed",
    title: "North household",
    capacity: 2,
    property: -Number(property),
  });
  assert.equal((await list(manager)).length, 0);
  await api(e, joint, { action: "consent", revision: 1 });
  assert.equal((await list(manager)).length, 1);
  assert.equal((await api(manager, "/inbox/rooms/introduction/" + north.id + "/view")).messages.length, 0);
  await api(manager, joint, { action: "accept-request" });
  assert.equal((await api(d, joint)).answer, "Accepted");
  await api(d, joint, { action: "dismiss" });
  await seeking(e, 900, "North", 2);
  assert.deepEqual(await list(d), []);
  assert.equal(
    (await api(d, "/inbox")).rows.some((n) => n.refId === "introduction/" + north.id),
    false,
  );
});
