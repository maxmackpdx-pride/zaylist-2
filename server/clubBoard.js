export function createClubBoard(db,{route,fail,requestKey,record}) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS club_posts(id INTEGER PRIMARY KEY, club TEXT NOT NULL, author INTEGER NOT NULL, parent INTEGER,
      title TEXT NOT NULL, body TEXT NOT NULL, request_key TEXT NOT NULL, removed INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE(author,request_key));
    CREATE INDEX IF NOT EXISTS club_board_order ON club_posts(club,parent,id);
    CREATE TABLE IF NOT EXISTS club_votes(post INTEGER NOT NULL, member INTEGER NOT NULL, value INTEGER NOT NULL, PRIMARY KEY(post,member));
    CREATE TABLE IF NOT EXISTS club_post_reports(id INTEGER PRIMARY KEY,post INTEGER NOT NULL,actor INTEGER NOT NULL,reason TEXT NOT NULL,
      resolved INTEGER NOT NULL DEFAULT 0,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE(post,actor));
  `);
  const byId=db.prepare(`SELECT p.* FROM club_posts p WHERE p.id=? AND p.club=? AND p.removed=0
    AND (p.parent IS NULL OR EXISTS(SELECT 1 FROM club_posts root WHERE root.id=p.parent AND root.removed=0))`);
  function checkMember(ctx) {
    if (!ctx.active) fail(403,"Join the club to open its board.");
  }
  function postFor(ctx,id) {
    const post=byId.get(Number(id),String(ctx.id));
    if (!post) fail(404,"This post is unavailable.");
    return post;
  }
  const page=db.prepare(`SELECT p.id,p.title,p.body,p.parent,p.created_at AS createdAt,m.display_name AS name,
    p.author=@actor AS mine,coalesce((SELECT sum(value) FROM club_votes WHERE post=p.id),0) AS score,
    coalesce((SELECT value FROM club_votes WHERE post=p.id AND member=@actor),0) AS vote,
    (SELECT count(*) FROM club_posts r WHERE r.parent=p.id AND r.removed=0) AS replies
    FROM club_posts p LEFT JOIN account_profiles m ON m.id=p.author WHERE p.club=@club AND p.parent IS @parent
    AND p.removed=0 AND p.id<@before ORDER BY p.id DESC LIMIT 31`);
  function view(ctx,query) {
    if (!ctx.active && !ctx.manage) fail(403,"Join the club to open its board.");
    const parent=query.parent==null ? null : postFor(ctx,query.parent).id;
    const before=Number(query.before || Number.MAX_SAFE_INTEGER);
    if (!Number.isSafeInteger(before) || before<1) fail(400,"Invalid page.");
    const posts=page.all({actor:ctx.actor,club:String(ctx.id),parent,before});
    const result={posts:posts.slice(0,30),more:posts.length>30};
    if (ctx.manage) result.reports=db.prepare(`SELECT r.id,r.reason,p.id AS postId,p.title,p.body
      FROM club_post_reports r JOIN club_posts p ON p.id=r.post LEFT JOIN club_posts root ON root.id=p.parent
      WHERE p.club=? AND p.removed=0 AND r.resolved=0 AND coalesce(root.removed,0)=0 ORDER BY r.id LIMIT 50`).all(String(ctx.id));
    return result;
  }
  const ok=()=>({ok:true});
  route("get","/board",null,view);
  route("post","/board",(ctx,{parent,title="",body="",requestId})=>{
    checkMember(ctx);
    if (!requestKey(requestId) || typeof title!=="string" || typeof body!=="string" ||
      (!title.trim() && !body.trim()) || title.trim().length>160 || body.trim().length>2000) fail(400,"Enter a title or post of up to 2,000 characters.");
    const root=parent==null ? null : postFor(ctx,parent);
    if (root && (root.parent!=null || title.trim() || !body.trim())) fail(400,"Reply to the original post with a message.");
    const club=String(ctx.id);
    const prior=db.prepare("SELECT * FROM club_posts WHERE author=? AND request_key=?").get(ctx.actor,requestId);
    if (prior) {
      if (prior.club!==club || prior.parent!==(root?.id??null) || prior.title!==title.trim() || prior.body!==body.trim()) fail(409,"Create a new post for this content.");
      return;
    }
    if (db.prepare("SELECT count(*) n FROM club_posts WHERE club=? AND author=? AND created_at>=datetime('now','-1 hour')").get(club,ctx.actor).n>=12) fail(429,"The club posting limit is 12 posts or replies per hour.");
    db.prepare("INSERT INTO club_posts(club,author,parent,title,body,request_key) VALUES(?,?,?,?,?,?)").run(club,ctx.actor,root?.id??null,title.trim(),body.trim(),requestId);
  },ok);
  route("put","/board/:post/vote",(ctx,{value},params)=>{
    checkMember(ctx);
    const post=postFor(ctx,params.post);
    if (![-1,0,1].includes(value)) fail(400,"Choose up, down or clear.");
    if (value===0) db.prepare("DELETE FROM club_votes WHERE post=? AND member=?").run(post.id,ctx.actor);
    else db.prepare("INSERT INTO club_votes VALUES(?,?,?) ON CONFLICT(post,member) DO UPDATE SET value=excluded.value").run(post.id,ctx.actor,value);
  },ok);
  route("put","/board/:post/edit",(ctx,{title="",body=""},params)=>{
    checkMember(ctx);
    const post=postFor(ctx,params.post);
    if (post.author!==ctx.actor) fail(403,"Only the author can edit a post.");
    if (typeof title!=="string" || typeof body!=="string" || title.trim().length>160 || body.trim().length>2000 ||
      (!title.trim() && !body.trim()) || (post.parent!=null && title.trim())) fail(400,"Enter a post or reply within the limit.");
    db.prepare("UPDATE club_posts SET title=?, body=? WHERE id=?").run(title.trim(),body.trim(),post.id);
  },ok);
  function remove(ctx,post) {
    db.prepare("UPDATE club_posts SET removed=1 WHERE id=?").run(post.id);
    record.run(ctx.id,ctx.actor,"post_removed",post.author,String(post.id));
  }
  route("delete","/board/:post",(ctx,_input,params)=>{
    const post=postFor(ctx,params.post);
    if (!ctx.manage && (!ctx.active || post.author!==ctx.actor)) fail(403,"Author or moderator access required.");
    remove(ctx,post);
  },ok);
  route("post","/board/:post/report",(ctx,{reason},params)=>{
    checkMember(ctx);
    const post=postFor(ctx,params.post);
    if (typeof reason!=="string" || reason.trim().length<5 || reason.trim().length>500) fail(400,"Tell moderators what happened in 5–500 characters.");
    if (db.prepare("SELECT 1 FROM club_post_reports WHERE post=? AND actor=?").get(post.id,ctx.actor)) return;
    if (db.prepare("SELECT count(*) n FROM club_post_reports r JOIN club_posts p ON p.id=r.post WHERE p.club=? AND r.actor=? AND r.created_at>=datetime('now','-1 hour')").get(String(ctx.id),ctx.actor).n>=8) fail(429,"The club report limit is eight per hour.");
    db.prepare("INSERT INTO club_post_reports(post,actor,reason) VALUES (?,?,?)").run(post.id,ctx.actor,reason.trim());
  },ok);
  route("put","/board-reports/:report",(ctx,{decision},params)=>{
    if (!ctx.manage) fail(403,"Moderator access required.");
    if (!["keep","remove"].includes(decision)) fail(400,"Choose keep or remove.");
    const report=db.prepare("SELECT r.id,r.post,r.resolved FROM club_post_reports r JOIN club_posts p ON p.id=r.post WHERE p.club=? AND r.id=?").get(String(ctx.id),Number(params.report));
    if (!report) fail(404,"Report unavailable.");
    if (report.resolved) return;
    if (decision==="remove") remove(ctx,postFor(ctx,report.post));
    db.prepare("UPDATE club_post_reports SET resolved=1 WHERE id=?").run(report.id);
  },ok);
}
