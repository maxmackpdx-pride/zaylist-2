// Memberless reservations are separate from accepted passes. A delivery link
// has no door rights and never contains a guest's email or phone number.
import { createHash, randomBytes } from "node:crypto";

const hash = (value) => createHash("sha256").update(value).digest("hex");
const env = (key) => process.env[key]?.trim() || "";
const allowedMethods = () => ({
  email: !!(
    env("SANDBOX_RESEND_API_KEY") &&
    env("SANDBOX_RESEND_FROM_EMAIL") &&
    env("SANDBOX_ORIGIN").startsWith("https://")
  ),
  phone: !!(
    env("SANDBOX_TWILIO_ACCOUNT_SID") &&
    env("SANDBOX_TWILIO_AUTH_TOKEN") &&
    env("SANDBOX_TWILIO_FROM_NUMBER") &&
    env("SANDBOX_ORIGIN").startsWith("https://")
  ),
});
function contactValue(kind, value) {
  if (typeof value !== "string") return null;
  const clean = value.trim();
  if (kind === "email")
    return clean.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean) ? clean.toLowerCase() : null;
  if (kind !== "phone" || !/^[+\d ().-]+$/.test(clean)) return null;
  const digits = clean.replace(/\D/g, "");
  if (digits.length === 10 && !clean.startsWith("+")) return "+1" + digits;
  return /^[1-9]\d{7,14}$/.test(digits) &&
    (clean.startsWith("+") || (digits.length === 11 && digits.startsWith("1")))
    ? "+" + digits
    : null;
}
export function contactInviteStore(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS pass_invites(id INTEGER PRIMARY KEY,event INTEGER NOT NULL REFERENCES pass_lists(event),
      authority INTEGER NOT NULL REFERENCES accounts(id),kind TEXT NOT NULL CHECK(kind IN ('phone','email')),contact TEXT NOT NULL,
      state TEXT NOT NULL DEFAULT 'pending',drink_total INTEGER NOT NULL DEFAULT 0,
      digest TEXT NOT NULL UNIQUE, secret TEXT, request_id TEXT NOT NULL,delivery TEXT NOT NULL,claimed_by INTEGER REFERENCES accounts(id),spot INTEGER REFERENCES pass_spots(id),
      attempted_at INTEGER,created_at INTEGER NOT NULL,UNIQUE(authority,request_id));
    CREATE UNIQUE INDEX IF NOT EXISTS pass_pending_invite ON pass_invites(event,kind,contact) WHERE state='pending';
  `);
  db.transaction(() => {
    const columns = db.prepare("PRAGMA table_info(pass_invites)").all();
    if (!columns.some(column => column.name === "guest_name"))
      db.exec("ALTER TABLE pass_invites ADD COLUMN guest_name TEXT");
  }).immediate();
  const pending = (id, actor = null) =>
    db
      .prepare(
        "SELECT count(*) n FROM pass_invites WHERE event=? AND state='pending' AND (? IS NULL OR authority=?)",
      )
      .get(id, actor, actor).n;
  const list = (event, actor, edit, active) =>
    db
      .prepare(
        "SELECT id,kind,contact,delivery,authority,guest_name FROM pass_invites WHERE event=? AND state='pending' AND (authority=? OR ?=1) ORDER BY id DESC",
      )
      .all(event, actor, Number(edit))
      .map((i) => ({
        id: i.id,
        name: i.guest_name,
        canRename: active && i.authority === actor,
        recipient:
          i.kind === "phone"
            ? "Phone ending " + i.contact.slice(-4)
            : i.contact.slice(0, 1) + "…" + i.contact.slice(i.contact.lastIndexOf("@")),
        delivery: i.delivery,
      }));
  // No request prints recipient details or claim links, including provider failures.
  const send = async (row) => {
    const origin = new URL(env("SANDBOX_ORIGIN"));
    if (origin.protocol !== "https:") return false;
    const link = new URL("/hub", origin);
    link.hash = "invite=" + row.secret;
    const text = "You have a Zay'list guest spot. Sign in or join to claim it: " + link.toString();
    if (row.kind === "email") {
      const result = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + env("SANDBOX_RESEND_API_KEY"),
          "Content-Type": "application/json",
          "Idempotency-Key": "sandbox-pass-" + row.id + "-" + row.digest.slice(0, 16),
        },
        body: JSON.stringify({
          from: env("SANDBOX_RESEND_FROM_EMAIL"),
          to: [row.contact],
          subject: "Your Zay’list guest spot",
          text,
        }),
        signal: AbortSignal.timeout(15000),
      });
      return result.ok;
    }
    const sid = env("SANDBOX_TWILIO_ACCOUNT_SID"),
      auth = Buffer.from(sid + ":" + env("SANDBOX_TWILIO_AUTH_TOKEN")).toString("base64");
    const result = await fetch(
      "https://api.twilio.com/2010-04-01/Accounts/" + encodeURIComponent(sid) + "/Messages.json",
      {
        method: "POST",
        headers: { Authorization: "Basic " + auth },
        body: new URLSearchParams({ From: env("SANDBOX_TWILIO_FROM_NUMBER"), To: row.contact, Body: text }),
        signal: AbortSignal.timeout(15000),
      },
    );
    return result.ok;
  };
  async function deliver(valid) {
    const stamp = Date.now();
    db.prepare(
      "UPDATE pass_invites SET delivery='uncertain' WHERE delivery='sending' AND attempted_at<?",
    ).run(stamp - 60000);
    const rows = db
      .prepare("SELECT * FROM pass_invites WHERE state='pending' AND delivery='queued' ORDER BY id LIMIT 20")
      .all();
    for (const row of rows) {
      if (!valid(row.event)) continue;
      if (
        !db
          .prepare(
            "UPDATE pass_invites SET delivery='sending',attempted_at=? WHERE id=? AND state='pending' AND delivery='queued'",
          )
          .run(stamp, row.id).changes
      )
        continue;
      let state = "uncertain";
      try {
        state = (await send(row)) ? "sent" : "unavailable";
      } catch {}
      db.prepare("UPDATE pass_invites SET delivery=? WHERE id=? AND delivery='sending'").run(state, row.id);
    }
  }
  return {
    allowedMethods,
    contactValue,
    pending,
    list,
    deliver,
    hash,
    newSecret: () => randomBytes(32).toString("base64url"),
  };
}
