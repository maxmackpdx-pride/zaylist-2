import { addNotice } from "./inbox.js";

// Club news is public. Following, notification preferences and the roster belong to the member.
export function mountScenez(app, db, catalogue) {
  db.exec(`CREATE TABLE IF NOT EXISTS club_news (
    post INTEGER PRIMARY KEY REFERENCES board_posts(id) ON DELETE CASCADE,
    club INTEGER NOT NULL, member INTEGER NOT NULL, request_id TEXT NOT NULL,
    UNIQUE(member,request_id));
    CREATE INDEX IF NOT EXISTS news_by_club ON club_news(club,post);
    CREATE TRIGGER IF NOT EXISTS removed_club_news AFTER DELETE ON board_posts BEGIN
      DELETE FROM club_news WHERE post=OLD.id;
    END;`);
  const exists = catalogue.prepare("SELECT 1 FROM businesses WHERE id=? AND type='group' AND active=1");
  const publicNews = `SELECT b.id,n.club,b.body,b.created_at AS at,p.display_name AS author,
    n.member=? AS mine FROM club_news n JOIN board_posts b ON b.id=n.post
    LEFT JOIN account_profiles p ON p.id=n.member`;
  const allowed =
    "NOT EXISTS (SELECT 1 FROM member_blocks x WHERE (x.blocker=? AND x.blocked=n.member) OR (x.blocker=n.member AND x.blocked=?))";
  app.use("/api/scenez", (req, res, next) => {
    res.set("Cache-Control", "private, no-store");
    next();
  });
  app.get("/api/scenez/following", (req, res) => {
    if (!req.account) return res.json({ follows: [], news: [] });
    const member = req.account.id;
    res.json({
      follows: db.prepare("SELECT club,notify FROM club_follows WHERE member=?").all(member),
      news: db
        .prepare(
          publicNews +
            " JOIN club_follows f ON f.club=n.club WHERE f.member=? AND " +
            allowed +
            " ORDER BY b.id DESC LIMIT 80",
        )
        .all(member, member, member, member),
    });
  });
  app.use("/api/scenez/:club", (req, res, next) => {
    if (!exists.get(Number(req.params.club))) return res.status(404).json({ error: "Club unavailable." });
    if (req.method !== "GET" && !req.account)
      return res.status(401).json({ error: "Sign in to join this club." });
    next();
  });
  app.get("/api/scenez/:club/news", (req, res) => {
    const viewer = req.account?.id ?? null;
    res.json(
      db
        .prepare(publicNews + " WHERE n.club=? AND " + allowed + " ORDER BY b.id DESC LIMIT 80")
        .all(viewer, req.params.club, viewer, viewer),
    );
  });
  app.put("/api/scenez/:club/follow", (req, res) => {
    const { follow, notify = false } = req.body;
    if (typeof follow !== "boolean" || typeof notify !== "boolean")
      return res.status(400).json({ error: "Choose a follow preference." });
    if (follow)
      db.prepare(
        "INSERT INTO club_follows(member,club,notify) VALUES(?,?,?) ON CONFLICT(member,club) DO UPDATE SET notify=excluded.notify",
      ).run(req.account.id, req.params.club, +notify);
    else
      db.prepare("DELETE FROM club_follows WHERE member=? AND club=?").run(req.account.id, req.params.club);
    res.json({ ok: true });
  });
  app.post("/api/scenez/:club/news", (req, res) => {
    const member = req.account.id,
      club = Number(req.params.club),
      { requestId } = req.body;
    const body = typeof req.body.body === "string" ? req.body.body.trim() : "";
    if (!body || body.length > 280 || !/^[a-z0-9-]{16,64}$/i.test(requestId ?? ""))
      return res.status(400).json({ error: "Write up to 280 characters." });
    if (!db.prepare("SELECT 1 FROM club_roster WHERE account_id=? AND club_id=?").get(member, club))
      return res.status(403).json({ error: "Join this club to post." });
    const row = db
      .transaction(() => {
        const past = db
          .prepare(
            "SELECT n.club,b.id,b.body FROM club_news n JOIN board_posts b ON b.id=n.post WHERE n.member=? AND n.request_id=?",
          )
          .get(member, requestId);
        if (past) return past.club === club && past.body === body ? past.id : null;
        const post = db
          .prepare(
            "INSERT INTO board_posts(world,kind,body,author,created_at,account_id) VALUES('scenez','club',?,'member',?,?)",
          )
          .run(body, new Date().toISOString(), member).lastInsertRowid;
        db.prepare("INSERT INTO club_news(post,club,member,request_id) VALUES(?,?,?,?)").run(
          post,
          club,
          member,
          requestId,
        );
        const recipients = db
          .prepare(
            `SELECT f.member FROM club_follows f WHERE f.club=? AND f.notify=1 AND f.member<>?
        AND NOT EXISTS(SELECT 1 FROM member_blocks b WHERE (b.blocker=? AND b.blocked=f.member) OR (b.blocked=? AND b.blocker=f.member))`,
          )
          .all(club, member, member, member);
        const name = catalogue.prepare("SELECT name FROM businesses WHERE id=?").get(club).name;
        for (const follower of recipients)
          addNotice(db, follower.member, "scenez", club, name + " · Club news", "Open the club feed");
        return Number(post);
      })
      .immediate();
    if (!row) return res.status(409).json({ error: "This post has already changed." });
    res.json({ id: row });
  });
  app.put("/api/scenez/:club/news/:post", (req, res) => {
    const body = typeof req.body.body === "string" ? req.body.body.trim() : "";
    if (!body || body.length > 280) return res.status(400).json({ error: "Write up to 280 characters." });
    const changed = db
      .prepare(
        "UPDATE board_posts SET body=? WHERE id=(SELECT post FROM club_news WHERE post=? AND club=? AND member=?)",
      )
      .run(body, req.params.post, req.params.club, req.account.id);
    if (!changed.changes) return res.status(404).json({ error: "Post unavailable." });
    res.json({ ok: true });
  });
}
