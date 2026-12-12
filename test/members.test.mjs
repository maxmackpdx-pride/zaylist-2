import test from "node:test";
import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
import Database from "better-sqlite3";
import express from "express";
import {installAuth} from "../server/auth.js";
import {mountInbox} from "../server/inbox.js";
import {mountDarkDeck} from "../server/darkDeck.js";
import {mountMembers} from "../server/members.js";

test("profiles require publication, follows persist once, and member blocks apply to new messages",async t=>{
  const db=new Database(":memory:"),app=express();
  app.use(express.json());installAuth(app,db);mountInbox(app,db);
  db.exec(`CREATE TABLE host_event_roles(event INTEGER,member INTEGER);
    CREATE TABLE pass_lists(event INTEGER,owner INTEGER);
    INSERT INTO host_event_roles VALUES(101,2),(102,2),(103,2),(104,1);
    INSERT INTO pass_lists VALUES(101,2),(105,2);
    CREATE TABLE events(id INTEGER,title TEXT,date_start TEXT,venue_name TEXT,status TEXT,is_public INTEGER,is_private INTEGER);
    INSERT INTO events VALUES(101,'Public show','2026-12-01','Club','LIVE',1,0),
      (102,'Private show','2026-12-02','Club','LIVE',1,1),(103,'Draft','2026-12-03','Club','PENDING',1,0),
      (104,'Other host','2026-12-04','Club','LIVE',1,0),(105,'Second show','2026-12-05','Club','LIVE',1,0);`);
  mountMembers(app,db,p=>({handle:p.handle,displayName:p.display_name}),db);
  const server=await new Promise(resolve=>{const listener=app.listen(0,"127.0.0.1",()=>resolve(listener));});
  t.after(async()=>{await new Promise(resolve=>server.close(resolve));db.close();});
  const base="http://127.0.0.1:"+server.address().port;
  function call(path,cookie="",method="GET",body){
    return fetch(base+path,{method,headers:{Cookie:cookie,"Content-Type":"application/json"},body:body&&JSON.stringify(body)});
  }
  async function register(handle){
    const res=await call("/api/auth/register","","POST",{handle,email:handle+"@example.test",password:"sandbox member pass"});
    assert.equal(res.status,201);return res.headers.getSetCookie().map(c=>c.split(";")[0]).join("; ");
  }
  const one=await register("alicia"),two=await register("bobby");
  const own="/api/members/me/visibility",target="/api/members/bobby";
  assert.equal((await call(target)).status,404);
  assert.equal((await (await call(target,two)).json()).published,false);
  await call(own,one,"PUT",{published:true});await call(own,two,"PUT",{published:true});
  assert.equal((await call(target)).status,200);
  assert.deepEqual((await (await call(target)).json()).hostedEvents.map(e=>e.id),[101,105]);
  assert.equal((await call(target+"/follow","","PUT",{follow:true})).status,401);
  for(let i=0;i<2;i++)assert.equal((await (await call(target+"/follow",one,"PUT",{follow:true})).json()).counts.followers,1);
  const list=await (await call("/api/members/me/people/followers",two)).json();
  assert.deepEqual(list.map(row=>row.handle),["alicia"]);
  const send=(recipient,cookie)=>call("/api/inbox/messages",cookie,"POST",{handle:recipient,body:"Hi",requestId:randomUUID()});
  const thread=(await (await send("bobby",one)).json()).threadId;
  assert.equal((await (await call("/api/inbox/threads/"+thread,one)).json()).thread.profileAvailable,1);
  await call(target+"/block",one,"PUT",{block:true});
  assert.equal((await call(target,one)).status,404);
  assert.equal((await call("/api/members/alicia",two)).status,404);
  assert.equal((await send("bobby",one)).status,404);
  assert.equal((await send("alicia",two)).status,404);
  assert.equal((await (await call("/api/inbox/threads/"+thread,one)).json()).thread.profileAvailable,0);
  assert.equal((await (await call("/api/members/me/people/blocked",one)).json())[0].handle,"bobby");
  await call(target+"/block",one,"PUT",{block:false});
  assert.equal((await send("alicia",two)).status,200);
  assert.equal((await (await call(target,one)).json()).counts.followers,0);
  await call(own,two,"PUT",{published:false});
  assert.equal((await call(target,one)).status,404);
  await call(own,two,"PUT",{published:true});
  db.prepare("INSERT INTO account_restrictions(account_id,actor_id,reason,assigned_at) VALUES(2,1,'review',?)").run(Date.now());
  assert.equal((await call(target)).status,404);
});

test("a private profile share can prioritize only eligible cards for this session",t=>{
  const db=new Database(":memory:");
  t.after(()=>db.close());
  const routes={};
  mountDarkDeck(db,(_,url,fn)=>{routes[url]=fn;},(_,id)=>"peer-"+id);
  db.exec(`CREATE TABLE account_profiles(id INTEGER,handle TEXT);
    CREATE TABLE account_restrictions(account_id INTEGER,until_at INTEGER);
    CREATE TABLE member_blocks(blocker INTEGER,blocked INTEGER);
    CREATE TABLE member_publications(member INTEGER,published INTEGER);
    CREATE TABLE dark_peer_keys(member INTEGER,peer_key TEXT);
    CREATE TABLE dark_event_visits(member INTEGER);
    INSERT INTO account_profiles VALUES(1,'alicia'),(2,'bobby');
    INSERT INTO member_publications VALUES(1,1),(2,1);
    INSERT INTO dark_profiles VALUES(1,'Fern','','["Chat"]',1),(2,'Rose','','["Chat"]',1);
    INSERT INTO dark_night VALUES(1,'Profile',9000),(2,'Profile',9000);
    INSERT INTO dark_media VALUES('a',1,1,x'01'),('b',2,1,x'02');
    INSERT INTO dark_profile_detail(owner,tags) VALUES(1,'["music"]'),(2,'["music"]');`);
  const send=()=>routes["/zaydark/share-profile"]({account:{id:1},body:{handle:"bobby"}},1000);
  const cards=(time=1000)=>routes["/zaydark/deck"]({account:{id:2}},time).peers;
  assert.equal(cards()[0].shared,undefined);
  assert.deepEqual(send(),{ok:true});
  assert.equal(cards()[0].shared,true);
  assert.equal(JSON.stringify(cards()).includes("alicia"),false);
  assert.deepEqual(cards(9001),[]);
  db.exec("UPDATE dark_profiles SET discoverable=0 WHERE owner=2");
  assert.deepEqual(cards(),[]);
  db.exec("UPDATE dark_profiles SET discoverable=1; INSERT INTO dark_blocks VALUES(2,1)");
  assert.deepEqual(send(),{ok:true});
  assert.deepEqual(cards(),[]);
  db.exec("DELETE FROM dark_blocks");
  routes["/zaydark/tonight"]({account:{id:1},body:{mode:"Anonymous",duration:"1 hr"}},1100);
  assert.equal(cards()[0].shared,undefined);
  assert.throws(send,{worldStatus:409});
});
