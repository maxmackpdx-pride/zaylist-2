// Suspensions belong to sandbox accounts. Owner-only controls act on an exact
// handle; public responses never contain another person's restriction or appeal.
export function installAccountReview(app, db, { normalizeHandle }) {
  db.exec(`CREATE TABLE IF NOT EXISTS account_restrictions (
    account_id INTEGER PRIMARY KEY REFERENCES accounts(id), reason TEXT NOT NULL,
    until_at INTEGER, assigned_at INTEGER NOT NULL, actor_id INTEGER NOT NULL REFERENCES accounts(id)
  );
  CREATE TABLE IF NOT EXISTS account_appeals (
    id INTEGER PRIMARY KEY, account_id INTEGER NOT NULL REFERENCES accounts(id), restriction_at INTEGER NOT NULL,
    body TEXT NOT NULL, created_at INTEGER NOT NULL, decision TEXT, decision_at INTEGER,
    UNIQUE(account_id,restriction_at)
  );`);
  // Preserve the signed-in identity for its own appeal and sign-out. All other
  // application handlers treat this visitor as a guest until the restriction ends.
  app.use("/api", (req, res, next) => {
    if (req.account) {
      const row = db
        .prepare(
          "SELECT reason,until_at AS untilAt,assigned_at AS assignedAt FROM account_restrictions WHERE account_id=? AND (until_at IS NULL OR until_at>?)",
        )
        .get(req.account.id, Date.now());
      if (row) {
        const appeal = db
          .prepare(
            "SELECT id,decision FROM account_appeals WHERE account_id=? AND restriction_at=?",
          )
          .get(req.account.id, row.assignedAt);
        req.restrictedAccount = {
          id: req.account.id,
          reason: row.reason,
          untilAt: row.untilAt,
          appeal: appeal ? { id: appeal.id, decision: appeal.decision } : null,
        };
        req.account = null;
        if (
          !["GET", "HEAD", "OPTIONS"].includes(req.method) &&
          ![
            "/auth/login",
            "/auth/logout",
            "/auth/suspension-appeal",
            "/auth/password/forgot",
            "/auth/password/reset",
          ].includes(req.path)
        )
          return res
            .status(403)
            .json({
              error:
                "Your sandbox account is suspended. Open Settings to review or appeal.",
            });
      }
    }
    next();
  });
  app.get("/api/auth/restriction", (req, res) => {
    if (!req.restrictedAccount) return res.json({ restriction: null });
    const { id, ...restriction } = req.restrictedAccount;
    res.json({ restriction });
  });
  app.post("/api/auth/suspension-appeal", (req, res) => {
    if (!req.restrictedAccount)
      return res
        .status(403)
        .json({ error: "There is no active suspension to appeal." });
    const text = typeof req.body?.body === "string" ? req.body.body.trim() : "";
    if (text.length < 20 || text.length > 1500)
      return res
        .status(400)
        .json({ error: "Write between 20 and 1,500 characters." });
    const row = db
      .prepare(
        "SELECT assigned_at FROM account_restrictions WHERE account_id=?",
      )
      .get(req.restrictedAccount.id);
    db.prepare(
      "INSERT OR IGNORE INTO account_appeals(account_id,restriction_at,body,created_at) VALUES(?,?,?,?)",
    ).run(req.restrictedAccount.id, row.assigned_at, text, Date.now());
    res.json({ ok: true });
  });
  const base = "/api/sandbox/admin/accounts";
  app.use(base, (req, res, next) =>
    req.account?.role === "owner"
      ? next()
      : res.status(403).json({ error: "Owner access required." }),
  );
  app.get(base + "/appeals", (_req, res) =>
    res.json(
      db
        .prepare(
          `SELECT a.id,p.handle,a.body,r.reason,a.created_at AS createdAt
    FROM account_appeals a JOIN account_profiles p ON p.id=a.account_id JOIN account_restrictions r ON r.account_id=a.account_id AND r.assigned_at=a.restriction_at
    WHERE a.decision IS NULL AND (r.until_at IS NULL OR r.until_at>?) ORDER BY a.created_at`,
        )
        .all(Date.now()),
    ),
  );
  app.post(base + "/suspend", (req, res) => {
    const handle = normalizeHandle(req.body?.handle),
      reason =
        typeof req.body?.reason === "string" ? req.body.reason.trim() : "";
    const untilAt = req.body?.until ? Date.parse(req.body.until) : null;
    if (
      !reason ||
      reason.length > 240 ||
      (untilAt !== null && (!Number.isFinite(untilAt) || untilAt <= Date.now()))
    )
      return res
        .status(400)
        .json({
          error: "Give a reason and a future expiry, or leave expiry blank.",
        });
    const target = db
      .prepare(
        "SELECT a.id,a.role FROM accounts a JOIN account_profiles p ON p.id=a.id WHERE p.handle=?",
      )
      .get(handle);
    if (!target || target.role === "owner")
      return res
        .status(400)
        .json({ error: "Choose a registered, non-owner handle." });
    db.prepare(
      `INSERT INTO account_restrictions VALUES(?,?,?,?,?) ON CONFLICT(account_id) DO UPDATE SET reason=excluded.reason,until_at=excluded.until_at,assigned_at=excluded.assigned_at,actor_id=excluded.actor_id`,
    ).run(target.id, reason, untilAt, Date.now(), req.account.id);
    res.json({ ok: true });
  });
  app.post(base + "/restore", (req, res) => {
    const handle = normalizeHandle(req.body?.handle);
    const changes = db
      .prepare(
        "DELETE FROM account_restrictions WHERE account_id=(SELECT id FROM account_profiles WHERE handle=?)",
      )
      .run(handle).changes;
    if (!changes)
      return res.status(404).json({ error: "This handle has no suspension." });
    res.json({ ok: true });
  });
  app.post(base + "/appeals/:id", (req, res) => {
    const decision = req.body?.decision;
    if (!["restore", "uphold"].includes(decision))
      return res.status(400).json({ error: "Choose an appeal decision." });
    const result = db.transaction(() => {
      const row = db
        .prepare(
          "SELECT a.account_id,a.restriction_at FROM account_appeals a JOIN account_restrictions r ON r.account_id=a.account_id AND r.assigned_at=a.restriction_at WHERE a.id=? AND a.decision IS NULL AND (r.until_at IS NULL OR r.until_at>?)",
        )
        .get(req.params.id, Date.now());
      if (!row) return false;
      db.prepare(
        "UPDATE account_appeals SET decision=?,decision_at=? WHERE id=?",
      ).run(decision, Date.now(), req.params.id);
      if (decision === "restore")
        db.prepare(
          "DELETE FROM account_restrictions WHERE account_id=? AND assigned_at=?",
        ).run(row.account_id, row.restriction_at);
      return true;
    })();
    res
      .status(result ? 200 : 409)
      .json(
        result
          ? { ok: true }
          : {
              error:
                "This appeal was already reviewed or the suspension ended.",
            },
      );
  });
}
