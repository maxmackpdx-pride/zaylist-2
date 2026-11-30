import { randomUUID } from "node:crypto";
import { createClubBoard } from "./clubBoard.js";
import { addNotice } from "./inbox.js";
import { membersBlocked } from "./members.js";

const policies = new Set(["open", "request", "invite"]);
const base = "/api/community/clubs/:id";
const requestKey = value => typeof value==="string" && /^[a-z0-9-]{16,64}$/i.test(value);

export function mountClubs(app, db, directory) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS club_roster (
      club_id INTEGER NOT NULL, account_id INTEGER NOT NULL, title TEXT NOT NULL DEFAULT '',
      PRIMARY KEY(club_id, account_id)
    );
    CREATE TABLE IF NOT EXISTS club_settings (club_id TEXT PRIMARY KEY, policy TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS native_clubs(id TEXT PRIMARY KEY,name TEXT NOT NULL UNIQUE COLLATE NOCASE,description TEXT NOT NULL,
      creator INTEGER NOT NULL,request_key TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE(creator,request_key));
    CREATE TABLE IF NOT EXISTS club_leads(club_id TEXT PRIMARY KEY,member INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS club_featured(club_id TEXT PRIMARY KEY);
    CREATE TABLE IF NOT EXISTS club_actions (id INTEGER PRIMARY KEY, club_id INTEGER NOT NULL, actor INTEGER NOT NULL,
      action TEXT NOT NULL, subject INTEGER, detail TEXT, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
    CREATE INDEX IF NOT EXISTS club_history ON club_actions(club_id,id DESC);
  `);
  // Native clubs have their own string identifiers. Preserve numeric directory club policies.
  if (db.prepare("PRAGMA table_info(club_settings)").all().find(c => c.name==="club_id").type==="INTEGER") {
    db.transaction(() => db.exec(`
      ALTER TABLE club_settings RENAME TO club_settings_numeric;
      CREATE TABLE club_settings (club_id TEXT PRIMARY KEY,policy TEXT NOT NULL);
      INSERT INTO club_settings SELECT CAST(club_id AS TEXT),policy FROM club_settings_numeric;
      DROP TABLE club_settings_numeric;
    `)).immediate();
  }
  const columns = db.prepare("PRAGMA table_info(club_roster)").all().map(row => row.name);
  if (!columns.includes("status")) db.exec("ALTER TABLE club_roster ADD COLUMN status TEXT NOT NULL DEFAULT 'active'");
  if (!columns.includes("moderator")) db.exec("ALTER TABLE club_roster ADD COLUMN moderator INTEGER NOT NULL DEFAULT 0");
  const membership = db.prepare("SELECT status,moderator,title FROM club_roster WHERE club_id=? AND account_id=?");
  const record = db.prepare("INSERT INTO club_actions(club_id,actor,action,subject,detail) VALUES(?,?,?,?,?)");
  const settings = db.prepare("SELECT policy FROM club_settings WHERE club_id=?");
  const setStatus = db.prepare(`INSERT INTO club_roster(club_id,account_id,status) VALUES (?,?,?)
    ON CONFLICT(club_id,account_id) DO UPDATE SET status=excluded.status, moderator=0, title=''`);
  const putPolicy = db.prepare("INSERT INTO club_settings(club_id,policy) VALUES (?,?) ON CONFLICT(club_id) DO UPDATE SET policy=excluded.policy");
  const setMod = db.prepare("UPDATE club_roster SET moderator=? WHERE club_id=? AND account_id=?");
  const setTitle = db.prepare("UPDATE club_roster SET title=? WHERE club_id=? AND account_id=?");
  const activeRoster = db.prepare(`SELECT r.account_id AS memberId,p.display_name AS name,r.title,r.moderator
    FROM club_roster r JOIN account_profiles p ON p.id=r.account_id WHERE r.club_id=? AND r.status='active' ORDER BY name,r.account_id`);
  const reviewRoster = db.prepare(`SELECT r.account_id AS memberId,p.display_name AS name,r.status
    FROM club_roster r JOIN account_profiles p ON p.id=r.account_id WHERE r.club_id=? AND r.status IN ('pending','invited','removed','rejected') ORDER BY name,r.account_id`);
  const history = db.prepare(`SELECT a.id,a.action,a.detail,a.created_at AS at,p.display_name AS actorName,t.display_name AS memberName
    FROM club_actions a LEFT JOIN account_profiles p ON p.id=a.actor LEFT JOIN account_profiles t ON t.id=a.subject
    WHERE a.club_id=? ORDER BY a.id DESC LIMIT 30`);
  function fail(status, message) { throw Object.assign(new Error(message), { clubStatus: status }); }
  const nativeById=db.prepare("SELECT id,name,description FROM native_clubs WHERE id=?");
  function findClub(id) {
    if (String(id).startsWith("club-")) return nativeById.get(String(id));
    return Number.isSafeInteger(Number(id)) && String(Number(id))===String(id) ? directory.find(Number(id)) : null;
  }
  function lead(id) {
    return db.prepare("SELECT member FROM club_leads WHERE club_id=?").get(String(id))?.member ??
      (String(id).startsWith("club-") ? null : directory.steward(Number(id)));
  }
  const featured = db.prepare("SELECT 1 FROM club_featured WHERE club_id=?");
  app.get("/api/club-directory", (_req,res) => {
    res.set("Cache-Control","no-store").json({
      clubs: db.prepare("SELECT id,name,description FROM native_clubs ORDER BY name COLLATE NOCASE").all(),
      featured: db.prepare("SELECT club_id FROM club_featured ORDER BY club_id").all().map(row=>row.club_id).filter(id=>!!findClub(id))
    });
  });
  app.post("/api/community/clubs", (req,res,next) => {
    try {
      const id = db.transaction(() => {
        const actor=req.account.id, {name,description,policy="open",requestId}=req.body || {};
        if (!requestKey(requestId) || typeof name!=="string" || name.trim().length<3 || name.trim().length>100 ||
          typeof description!=="string" || description.trim().length<10 || description.trim().length>1200 || !policies.has(policy)) {
          fail(400,"Enter a club name (3–100 characters), description (10–1,200 characters), and join policy.");
        }
        const prior=db.prepare("SELECT id,name,description FROM native_clubs WHERE creator=? AND request_key=?").get(actor,requestId);
        if (prior) {
          if (prior.name!==name.trim() || prior.description!==description.trim()) fail(409,"The submitted club changed. Start a new request.");
          return prior.id;
        }
        if (db.prepare("SELECT count(*) n FROM native_clubs WHERE creator=? AND created_at>=datetime('now','-1 day')").get(actor).n>=3) fail(429,"You can create up to three clubs in 24 hours.");
        if (db.prepare("SELECT 1 FROM native_clubs WHERE name=? COLLATE NOCASE").get(name.trim()) || directory.nameExists?.(name.trim())) fail(409,"A club already uses that name.");
        const id="club-"+randomUUID();
        db.prepare("INSERT INTO native_clubs(id,name,description,creator,request_key) VALUES(?,?,?,?,?)").run(id,name.trim(),description.trim(),actor,requestId);
        db.prepare("INSERT INTO club_leads VALUES(?,?)").run(id,actor);
        putPolicy.run(id,policy);
        setStatus.run(id,actor,"active");
        record.run(id,actor,"created",null,null);
        return id;
      }).immediate();
      res.status(201).json({id});
    } catch(error) {
      if (!error.clubStatus) return next(error);
      res.status(error.clubStatus).json({error:error.message});
    }
  });
  function project(ctx) {
    const {id,actor,owner} = ctx;
    const row = membership.get(id,actor);
    const status = row?.status || null;
    const manage = owner || (status === "active" && !!row.moderator);
    const result = {status, member: status === "active", manage, owner, policy: settings.get(String(id))?.policy || "open", roster:[]};
    result.canClaim=!ctx.steward && !String(id).startsWith("club-");
    result.canTransfer=ctx.steward===actor;
    result.canFeature=ctx.editor;
    result.featured=!!featured.get(String(id));
    if (manage || result.member) {
      result.roster = activeRoster.all(id).map(({memberId, moderator, ...profile}) =>
        manage ? {...profile, memberId, moderator:!!moderator, protected:memberId===actor || memberId===ctx.steward} : profile);
    }
    if (manage) {
      result.review = reviewRoster.all(id);
      result.history = history.all(id);
    }
    return result;
  }
  function route(method, path, change, view=project) {
    app[method](base + path, (req,res,next) => {
      try {
        function handle() {
          const club = findClub(req.params.id);
          if (!club) fail(404, "Club unavailable.");
          const actor = req.account.id;
          const id = club.id;
          const steward = lead(id);
          const owner = req.account.role === "owner" || steward === actor;
          const row = membership.get(id,actor);
          const manage = owner || (row?.status === "active" && !!row.moderator);
          const context = {id,actor,steward,owner,club,manage,active:row?.status==="active",editor:req.account.role==="owner"};
          if (change) change(context,req.body || {},req.params);
          return view(context,req.query);
        }
        const transaction = db.transaction(handle);
        res.json(change ? transaction.immediate() : transaction.deferred());
      } catch(error) {
        if (!error.clubStatus) return next(error);
        res.status(error.clubStatus).json({error:error.message});
      }
    });
  }
  function requireManager(ctx) {
    if (!ctx.manage) fail(403,"Club moderator access required.");
  }
  function changeStatus(ctx, memberId, status) {
    setStatus.run(ctx.id,memberId,status);
    record.run(ctx.id,ctx.actor,status,memberId,null);
  }
  createClubBoard(db,{route,fail,requestKey,record});
  route("get","");
  route("put","/featured",(ctx,{value})=>{
    if (!ctx.editor) fail(403,"Site owner access required.");
    if (typeof value!=="boolean") fail(400,"Choose whether to feature this club.");
    const exists=!!featured.get(String(ctx.id));
    if (value===exists) return;
    if (value) db.prepare("INSERT INTO club_featured VALUES(?)").run(String(ctx.id));
    else db.prepare("DELETE FROM club_featured WHERE club_id=?").run(String(ctx.id));
    record.run(ctx.id,ctx.actor,value?"featured":"unfeatured",null,null);
  });
  route("put","/transfer",(ctx,{memberId})=>{
    if (ctx.actor!==ctx.steward) fail(403,"Only the current club owner can transfer ownership.");
    if (!Number.isSafeInteger(memberId) || memberId===ctx.actor || membership.get(ctx.id,memberId)?.status!=="active")
      fail(409,"Choose another active member.");
    if (membership.get(ctx.id,ctx.actor)?.status!=="active") setStatus.run(ctx.id,ctx.actor,"active");
    setMod.run(1,ctx.id,ctx.actor);
    setMod.run(0,ctx.id,memberId);
    db.prepare("INSERT INTO club_leads VALUES(?,?) ON CONFLICT(club_id) DO UPDATE SET member=excluded.member").run(String(ctx.id),memberId);
    record.run(ctx.id,ctx.actor,"transfer",memberId,null);
    addNotice(db,memberId,"club",ctx.id,"You now manage this club",ctx.club.name);
    ctx.steward=memberId;
    ctx.owner=ctx.editor;
  });
  route("put","/membership",(ctx,{joined})=>{
    if (typeof joined!=="boolean") fail(400,"Choose join or leave.");
    const current=membership.get(ctx.id,ctx.actor)?.status;
    if (!joined) {
      if (ctx.steward===ctx.actor && current==="active") fail(409,"Transfer ownership before leaving the club.");
      if (["active","pending","invited"].includes(current)) changeStatus(ctx,ctx.actor,"left");
      return;
    }
    if (current==="active" || current==="pending") return;
    if (current==="removed" || current==="rejected") fail(403,"Ask a club moderator to restore access.");
    const policy=settings.get(String(ctx.id))?.policy || "open";
    if (policy==="invite" && current!=="invited") fail(409,"This club is invite only.");
    changeStatus(ctx,ctx.actor,policy==="request" && current!=="invited" ? "pending" : "active");
  });
  route("put","/policy",(ctx,{policy})=>{
    requireManager(ctx);
    if (!policies.has(policy)) fail(400,"Choose open, request or invite.");
    if ((settings.get(String(ctx.id))?.policy || "open") === policy) return;
    putPolicy.run(String(ctx.id),policy);
    record.run(ctx.id,ctx.actor,"policy",null,policy);
  });
  route("put","/invite",(ctx,{handle})=>{
    requireManager(ctx);
    const normalized=String(handle || "").trim().replace(/^@/,"");
    if (!/^[a-z0-9_]{3,32}$/i.test(normalized)) fail(400,"Enter the member’s handle.");
    const target=db.prepare("SELECT id FROM account_profiles WHERE handle=? COLLATE NOCASE").get(normalized)?.id;
    if (!target || target===ctx.actor || membersBlocked(db,ctx.actor,target)) fail(404,"This account is unavailable.");
    const current=membership.get(ctx.id,target)?.status;
    if (current==="active" || current==="invited") return;
    changeStatus(ctx,target,"invited");
    addNotice(db,target,"club",ctx.id,"Club invitation",ctx.club.name);
  });
  route("put","/review",(ctx,{memberId,action})=>{
    requireManager(ctx);
    if (!Number.isSafeInteger(memberId) || memberId===ctx.actor || memberId===ctx.steward) fail(403,"Choose another club member.");
    const target=membership.get(ctx.id,memberId);
    if (!target) fail(404,"This membership is unavailable.");
    if (target.moderator && !ctx.owner) fail(403,"Only the owner can manage moderators.");
    if (action==="promote" || action==="demote") {
      if (!ctx.owner) fail(403,"Only the owner can manage moderators.");
      if (target.status!=="active") fail(409,"Only active members can moderate.");
      const moderator=Number(action==="promote");
      if (target.moderator===moderator) return;
      setMod.run(moderator,ctx.id,memberId);
      record.run(ctx.id,ctx.actor,action,memberId,null);
      return;
    }
    const transitions={
      approve:{from:["pending"],to:"active"}, reject:{from:["pending"],to:"rejected"},
      remove:{from:["active","invited"],to:"removed"}, restore:{from:["rejected","removed"],to:"invited"}
    };
    if (!Object.hasOwn(transitions,action)) fail(400,"Choose a membership decision.");
    const {from,to}=transitions[action];
    if (target.status===to) return;
    if (!from.includes(target.status)) fail(409,"This membership has changed.");
    changeStatus(ctx,memberId,to);
    if (to==="active" || to==="invited") addNotice(db,memberId,"club",ctx.id,to==="active"?"Club request approved":"Club invitation",ctx.club.name);
  });
  route("put","/title",(ctx,{memberId,title})=>{
    requireManager(ctx);
    if (!Number.isSafeInteger(memberId) || typeof title!=="string" || title.trim().length>60) fail(400,"Choose a current member and a title of up to 60 characters.");
    const member=membership.get(ctx.id,memberId);
    if (member?.status!=="active") fail(404,"This person is no longer a member.");
    if (member.title===title.trim()) return;
    setTitle.run(title.trim(),ctx.id,memberId);
    record.run(ctx.id,ctx.actor,"title",memberId,title.trim());
  });
  return (id, user) => !!findClub(id) && membership.get(id,user)?.status==="active";
}
