import {installProtection} from "./darkProtection.js";
import { membersBlocked } from "./members.js";

export function installDarkBlocks(db) {
  installProtection(db);
  db.exec(
    "CREATE TABLE IF NOT EXISTS dark_blocks(blocker INTEGER NOT NULL,blocked INTEGER NOT NULL,PRIMARY KEY(blocker,blocked),CHECK(blocker<>blocked))",
  );
}
export function darkBlocked(db, a, b) {
  return (
    membersBlocked(db, a, b) ||
    !!db
      .prepare("SELECT 1 FROM dark_blocks WHERE (blocker=? AND blocked=?) OR (blocker=? AND blocked=?)")
      .get(a, b, b, a)
  );
}
export function applyDarkBlock(db, uid, other, scope) {
  if (!["none", "dark", "platform"].includes(scope))
    throw Object.assign(Error("Choose a block scope."), { status: 400 });
  if (scope === "dark") db.prepare("INSERT OR IGNORE INTO dark_blocks VALUES(?,?)").run(uid, other);
  if (scope === "platform") {
    if (db.prepare("INSERT OR IGNORE INTO member_blocks VALUES(?,?)").run(uid, other).changes)
      db.prepare("INSERT OR IGNORE INTO private_block_sources VALUES(?,?)").run(uid, other);
    db.prepare(
      "DELETE FROM member_follows WHERE (follower=? AND followed=?) OR (followed=? AND follower=?)",
    ).run(uid, other, uid, other);
  }
}
