import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { once } from "node:events";
import Database from "better-sqlite3";
import { openSnapshot } from "../server/snapshot.js";

test("room access, notifications, pair identities and retained copies follow the viewer", async (t) => {
  const root = fileURLToPath(new URL("../", import.meta.url)),
    tmp = await mkdtemp(path.join(tmpdir(), "zay-rooms-"));
  t.after(() => rm(tmp, { recursive: true, force: true }));
  const source = openSnapshot(path.join(root, "server")),
    snap = path.join(tmp, "catalogue.db"),
    file = path.join(tmp, "members.db");
  await source.db.backup(snap);
  source.db.close();
  const catalogue = new Database(snap);
  const club = catalogue
    .prepare("SELECT id FROM businesses WHERE active=1 AND type='group' LIMIT 1")
    .get().id;
  const event = catalogue
    .prepare("SELECT id FROM events WHERE status='LIVE' AND is_public=1 AND coalesce(is_private,0)=0 LIMIT 1")
    .get().id;
  catalogue
    .prepare("UPDATE events SET date_start=?,date_end=? WHERE id=?")
    .run(new Date(Date.now() - 3600000).toISOString(), new Date(Date.now() + 3600000).toISOString(), event);
  catalogue.close();
  const child = spawn(process.execPath, ["server/index.js"], {
    cwd: root,
    env: { ...process.env, PORT: "0", ZAYLIST_SNAPSHOT_DB: snap, ZAYLIST_SANDBOX_DB: file },
    stdio: ["ignore", "pipe", "pipe"],
  });
  t.after(async () => {
    const exited = once(child, "exit");
    child.kill();
    await exited;
  });
  const port = await new Promise((resolve, reject) => {
    const err = [];
    child.stderr.on("data", (s) => err.push(String(s)));
    child.once("exit", () => reject(Error(err.join(""))));
    child.stdout.on("data", (chunk) => {
      const m = String(chunk).match(/127\.0\.0\.1:(\d+)/);
      if (m) resolve(Number(m[1]));
    });
  });
  const base = "http://127.0.0.1:" + port + "/api",
    db = new Database(file);
  t.after(() => db.close());
  async function call(cookie, suffix, body, method = body == null ? "GET" : "POST") {
    return fetch(base + suffix, {
      method,
      headers: { cookie, "content-type": "application/json" },
      body: body == null ? undefined : JSON.stringify(body),
    });
  }
  async function member(handle) {
    const r = await call("", "/auth/register", {
      handle,
      email: handle + "@example.test",
      password: "member preview password",
    });
    assert.equal(r.status, 201);
    return {
      cookie: r.headers.getSetCookie()[0].split(";")[0],
      id: db.prepare("SELECT id FROM account_profiles WHERE handle=?").get(handle).id,
    };
  }
  const a = await member("lighthouse"),
    b = await member("robinbird"),
    stranger = await member("visitorbird");
  const rooms = async (m) => (await call(m.cookie, "/inbox/rooms")).json();
  const view = (m, kind, id) => call(m.cookie, "/inbox/rooms/" + kind + "/" + id + "/view");
  const send = (m, kind, id, body, extra = {}) =>
    call(m.cookie, "/inbox/rooms/" + kind + "/" + id + "/message", {
      action: "send",
      body,
      requestId: randomUUID(),
      ...extra,
    });
  const join = (m, value) =>
    call(m.cookie, "/community/clubs/" + club + "/membership", { joined: value }, "PUT");
  await join(a, true);
  await join(b, true);
  assert.equal((await send(a, "club", club, "Meet us by the entrance.")).status, 200);
  assert.equal((await rooms(b)).find((r) => r.kind === "club").unread, 1);
  assert.ok(
    (await (await call(b.cookie, "/inbox?channel=notifications")).json()).rows.some((r) => r.kind === "room"),
  );
  assert.equal((await view(stranger, "club", club)).status, 404);
  assert.equal(
    (await (await call(b.cookie, "/community/rooms/club/" + club)).json()).messages[0].body,
    "Meet us by the entrance.",
  );
  db.prepare("INSERT INTO member_blocks VALUES(?,?)").run(b.id, a.id);
  assert.deepEqual((await (await view(b, "club", club)).json()).messages, []);
  assert.equal((await rooms(b)).find((r) => r.kind === "club").unread, 0);
  assert.equal((await (await call(b.cookie, "/inbox")).json()).unread, 0);
  db.prepare("DELETE FROM member_blocks WHERE blocker=? AND blocked=?").run(b.id, a.id);
  await join(b, false);
  assert.equal((await view(b, "club", club)).status, 404);
  assert.equal(
    (await rooms(b)).some((r) => r.kind === "club"),
    false,
  );
  assert.equal((await (await call(b.cookie, "/inbox")).json()).unread, 0);
  db.prepare("INSERT INTO pass_lists(event,owner,capacity) VALUES(?,?,3)").run(event, a.id);
  db.prepare("INSERT INTO rsvps(account_id,event_id,created_at) VALUES(?,?,?)").run(
    b.id,
    event,
    new Date().toISOString(),
  );
  assert.equal((await send(a, "staff", event, "Staff only")).status, 200);
  assert.equal((await view(b, "staff", event)).status, 404);
  assert.equal(
    (await rooms(b)).some((r) => r.kind === "staff"),
    false,
  );
  assert.equal((await send(b, "event", event, "Anonymous event note", { anonymous: true })).status, 200);
  assert.equal((await (await view(a, "event", event)).json()).messages[0].name, "Anonymous");
  await call(b.cookie, "/inbox/messages", {
    handle: "lighthouse",
    body: "Private hello",
    requestId: randomUUID(),
  });
  const dm = (await (await call(b.cookie, "/inbox/threads")).json())[0].id;
  const dmMessage = (await (await call(a.cookie, "/inbox/threads/" + dm)).json()).messages[0].id;
  assert.equal(
    (await call(stranger.cookie, "/inbox/threads/" + dm + "/report", { id: dmMessage, reason: "Privacy" }))
      .status,
    404,
  );
  assert.equal(
    (await call(a.cookie, "/inbox/threads/" + dm + "/report", { id: dmMessage, reason: "Privacy" })).status,
    200,
  );
  await call(b.cookie, "/inbox/threads/" + dm + "/hide", {});
  assert.deepEqual(await (await call(b.cookie, "/inbox/threads")).json(), []);
  assert.equal((await (await call(a.cookie, "/inbox/threads/" + dm)).json()).messages.length, 1);
  for (const [m, persona] of [
    [a, "Fern"],
    [b, "River"],
  ]) {
    await call(m.cookie, "/worlds/zaydark/consent", { adult: true, birthDate: "1995-03-03" });
    await call(m.cookie, "/worlds/zaydark/profile", {
      persona,
      description: "",
      discoverable: true,
      intents: ["Chat"],
      tags: ["Night owls"],
    });
    db.prepare("INSERT INTO dark_media VALUES(?,?,1,?)").run(randomUUID(),m.id,Buffer.from("reviewed photo fixture"));
    await call(m.cookie, "/worlds/zaydark/tonight", { mode: "Profile", duration: "1 hr" });
  }
  const peer = async (m) => (await (await call(m.cookie, "/worlds/zaydark/deck")).json()).peers[0].id;
  const peerA = await peer(a),
    peerB = await peer(b);
  const like = (m, member) => call(m.cookie, "/inbox/rooms/dark-directory", { action: "like", member });
  assert.equal((await (await like(a, peerA)).json()).matched, false);
  assert.equal((await (await like(b, peerB)).json()).matched, true);
  assert.equal((await send(a, "match", peerA, "Hello from Fern")).status, 200);
  assert.equal((await (await view(b, "match", peerB)).json()).messages[0].name, "Fern");
  await call(b.cookie, "/worlds/zaydark/tonight", { mode: "Anonymous", duration: "1 hr" });
  assert.equal((await send(b, "match", peerB, "Still River")).status, 409);
  assert.equal((await send(b, "match", peerB, "Still River", { confirmExposure: true })).status, 200);
  assert.equal((await (await view(a, "match", peerA)).json()).messages.at(-1).name, "River");
  assert.equal((await send(a, "dark", "city", "I’m Fern")).status, 200);
  assert.equal((await send(b, "dark", "city", "Thanks @Fern")).status, 200);
  assert.ok(
    (await (await call(a.cookie, "/inbox")).json()).rows.some((r) => r.title === "You were mentioned"),
  );
  assert.equal(
    (
      await call(b.cookie, "/inbox/rooms/dark-directory", {
        action: "report",
        kind: "profile",
        ref: peerB,
        reason: "Harassment",
        scope: "dark",
      })
    ).status,
    200,
  );
  assert.equal((await view(b, "match", peerB)).status, 404);
  assert.equal(
    (await (await view(b, "dark", "city")).json()).messages.some((m) => m.name === "Fern"),
    false,
  );
  assert.equal(
    (await (await call(a.cookie, "/inbox")).json()).rows.some((r) => r.title === "You were mentioned"),
    false,
  );
  assert.equal((await (await call(a.cookie, "/inbox/threads/" + dm)).json()).thread.canSend, 1);
  assert.equal((await view(stranger, "dark", "city")).status, 404);
  assert.equal((await (await view(b, "dark", "city")).json()).governance.seats.length, 4);
  assert.equal(
    (await call(b.cookie, "/inbox/rooms/dark/city/govern", { action: "claim", seat: 1 })).status,
    200,
  );
  assert.equal((await (await view(b, "dark", "city")).json()).moderate, true);
  assert.equal((await (await view(a, "dark", "city")).json()).moderate, false);
  const submitted = await call(b.cookie, "/feedback", {
    kind: "Feedback",
    subject: "Accessibility",
    body: "Please check this label.",
    requestId: randomUUID(),
  });
  assert.equal(submitted.status, 200);
  const ticket = (await submitted.json()).id;
  assert.equal((await view(a, "system", ticket)).status, 404);
  assert.equal((await call(b.cookie, "/feedback/desk")).status, 403);
  db.prepare("UPDATE accounts SET role='owner' WHERE id=?").run(a.id);
  assert.equal(
    (
      await call(a.cookie, "/feedback/desk/" + ticket, {
        action: "reply",
        reply: "We've corrected the label.",
      })
    ).status,
    200,
  );
  assert.equal(
    (await (await view(b, "system", ticket)).json()).messages.at(-1).body,
    "We've corrected the label.",
  );
});
