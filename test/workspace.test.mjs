import assert from "node:assert/strict";
import test from "node:test";
import express from "express";
import Database from "better-sqlite3";
import {installAuth} from "../server/auth.js";
import {mountInbox} from "../server/inbox.js";
import {mountPasses} from "../server/passes.js";
import {mountCommunity} from "../server/community.js";
import {mountPlaceClaims} from "../server/placeClaims.js";
import {installEventCatalogue,mountEventSubmissions} from "../server/eventSubmissions.js";
import {openSnapshot} from "../server/snapshot.js";
import {mountWorkspace} from "../server/workspace.js";

const root="/api/sandbox/admin/work";
async function setup(t){
  const db=new Database(":memory:"),{db:snap}=openSnapshot("server");
  const app=express();app.use(express.json());installAuth(app,db);installEventCatalogue(db,snap);mountInbox(app,db);
  db.exec(`CREATE TABLE rsvps(account_id INTEGER,event_id INTEGER);
    CREATE TABLE mizzed_posts(id INTEGER PRIMARY KEY,account_id INTEGER,sample INTEGER,expired INTEGER,created_at TEXT,body TEXT);
    CREATE TABLE mizzed_replies(id INTEGER PRIMARY KEY,post_id INTEGER,account_id INTEGER,body TEXT,created_at TEXT);
    CREATE TABLE waypoints(id INTEGER PRIMARY KEY,tip TEXT);
    CREATE TABLE board_posts(id INTEGER PRIMARY KEY,account_id INTEGER,body TEXT);`);
  mountPasses(app,db,snap);mountCommunity(app,db,{places:new Map(),snapshot:snap});
  mountPlaceClaims(app,db,snap);mountEventSubmissions(app,db,snap);mountWorkspace(app,db);
  const server=await new Promise(resolve=>{const s=app.listen(0,"127.0.0.1",()=>resolve(s));});
  t.after(async()=>{await new Promise(r=>server.close(r));db.close();snap.close();});
  const base="http://127.0.0.1:"+server.address().port;
  async function api(cookie,path,body,status=200){
    const r=await fetch(base+path,{method:body?"POST":"GET",headers:{Cookie:cookie,"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined});
    assert.equal(r.status,status,path);
    return r;
  }
  async function member(handle){
    const res=await api("","/api/auth/register",{email:handle+"@example.test",handle,password:"Local-only passphrase"},201);
    return res.headers.getSetCookie()[0].split(";")[0];
  }
  const owner=await member("lead"),staff=await member("reviewer"),guest=await member("host");
  db.exec("UPDATE accounts SET role='owner' WHERE id=1");
  const grant=(scope,yes=true)=>api(owner,root+"/access",{scope,member:2,grant:yes});
  return {api,db,owner,staff,guest,grant};
}
test("site owner controls permissions, separate from hosting and promoter roles",async t=>{
  const {api,db,owner,staff,guest,grant}=await setup(t);
  await api("","/api/workspace",null,401);
  await api(staff,root+"/members",null,403);
  await api(owner,root+"/access",{scope:"owner",member:2,grant:true},400);
  await api(owner,root+"/access",{scope:"events",member:1,grant:true},403);
  db.exec("UPDATE accounts SET role='talent' WHERE id=2");
  await grant("promoter");
  const list=await (await api(owner,root+"/members?group=Promoters")).json();
  assert.equal(list.rows[0].handle,"reviewer");assert.ok(!JSON.stringify(list).includes("@example.test"));
  await api(staff,"/api/passes/events",null,404);
  await grant("promoter",false);
  assert.equal(db.prepare("SELECT role FROM accounts WHERE id=2").get().role,"talent");
  await grant("events");
  await api(staff,"/api/place-actions/review",null,403);
  await api(staff,root+"/preview",{audience:"Community",message:"Test"},403);
  const ticket=()=>({kind:"submit",requestId:crypto.randomUUID(),title:"Rose City Social",description:"An evening with the local community.",venue_name:"Public hall",date_start:"2090-04-10T19:00"});
  const own=await (await api(staff,"/api/event-intake",ticket(),201)).json();
  await api(staff,"/api/event-intake/"+own.id+"/review",{outcome:"approve"},404);
  const other=await (await api(guest,"/api/event-intake",ticket(),201)).json();
  const review="/api/event-intake/"+other.id+"/review";
  await grant("events",false);
  await api(staff,review,{outcome:"approve"},404);
  await grant("events");
  const {event}=await (await api(staff,review,{outcome:"approve"})).json();
  const choices=await (await api(guest,"/api/passes/events")).json();
  assert.deepEqual(choices.map(x=>x.id),[event]);
  await api(staff,"/api/passes/configure",{event,capacity:12},404);
  await api(guest,"/api/passes/configure",{event,capacity:12,handle:"reviewer"},404);
  await api(guest,"/api/passes/configure",{event,capacity:12});
  await api(guest,root+"/history",null,403);
  await grant("places");await api(staff,"/api/place-actions/review");
  await grant("places",false);await api(staff,"/api/place-actions/review",null,403);
});
test("review claims, escalation and revocation apply to real queue requests",async t=>{
  const {api,db,owner,staff,grant}=await setup(t);
  const path="/api/community/moderation";
  db.exec(`INSERT INTO board_posts VALUES(11,3,'Demo post');
    INSERT INTO community_reports(kind,item_id,account_id,reason,created_at) VALUES('board',11,3,'Spam','now')`);
  await api(staff,path,null,403);await grant("reports");
  await api(staff,path+"/1",{outcome:"remove"},409);
  await api(staff,path+"/1",{outcome:"claim"});
  await api(staff,path+"/1",{outcome:"escalate"});
  assert.deepEqual(await (await api(staff,path)).json(),[]);
  assert.ok((await (await api(owner,path)).json())[0].escalated);
  await api(owner,path+"/1",{outcome:"release"});
  await api(staff,path+"/1",{outcome:"claim"});
  await grant("reports",false);
  await api(staff,path+"/1",{outcome:"remove"},403);
  await api(owner,path+"/1",{outcome:"dismiss"});
  assert.equal(db.prepare("SELECT count(*) FROM board_posts").pluck().get(),1);
});
test("broadcast preview is audience-bound, respects opt outs, rate limits and deduplicates sends",async t=>{
  const {api,db,owner,staff}=await setup(t);
  const preview=async()=> (await api(owner,root+"/preview",{audience:"Community",message:"Local test"})).json();
  const draft=await preview();assert.equal(draft.count,2);
  await api(staff,root+"/send",draft,403);
  db.exec("UPDATE account_settings SET notify_events=0 WHERE id=2");
  await api(owner,root+"/send",draft,409);
  const next=await preview();assert.equal(next.count,1);
  await api(owner,root+"/send",next);await api(owner,root+"/send",next);
  await api(owner,root+"/send",await preview(),429);
  assert.deepEqual(db.prepare("SELECT account_id,sub FROM inbox_notices WHERE kind='announcement'").all(),[{account_id:3,sub:"Local test"}]);
});
