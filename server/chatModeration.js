const day = 86400000;
const categories = ["Abuse of moderation tools", "Harassment", "Privacy", "Spam", "Other"];
export function chatModeration(db, clock) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS chat_chairs(ref TEXT NOT NULL,seat INTEGER NOT NULL,member INTEGER NOT NULL,active INTEGER NOT NULL,PRIMARY KEY(ref,seat),UNIQUE(ref,member));
    CREATE TABLE IF NOT EXISTS chat_cooldowns(ref TEXT NOT NULL,member INTEGER NOT NULL,ends INTEGER NOT NULL,PRIMARY KEY(ref,member));
    CREATE TABLE IF NOT EXISTS chat_votes(id INTEGER PRIMARY KEY,ref TEXT NOT NULL,seat INTEGER NOT NULL,incumbent INTEGER NOT NULL,voter INTEGER NOT NULL,reason TEXT NOT NULL,note TEXT NOT NULL,at INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS chat_settings(ref TEXT PRIMARY KEY,slow INTEGER DEFAULT 0,hold INTEGER DEFAULT 0,auto_delete INTEGER DEFAULT 0);
    CREATE TABLE IF NOT EXISTS chat_pins(kind TEXT NOT NULL,ref TEXT NOT NULL,message INTEGER NOT NULL,PRIMARY KEY(kind,ref));
    CREATE TABLE IF NOT EXISTS chat_sanctions(ref TEXT NOT NULL,member INTEGER NOT NULL,until_at INTEGER NOT NULL,PRIMARY KEY(ref,member));
    CREATE TABLE IF NOT EXISTS chat_reports(id INTEGER PRIMARY KEY,kind TEXT NOT NULL,ref TEXT NOT NULL,message INTEGER NOT NULL,reporter INTEGER NOT NULL,reason TEXT NOT NULL,excerpt TEXT NOT NULL,created INTEGER NOT NULL,status TEXT NOT NULL DEFAULT 'pending',UNIQUE(kind,ref,message,reporter));
  `);
  const all = (sql, ...p) => db.prepare(sql).all(...p),
    one = (sql, ...p) => db.prepare(sql).get(...p),
    run = (sql, ...p) => db.prepare(sql).run(...p);
  const fail = (msg, status = 400) => {
    throw Object.assign(Error(msg), { status });
  };
  const seats = (ref) => (ref === "city" ? 4 : 2);
  function remove(ref, seat, member) {
    run("DELETE FROM chat_chairs WHERE ref=? AND seat=? AND member=?", ref, seat, member);
    run(
      "INSERT INTO chat_cooldowns VALUES(?,?,?) ON CONFLICT(ref,member) DO UPDATE SET ends=excluded.ends",
      ref,
      member,
      clock() + 30 * day,
    );
  }
  function sweep(ref) {
    for (const old of all("SELECT * FROM chat_chairs WHERE ref=? AND active<=?", ref, clock() - 30 * day))
      remove(ref, old.seat, old.member);
  }
  function mine(ref, uid) {
    sweep(ref);
    return !!one("SELECT 1 FROM chat_chairs WHERE ref=? AND member=?", ref, uid);
  }
  function state(ref, uid) {
    sweep(ref);
    const filled = all("SELECT seat,member FROM chat_chairs WHERE ref=? ORDER BY seat", ref);
    return {
      seats: Array.from({ length: seats(ref) }, (_, i) => {
        const m = filled.find((v) => v.seat === i + 1);
        return {
          seat: i + 1,
          occupied: !!m,
          mine: m?.member === uid,
          voted: !!(
            m &&
            one(
              "SELECT 1 FROM chat_votes WHERE ref=? AND incumbent=? AND voter=? AND at>?",
              ref,
              m.member,
              uid,
              clock() - 36 * 3600000,
            )
          ),
        };
      }),
      cooldown:
        one("SELECT ends FROM chat_cooldowns WHERE ref=? AND member=? AND ends>?", ref, uid, clock())?.ends ||
        0,
    };
  }
  function govern(ref, uid, b) {
    const seat = Number(b.seat);
    if (!Number.isInteger(seat) || seat < 1 || seat > seats(ref)) fail("Select a moderator chair.");
    const s = state(ref, uid),
      target = one("SELECT member FROM chat_chairs WHERE ref=? AND seat=?", ref, seat);
    if (b.action === "claim") {
      if (target || s.seats.some((c) => c.mine) || s.cooldown) fail("That chair cannot be claimed.", 409);
      run("INSERT INTO chat_chairs VALUES(?,?,?,?)", ref, seat, uid, clock());
    } else if (b.action === "impeach") {
      if (
        !target ||
        uid === target.member ||
        !categories.includes(b.reason) ||
        typeof b.note !== "string" ||
        b.note.length > 500
      )
        fail("Choose the moderator and a reason.");
      if (s.seats[seat - 1].voted) fail("You already voted in this window.", 409);
      run(
        "INSERT INTO chat_votes(ref,seat,incumbent,voter,reason,note,at) VALUES(?,?,?,?,?,?,?)",
        ref,
        seat,
        target.member,
        uid,
        b.reason,
        b.note.trim(),
        clock(),
      );
      if (
        one(
          "SELECT count(DISTINCT voter) n FROM chat_votes WHERE ref=? AND incumbent=? AND at>?",
          ref,
          target.member,
          clock() - 36 * 3600000,
        ).n >= 4
      )
        remove(ref, seat, target.member);
    } else if (b.action === "resign" && target?.member === uid)
      run("DELETE FROM chat_chairs WHERE ref=? AND seat=?", ref, seat);
    else fail("Action unavailable.", 404);
    return state(ref, uid);
  }
  return {
    state,
    mine,
    govern,
    active: (ref, uid) => run("UPDATE chat_chairs SET active=? WHERE ref=? AND member=?", clock(), ref, uid),
  };
}
