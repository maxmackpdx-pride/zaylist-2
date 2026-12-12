import {randomUUID,createHash} from "node:crypto";
import {requireAccount} from "./auth.js";
import {addNotice} from "./inbox.js";

const scopes=["events","places","reports"];
const audiences=["Community","Promoters","Review team"];
const root="/api/sandbox/admin/work";
const digest=ids=>createHash("sha256").update(JSON.stringify(ids)).digest("hex");

export function mountWorkspace(app,db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS workspace_grants (
      member INTEGER REFERENCES accounts(id), scope TEXT NOT NULL, PRIMARY KEY(member,scope));
    CREATE TABLE IF NOT EXISTS workspace_history (
      id INTEGER PRIMARY KEY, actor INTEGER NOT NULL, action TEXT NOT NULL, created INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS workspace_broadcasts (
      id TEXT PRIMARY KEY, actor INTEGER NOT NULL, audience TEXT NOT NULL, body TEXT NOT NULL,
      audience_hash TEXT NOT NULL, recipients INTEGER NOT NULL, created INTEGER NOT NULL, sent INTEGER);
    CREATE TABLE IF NOT EXISTS workspace_promoters (member INTEGER PRIMARY KEY, previous TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS workspace_sponsors (
      id INTEGER PRIMARY KEY, sponsor TEXT NOT NULL, placement TEXT NOT NULL, active INTEGER DEFAULT 0);
  `);
  const canReview=app.locals.canReview=(account,scope)=>!!account && (account.role==="owner" ||
    !!db.prepare("SELECT 1 FROM workspace_grants WHERE member=? AND scope=?").get(account.id,scope));
  function log(req,action) {
    db.prepare("INSERT INTO workspace_history(actor,action,created) VALUES(?,?,?)").run(req.account.id,action,Date.now());
  }
  app.locals.hostedEvents=member=>db.prepare("SELECT event FROM host_event_roles WHERE member=?").pluck().all(member);
  app.get("/api/workspace",requireAccount,(req,res)=>{
    const account=req.account;
    const assigned=db.prepare("SELECT 1 FROM pass_team WHERE member=? UNION SELECT 1 FROM pass_lists WHERE owner=? UNION SELECT 1 FROM host_event_roles WHERE member=?").get(account.id,account.id,account.id);
    res.json({owner:account.role==="owner",scopes:scopes.filter(k=>canReview(account,k)),hosting:!!assigned || account.role==="promoter"});
  });
  // Also enforce this locally when the module is mounted by a standalone test.
  app.use(root,requireAccount,(req,res,next)=>req.account.role==="owner"?next():res.sendStatus(403));
  app.get(root+"/members",(req,res)=>{
    const q=String(req.query.q||"").trim().replace(/^@/,"").slice(0,80);
    const group=String(req.query.group||"Members");
    const offset=Math.max(0,parseInt(req.query.offset,10)||0);
    const rows=db.prepare(`SELECT a.id,p.handle,p.display_name name,a.role,
        (SELECT group_concat(scope) FROM workspace_grants g WHERE g.member=a.id) scopes,
        (SELECT count(*) FROM pass_team t WHERE t.member=a.id) assignments
      FROM accounts a JOIN account_profiles p ON a.id=p.id
      WHERE (instr(lower(p.handle),lower(?)) OR instr(lower(p.display_name),lower(?)))
      AND (?='Members' OR (?='Promoters' AND a.role='promoter') OR
         (?='Team' AND (a.role IN ('owner','staff','full') OR EXISTS(SELECT 1 FROM workspace_grants g WHERE g.member=a.id))))
      ORDER BY p.handle LIMIT 26 OFFSET ?`).all(q,q,group,group,group,offset);
    res.json({more:rows.length>25,rows:rows.slice(0,25).map(r=>({...r,scopes:r.scopes?.split(",")||[]}))});
  });
  app.post(root+"/access",(req,res)=>{
    const {member,scope,grant}=req.body||{};
    if(!Number.isSafeInteger(member)||typeof grant!=="boolean"||![...scopes,"promoter"].includes(scope))return res.sendStatus(400);
    const status=db.transaction(()=>{
      const person=db.prepare("SELECT a.role,p.handle FROM accounts a JOIN account_profiles p ON p.id=a.id WHERE a.id=?").get(member);
      if(!person||member===req.account.id||person.role==="owner")return 403;
      if(scope==="promoter") {
        if(!["guest","talent","staff","promoter"].includes(person.role))return 403;
        if((person.role==="promoter")===grant)return 409;
        if(grant)db.prepare("INSERT OR REPLACE INTO workspace_promoters VALUES(?,?)").run(member,person.role);
        const previous=db.prepare("SELECT previous FROM workspace_promoters WHERE member=?").get(member)?.previous;
        db.prepare("UPDATE accounts SET role=? WHERE id=?").run(grant?"promoter":previous||"guest",member);
        if(!grant)db.prepare("DELETE FROM workspace_promoters WHERE member=?").run(member);
      } else {
        const changed=db.prepare(grant?"INSERT OR IGNORE INTO workspace_grants VALUES(?,?)":"DELETE FROM workspace_grants WHERE member=? AND scope=?").run(member,scope).changes;
        if(!changed)return 409;
        if(scope==="reports"&&!grant)db.prepare("DELETE FROM review_claims WHERE member=?").run(member);
      }
      log(req,(grant?"Granted ":"Removed ")+scope+" · @"+person.handle);
      return 200;
    }).immediate();
    if(status!==200)return res.status(status).json({error:"Access unavailable or changed. Refresh the list."});
    res.json({ok:true});
  });
  app.get(root+"/history",(_req,res)=>res.json(db.prepare(`SELECT h.*,p.handle FROM workspace_history h
    LEFT JOIN account_profiles p ON h.actor=p.id ORDER BY h.id DESC LIMIT 100`).all()));
  app.get(root+"/sponsors",(_req,res)=>res.json(db.prepare("SELECT * FROM workspace_sponsors ORDER BY id DESC").all()));
  app.post(root+"/sponsors",(req,res)=>{
    const {id,active}=req.body||{};
    const clean=v=>typeof v==="string"?v.trim().slice(0,100):"";
    const sponsor=clean(req.body?.sponsor),placement=clean(req.body?.placement);
    const ok=db.transaction(()=>{
      if(id===undefined && sponsor && placement){
        db.prepare("INSERT INTO workspace_sponsors(sponsor,placement) VALUES(?,?)").run(sponsor,placement);
        log(req,"Sponsor draft · "+sponsor);
      }else if(Number.isSafeInteger(id)&&typeof active==="boolean"&&db.prepare("UPDATE workspace_sponsors SET active=? WHERE id=? AND active<>?").run(+active,id,+active).changes){
        log(req,(active?"Activated":"Paused")+" placement #"+id);
      }else return false;
      return true;
    }).immediate();
    res.status(ok?200:400).json({ok});
  });
  function recipients(audience,actor) {
    return db.prepare(`SELECT a.id FROM accounts a JOIN account_settings s ON s.id=a.id
      WHERE a.id<>? AND s.notify_events=1 AND NOT EXISTS(SELECT 1 FROM account_restrictions r
      WHERE r.account_id=a.id AND (r.until_at IS NULL OR r.until_at>?))
      AND (?='Community' OR (?='Promoters' AND a.role='promoter') OR
        (?='Review team' AND EXISTS(SELECT 1 FROM workspace_grants g WHERE g.member=a.id)))
      ORDER BY a.id`).pluck().all(actor,Date.now(),audience,audience,audience);
  }
  app.post(root+"/preview",(req,res)=>{
    const {audience,message}=req.body||{};
    if(!audiences.includes(audience)||typeof message!=="string"||!message.trim()||message.length>500)return res.sendStatus(400);
    const id=randomUUID(),actor=req.account.id,ids=recipients(audience,actor);
    db.prepare("DELETE FROM workspace_broadcasts WHERE sent IS NULL AND created<?").run(Date.now()-300000);
    db.prepare("INSERT INTO workspace_broadcasts VALUES(?,?,?,?,?,?,?,NULL)").run(id,actor,audience,message.trim(),digest(ids),ids.length,Date.now());
    res.json({id,audience,message:message.trim(),count:ids.length});
  });
  app.post(root+"/send",(req,res)=>{
    const actor=req.account.id,id=req.body?.id;
    if(typeof id!=="string")return res.sendStatus(400);
    const result=db.transaction(()=>{
      const row=db.prepare("SELECT * FROM workspace_broadcasts WHERE id=? AND actor=?").get(id,actor);
      if(!row)return {status:404,error:"Preview unavailable."};
      if(row.sent)return {count:row.recipients};
      const ids=recipients(row.audience,actor),now=Date.now();
      if(!ids.length||now-row.created>300000||digest(ids)!==row.audience_hash)
        return {status:409,error:"Audience changed or preview expired. Preview again."};
      if(db.prepare("SELECT 1 FROM workspace_broadcasts WHERE actor=? AND sent>?").get(actor,now-60000))
        return {status:429,error:"Wait a minute before sending another announcement."};
      for(const member of ids)addNotice(db,member,"announcement",id,"Zaylist update",row.body);
      db.prepare("UPDATE workspace_broadcasts SET sent=? WHERE id=?").run(now,id);
      log(req,"Inbox · "+row.audience+" · "+ids.length+" recipients");
      return {count:ids.length};
    }).immediate();
    res.status(result.status||200).json(result);
  });
}
