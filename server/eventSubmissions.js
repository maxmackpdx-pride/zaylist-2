import {requireAccount} from "./auth.js";
import {addNotice} from "./inbox.js";
import {publicEvent} from "./snapshot.js";
import {parsePacificDateTime} from "../src/shared/pacificTime.js";

const types=new Set(["submit","suggest","edit","claim","promoter","talent","join"]);
const hasEvent=new Set(["edit","claim","talent","join"]);
const bounded=(s,n)=>typeof s==="string" && s.trim().length<=n ? s.trim() : "";
const keyOK=s=>typeof s==="string" && /^[a-z0-9-]{16,64}$/i.test(s);
const ident=s=>'"'+s.replaceAll('"','""')+'"';

// Read-only overlay on the existing event relation. Every consumer (including passes,
// reminders, search and calendars) sees the same approved record and stable event ID.
export function installEventCatalogue(db,snap){
  db.exec(`CREATE TABLE IF NOT EXISTS host_event_catalogue(id INTEGER PRIMARY KEY,record TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS host_event_roles(event INTEGER PRIMARY KEY,member INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS host_event_lineup(event INTEGER NOT NULL,handle TEXT COLLATE NOCASE NOT NULL,role TEXT NOT NULL,PRIMARY KEY(event,handle));
    CREATE TABLE IF NOT EXISTS host_event_intake(id INTEGER PRIMARY KEY,actor INTEGER NOT NULL,kind TEXT NOT NULL,event INTEGER,payload TEXT NOT NULL,
      request TEXT NOT NULL,state TEXT NOT NULL DEFAULT 'pending',reviewer INTEGER,decision TEXT,event_result INTEGER,UNIQUE(actor,request));`);
  const fields=snap.prepare("PRAGMA main.table_info(events)").all().map(f=>f.name);
  // The source may have extra production-only columns. Preserve them on edits.
  const approved=db.prepare("SELECT id,record FROM host_event_catalogue");
  snap.table("approved_host_events",{columns:["id","record"],rows:function*(){
    for(const row of approved.all())yield [row.id,row.record];
  }});
  const locked=snap.pragma("query_only",{simple:true});
  if(locked)snap.pragma("query_only=OFF");
  try{
    const columns=fields.map(f=>f==="id"?"ed.id AS id":
      `CASE WHEN json_type(ed.record, '$.${f}') IS NULL THEN base.${ident(f)} ELSE json_extract(ed.record,'$.${f}') END AS ${ident(f)}`).join(",");
    snap.exec(`CREATE TEMP VIEW events AS WITH edits AS MATERIALIZED (SELECT * FROM approved_host_events)
      SELECT base.* FROM main.events base WHERE base.id NOT IN(SELECT id FROM edits)
      UNION ALL SELECT ${columns} FROM edits ed LEFT JOIN main.events base ON base.id=ed.id`);
  }finally{if(locked)snap.pragma("query_only=ON");}
}

export function mountEventSubmissions(app,db,snap){
  const getEvent=snap.prepare("SELECT * FROM events WHERE id=? AND "+publicEvent);
  const query=db.prepare("SELECT id,actor,kind,event,payload,state,decision,event_result AS eventResult FROM host_event_intake WHERE id=?");
  const role=(event,uid)=> db.prepare(`SELECT 'owner' AS role FROM host_event_roles WHERE event=? AND member=?
    UNION ALL SELECT 'owner' FROM pass_lists WHERE event=? AND owner=?
    UNION ALL SELECT role FROM pass_team WHERE event=? AND member=?`).get(event,uid,event,uid,event,uid)?.role;
  const owns=(event,uid)=>["owner","full","promoter"].includes(role(event,uid));
  const claimed=event=>!!db.prepare("SELECT 1 FROM host_event_roles WHERE event=? UNION ALL SELECT 1 FROM pass_lists WHERE event=?").get(event,event);
  const reviewer=(row,account)=>account.role==="owner" || (row.actor!==account.id && ["submit","suggest","edit"].includes(row.kind) && app.locals.canReview?.(account,"events")) || row.kind==="join" && owns(row.event,account.id);
  function permissions(account,event){
    if(!account)return [];
    if(!event)return ["submit","suggest",...(["guest","talent","staff"].includes(account.role)?["promoter"]:[])];
    const manage=owns(event,account.id) || account.role==="owner";
    return [...(manage?["edit","talent"]:[]),...(!claimed(event) && !manage?["claim"]:[]),...(!manage?["join"]:[])];
  }
  function clean(kind,input){
    if(["submit","suggest","edit"].includes(kind)){
      const title=bounded(input.title,150),description=bounded(input.description,2500),venue_name=bounded(input.venue_name,160);
      const date_start=bounded(input.date_start,32),date_end=bounded(input.date_end,32);
      const safeDate=s=>/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(s) && parsePacificDateTime(s)!=null;
      if(!title || !description || !venue_name || !safeDate(date_start) || date_end && (!safeDate(date_end)||parsePacificDateTime(date_end)<=parsePacificDateTime(date_start)))return null;
      const address=bounded(input.address,240),admission=bounded(input.admission,20);
      if(!["FREE","DOOR_FEE","TICKETED",""].includes(admission))return null;
      return {title,description,venue_name,address:address||null,date_start,date_end:date_end||null,admission:admission||null};
    }
    if(kind==="join" || kind==="talent"){
      const role=bounded(input.role,80),handle=kind==="talent"?bounded(input.handle,48).replace(/^@/,""):null;
      return role && (kind==="join" || handle) ? {role,handle}:null;
    }
    const reason=bounded(input.reason,1500),source=bounded(input.source,500);
    if(!reason || !source || !/^https?:\/\//i.test(source))return null;
    try{new URL(source);}catch{return null;}
    return {reason,source};
  }
  app.get("/api/event-intake",(req,res)=>{
    res.set("Cache-Control","no-store");
    const event=Number(req.query.event)||null,account=req.account;
    if(event && !getEvent.get(event))return res.status(404).json({error:"Event unavailable."});
    const lineup=event?db.prepare("SELECT handle,role FROM host_event_lineup WHERE event=? ORDER BY handle").all(event):[];
    if(!account)return res.json({actions:[],lineup,mine:[],queue:[]});
    const summaries=rows=>rows.map(row=>({...row,payload:JSON.parse(row.payload)}));
    const mine=summaries(db.prepare("SELECT id,kind,event,payload,state,decision,event_result AS eventResult FROM host_event_intake WHERE actor=? AND (event IS ? OR ? IS NULL) ORDER BY id DESC LIMIT 50").all(account.id,event,event));
    const queue=summaries(db.prepare("SELECT id,kind,event,payload,actor,state FROM host_event_intake WHERE state='pending' AND (event IS ? OR ? IS NULL) ORDER BY id").all(event,event).filter(row=>reviewer(row,account)));
    res.json({actions:permissions(account,event),lineup,mine,queue});
  });
  app.post("/api/event-intake",requireAccount,(req,res)=>{
    const {kind,requestId}=req.body,uid=req.account.id,event=hasEvent.has(kind)?Number(req.body.event):null;
    if(!types.has(kind)||!keyOK(requestId)||event!==null && (!Number.isSafeInteger(event)||!getEvent.get(event)))return res.status(400).json({error:"Check the event and submission."});
    const payload=clean(kind,req.body);
    if(!payload)return res.status(400).json({error:"Complete the required fields and check the dates or source URL."});
    const json=JSON.stringify(payload);
    const prior=db.prepare("SELECT * FROM host_event_intake WHERE actor=? AND request=?").get(uid,requestId);
    if(prior)return prior.kind===kind && prior.event===event && prior.payload===json?res.json({id:prior.id,state:prior.state}):res.status(409).json({error:"Submission has changed."});
    if(!permissions(req.account,event).includes(kind))return res.sendStatus(403);
    if(kind==="talent" && !db.prepare("SELECT 1 FROM account_profiles WHERE handle=? COLLATE NOCASE").get(payload.handle))return res.status(422).json({error:"Choose a current member’s handle."});
    const id=db.prepare("INSERT INTO host_event_intake(actor,kind,event,payload,request) VALUES(?,?,?,?,?)").run(uid,kind,event,json,requestId).lastInsertRowid;
    res.status(201).json({id,state:"pending"});
  });
  app.post("/api/event-intake/:id/review",requireAccount,(req,res)=>{
    const outcome=req.body.outcome,note=bounded(req.body.note,300),id=Number(req.params.id);
    if(!["approve","decline"].includes(outcome))return res.sendStatus(400);
    const result=db.transaction(()=>{
      const row=query.get(id);
      if(!row||!reviewer(row,req.account))return {code:404,error:"Request unavailable."};
      const state=outcome==="approve"?"approved":"declined";
      if(row.state!=="pending")return row.state===state?{id,state,event:row.eventResult}:{code:409,error:"Already reviewed."};
      let event=row.event;
      if(event && !getEvent.get(event))return {code:404,error:"Event unavailable."};
      if(outcome==="approve"){
        const value=JSON.parse(row.payload);
        if(row.kind==="submit" || row.kind==="suggest" || row.kind==="edit"){
          if(row.kind==="edit"){
            const actor=db.prepare("SELECT role FROM accounts WHERE id=?").get(row.actor);
            if(!actor || actor.role!=="owner" && !owns(event,row.actor))return {code:409,error:"The submitter no longer manages this event."};
          }else event=Math.max(1000000000,snap.prepare("SELECT max(id) n FROM events").get().n||0)+1;
          const prior=db.prepare("SELECT record FROM host_event_catalogue WHERE id=?").get(event);
          const data={...(prior?JSON.parse(prior.record):{}),...value,status:"LIVE",is_public:1,is_private:0};
          db.prepare("INSERT INTO host_event_catalogue VALUES(?,?) ON CONFLICT(id) DO UPDATE SET record=excluded.record").run(event,JSON.stringify(data));
          if(row.kind==="submit")db.prepare("INSERT OR IGNORE INTO host_event_roles VALUES(?,?)").run(event,row.actor);
        } else if(row.kind==="claim"){
          if(claimed(event))return {code:409,error:"This event already has a host."};
          db.prepare("INSERT INTO host_event_roles VALUES(?,?)").run(event,row.actor);
        } else if(row.kind==="promoter"){
          db.prepare("UPDATE accounts SET role='promoter' WHERE id=? AND role IN ('guest','talent','staff')").run(row.actor);
        } else {
          const handle=value.handle || db.prepare("SELECT handle FROM account_profiles WHERE id=?").get(row.actor)?.handle;
          if(!handle)return {code:409,error:"Member unavailable."};
          db.prepare("INSERT INTO host_event_lineup VALUES(?,?,?) ON CONFLICT(event,handle) DO UPDATE SET role=excluded.role").run(event,handle,value.role);
        }
      }
      db.prepare("UPDATE host_event_intake SET state=?,reviewer=?,decision=?,event_result=? WHERE id=?").run(state,req.account.id,note,event,id);
      if(event)addNotice(db,row.actor,"event",event,"Event submission "+state,note || JSON.parse(row.payload).title || row.kind);
      return {id,state,event};
    }).immediate();
    res.status(result.code||200).json(result);
  });
}
