import { addNotice } from "./inbox.js";

const day = 86400000;
// Operator settings. Missing values use sandbox defaults, never a model-assigned verdict.
function setting(name, fallback, minimum = 1) {
  const value = process.env[name];
  if (value == null || value === "") return fallback;
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed < minimum) throw Error(name + " must be an integer of at least " + minimum);
  return parsed;
}
export const newMemberLimits = {
  message: setting("ZAYDARK_NEW_ACCOUNT_MESSAGES_PER_DAY", 30),
  party: setting("ZAYDARK_NEW_ACCOUNT_PARTIES_PER_DAY", 2),
  days: setting("ZAYDARK_NEW_ACCOUNT_DAYS", 7),
};
export const repeatFlags = setting("ZAYDARK_REPORT_HOLD_THRESHOLD", 2, 2);
const namedRules = new Set([
  "Under 18 or age games",
  "Non-consensual behavior",
  "Exact location or personal information",
  "Spam or scam",
  "Harassment, misgendering or deadnaming",
  "Harassment",
  "Impersonation",
  "Illegal solicitation",
  "Harmful image",
  "Other",
]);
const publicRule = (reason) => {
  const rule = reason.split(" — ")[0];
  return namedRules.has(rule) ? rule : "Reported content";
};

export function installProtection(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS dark_activity(member INTEGER NOT NULL,action TEXT NOT NULL,at INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS dark_activity_member ON dark_activity(member,action,at);
    CREATE TABLE IF NOT EXISTS dark_flags(report INTEGER PRIMARY KEY,kind TEXT NOT NULL,ref TEXT NOT NULL,message INTEGER NOT NULL,
      author INTEGER NOT NULL,reporter INTEGER NOT NULL,urgent INTEGER NOT NULL,status TEXT NOT NULL DEFAULT 'pending');
    CREATE TABLE IF NOT EXISTS dark_notice_messages(notice INTEGER PRIMARY KEY,kind TEXT NOT NULL,ref TEXT NOT NULL,message INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS dark_flags_object ON dark_flags(kind,ref,message,status);
    CREATE INDEX IF NOT EXISTS dark_flags_author ON dark_flags(author,status,urgent);
    CREATE TABLE IF NOT EXISTS dark_appeals(ticket INTEGER PRIMARY KEY,report INTEGER UNIQUE NOT NULL);
    CREATE TABLE IF NOT EXISTS dark_removals(report INTEGER PRIMARY KEY,author INTEGER NOT NULL,at INTEGER NOT NULL);`);
}

// Caller validates identity and idempotency inside the same write transaction.
export function consumeDarkAction(db, member, action, at) {
  const hasAccounts = db.prepare("SELECT 1 FROM sqlite_master WHERE name='accounts'").get();
  const joined = hasAccounts
    ? db.prepare("SELECT created_at AS at FROM accounts WHERE id=?").get(member)?.at
    : db.prepare("SELECT acknowledged AS at FROM dark_adult_consent_v2 WHERE owner=?").get(member)?.at;
  if (joined == null || at - joined >= day * newMemberLimits.days) return;
  db.prepare("DELETE FROM dark_activity WHERE at<=?").run(at - day);
  const { n } = db
    .prepare("SELECT COUNT(*) n FROM dark_activity WHERE member=? AND action=?")
    .get(member, action);
  if (n >= newMemberLimits[action])
    throw Object.assign(
      Error(
        "Your new-account " + action + " limit has been reached. Try again after the rolling 24-hour window.",
      ),
      { status: 429, worldStatus: 429 },
    );
  db.prepare("INSERT INTO dark_activity VALUES(?,?,?)").run(member, action, at);
}

function systemThread(db, member, key, subject, body, at) {
  const result = db
    .prepare(
      `INSERT OR IGNORE INTO member_intake(member,kind,subject,body,created,request,reply,status)
    VALUES(?,'ZayDark safety',?,'ZayDark safety update',?,?,?,'answered')`,
    )
    .run(member, subject, at, key, body);
  if (result.changes) addNotice(db, member, "feedback", result.lastInsertRowid, subject, "ZayDark safety");
}

export function recordDarkFlag(db, { kind, ref, message, author, reporter, at }) {
  const report = db
    .prepare("SELECT id,reason FROM chat_reports WHERE kind=? AND ref=? AND message=? AND reporter=?")
    .get(kind, String(ref), message, reporter);
  if (!report) return;
  const urgent = Number(/^(Under 18 or age games|Non-consensual behavior)(?:$| — )/.test(report.reason));
  const inserted = db
    .prepare(
      "INSERT OR IGNORE INTO dark_flags(report,kind,ref,message,author,reporter,urgent) VALUES(?,?,?,?,?,?,?)",
    )
    .run(report.id, kind, String(ref), message, author, reporter, urgent);
  if (!inserted.changes) return;
  const { n } = db
    .prepare(
      "SELECT COUNT(DISTINCT reporter) n FROM dark_flags WHERE kind=? AND ref=? AND message=? AND status='pending'",
    )
    .get(kind, String(ref), message);
  if (urgent)
    for (const owner of db.prepare("SELECT id FROM accounts WHERE role='owner'").all())
      systemThread(
        db,
        owner.id,
        "urgent-review-" + report.id,
        "Urgent ZayDark review",
        "A member flagged " + publicRule(report.reason) + ". The evidence is in the owner review desk.",
        at,
      );
  if (urgent || n === repeatFlags)
    systemThread(
      db,
      author,
      "review-hold-" + report.id,
      "ZayDark content under review",
      "This content is hidden while a person reviews the reported rule: " + publicRule(report.reason) + ".",
      at,
    );
}

// SQL fragments receive only application-defined identifiers. The surrounding query binds @viewer.
export function visibleDarkMessage(alias, idColumn="id", viewer="@viewer") {
  return `NOT EXISTS(SELECT 1 FROM dark_flags f WHERE f.kind=${alias}.kind AND f.ref=${alias}.ref AND f.message=${alias}.${idColumn} AND f.status IN ('pending','remove')
    GROUP BY f.kind,f.ref,f.message HAVING max(f.status='remove') OR max(f.reporter=${viewer}) OR max(f.urgent) OR COUNT(DISTINCT f.reporter)>=${repeatFlags})`;
}
export function visibleDarkObject(db, kind, ref, viewer) {
  return !db
    .prepare(
      `SELECT 1 FROM dark_flags WHERE kind=? AND ref=? AND message=0 AND status IN ('pending','remove')
    GROUP BY kind,ref HAVING max(status='remove') OR max(reporter=?) OR max(urgent) OR count(DISTINCT reporter)>=?`,
    )
    .get(kind, String(ref), viewer, repeatFlags);
}
export function reviewDarkFlag(db, report, action, reply, at) {
  const row = db.prepare("SELECT * FROM dark_flags WHERE report=?").get(report.id);
  if (!row) return false;
  const related = db
    .prepare(
      "SELECT report,reporter FROM dark_flags WHERE kind=? AND ref=? AND message=? AND status='pending'",
    )
    .all(row.kind, row.ref, row.message);
  for (const flag of related) {
    db.prepare("UPDATE dark_flags SET status=? WHERE report=?").run(action, flag.report);
    db.prepare("UPDATE chat_reports SET status=? WHERE id=?").run(action, flag.report);
    systemThread(
      db,
      flag.reporter,
      "report-answer-" + flag.report,
      "Response to your ZayDark report",
      reply,
      at,
    );
  }
  if (action === "remove") {
    systemThread(
      db,
      row.author,
      "safety-remove-" + report.id,
      "ZayDark moderation decision",
      "Removed for " +
        publicRule(report.reason) +
        ". " +
        reply +
        " You can appeal decision " +
        report.id +
        " in the ZayDark Guide.",
      at,
    );
    db.prepare("INSERT OR IGNORE INTO dark_removals VALUES(?,?,?)").run(report.id, row.author, at);
    const { n } = db
      .prepare(
        "SELECT COUNT(*) n FROM dark_removals h JOIN dark_flags f ON f.report=h.report WHERE h.author=? AND h.at>? AND f.status='remove'",
      )
      .get(row.author, at - 30 * day);
    if (n >= 3)
      for (const owner of db.prepare("SELECT id FROM accounts WHERE role='owner'").all())
        systemThread(
          db,
          owner.id,
          "repeat-removals-" + report.id,
          "Review a repeat ZayDark violation",
          n + " decisions in 30 days. Review decision " + report.id + " before taking any account action.",
          at,
        );
  } else if (related.length >= repeatFlags || row.urgent)
    systemThread(
      db,
      row.author,
      "safety-release-" + report.id,
      "ZayDark review complete",
      "The content hold has been lifted.",
      at,
    );
  return true;
}

export function installDarkAppeals(app, db) {
  app.get("/api/feedback/dark-decisions", (req, res) =>
    res.json(
      db
        .prepare(
          `SELECT min(r.id) id,min(r.reason) rule,
    EXISTS(SELECT 1 FROM dark_appeals a JOIN dark_flags f ON f.report=a.report WHERE f.kind=r.kind AND f.ref=r.ref AND f.message=r.message) appealed
    FROM chat_reports r JOIN dark_flags f ON f.report=r.id WHERE f.author=? AND f.status='remove' GROUP BY r.kind,r.ref,r.message ORDER BY id DESC`,
        )
        .all(req.account.id)
        .map((row) => ({ ...row, rule: publicRule(row.rule) })),
    ),
  );
  app.post("/api/feedback/dark-decisions/:id/appeal", (req, res) => {
    const id = Number(req.params.id),
      body = String(req.body.body || "").trim();
    if (!body || body.length > 2000)
      return res.status(400).json({ error: "Explain your appeal in up to 2,000 characters." });
    const ticket = db
      .transaction(() => {
        const row = db
          .prepare(
            "SELECT f.*,r.reason FROM dark_flags f JOIN chat_reports r ON r.id=f.report WHERE f.report=? AND f.author=? AND f.status='remove'",
          )
          .get(id, req.account.id);
        if (!row) return null;
        const existing = db
          .prepare(
            "SELECT a.ticket FROM dark_appeals a JOIN dark_flags f ON a.report=f.report WHERE f.kind=? AND f.ref=? AND f.message=?",
          )
          .get(row.kind, row.ref, row.message);
        if (existing) return existing.ticket;
        const result = db
          .prepare(
            "INSERT INTO member_intake(member,kind,subject,body,created,request) VALUES(?,'ZayDark appeal',?,?,?,?)",
          )
          .run(req.account.id, "Appeal · decision " + id, body, Date.now(), "appeal-" + id);
        db.prepare("INSERT INTO dark_appeals VALUES(?,?)").run(result.lastInsertRowid, id);
        return result.lastInsertRowid;
      })
      .immediate();
    return ticket ? res.json({ ticket }) : res.status(404).json({ error: "Decision unavailable." });
  });
}
export function resolveDarkAppeal(db, ticket, outcome) {
  const row = db
    .prepare("SELECT f.* FROM dark_appeals a JOIN dark_flags f ON f.report=a.report WHERE a.ticket=?")
    .get(ticket);
  if (!row || !["restore", "uphold"].includes(outcome)) return false;
  if (outcome === "restore") {
    db.prepare(
      "UPDATE chat_reports SET status='restored' WHERE id IN(SELECT report FROM dark_flags WHERE kind=? AND ref=? AND message=? AND status='remove')",
    ).run(row.kind, row.ref, row.message);
    db.prepare(
      "UPDATE dark_flags SET status='restored' WHERE kind=? AND ref=? AND message=? AND status='remove'",
    ).run(row.kind, row.ref, row.message);
  }
  return true;
}
