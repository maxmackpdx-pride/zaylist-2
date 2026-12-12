import {publicEvent} from "./snapshot.js";
// The sandbox projects only profile fields a member explicitly publishes.
export function installMemberRelations(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS member_publications(member INTEGER PRIMARY KEY, published INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS member_follows(follower INTEGER NOT NULL, followed INTEGER NOT NULL,
      PRIMARY KEY(follower,followed), CHECK(follower<>followed));
    CREATE TABLE IF NOT EXISTS private_block_sources(blocker INTEGER NOT NULL,blocked INTEGER NOT NULL,PRIMARY KEY(blocker,blocked));
    CREATE TABLE IF NOT EXISTS member_blocks(blocker INTEGER NOT NULL, blocked INTEGER NOT NULL,
      PRIMARY KEY(blocker,blocked), CHECK(blocker<>blocked));`);
}

export function membersBlocked(db, first, second) {
  return !!db.prepare("SELECT 1 FROM member_blocks WHERE (blocker=? AND blocked=?) OR (blocker=? AND blocked=?)")
    .get(first,second,second,first);
}

export function mountMembers(app, db, profileShape, snapshot) {
  installMemberRelations(db);
  const lookup=db.prepare(`SELECT p.*,coalesce(m.published,0) AS published FROM account_profiles p
    LEFT JOIN member_publications m ON m.member=p.id WHERE p.handle=? COLLATE NOCASE
    AND NOT EXISTS(SELECT 1 FROM account_restrictions r WHERE r.account_id=p.id AND (r.until_at IS NULL OR r.until_at>?))`);
  const publishedMember = `EXISTS(SELECT 1 FROM member_publications m WHERE m.member=p.id AND m.published=1)
    AND NOT EXISTS(SELECT 1 FROM account_restrictions r WHERE r.account_id=p.id AND (r.until_at IS NULL OR r.until_at>@now))
    AND NOT EXISTS(SELECT 1 FROM member_blocks b WHERE (b.blocker=p.id AND b.blocked=@viewer) OR (b.blocked=p.id AND b.blocker=@viewer))`;
  function person(req) {
    return lookup.get(String(req.params.handle).trim().replace(/^@/,""),Date.now());
  }
  function publicHosting(member) {
    if (!snapshot) return [];
    const ids=db.prepare("SELECT event FROM host_event_roles WHERE member=? UNION SELECT event FROM pass_lists WHERE owner=?")
      .all(member,member).map(r=>r.event);
    if(!ids.length)return [];
    return snapshot.prepare(`SELECT id,title,date_start AS start,venue_name AS venue FROM events
      WHERE ${publicEvent} AND id IN (SELECT value FROM json_each(?)) ORDER BY date_start,id`).all(JSON.stringify(ids));
  }
  function info(row, viewer) {
    const self=row.id===viewer;
    if (!self && (!row.published || membersBlocked(db,row.id,viewer))) return null;
    const counts=db.prepare(`SELECT
      (SELECT count(*) FROM member_follows f JOIN account_profiles p ON p.id=f.follower WHERE f.followed=@member AND ${publishedMember}) AS followers,
      (SELECT count(*) FROM member_follows f JOIN account_profiles p ON p.id=f.followed WHERE f.follower=@member AND ${publishedMember}) AS following`)
      .get({member:row.id,viewer,now:Date.now()});
    const following=!!db.prepare("SELECT 1 FROM member_follows WHERE follower=? AND followed=?").get(viewer,row.id);
    return {...profileShape(row), self, published:!!row.published, isFollowing:following, counts, hostedEvents:row.published?publicHosting(row.id):[]};
  }
  function unavailable(res) {return res.status(404).json({error:"This member profile is unavailable."});}
  function requireAccount(req,res,next) {
    if (!req.account) return res.status(401).json({error:"Sign in to use this control."});
    next();
  }
  app.use("/api/members",(_req,res,next)=>{res.set("Cache-Control","private, no-store");res.vary("Cookie");next();});
  app.get("/api/members/me/visibility",requireAccount,(req,res)=>{
    res.json({published:!!db.prepare("SELECT published FROM member_publications WHERE member=?").get(req.account.id)?.published});
  });
  app.put("/api/members/me/visibility",requireAccount,(req,res)=>{
    if(typeof req.body?.published!=="boolean") return res.status(400).json({error:"Choose a visibility setting."});
    const member=req.account.id, published=req.body.published;
    db.transaction(()=>{
      db.prepare("INSERT INTO member_publications VALUES(?,?) ON CONFLICT(member) DO UPDATE SET published=excluded.published").run(member,Number(published));
      if(!published)db.prepare("DELETE FROM member_follows WHERE followed=?").run(member);
    }).immediate();
    res.json({published});
  });
  app.get("/api/members/me/people/:tab",requireAccount,(req,res)=>{
    const viewer=req.account.id;
    if(req.params.tab==="blocked")return res.json(db.prepare(`SELECT p.handle,p.display_name AS displayName FROM member_blocks b
      JOIN account_profiles p ON p.id=b.blocked WHERE b.blocker=? AND NOT EXISTS(SELECT 1 FROM private_block_sources s WHERE s.blocker=b.blocker AND s.blocked=b.blocked) ORDER BY p.handle`).all(viewer));
    const own=req.params.tab==="following"?"follower":req.params.tab==="followers"?"followed":null;
    if (!own) return res.status(400).json({error:"Choose Following or Followers."});
    const other=own==="follower"?"followed":"follower";
    res.json(db.prepare(`SELECT p.handle,p.display_name AS displayName FROM member_follows f
      JOIN account_profiles p ON p.id=f.${other} WHERE f.${own}=@viewer AND ${publishedMember} ORDER BY p.handle`)
      .all({viewer,now:Date.now()}));
  });
  app.get("/api/members/:handle",(req,res)=>{
    const row=person(req),result=row&&info(row,req.account?.id??null);
    if (!result) return unavailable(res);
    res.json(result);
  });
  app.put("/api/members/:handle/follow",requireAccount,(req,res)=>{
    const row=person(req),user=req.account.id;
    if (!row?.published || membersBlocked(db,user,row.id))return unavailable(res);
    if(row.id===user || typeof req.body?.follow!=="boolean")return res.status(400).json({error:"Choose another member to follow."});
    if(req.body.follow)db.prepare("INSERT OR IGNORE INTO member_follows VALUES(?,?)").run(user,row.id);
    else db.prepare("DELETE FROM member_follows WHERE follower=? AND followed=?").run(user,row.id);
    res.json(info(row,user));
  });
  app.put("/api/members/:handle/block",requireAccount,(req,res)=>{
    const row=person(req),viewer=req.account.id,block=req.body?.block;
    if(typeof block!=="boolean" || row?.id===viewer)return res.status(400).json({error:"Choose another member."});
    if(!row || (block && !row.published))return unavailable(res);
    db.transaction(()=>{
      if(block){
        db.prepare("INSERT OR IGNORE INTO member_blocks VALUES(?,?)").run(viewer,row.id);
        db.prepare("DELETE FROM member_follows WHERE (follower=? AND followed=?) OR (follower=? AND followed=?)").run(viewer,row.id,row.id,viewer);
      }else db.prepare("DELETE FROM member_blocks WHERE blocker=? AND blocked=?").run(viewer,row.id);
    }).immediate();
    res.json({blocked:block});
  });
}
