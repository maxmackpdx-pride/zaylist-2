import test from "node:test";
import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
import Database from "better-sqlite3";
import express from "express";
import {installAuth} from "../server/auth.js";
import {mountInbox} from "../server/inbox.js";
import {mountMembers} from "../server/members.js";

test("profiles require publication, follows persist once, and member blocks apply to new messages",async t=>{
  const db=new Database(":memory:"),app=express();
  app.use(express.json());installAuth(app,db);mountInbox(app,db);
  mountMembers(app,db,p=>({handle:p.handle,displayName:p.display_name}));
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
