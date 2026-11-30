import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { installAccountReview } from "./accountReview.js";
import { installRecovery } from "./accountRecovery.js";
import { promisify } from "node:util";

const derive = promisify(scrypt);
const token = () => randomBytes(32).toString("base64url");
const digest = (value) => createHash("sha256").update(value).digest("hex");
const sessionDuration = 30 * 86400000;
const qrDuration = 3 * 60000;
export const normalizeHandle = (value) =>
  String(value || "")
    .trim()
    .replace(/^@/, "")
    .toLowerCase();
export const validHandle = (value) => /^[a-z0-9_]{3,32}$/.test(value);
export const requireAccount = (req, res, next) =>
  req.account
    ? next()
    : res.status(401).json({ error: "Sign in to continue." });
export function signupCount(db, end = Date.now()) {
  return db
    .prepare(
      "SELECT COUNT(*) AS n FROM accounts WHERE created_at > ? AND created_at <= ?",
    )
    .get(end - 90 * 86400000, end).n;
}
function cookies(req) {
  return Object.fromEntries(
    (req.headers.cookie || "").split(";").map((part) => part.trim().split("=")),
  );
}
function cookieOptions(req) {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure:
      req.secure ||
      process.env.NODE_ENV === "production" ||
      process.env.SANDBOX_ORIGIN?.startsWith("https://"),
    path: "/",
  };
}
function publicAccount(row) {
  return row ? { id: row.id, email: row.email, role: row.role } : null;
}
export function installAuth(app, db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS accounts(id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE COLLATE NOCASE, password_hash TEXT NOT NULL, salt TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'guest' CHECK (role IN ('guest','talent','staff','promoter','full','owner')), created_at INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS accounts_signup ON accounts(created_at);
    CREATE TABLE IF NOT EXISTS account_profiles(id INTEGER PRIMARY KEY REFERENCES accounts(id), display_name TEXT NOT NULL, handle TEXT NOT NULL UNIQUE COLLATE NOCASE, bio TEXT DEFAULT '', pronouns TEXT DEFAULT '', location TEXT DEFAULT '', links TEXT DEFAULT '[]', avatar TEXT, avatar_ring TEXT DEFAULT 'none', avatar_choice INTEGER, member_since TEXT, sample INTEGER DEFAULT 0);
    CREATE TABLE IF NOT EXISTS account_settings(id INTEGER PRIMARY KEY REFERENCES accounts(id), notify_replies INTEGER DEFAULT 1, notify_rides INTEGER DEFAULT 1, notify_events INTEGER DEFAULT 1, calm_mode INTEGER DEFAULT 0, show_presence INTEGER DEFAULT 0, share_location INTEGER DEFAULT 0);
    CREATE TABLE IF NOT EXISTS account_sessions(digest TEXT PRIMARY KEY, account_id INTEGER NOT NULL REFERENCES accounts(id), expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS account_qr(session_id TEXT PRIMARY KEY, device TEXT NOT NULL, challenge TEXT UNIQUE NOT NULL, expires INTEGER NOT NULL, scanned INTEGER DEFAULT 0, confirmed_by INTEGER REFERENCES accounts(id));
  `);
  if (!db.prepare("PRAGMA table_info(account_profiles)").all().some(column=>column.name==="photo_media"))
    db.exec("ALTER TABLE account_profiles ADD COLUMN photo_media TEXT");
  const issue = (req, res, id) => {
    const value = token();
    const previous = cookies(req).zay_session;
    if (previous)
      db.prepare("DELETE FROM account_sessions WHERE digest=?").run(
        digest(previous),
      );
    db.prepare("DELETE FROM account_sessions WHERE expires<=?").run(Date.now());
    db.prepare("INSERT INTO account_sessions VALUES(?,?,?)").run(
      digest(value),
      id,
      Date.now() + sessionDuration,
    );
    res.cookie("zay_session", value, {
      ...cookieOptions(req),
      maxAge: sessionDuration,
    });
  };
  app.use("/api", (req, res, next) => {
    res.set("Cache-Control", "private, no-store");
    const origin = req.get("origin");
    if (
      !["GET", "HEAD", "OPTIONS"].includes(req.method) &&
      (req.get("sec-fetch-site") === "cross-site" ||
        (origin &&
          origin !== process.env.SANDBOX_ORIGIN &&
          ![
            `${req.protocol}://${req.get("host")}`,
            `https://${req.get("host")}`,
          ].includes(origin)))
    )
      return res
        .status(403)
        .json({ error: "Open Zaylist on this device to continue." });
    const session = cookies(req).zay_session;
    req.sessionDigest = session ? digest(session) : null;
    req.account = session
      ? publicAccount(
          db
            .prepare(
              "SELECT a.id,a.email,a.role FROM accounts a JOIN account_sessions s ON s.account_id=a.id WHERE s.digest=? AND s.expires>?",
            )
            .get(req.sessionDigest, Date.now()),
        )
      : null;
    next();
  });
  const attempts = new Map();
  const limit = (req, res, next) => {
    const now = Date.now();
    for (const [key, row] of attempts)
      if (row.until <= now) attempts.delete(key);
    const key = req.ip;
    const row = attempts.get(key) || { count: 0, until: now + 15 * 60000 };
    attempts.set(key, row);
    if (++row.count > 40)
      return res
        .set("Retry-After", String(Math.ceil((row.until - now) / 1000)))
        .status(429)
        .json({ error: "Please try again in a few minutes." });
    next();
  };
  installAccountReview(app, db, { normalizeHandle });
  installRecovery(app, db, {
    issue,
    limit,
    derive,
    cookies,
    normalizeHandle,
    validHandle,
  });
  app.get("/api/auth/me", (req, res) => res.json({ account: req.account }));
  app.post("/api/auth/register", limit, async (req, res) => {
    const email = String(req.body?.email || "")
      .toLowerCase()
      .trim();
    const handle = normalizeHandle(req.body?.username ?? req.body?.handle);
    const display = String(req.body?.displayName || handle)
      .trim()
      .slice(0, 60);
    const password = req.body?.password;
    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !validHandle(handle) ||
      typeof password !== "string" ||
      password.length < 8 ||
      password.length > 256
    )
      return res
        .status(400)
        .json({
          error:
            "Enter an email, a 3–32 character handle using letters, numbers or underscores, and a password of 8–256 characters.",
        });
    const salt = token();
    const hash = (await derive(password, salt, 64)).toString("hex");
    try {
      const account = db.transaction(() => {
        const id = Number(
          db
            .prepare(
              "INSERT INTO accounts(email,password_hash,salt,created_at) VALUES(?,?,?,?)",
            )
            .run(email, hash, salt, Date.now()).lastInsertRowid,
        );
        db.prepare(
          "INSERT INTO account_profiles(id,display_name,handle,member_since) VALUES(?,?,?,?)",
        ).run(id, display, handle, new Date().toISOString());
        db.prepare("INSERT INTO account_settings(id) VALUES(?)").run(id);
        issue(req, res, id);
        return { id, email, role: "guest" };
      })();
      return res.status(201).json({ account });
    } catch (e) {
      if (e.code === "SQLITE_CONSTRAINT_UNIQUE")
        return res
          .status(409)
          .json({ error: "That email or handle is already in use." });
      throw e;
    }
  });
  app.post("/api/auth/login", limit, async (req, res) => {
    const email = String(req.body?.email || "")
      .trim()
      .toLowerCase();
    const password = req.body?.password;
    if (typeof password !== "string" || password.length > 256)
      return res.status(400).json({ error: "Enter your email and password." });
    const row = db.prepare("SELECT * FROM accounts WHERE email=?").get(email);
    const computed = await derive(password, row?.salt || "unused-account", 64);
    if (
      !row?.password_hash ||
      !timingSafeEqual(computed, Buffer.from(row.password_hash, "hex"))
    )
      return res.status(401).json({ error: "Email or password is incorrect." });
    db.transaction(() => issue(req, res, row.id))();
    res.json({ account: publicAccount(row) });
  });
  app.post("/api/auth/logout", (req, res) => {
    if (cookies(req).zay_session)
      db.prepare("DELETE FROM account_sessions WHERE digest=?").run(
        digest(cookies(req).zay_session),
      );
    res.clearCookie("zay_session", cookieOptions(req)).json({ account: null });
  });
  app.get("/api/metrics/signups", (req, res) => {
    const end =
      req.query.end == null ? Date.now() : Date.parse(String(req.query.end));
    if (!Number.isFinite(end) || end > Date.now())
      return res
        .status(400)
        .json({ error: "Choose a valid window end in the past." });
    res.json({
      count: signupCount(db, end),
      windowDays: 90,
      endingAt: new Date(end).toISOString(),
    });
  });
  app.post("/api/auth/qr/session", limit, (req, res) => {
    const sessionId = token(),
      challenge = token(),
      device = token();
    const origin =
      process.env.SANDBOX_ORIGIN ||
      req.get("origin") ||
      `${req.protocol}://${req.get("host")}`;
    const payload = new URL("/", origin);
    payload.hash = `confirm-device=${challenge}`;
    db.prepare("DELETE FROM account_qr WHERE expires<=? OR device=?").run(
      Date.now(),
      digest(cookies(req).zay_device || ""),
    );
    db.prepare(
      "INSERT INTO account_qr(session_id,device,challenge,expires) VALUES(?,?,?,?)",
    ).run(
      sessionId,
      digest(device),
      digest(challenge),
      Date.now() + qrDuration,
    );
    res.cookie("zay_device", device, {
      ...cookieOptions(req),
      sameSite: "strict",
      maxAge: qrDuration,
    });
    res
      .status(201)
      .json({
        sessionId,
        payload: payload.toString(),
        expiresInSeconds: qrDuration / 1000,
      });
  });
  app.post("/api/auth/qr/scan", (req, res) => {
    const key = digest(String(req.body?.challenge || ""));
    const result = db
      .prepare(
        "UPDATE account_qr SET scanned=1 WHERE challenge=? AND expires>? AND confirmed_by IS NULL",
      )
      .run(key, Date.now());
    res
      .status(result.changes ? 200 : 410)
      .json(
        result.changes
          ? { status: "scanned" }
          : { error: "This code expired or was already used." },
      );
  });
  app.post("/api/auth/qr/confirm", requireAccount, (req, res) => {
    const key = digest(String(req.body?.challenge || ""));
    const result = db
      .prepare(
        "UPDATE account_qr SET confirmed_by=? WHERE challenge=? AND expires>? AND scanned=1 AND confirmed_by IS NULL",
      )
      .run(req.account.id, key, Date.now());
    res
      .status(result.changes ? 200 : 410)
      .json(
        result.changes
          ? { status: "confirmed" }
          : { error: "This code expired or was already used." },
      );
  });
  app.get("/api/auth/qr/session/:sessionId/status", (req, res) => {
    const device = digest(cookies(req).zay_device || "");
    const row = db
      .prepare(
        "SELECT * FROM account_qr WHERE session_id=? AND device=? AND expires>?",
      )
      .get(req.params.sessionId, device, Date.now());
    if (!row) return res.json({ status: "expired" });
    if (row.confirmed_by != null) {
      db.transaction(() => {
        db.prepare("DELETE FROM account_qr WHERE session_id=?").run(
          row.session_id,
        );
        issue(req, res, row.confirmed_by);
      })();
      res
        .clearCookie("zay_device", cookieOptions(req))
        .json({ status: "confirmed" });
    } else res.json({ status: row.scanned ? "scanned" : "waiting" });
  });
  app.use("/api/sandbox/admin", requireAccount, (req, res, next) =>
    req.account.role === "owner"
      ? next()
      : res.status(403).json({ error: "Owner access required." }),
  );
  app.use("/api/sandbox", (req, res, next) =>
    ["GET", "HEAD", "OPTIONS"].includes(req.method)
      ? next()
      : requireAccount(req, res, next),
  );
}

// The original single-user sandbox had no identity records. Keep its rows with
// no owner. They cannot be assigned to the first person who registers.
export function migrateAccountActivity(db) {
  const hasOwner = (table) =>
    db
      .prepare("PRAGMA table_info(" + table + ")")
      .all()
      .some((col) => col.name === "account_id");
  db.transaction(() => {
    for (const [table, types, keys] of [
      ["hearts", "kind TEXT,ref_id TEXT,created_at TEXT", "kind,ref_id"],
      ["rsvps", "event_id INTEGER,created_at TEXT", "event_id"],
      ["buddy_marks", "dest_id TEXT,created_at TEXT", "dest_id"],
    ]) {
      if (hasOwner(table)) continue;
      const columns = types
        .split(",")
        .map((def) => def.split(" ")[0])
        .join(",");
      db.exec(`ALTER TABLE ${table} RENAME TO ${table}_unscoped;
        CREATE TABLE ${table}(account_id INTEGER, ${types}, PRIMARY KEY(account_id,${keys}));
        INSERT INTO ${table}(${columns}) SELECT ${columns} FROM ${table}_unscoped;
        DROP TABLE ${table}_unscoped;`);
    }
    for (const table of [
      "checkins",
      "waypoints",
      "ratings",
      "mizzed_posts",
      "mizzed_replies",
      "board_posts",
    ]) {
      if (!hasOwner(table))
        db.exec("ALTER TABLE " + table + " ADD COLUMN account_id INTEGER");
    }
    db.exec(
      "CREATE UNIQUE INDEX IF NOT EXISTS member_checkins ON checkins(account_id,dest_id); CREATE UNIQUE INDEX IF NOT EXISTS member_ratings ON ratings(account_id,dest_id);",
    );
  })();
}
