import { once } from "node:events";
import test from "node:test";
import assert from "node:assert/strict";
import express from "express";
import Database from "better-sqlite3";
import sharp from "sharp";
import { installDarkBlocks } from "../server/darkSafety.js";
import { mountDarkMedia, completeDarkProfile } from "../server/darkMedia.js";

test("photo 1 requires a positive SFW review, and sharing an album is explicit, pair-bound and revocable", async (t) => {
  const db = new Database(":memory:"),
    app = express();
  db.exec(`CREATE TABLE dark_profiles(owner INTEGER PRIMARY KEY,intents TEXT,discoverable INTEGER,persona TEXT);
    CREATE TABLE dark_adult_consent_v2(owner INTEGER PRIMARY KEY);
    CREATE TABLE dark_night(owner INTEGER,mode TEXT,ends INTEGER);
    CREATE TABLE dark_pairs(first INTEGER,second INTEGER,exposed INTEGER);
    CREATE TABLE dark_peer_keys(member INTEGER,peer_key TEXT);
    CREATE TABLE member_blocks(blocker INTEGER,blocked INTEGER);
    INSERT INTO dark_adult_consent_v2 VALUES(1),(2),(3);
    INSERT INTO dark_profiles VALUES(1,'["Chat"]',1,'Fern'),(2,'["Chat"]',1,'Rose');
    INSERT INTO dark_night VALUES(1,'Profile',4000000000000),(2,'Profile',4000000000000);
    INSERT INTO dark_pairs VALUES(1,2,1);
    INSERT INTO dark_peer_keys VALUES(1,'fernkey'),(2,'rosekey'),(3,'stranger');`);
  installDarkBlocks(db);
  app.use(express.json());
  app.use((req, res, next) => {
    const id = Number(req.get("member"));
    if (id) req.account = { id, role: "guest" };
    next();
  });
  let approved = false;
  mountDarkMedia(app, db, { review: async (bytes, area) => area !== "zaydark-primary" || approved });
  db.prepare("INSERT INTO dark_profile_detail(owner,tags) VALUES(1,?)").run('["Dancing"]');
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(async () => {
    await new Promise((r) => server.close(r));
    db.close();
  });
  const base = "http://127.0.0.1:" + server.address().port + "/api/worlds/zaydark/media";
  const file = await sharp({ create: { width: 4, height: 4, channels: 3, background: "#892d8f" } })
    .png()
    .toBuffer();
  async function call(uid, path, method = "GET", body) {
    const binary = Buffer.isBuffer(body);
    return fetch(base + path, {
      method,
      headers: { member: String(uid), "content-type": binary ? "image/png" : "application/json" },
      body: binary ? body : JSON.stringify(body),
    });
  }
  assert.equal((await call(0, "")).status, 401);
  assert.equal((await call(5, "")).status, 403);
  assert.equal((await call(1, "/upload/1", "POST", file)).status, 422);
  assert.equal(completeDarkProfile(db, 1), false);
  approved = true;
  const first = await (await call(1, "/upload/1", "POST", file)).json();
  assert.equal(completeDarkProfile(db, 1), true);
  assert.equal((await call(2, "/photo/" + first.id)).status, 200);
  const album = await (await call(1, "/upload/album", "POST", file)).json();
  assert.equal((await call(2, "/photo/" + album.id)).status, 404);
  assert.equal((await call(1, "/share/stranger", "PUT", { share: true })).status, 404);
  await call(1, "/share/rosekey", "PUT", { share: true });
  assert.equal((await call(2, "/photo/" + album.id)).headers.get("content-type"), "image/webp");
  assert.equal((await call(3, "/photo/" + album.id)).status, 404);
  db.exec("UPDATE dark_night SET mode='Anonymous' WHERE owner=1");
  assert.deepEqual(
    (await (await call(2, "/member/fernkey")).json()).photos.map((p) => p.id),
    [album.id],
  );
  await call(1, "/share/rosekey", "PUT", { share: false });
  assert.equal((await call(2, "/photo/" + album.id)).status, 404);
  await call(1, "/share/rosekey", "PUT", { share: true });
  db.exec("INSERT INTO dark_blocks VALUES(2,1)");
  assert.equal((await call(2, "/photo/" + album.id)).status, 404);
  await call(1, "/photo/" + first.id, "DELETE");
  assert.equal(completeDarkProfile(db, 1), false);
});
