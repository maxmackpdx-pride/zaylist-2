import {installDarkAppeals,reviewDarkFlag,resolveDarkAppeal} from "./darkProtection.js";
import { addNotice } from "./inbox.js";
import { requireAccount } from "./auth.js";
const families = [
  "Feedback",
  "Report a problem",
  "Contact",
  "Sponsor pitch",
  "ZayDark idea",
  "Report account",
];
export function mountMemberIntake(app, db) {
  db.exec(`CREATE TABLE IF NOT EXISTS member_intake(
    id INTEGER PRIMARY KEY,member INTEGER NOT NULL,kind TEXT NOT NULL,subject TEXT NOT NULL,body TEXT NOT NULL,created INTEGER NOT NULL,
    request TEXT NOT NULL,reply TEXT,status TEXT NOT NULL DEFAULT 'open',UNIQUE(member,request));`);
  app.use("/api/feedback", requireAccount);
  installDarkAppeals(app,db);
  app.post("/api/feedback", (req, res) => {
    const { kind, subject, body, requestId } = req.body || {},
      uid = req.account.id;
    if (
      !families.includes(kind) ||
      typeof subject !== "string" ||
      !subject.trim() ||
      subject.length > 120 ||
      typeof body !== "string" ||
      !body.trim() ||
      body.length > 2500 ||
      !/^[a-z0-9-]{16,64}$/i.test(requestId ?? "")
    )
      return res.status(400).json({ error: "Add a subject and up to 2,500 characters." });
    const insert = db
      .transaction(() => {
        const old = db
          .prepare("SELECT id,kind,subject,body FROM member_intake WHERE member=? AND request=?")
          .get(uid, requestId);
        if (old)
          return old.kind === kind && old.subject === subject.trim() && old.body === body.trim()
            ? old.id
            : null;
        return Number(
          db
            .prepare(
              "INSERT INTO member_intake(member,kind,subject,body,created,request) VALUES(?,?,?,?,?,?)",
            )
            .run(uid, kind, subject.trim(), body.trim(), Date.now(), requestId).lastInsertRowid,
        );
      })
      .immediate();
    return insert
      ? res.json({ id: insert })
      : res.status(409).json({ error: "This request has changed. Start a new submission." });
  });
  app.get("/api/feedback", (req, res) =>
    res.json(
      db
        .prepare(
          "SELECT id,kind,subject,created,body,reply,status FROM member_intake WHERE member=? ORDER BY id DESC LIMIT 100",
        )
        .all(req.account.id),
    ),
  );
  app.use("/api/feedback/desk", (req, res, next) =>
    req.account.role === "owner" ? next() : res.sendStatus(403),
  );
  app.get("/api/feedback/desk", (req, res) =>
    res.json({
      submissions: db
        .prepare("SELECT t.id,t.kind,t.subject,t.body,t.created,r.excerpt AS evidence,r.reason AS rule FROM member_intake t LEFT JOIN dark_appeals a ON a.ticket=t.id LEFT JOIN chat_reports r ON r.id=a.report WHERE t.status='open' ORDER BY t.id")
        .all(),
      reports: db
        .prepare("SELECT r.id,r.kind,r.excerpt,r.reason,coalesce(f.urgent,0) AS urgent FROM chat_reports r LEFT JOIN dark_flags f ON f.report=r.id WHERE r.status='pending' ORDER BY urgent DESC,r.id")
        .all(),
    }),
  );
  app.post("/api/feedback/desk/:id", (req, res) => {
    const id = Number(req.params.id),
      { action, reply } = req.body || {};
    if (
      !Number.isSafeInteger(id) ||
      !["reply", "remove", "dismiss", "restore", "uphold"].includes(action) ||
      typeof reply !== "string" ||
      !reply.trim() ||
      reply.length > 2000
    )
      return res.status(400).json({ error: "Enter a response of up to 2,000 characters." });
    const success = db
      .transaction(() => {
        if (["reply","restore","uphold"].includes(action)) {
          const r = db
            .prepare("SELECT member,subject,kind FROM member_intake WHERE id=? AND status='open'")
            .get(id);
          if (!r) return false;
          if(r.kind==="ZayDark appeal" ? !resolveDarkAppeal(db,id,action) : action!=="reply")return false;
          db.prepare("UPDATE member_intake SET status='answered',reply=? WHERE id=?").run(reply.trim(), id);
          addNotice(db, r.member, "feedback", id, "Response from Zaylist", r.subject);
        } else {
          const r = db.prepare("SELECT * FROM chat_reports WHERE id=? AND status='pending'").get(id);
          if (!r) return false;
          if(reviewDarkFlag(db,r,action,reply.trim(),Date.now()))return true;
          if (action === "remove" && r.kind === "dark-profile")
            db.prepare(
              "UPDATE dark_profiles SET discoverable=0 WHERE owner=(SELECT member FROM dark_peer_keys WHERE peer_key=?)",
            ).run(r.ref);
          else if (action === "remove" && r.kind === "dark-party")
            db.prepare("UPDATE dark_parties SET ends=min(ends,?) WHERE id=?").run(Date.now(), r.ref);
          else if (action === "remove" && r.kind === "dm")
            db.prepare("DELETE FROM direct_messages WHERE thread_id=? AND id=?").run(r.ref, r.message);
          else if (action === "remove")
            db.prepare("DELETE FROM conversation_messages WHERE id=? AND kind=? AND ref=?").run(
              r.message,
              r.kind,
              r.ref,
            );
          db.prepare("UPDATE chat_reports SET status=? WHERE id=?").run(action, id);
          const ticket = db
            .prepare(
              "INSERT INTO member_intake(member,kind,subject,body,created,request,reply,status) VALUES(?,'Report a problem','Chat report',?,?,?,?, 'answered')",
            )
            .run(r.reporter, r.reason, r.created, "report-" + id, reply.trim()).lastInsertRowid;
          addNotice(db, r.reporter, "feedback", ticket, "Response to your report", "Chat report");
        }
        return true;
      })
      .immediate();
    return success
      ? res.json({ ok: true })
      : res.status(409).json({ error: "This request was already handled." });
  });
}
