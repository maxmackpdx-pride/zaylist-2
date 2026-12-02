import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import test from "node:test";
import Database from "better-sqlite3";
import express from "express";
import { mountInbox } from "../server/inbox.js";
import { mountPasses } from "../server/passes.js";

const HOST = 1, ISSUER = 2, HOLDER = 3, OTHER_ALLOCATOR = 4, SECOND_HOLDER = 5;
const team = "/team/11";

async function setup(t, { legacy = false } = {}) {
  const db = new Database(":memory:");
  const snapshot = new Database(":memory:");
  const members = ["", "host", "issuer", "holder", "other", "second"];
  db.exec(`CREATE TABLE accounts(id INTEGER PRIMARY KEY);
    CREATE TABLE account_profiles(id INTEGER PRIMARY KEY,handle TEXT,display_name TEXT);
    CREATE TABLE rsvps(account_id INTEGER,event_id INTEGER);`);
  for (const [id,handle] of members.entries()) {
    if (!id) continue;
    db.prepare("INSERT INTO accounts VALUES(?)").run(id);
    db.prepare("INSERT INTO account_profiles VALUES(?,?,?)").run(id,handle,handle.toUpperCase());
  }
  snapshot.exec(`CREATE TABLE events(id INTEGER PRIMARY KEY,title TEXT,venue_name TEXT,date_start TEXT,date_end TEXT,
    ticket_url TEXT,admission TEXT,status TEXT,is_public INTEGER,is_private INTEGER);`);
  for (const id of [11,12]) snapshot.prepare("INSERT INTO events VALUES(?, 'Gig','Door','2099-01-01T19:00','2099-01-02T01:00',NULL,'DOOR_FEE','LIVE',1,0)").run(id);

  if (legacy) {
    // Tables as shipped before comp names. Simulate an entry-only, drink-first and unused pass.
    db.exec(`CREATE TABLE pass_spots(id INTEGER PRIMARY KEY,event INTEGER NOT NULL,member INTEGER NOT NULL,
        authority INTEGER NOT NULL,state TEXT NOT NULL,prior INTEGER,token TEXT UNIQUE,drink_total INTEGER DEFAULT 0,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP);
      CREATE TABLE pass_receipts(id INTEGER PRIMARY KEY,spot INTEGER,actor INTEGER,kind TEXT,request_id TEXT,at TEXT DEFAULT CURRENT_TIMESTAMP);
      INSERT INTO pass_spots(id,event,member,authority,state,token,drink_total) VALUES
        (60,11,3,2,'redeemed','old-entry',1), (61,11,5,2,'accepted','old-bar',2), (62,11,4,2,'accepted','old-unused',0);
      INSERT INTO pass_receipts(spot,actor,kind,request_id) VALUES(61,1,'drink','historical-drink-request');`);
  }

  const app = express();
  app.use(express.json());
  app.use((req,_res,next)=>{
    const id=Number(req.get("test-member"));
    req.account = members[id] ? {id,role:id===HOST?"owner":"guest",email:members[id]+"@example.invalid"} : null;
    next();
  });
  mountInbox(app,db);
  mountPasses(app,db,snapshot);
  const server=app.listen(0,"127.0.0.1");
  await once(server,"listening");
  t.after(()=>{server.closeAllConnections();server.close();db.close();snapshot.close();});
  async function raw(member,path,body) {
    const response=await fetch("http://127.0.0.1:"+server.address().port+"/api/passes"+path,{
      method:body===undefined?"GET":"POST",headers:{"Content-Type":"application/json","test-member":String(member)},
      body:body===undefined?undefined:JSON.stringify(body)
    });
    return {status:response.status,body:await response.json()};
  }
  async function api(member,path,body,expected=200) {
    const result=await raw(member,path,body);
    assert.ok([expected].flat().includes(result.status),path+" "+result.status+" "+JSON.stringify(result.body));
    return result.body;
  }
  for (const event of [11,12]) {
    await api(HOST,"/configure",{event,capacity:10});
    for (const handle of ["issuer","other"]) await api(HOST,"/team/"+event+"/roster",{handle,role:"staff",allowance:4,drinks:true});
  }
  const entry=async (viewer,id)=>(await api(viewer,team)).entries.find(row=>row.id===id);
  const wallet=async (viewer,id)=>(await api(viewer,"")).spots.find(row=>row.id===id);
  const rename=(id,name,viewer=ISSUER,expected=200)=>api(viewer,team+"/entry",{action:"rename",spot:id,name},expected);
  const scan=(token,action,expected=200)=>api(HOST,team+"/scan",{token,action,requestId:randomUUID()},expected);
  async function issue(to=HOLDER,drinks=1,issuer=ISSUER) {
    const {id}=await api(issuer,team+"/invite",{handle:members[to],drinks});
    return id;
  }
  async function accept(to,id) {
    await api(to,"/spot/"+id,{action:"accept"});
    return (await wallet(to,id)).token;
  }
  return {api,raw,entry,wallet,rename,scan,issue,accept,db,snapshot};
}

test("only the allocator can rename an unscanned comp, with no change to the recipient, code or drink allowance",async t=>{
  const {api,entry,wallet,rename,scan,issue,accept}=await setup(t);
  const spot=await issue();
  assert.equal((await entry(ISSUER,spot)).canRename,true);
  assert.equal(!!(await entry(HOST,spot)).canRename,false);
  for(const viewer of [HOST,OTHER_ALLOCATOR,HOLDER]) await rename(spot,"Someone else",viewer,[403,404]);
  await api(ISSUER,"/team/12/entry",{action:"rename",spot,name:"Wrong event"},[403,404]);
  for(const name of ["   ","x".repeat(500),null,{}]) await rename(spot,name,ISSUER,400);
  await rename(spot,"Guest of Jules");
  await rename(spot,"Guest of Jules");
  assert.equal((await entry(ISSUER,spot)).name,"Guest of Jules");
  assert.equal((await wallet(HOLDER,spot)).holder,"Guest of Jules");
  const token=await accept(HOLDER,spot);
  await scan("wrong-code","inspect",404);
  await scan(token,"invalid",400);
  await rename(spot,"Jules Park");
  const pass=await wallet(HOLDER,spot);
  assert.equal(pass.holder,"Jules Park");
  assert.equal(pass.token,token);
  assert.equal(pass.drinks,1);
  assert.equal(await wallet(OTHER_ALLOCATOR,spot),undefined);
  assert.equal((await api(ISSUER,team)).remaining,3);
  assert.equal((await api(HOST,team)).remaining,9);
  await api(HOST,team+"/roster",{handle:"issuer",role:"remove"});
  await rename(spot,"After revocation",ISSUER,[403,404]);
});

for(const action of ["inspect","admit","drink"]) {
  test("a successful "+action+" freezes the fallback guest name and prevents gifting or renaming",async t=>{
    const {api,db,entry,wallet,rename,scan,issue,accept}=await setup(t);
    const spot=await issue();
    const token=await accept(HOLDER,spot);
    assert.equal((await wallet(HOLDER,spot)).canGift,true);
    assert.equal((await scan(token,action)).name,undefined);
    db.prepare("UPDATE account_profiles SET display_name='New profile' WHERE id=?").run(HOLDER);
    assert.equal((await entry(ISSUER,spot)).name,"HOLDER");
    assert.equal((await entry(ISSUER,spot)).canRename,false);
    const pass=await wallet(HOLDER,spot);
    assert.equal(pass.holder,"HOLDER");assert.equal(pass.canGift,false);
    assert.equal((await scan(token,"inspect")).name,undefined);
    await rename(spot,"Late rename",ISSUER,409);
    await api(HOLDER,"/spot/"+spot,{action:"gift",handle:"second"},[403,409]);
    assert.equal(await wallet(SECOND_HOLDER,spot),undefined);
  });
}

test("failed drink redemption leaves the comp available to rename",async t=>{
  const {entry,rename,scan,issue,accept}=await setup(t);
  const spot=await issue(HOLDER,0);
  const token=await accept(HOLDER,spot);
  await scan(token,"drink",409);
  assert.equal((await entry(ISSUER,spot)).canRename,true);
  await rename(spot,"New name");
});

test("a pending contact invitation carries the allocator's comp name into its own claimed pass",async t=>{
  const {api,entry,wallet,rename,scan,accept}=await setup(t);
  const issued=await api(ISSUER,team+"/contact",{kind:"email",contact:"holder@example.invalid",delivery:"manual",requestId:randomUUID()});
  const contact=team+"/contact/"+issued.id;
  const visible=async viewer=>(await api(viewer,team)).invites.find(i=>i.id===issued.id);
  assert.equal((await visible(ISSUER)).canRename,true);
  assert.equal(!!(await visible(HOST)).canRename,false);
  await api(HOST,contact,{action:"rename",name:"Not my invitation"},[403,404]);
  await api(ISSUER,contact,{action:"rename",name:"   "},400);
  await api(ISSUER,contact,{action:"rename",name:"Pat Lee"});
  assert.equal((await visible(ISSUER)).name,"Pat Lee");
  await api(SECOND_HOLDER,"/claim",{claim:issued.claim},404);
  const {spot}=await api(HOLDER,"/claim",{claim:issued.claim});
  assert.equal((await api(HOLDER,"/claim",{claim:issued.claim})).spot,spot);
  assert.equal((await wallet(HOLDER,spot)).holder,"Pat Lee");
  assert.equal((await entry(ISSUER,spot)).canRename,true);
  await api(ISSUER,contact,{action:"rename",name:"Stale invite"},[404,409]);
  const token=await accept(HOLDER,spot);
  await rename(spot,"Pat Kim");
  assert.equal((await scan(token,"inspect")).name,undefined);
  await rename(spot,"Too late",ISSUER,409);
});

test("claiming a contact invitation cannot rename another allocator's existing spot",async t=>{
  const {api,entry,wallet,issue}=await setup(t);
  const {id,claim}=await api(ISSUER,team+"/contact",{kind:"email",contact:"holder@example.invalid",delivery:"manual",requestId:randomUUID()});
  await api(ISSUER,team+"/contact/"+id,{action:"rename",name:"Unused invitation name"});
  const existing=await issue(HOLDER,0,OTHER_ALLOCATOR);
  const result=await api(HOLDER,"/claim",{claim});
  assert.equal(result.spot,existing);
  assert.equal((await wallet(HOLDER,existing)).holder,"HOLDER");
  assert.equal((await entry(ISSUER,existing)).canRename,false);
  assert.equal((await entry(OTHER_ALLOCATOR,existing)).canRename,true);
});

test("simultaneous first scan and rename serialize to a single immutable result",async t=>{
  const {raw,wallet,entry,rename,issue,accept}=await setup(t);
  const spot=await issue();
  const token=await accept(HOLDER,spot);
  const [edited,inspected]=await Promise.all([
    raw(ISSUER,team+"/entry",{action:"rename",spot,name:"Last name"}),
    raw(HOST,team+"/scan",{action:"inspect",token}),
  ]);
  assert.ok([200,409].includes(edited.status));assert.equal(inspected.status,200);
  const expected=edited.status===200?"Last name":"HOLDER";
  assert.equal(inspected.body.name,undefined);
  assert.equal((await entry(ISSUER,spot)).name,expected);
  assert.equal((await wallet(HOLDER,spot)).holder,expected);
  assert.equal((await entry(ISSUER,spot)).canRename,false);
  await rename(spot,"Too late",ISSUER,409);
});

test("legacy redeemed records and prior drink receipts stay locked while unused accepted passes remain editable",async t=>{
  const {db,entry,wallet,rename}=await setup(t,{legacy:true});
  for (const [spot,holder] of [[60,HOLDER],[61,SECOND_HOLDER]]) {
    assert.equal((await entry(ISSUER,spot)).canRename,false);
    assert.equal((await wallet(holder,spot)).canGift,false);
    const old=(await wallet(holder,spot)).holder;
    db.prepare("UPDATE account_profiles SET display_name=? WHERE id=?").run("Changed "+holder,holder);
    assert.equal((await wallet(holder,spot)).holder,old);
    await rename(spot,"Too late",ISSUER,409);
  }
  assert.equal((await entry(ISSUER,62)).canRename,true);
  await rename(62,"Unscanned guest");
});
