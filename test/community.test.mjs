import test from "node:test";
import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
import Database from "better-sqlite3";
import express from "express";
import {mountCommunity,destinationCheckedIn} from "../server/community.js";
import {mountInbox} from "../server/inbox.js";

test("check-in closes twelve hours after Pacific midnight across both DST transitions",()=>{
  const db=new Database(":memory:");
  db.exec("CREATE TABLE checkins(account_id INTEGER,dest_id TEXT,created_at TEXT)");
  const add=db.prepare("INSERT INTO checkins VALUES (1,?,?)");
  for(const [place,at,closes] of [
    ["spring","2027-03-13T22:00:00Z","2027-03-14T20:00:00Z"],
    ["fall","2027-11-06T20:00:00Z","2027-11-07T19:00:00Z"],
    ["winter","2027-01-04T09:00:00Z","2027-01-05T20:00:00Z"]
  ]){
    add.run(place,at);const time=Date.parse(closes);
    assert.equal(destinationCheckedIn(db,place,1,time-1),true);
    assert.equal(destinationCheckedIn(db,place,1,time),false);
    assert.equal(destinationCheckedIn(db,place,2,time-1),false);
  }
  db.close();
});

test("Mizzed conversation projection, bilateral consent and legacy moderation preserve privacy",async t=>{
  const db=new Database(":memory:"), snap=new Database(":memory:"), app=express();app.use(express.json());
  db.exec(`CREATE TABLE mizzed_posts(id INTEGER PRIMARY KEY,account_id INTEGER,sample INTEGER,expired INTEGER,created_at TEXT,body TEXT);
    CREATE TABLE mizzed_replies(id INTEGER PRIMARY KEY,post_id INTEGER,account_id INTEGER,body TEXT,created_at TEXT);
    CREATE TABLE waypoints(id INTEGER PRIMARY KEY,tip TEXT);CREATE TABLE account_profiles(id INTEGER PRIMARY KEY,display_name TEXT);
    INSERT INTO account_profiles VALUES (1,'A'),(2,'B'),(3,'C');`);
  app.use((req,_res,next)=>{req.account=req.headers.actor ? {id:Number(req.headers.actor),role:"guest"}:null;next();});
  mountInbox(app,db);mountCommunity(app,db,{places:new Map(),snapshot:snap});
  const server=await new Promise(resolve=>{const srv=app.listen(0,"127.0.0.1",()=>resolve(srv));});
  t.after(async()=>{await new Promise(resolve=>server.close(resolve));db.close();snap.close();});
  const base="http://127.0.0.1:"+server.address().port;
  const call=async (user,url,body,status=200)=>{
    const r=await fetch(base+url,{method:body===undefined?"GET":"POST",headers:{actor:String(user),"Content-Type":"application/json"},body:body===undefined?undefined:JSON.stringify(body)});
    assert.equal(r.status,status,url);return r.json();
  };
  const add=db.prepare("INSERT INTO mizzed_posts(id,account_id,sample,expired,created_at,body) VALUES (1,?,0,0,?,'A note')");
  add.run(1,new Date().toISOString());
  const send="/api/sandbox/mizzed/1/reply", body={body:"Private message",requestId:randomUUID()};
  const result=await call(2,send,body);assert.deepEqual(await call(2,send,body),result);
  const thread="/api/community/mizzed/threads/"+result.threadId;
  assert.deepEqual((await call(3,"/api/community/mizzed/1/threads")).threads,[]);
  await call(3,thread+"/messages",undefined,404);await call(1,thread+"/reveal",{reveal:true});
  assert.equal((await call(2,thread+"/messages")).thread.name,null);
  await call(2,thread+"/reveal",{reveal:true});assert.equal((await call(1,thread+"/messages")).thread.name,"B");
  const visible=await call(2,thread+"/messages");assert.equal(visible.thread.name,"A");assert.deepEqual(Object.keys(visible.messages[0]).sort(),["body","id","mine","sentAt"]);
  db.prepare("DELETE FROM mizzed_posts WHERE id=1").run();add.run(3,new Date().toISOString());
  await call(2,thread+"/messages",undefined,404);assert.equal((await call(1,"/api/inbox")).rows.length,0);
  db.prepare("UPDATE mizzed_posts SET created_at='2000-01-01T00:00:00Z'").run();await call(2,send,{...body,requestId:randomUUID()},404);
});
