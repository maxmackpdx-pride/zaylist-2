// Provider-backed flows are available only for credentials configured for this sandbox.
import { createHash, randomBytes } from "node:crypto";

const opaque = () => randomBytes(32).toString("base64url");
const sha = (text) => createHash("sha256").update(text).digest("hex");
const cookie = (req) => ({
  path: "/",
  httpOnly: true,
  sameSite: "lax",
  secure:
    req.secure ||
    process.env.NODE_ENV === "production" ||
    process.env.SANDBOX_ORIGIN?.startsWith("https://"),
});
const until = () => Date.now() + 10 * 60000;
const providerConfig = () => {
  let origin;
  try {
    const parsed = new URL(process.env.SANDBOX_ORIGIN);
    if (
      parsed.protocol === "https:" ||
      ["localhost", "127.0.0.1"].includes(parsed.hostname)
    )
      origin = parsed.origin;
  } catch {}
  return {
    origin,
    reset: !!(
      origin &&
      process.env.SANDBOX_RESEND_API_KEY &&
      process.env.SANDBOX_RESEND_FROM_EMAIL
    ),
    google: !!(
      origin &&
      process.env.SANDBOX_GOOGLE_CLIENT_ID &&
      process.env.SANDBOX_GOOGLE_CLIENT_SECRET
    ),
  };
};
export function installRecovery(
  app,
  db,
  { issue, limit, derive, cookies, normalizeHandle, validHandle },
) {
  db.exec(`CREATE TABLE IF NOT EXISTS password_resets(token TEXT PRIMARY KEY, account_id INTEGER NOT NULL, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS google_identities(subject TEXT PRIMARY KEY, account_id INTEGER NOT NULL UNIQUE);
    CREATE TABLE IF NOT EXISTS google_signins(state TEXT PRIMARY KEY, device TEXT NOT NULL, verifier TEXT NOT NULL, link_id INTEGER, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS google_pending(device TEXT PRIMARY KEY, subject TEXT NOT NULL, email TEXT NOT NULL, expires INTEGER NOT NULL);`);
  app.get("/api/auth/options", (_req, res) => {
    const { reset, google } = providerConfig();
    res.json({ passwordRecovery: reset, google });
  });
  app.post("/api/auth/password/forgot", limit, async (req, res) => {
    const { origin, reset } = providerConfig();
    if (!reset)
      return res
        .status(503)
        .json({
          error: "Password reset email is unavailable in this sandbox.",
        });
    const email = String(req.body?.email || "")
      .trim()
      .toLowerCase();
    const row = db
      .prepare("SELECT id,email FROM accounts WHERE email=?")
      .get(email);
    if (row) {
      const secret = opaque(),
        hashed = sha(secret);
      db.prepare("DELETE FROM password_resets WHERE expires<=?").run(
        Date.now(),
      );
      db.prepare("INSERT INTO password_resets VALUES(?,?,?)").run(
        hashed,
        row.id,
        Date.now() + 3600000,
      );
      // Delivery is asynchronous so the caller cannot use provider latency to
      // discover which addresses have accounts. Only digests are stored.
      void fetch("https://api.resend.com/emails", {
        method: "POST",
        signal: AbortSignal.timeout(15000),
        headers: {
          Authorization: "Bearer " + process.env.SANDBOX_RESEND_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.SANDBOX_RESEND_FROM_EMAIL,
          to: [row.email],
          subject: "Reset your Zaylist sandbox password",
          text:
            "Use this link within one hour to reset your sandbox password:\n" +
            origin +
            "/#reset-password=" +
            secret,
        }),
      })
        .then((result) => {
          if (!result.ok) throw new Error();
        })
        .catch(() => {
          db.prepare("DELETE FROM password_resets WHERE token=?").run(hashed);
          console.error("Sandbox password reset email delivery failed.");
        });
    }
    res.status(202).json({ ok: true });
  });
  app.post("/api/auth/password/reset", limit, async (req, res) => {
    const password = req.body?.password,
      raw = req.body?.token;
    if (
      typeof password !== "string" ||
      password.length < 8 ||
      password.length > 256
    )
      return res
        .status(400)
        .json({ error: "Use a password of 8–256 characters." });
    const hashed = sha(String(raw || ""));
    const lookup = () =>
      db
        .prepare(
          "SELECT account_id FROM password_resets WHERE token=? AND expires>?",
        )
        .get(hashed, Date.now());
    if (!lookup())
      return res
        .status(410)
        .json({ error: "This recovery link expired or was already used." });
    const salt = opaque(),
      hash = (await derive(password, salt, 64)).toString("hex");
    const changed = db.transaction(() => {
      const row = lookup();
      if (!row) return false;
      db.prepare("UPDATE accounts SET password_hash=?,salt=? WHERE id=?").run(
        hash,
        salt,
        row.account_id,
      );
      db.prepare("DELETE FROM account_sessions WHERE account_id=?").run(
        row.account_id,
      );
      db.prepare("DELETE FROM account_qr WHERE confirmed_by=?").run(
        row.account_id,
      );
      db.prepare("DELETE FROM password_resets WHERE account_id=?").run(
        row.account_id,
      );
      return true;
    })();
    res
      .status(changed ? 200 : 410)
      .json(
        changed
          ? { ok: true }
          : { error: "This recovery link expired or was already used." },
      );
  });
  app.get("/api/auth/google", limit, (req, res) => {
    const { origin, google } = providerConfig();
    if (!google)
      return res
        .status(503)
        .json({ error: "Google sign-in is unavailable in this sandbox." });
    if (req.query.link === "1" && !req.account)
      return res.status(401).json({ error: "Sign in to link Google." });
    const state = opaque(),
      device = opaque(),
      verifier = opaque();
    db.prepare("DELETE FROM google_signins WHERE expires<=?").run(Date.now());
    db.prepare("INSERT INTO google_signins VALUES(?,?,?,?,?)").run(
      sha(state),
      sha(device),
      verifier,
      req.query.link === "1" ? req.account.id : null,
      until(),
    );
    res.cookie("zay_google", device, { ...cookie(req), maxAge: 10 * 60000 });
    const params = new URLSearchParams({
      client_id: process.env.SANDBOX_GOOGLE_CLIENT_ID,
      redirect_uri: origin + "/api/auth/google/callback",
      response_type: "code",
      scope: "openid email",
      state,
      prompt: "select_account",
      code_challenge_method: "S256",
      code_challenge: createHash("sha256").update(verifier).digest("base64url"),
    });
    res.redirect("https://accounts.google.com/o/oauth2/v2/auth?" + params);
  });
  app.get("/api/auth/google/callback", async (req, res) => {
    const { origin, google } = providerConfig();
    const fallback = () => res.redirect("/#account-google-error");
    if (!google) return fallback();
    const device = sha(cookies(req).zay_google || "");
    const flow = db
      .prepare(
        "DELETE FROM google_signins WHERE state=? AND device=? AND expires>? RETURNING *",
      )
      .get(sha(String(req.query.state || "")), device, Date.now());
    if (
      !flow ||
      !req.query.code ||
      (flow.link_id != null && flow.link_id !== req.account?.id)
    )
      return fallback();
    try {
      const exchange = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        body: new URLSearchParams({
          client_id: process.env.SANDBOX_GOOGLE_CLIENT_ID,
          client_secret: process.env.SANDBOX_GOOGLE_CLIENT_SECRET,
          code: String(req.query.code),
          code_verifier: flow.verifier,
          grant_type: "authorization_code",
          redirect_uri: origin + "/api/auth/google/callback",
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (!exchange.ok) return fallback();
      const { access_token } = await exchange.json();
      const profile = await fetch(
        "https://openidconnect.googleapis.com/v1/userinfo",
        {
          headers: { Authorization: "Bearer " + access_token },
          signal: AbortSignal.timeout(10000),
        },
      );
      if (!profile.ok) return fallback();
      const identity = await profile.json();
      if (
        !identity.email_verified ||
        typeof identity.sub !== "string" ||
        !identity.sub ||
        typeof identity.email !== "string"
      )
        return fallback();
      const email = identity.email.trim().toLowerCase();
      const linked = db
        .prepare("SELECT account_id FROM google_identities WHERE subject=?")
        .get(identity.sub);
      if (flow.link_id != null) {
        if (linked && linked.account_id !== flow.link_id) return fallback();
        db.prepare("INSERT OR IGNORE INTO google_identities VALUES(?,?)").run(
          identity.sub,
          flow.link_id,
        );
        if (
          db
            .prepare("SELECT subject FROM google_identities WHERE account_id=?")
            .get(flow.link_id)?.subject !== identity.sub
        )
          return fallback();
      } else if (linked) {
        issue(req, res, linked.account_id);
      } else {
        // Existing password accounts link explicitly from their own Settings.
        if (db.prepare("SELECT 1 FROM accounts WHERE email=?").get(email))
          return res.redirect("/#account-google-link");
        db.prepare(
          "DELETE FROM google_pending WHERE expires<=? OR device=?",
        ).run(Date.now(), device);
        db.prepare("INSERT INTO google_pending VALUES(?,?,?,?)").run(
          device,
          identity.sub,
          email,
          until(),
        );
        return res.redirect("/#account-google-handle");
      }
      res
        .clearCookie("zay_google", cookie(req))
        .redirect("/#account-google-done");
    } catch {
      return fallback();
    }
  });
  app.post("/api/auth/google/complete", limit, (req, res) => {
    const handle = normalizeHandle(req.body?.handle);
    if (!validHandle(handle))
      return res
        .status(400)
        .json({
          error: "Use 3–32 letters, numbers or underscores for your handle.",
        });
    const device = sha(cookies(req).zay_google || "");
    const row = db
      .prepare("SELECT * FROM google_pending WHERE device=? AND expires>?")
      .get(device, Date.now());
    if (!row)
      return res
        .status(410)
        .json({ error: "Google sign-in expired. Start again." });
    try {
      db.transaction(() => {
        const id = Number(
          db
            .prepare(
              "INSERT INTO accounts(email,password_hash,salt,created_at) VALUES(?,'','',?)",
            )
            .run(row.email, Date.now()).lastInsertRowid,
        );
        db.prepare(
          "INSERT INTO account_profiles(id,display_name,handle,member_since) VALUES(?,?,?,?)",
        ).run(id, handle, handle, new Date().toISOString());
        db.prepare("INSERT INTO account_settings(id) VALUES(?)").run(id);
        db.prepare("INSERT INTO google_identities VALUES(?,?)").run(
          row.subject,
          id,
        );
        db.prepare("DELETE FROM google_pending WHERE device=?").run(device);
        issue(req, res, id);
      })();
      res.clearCookie("zay_google", cookie(req)).status(201).json({ ok: true });
    } catch (e) {
      if (e.code === "SQLITE_CONSTRAINT_UNIQUE")
        return res
          .status(409)
          .json({ error: "That account or handle is already in use." });
      throw e;
    }
  });
}
