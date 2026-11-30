// Operator-only. Start the sandbox and register the account before assigning its role.
import Database from "better-sqlite3";
import { fileURLToPath } from "node:url";
import { normalizeHandle } from "../server/auth.js";
const [handle, role] = process.argv.slice(2);
if (
  !handle ||
  !["owner", "full", "promoter", "staff", "talent", "guest"].includes(role)
)
  throw new Error(
    "Usage: node scripts/set-account-role.mjs HANDLE owner|full|promoter|staff|talent|guest",
  );
const db = new Database(
  process.env.ZAYLIST_SANDBOX_DB ||
    fileURLToPath(new URL("../server/sandbox.db", import.meta.url)),
  { fileMustExist: true },
);
const result = db
  .prepare(
    "UPDATE accounts SET role=? WHERE id=(SELECT id FROM account_profiles WHERE handle=?)",
  )
  .run(role, normalizeHandle(handle));
db.close();
if (!result.changes) throw new Error("No registered account has this handle.");
console.log(
  "Updated role for @" + normalizeHandle(handle) + " to " + role + ".",
);
