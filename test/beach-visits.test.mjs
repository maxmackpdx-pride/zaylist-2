import test from "node:test";
import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
import express from "express";
import Database from "better-sqlite3";
import {mountCommunity} from "../server/community.js";
import {beachDay,dayOffset} from "../src/shared/beachDays.js";

test("two beach visits keep the member, day, chat and verified arrival scoped",async t=>{
  const db=new Database(":memory:"), snapshot=new Database(":memory:");
  db.exec(`CREATE TABLE mizzed_posts(id INTEGER PRIMARY KEY,account_id INTEGER,sample INTEGER,expired INTEGER,created_at TEXT);
    CREATE TABLE waypoints(id INTEGER PRIMARY KEY,tip TEXT);
    CREATE TABLE mizzed_replies(id INTEGER PRIMARY KEY,post_id INTEGER,account_id INTEGER,body TEXT,created_at TEXT);
    CREATE TABLE account_profiles(id INTEGER PRIMARY KEY,display_name TEXT);`);
  const app=express();app.use(express.json());
  app.use((req,_res,next)=>{if(req.headers.member)req.account={id:Number(req.headers.member)};next();});
  const places=new Map([["rooster-rock",{name:"Rooster Rock"}],["sauvie-island",{name:"Sauvie Island"}]]);
  mountCommunity(app,db,{places,snapshot});
  const server=await new Promise(resolve=>{const instance=app.listen(0,"127.0.0.1",()=>resolve(instance));});
  t.after(async()=>{await new Promise(resolve=>server.close(resolve));db.close();snapshot.close();});
  const url="http://127.0.0.1:"+server.address().port+"/api/community";
  async function call(member,path,method="GET",body,expected=200) {
    const res=await fetch(url+path,{method,headers:{...(member?{member:String(member)}:{}),"Content-Type":"application/json"},body:body&&JSON.stringify(body)});
    const result=await res.json();assert.equal(res.status,expected,JSON.stringify(result));return result;
  }
  const day=beachDay(), next=dayOffset(day,1), last=dayOffset(day,7), path="/beach/rooster-rock/visits/", schedule="/beach/schedule";
  const room="/rooms/beach/rooster-rock:"+day;
  await call(0,schedule,"GET",undefined,401);
  await call(1,path+day,"PUT",{arrival:7,departure:22});
  await call(1,path+last,"PUT",{arrival:21,departure:22});
  await call(1,path+dayOffset(day,8),"PUT",{arrival:7,departure:22},400);
  await call(1,path+day,"PUT",{arrival:12,departure:10},400);
  const coords={lat:45.5446,lng:-122.2342};
  await call(2,path+day+"/here","POST",coords,409);
  await call(1,path+next+"/here","POST",coords,400);
  await call(1,path+day+"/here","POST",{lat:0,lng:0},400);
  await call(1,path+day+"/here","POST",coords);
  await call(1,path+day+"/here","POST",coords);
  const visits=await call(1,"/beach/rooster-rock/visits");
  assert.equal(visits.days.length,8);assert.equal(visits.visits[0].here,true);
  assert.deepEqual((await call(2,schedule)).plans,[]);
  assert.deepEqual((await call(1,schedule)).plans[0],{id:"rooster-rock",name:"Rooster Rock",day,start:"07:00",end:"22:00"});
  await call(1,room,"POST",{body:"See you at the trailhead",requestId:randomUUID()});
  await call(2,room,"GET",undefined,404);
  await call(2,"/beach/sauvie-island/visits/"+day,"PUT",{arrival:10,departure:15});
  await call(2,room,"GET",undefined,404);
  await call(2,path+next,"PUT",{arrival:10,departure:15});await call(2,room,"GET",undefined,404);
  await call(2,path+day,"PUT",{arrival:10,departure:15});
  assert.equal((await call(2,room)).messages[0].body,"See you at the trailhead");
  await call(1,path+day,"DELETE");await call(1,room,"GET",undefined,404);
  assert.equal((await call(2,room)).messages.length,1);
  assert.deepEqual(db.prepare("PRAGMA table_info(beach_visits)").all().map(col=>col.name),
    ["account_id","dest_id","day","arrival","departure","verified_at"]);
});
