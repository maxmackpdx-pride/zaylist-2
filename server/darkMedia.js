import { randomUUID } from "node:crypto";
import express from "express";
import sharp from "sharp";
import { recordDarkFlag, visibleDarkObject } from "./darkProtection.js";
import { darkBlocked } from "./darkSafety.js";

const base = "/api/worlds/zaydark/media";
export function installDarkMedia(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS dark_media(id TEXT PRIMARY KEY,owner INTEGER NOT NULL,slot INTEGER,bytes BLOB NOT NULL,UNIQUE(owner,slot));
    CREATE INDEX IF NOT EXISTS dark_media_owner ON dark_media(owner);
    CREATE TABLE IF NOT EXISTS dark_album_grants(owner INTEGER NOT NULL,recipient INTEGER NOT NULL,PRIMARY KEY(owner,recipient));
    CREATE TABLE IF NOT EXISTS dark_profile_detail(owner INTEGER PRIMARY KEY,tags TEXT NOT NULL,gender TEXT NOT NULL DEFAULT '',identity TEXT NOT NULL DEFAULT '',pronouns TEXT NOT NULL DEFAULT '',matches_only INTEGER NOT NULL DEFAULT 1);`);
}
export function completeDarkProfile(db, owner) {
  const row = db
    .prepare(
      "SELECT d.tags,p.intents,m.id AS photo FROM dark_profile_detail d JOIN dark_profiles p USING(owner) JOIN dark_media m ON m.owner=d.owner AND m.slot=1 WHERE d.owner=?",
    )
    .get(owner);
  return (
    !!row &&
    visibleDarkObject(db, "dark-photo", row.photo, -1) &&
    JSON.parse(row.tags).length > 0 &&
    JSON.parse(row.intents).length > 0
  );
}
export function darkMediaReview() {
  const endpoint = process.env.ZAYLIST_IMAGE_REVIEW_URL,
    secret = process.env.ZAYLIST_IMAGE_REVIEW_TOKEN;
  if (!endpoint || !secret) return null;
  return async (bytes, area, contentType) => {
    const response = await fetch(endpoint, {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(20000),
      headers: { Authorization: "Bearer " + secret, "Content-Type": contentType, "X-Zaylist-Area": area },
      body: bytes,
    });
    if (!response.ok) throw Error("Image review is unavailable.");
    const report = await response.json();
    return (
      report.pdq === "clear" &&
      report.openmoderate === "clear" &&
      (area === "zaydark-primary" ? report.nsfwjs === "sfw" : ["sfw", "adult"].includes(report.nsfwjs))
    );
  };
}
export function mountDarkMedia(app, db, { review = darkMediaReview(), clock = Date.now } = {}) {
  installDarkMedia(db);
  const one = (sql, ...values) => db.prepare(sql).get(...values);
  const all = (sql, ...values) => db.prepare(sql).all(...values);
  const isMatched = (a, b) =>
    !!one("SELECT 1 FROM dark_pairs WHERE first=? AND second=?", Math.min(a, b), Math.max(a, b)) &&
    !darkBlocked(db, a, b);
  const peers = (uid) =>
    all(
      `SELECT k.peer_key AS id,k.member, p.exposed,d.persona,EXISTS(SELECT 1 FROM dark_album_grants g WHERE g.owner=? AND g.recipient=k.member) AS shared
    FROM dark_pairs p JOIN dark_peer_keys k ON k.member=CASE WHEN p.first=? THEN p.second ELSE p.first END
    LEFT JOIN dark_profiles d ON d.owner=k.member WHERE (p.first=? OR p.second=?) AND k.member<>?`,
      uid,
      uid,
      uid,
      uid,
      uid,
    )
      .filter((p) => !darkBlocked(db, uid, p.member))
      .map((p) => ({
        id: p.id,
        label: p.exposed ? p.persona || "Match" : "Anonymous match",
        shared: !!p.shared,
      }));
  app.use(base, (req, res, next) => {
    res.set({
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
    });
    if (!req.account) return res.status(401).json({ error: "Sign in to open ZayDark." });
    if (!one("SELECT 1 FROM dark_adult_consent_v2 WHERE owner=?", req.account.id))
      return res.status(403).json({ error: "Confirm your age to open ZayDark." });
    next();
  });
  app.get(base, (req, res) => {
    const uid = req.account.id;
    res.json({
      uploadsEnabled: !!review,
      photos: all("SELECT id,slot FROM dark_media WHERE owner=? ORDER BY slot IS NULL,slot,rowid", uid),
      matches: peers(uid),
    });
  });
  app.post(
    base + "/upload/:slot",
    express.raw({ type: ["image/png", "image/jpeg", "image/webp"], limit: "8mb" }),
    async (req, res) => {
      const area = req.params.slot,
        slot = area === "album" ? null : Number(area);
      if (slot !== null && !["1", "2", "3"].includes(area))
        return res.status(400).json({ error: "Choose a photo slot." });
      if (!review)
        return res.status(503).json({ error: "Photo review is offline. Your existing photos are safe." });
      if (!Buffer.isBuffer(req.body) || !req.body.length)
        return res.status(415).json({ error: "Choose a JPEG, PNG or WebP image." });
      const processor = sharp(req.body, { limitInputPixels: 24e6, failOn: "error" });
      let output, format;
      try {
        const meta = await processor.metadata();
        format = meta.format;
        if (!["jpeg", "png", "webp"].includes(format) || (meta.pages || 1) !== 1) throw Error();
        output = await processor
          .rotate()
          .resize({ width: 1400, height: 1400, fit: "inside", withoutEnlargement: true })
          .webp({ quality: 86 })
          .toBuffer();
      } catch {
        return res.status(400).json({ error: "This image could not be opened." });
      }
      try {
        if (
          !(await review(
            req.body,
            slot === 1 ? "zaydark-primary" : slot ? "zaydark-secondary" : "zaydark-album",
            "image/" + format,
          ))
        )
          return res
            .status(422)
            .json({
              error:
                slot === 1 ? "Choose a different safe-for-work first photo." : "This photo cannot be shared.",
            });
      } catch {
        return res.status(503).json({ error: "Photo review is unavailable. Try again later." });
      }
      const id = randomUUID();
      db.transaction(() => {
        if (slot !== null)
          db.prepare("DELETE FROM dark_media WHERE owner=? AND slot=?").run(req.account.id, slot);
        db.prepare("INSERT INTO dark_media(id,owner,slot,bytes) VALUES(?,?,?,?)").run(
          id,
          req.account.id,
          slot,
          output,
        );
      }).immediate();
      res.status(201).json({ id, slot });
    },
  );
  app.delete(base + "/photo/:id", (req, res) => {
    const row = db
      .prepare("DELETE FROM dark_media WHERE id=? AND owner=?")
      .run(req.params.id, req.account.id);
    res.status(row.changes ? 200 : 404).json(row.changes ? { ok: true } : { error: "Photo unavailable." });
  });
  const profileVisible = (uid, owner) => {
    const n = one("SELECT mode FROM dark_night WHERE owner=? AND ends>?", owner, clock());
    const viewerNight = one("SELECT 1 FROM dark_night WHERE owner=? AND ends>?", uid, clock());
    if (
      !viewerNight ||
      n?.mode !== "Profile" ||
      !completeDarkProfile(db, owner) ||
      darkBlocked(db, uid, owner)
    )
      return false;
    if (isMatched(uid, owner)) return true;
    const source = one("SELECT intents,discoverable FROM dark_profiles WHERE owner=?", uid),
      target = one("SELECT intents,discoverable FROM dark_profiles WHERE owner=?", owner);
    return !!(
      source?.discoverable &&
      target?.discoverable &&
      completeDarkProfile(db, uid) &&
      JSON.parse(source.intents).some((v) => JSON.parse(target.intents).includes(v))
    );
  };
  const albumVisible = (uid, owner) =>
    isMatched(uid, owner) &&
    !!one("SELECT 1 FROM dark_album_grants WHERE owner=? AND recipient=?", owner, uid);
  app.get(base + "/photo/:id", (req, res) => {
    const row = one("SELECT owner,slot FROM dark_media WHERE id=?", req.params.id),
      uid = req.account.id;
    if (
      !row ||
      !visibleDarkObject(db, "dark-photo", req.params.id, uid) ||
      (uid !== row.owner && !(row.slot ? profileVisible(uid, row.owner) : albumVisible(uid, row.owner)))
    )
      return res.status(404).end();
    res.type("image/webp").send(one("SELECT bytes FROM dark_media WHERE id=?", req.params.id).bytes);
  });
  app.post(base + "/photo/:id/report", (req, res) => {
    const uid = req.account.id,
      id = req.params.id,
      row = one("SELECT owner,slot FROM dark_media WHERE id=?", id);
    if (
      !row ||
      row.owner === uid ||
      !(row.slot ? profileVisible(uid, row.owner) : albumVisible(uid, row.owner))
    )
      return res.status(404).json({ error: "Photo unavailable." });
    const { reason } = req.body;
    if (
      !["Privacy", "Harassment", "Under 18 or age games", "Non-consensual behavior", "Other"].includes(reason)
    )
      return res.status(400).json({ error: "Choose a reason." });
    db.transaction(() => {
      db.prepare(
        "INSERT OR IGNORE INTO chat_reports(kind,ref,message,reporter,reason,excerpt,created) VALUES('dark-photo',?,0,?,?,?,?)",
      ).run(id, uid, reason, row.slot ? "ZayDark profile photo " + row.slot : "Private album photo", clock());
      recordDarkFlag(db, {
        kind: "dark-photo",
        ref: id,
        message: 0,
        author: row.owner,
        reporter: uid,
        at: clock(),
      });
    }).immediate();
    res.json({ ok: true });
  });
  app.get(base + "/evidence/:report", (req, res) => {
    const r =
      req.account.role === "owner" &&
      one(
        "SELECT m.bytes FROM dark_media m JOIN chat_reports r ON r.kind='dark-photo' AND r.ref=m.id WHERE r.id=? AND r.status='pending'",
        req.params.report,
      );
    if (!r) return res.status(404).end();
    res.type("image/webp").send(r.bytes);
  });
  app.get(base + "/member/:key", (req, res) => {
    const uid = req.account.id,
      owner = one("SELECT member FROM dark_peer_keys WHERE peer_key=?", req.params.key)?.member;
    const showProfile = !!owner && profileVisible(uid, owner),
      showAlbum = !!owner && albumVisible(uid, owner);
    if (!showProfile && !showAlbum) return res.status(404).json({ error: "Photos unavailable." });
    const d = showProfile
      ? one("SELECT gender,identity,pronouns,matches_only FROM dark_profile_detail WHERE owner=?", owner)
      : null;
    const details =
      d && (!d.matches_only || isMatched(uid, owner))
        ? { gender: d.gender, identity: d.identity, pronouns: d.pronouns }
        : {};
    res.json({
      details,
      photos: all(
        "SELECT id,slot FROM dark_media WHERE owner=? AND ((slot IS NOT NULL AND ?=1) OR (slot IS NULL AND ?=1)) ORDER BY slot IS NULL,slot,rowid",
        owner,
        +showProfile,
        +showAlbum,
      ).filter((p) => visibleDarkObject(db, "dark-photo", p.id, uid)),
    });
  });
  app.put(base + "/share/:key", (req, res) => {
    const uid = req.account.id,
      other = one("SELECT member FROM dark_peer_keys WHERE peer_key=?", req.params.key)?.member;
    if (!other || !isMatched(uid, other)) return res.status(404).json({ error: "Match unavailable." });
    if (typeof req.body?.share !== "boolean")
      return res.status(400).json({ error: "Choose a sharing preference." });
    if (req.body.share) db.prepare("INSERT OR IGNORE INTO dark_album_grants VALUES(?,?)").run(uid, other);
    else db.prepare("DELETE FROM dark_album_grants WHERE owner=? AND recipient=?").run(uid, other);
    res.json({ ok: true });
  });
}
