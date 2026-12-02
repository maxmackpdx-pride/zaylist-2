import assert from "node:assert/strict";
import test from "node:test";
import express from "express";
import Database from "better-sqlite3";
import {installAuth} from "../server/auth.js";
import {mountInbox} from "../server/inbox.js";
import {installEventCatalogue,mountEventSubmissions} from "../server/eventSubmissions.js";
import {openSnapshot,publicEvent} from "../server/snapshot.js";

test("event intake reviews a public listing, scopes host and lineup actions, and preserves catalogue identity",async t=>{
  const db=new Database(":memory:"),{db:snap}=openSnapshot("server");
  const app=express();app.use(express.json());installAuth(app,db);installEventCatalogue(db,snap);mountInbox(app,db);
  db.exec("CREATE TABLE pass_lists(event INTEGER PRIMARY KEY,owner INTEGER);CREATE TABLE pass_team(event INTEGER,member INTEGER,role TEXT)");
  mountEventSubmissions(app,db,snap);
  const server=await new Promise(resolve=>{const s=app.listen(0,"127.0.0.1",()=>resolve(s));});
  t.after(async()=>{await new Promise(r=>server.close(r));db.close();snap.close();});
  const base="http://127.0.0.1:"+server.address().port;
  async function call(path,cookie="",body,expected=200){
    const r=await fetch(base+path,{method:body?"POST":"GET",headers:{Cookie:cookie,"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined});
    assert.equal(r.status,expected,path);
    return r;
  }
  async function member(handle){const response=await call("/api/auth/register","",{email:handle+"@example.test",handle,password:"Local-only passphrase"},201);return response.headers.getSetCookie()[0].split(";")[0];}
  const host=await member("eventhost"), talent=await member("performer"), reviewer=await member("reviewer");
  db.prepare("UPDATE accounts SET role='owner' WHERE id=3").run();
  const ticket={kind:"submit",requestId:crypto.randomUUID(),title:"Rose City Social",description:"An evening with the local community.",venue_name:"Public hall",date_start:"2027-04-10T19:00"};
  const intake="/api/event-intake",q=await (await call(intake,host,ticket,201)).json();
  assert.equal((await (await call(intake,host,ticket)).json()).id,q.id);
  assert.equal(snap.prepare("SELECT 1 FROM events WHERE title=?").get(ticket.title),undefined);
  await call(intake+"/"+q.id+"/review",talent,{outcome:"approve"},404);
  const decision=await (await call(intake+"/"+q.id+"/review",reviewer,{outcome:"approve"})).json();
  const event=decision.event;
  assert.equal(snap.prepare("SELECT title FROM events WHERE id=? AND "+publicEvent).get(event).title,ticket.title);
  assert.equal(snap.prepare("SELECT title FROM main.events WHERE id=?").get(event),undefined);
  assert.ok((await (await call(intake+"?event="+event,host)).json()).actions.includes("edit"));
  assert.deepEqual((await (await call(intake+"?event="+event,talent)).json()).actions,["join"]);
  const request=await (await call(intake,talent,{kind:"join",event,role:"DJ",requestId:crypto.randomUUID()},201)).json();
  await call(intake+"/"+request.id+"/review",host,{outcome:"approve"});
  assert.deepEqual((await (await call(intake+"?event="+event)).json()).lineup,[{handle:"performer",role:"DJ"}]);
  const edit=await (await call(intake,host,{...ticket,kind:"edit",event,title:"Rose City Late",requestId:crypto.randomUUID()},201)).json();
  await call(intake+"/"+edit.id+"/review",reviewer,{outcome:"approve"});
  assert.equal(snap.prepare("SELECT id FROM events WHERE title=?").get("Rose City Late").id,event);
  assert.equal(snap.pragma("query_only",{simple:true}),1);
});
