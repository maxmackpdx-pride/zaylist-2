import assert from "node:assert/strict";
import {once} from "node:events";
import test from "node:test";
import express from "express";
import Database from "better-sqlite3";
import {mountInbox} from "../server/inbox.js";
import {mountWorlds,invitationsOpen,nextSix} from "../server/worlds.js";

test("Afterz doors follow Portland wall time across both daylight-saving transitions",()=>{
  const ts=Date.parse;
  assert.equal(invitationsOpen(ts("2026-11-30T04:59:59Z")),false);
  assert.equal(invitationsOpen(ts("2026-11-30T05:00:00Z")),true);
  assert.equal(invitationsOpen(ts("2026-11-30T14:00:00Z")),false);
  assert.equal(nextSix(ts("2026-03-08T06:00:00Z")),ts("2026-03-08T13:00:00Z"));
  assert.equal(nextSix(ts("2026-11-01T05:00:00Z")),ts("2026-11-01T14:00:00Z"));
});

test("night worlds carry multi-account decisions, private meeting points, stream and timer expiry through the API",async t=>{
  const db=new Database(":memory:"),app=express();
  db.exec("CREATE TABLE account_profiles(id INTEGER PRIMARY KEY,display_name TEXT,handle TEXT); INSERT INTO account_profiles VALUES(1,'Host','host'),(2,'Guest','visitor'),(3,'Guest two','visitor2'),(4,'Other','other');");
  app.use(express.json());
  app.use((req,res,next)=>{if(req.get("x-test-account"))req.account={id:Number(req.get("x-test-account"))};next();});
  mountInbox(app,db);
  let now=Date.parse("2026-11-30T04:50:00Z");
  const worlds=mountWorlds(app,db,()=>now),server=app.listen(0,"127.0.0.1");
  await once(server,"listening");
  const base="http://127.0.0.1:"+server.address().port+"/api/worlds/";
  t.after(()=>{worlds.close();server.closeAllConnections();server.close();db.close();});
  async function api(path,who,body,expected=200) {
    const headers={"Content-Type":"application/json"};if(who)headers["x-test-account"]=String(who);
    const res=await fetch(base+path,{method:body?"POST":"GET",headers,body:body?JSON.stringify(body):undefined});
    const result=await res.json();assert.equal(res.status,expected,JSON.stringify(result));return result;
  }
  assert.deepEqual((await api("afterz",2)).rooms,[]);
  for(const uid of [1,2,3,4]) await api("afterz/discovery",uid,{confirmed18:true});
  const room=(await api("afterz",1,{name:"Late room",meeting:"Private door",seats:1})).id;
  await api("afterz/"+room+"/guest",2,{action:"remind"});
  await api("afterz/"+room+"/guest",2,{action:"request"},409);
  now+=10*60000; worlds.sweep();worlds.sweep();
  assert.equal(db.prepare("SELECT COUNT(*) n FROM inbox_notices WHERE title='Afterz requests are open' AND account_id=2").get().n,1);
  await api("afterz/"+room+"/guest",2,{action:"request"});
  await api("afterz/"+room+"/guest",3,{action:"remind"});
  await api("afterz/"+room+"/guest",3,{action:"request"});
  for(const who of [2,3,4]){
    const row=(await api("afterz",who)).rooms[0];assert.ok(!("meeting" in row));assert.ok(!("requests" in row));
  }
  let [ga,gb]=(await api("afterz",1)).rooms[0].requests;
  const decide="afterz/"+room+"/requests/";
  await api(decide+ga.id,4,{status:"accepted"},404);
  await api(decide+ga.id,1,{status:"accepted"});
  assert.equal((await api("afterz",2)).rooms[0].meeting,"Private door");
  await api("afterz/"+room+"/rides",2,{kind:"Offer a ride",area:"Buckman",seats:2});
  assert.equal((await api("afterz/"+room+"/rides",1))[0].area,"Buckman");
  await api("afterz/"+room+"/rides",4,undefined,404);
  assert.equal((await api("ridez",4)).trips.length,0);
  const waiting=(await api("afterz",3)).rooms[0];assert.equal(waiting.status,"waitlist");assert.ok(!("meeting" in waiting));
  await api(decide+gb.id,1,{status:"accepted"},409);
  await api("afterz/"+room+"/guest",3,{action:"second"});
  await api("afterz/"+room+"/guest",3,{action:"second"},409);
  await api("afterz/"+room+"/guest",2,{action:"cancel"});
  assert.ok(!("meeting" in (await api("afterz",2)).rooms[0]));
  await api(decide+gb.id,1,{status:"accepted"});

  const trip=(await api("ridez",1,{kind:"offer",direction:"departing",destination:"Community Hall",area:"Cully",seats:1})).id;
  const tripPath="ridez/"+trip;
  await api(tripPath+"/respond",2,{});
  const m1=(await api("ridez",1)).trips[0].requests[0];
  await api(tripPath+"/requests/"+m1.id,4,{status:"declined"},404);
  await api(tripPath+"/requests/"+m1.id,1,{status:"declined"});
  assert.equal((await api("ridez",2)).trips[0].match.status,"declined");
  await api(tripPath+"/respond",3,{});
  await api(tripPath+"/respond",4,{});
  const matches=(await api("ridez",1)).trips[0].requests;
  await api(tripPath+"/requests/"+matches[1].id,1,{status:"accepted"});
  assert.equal((await api("ridez",4)).trips[0].match.status,"declined");
  assert.equal((await api("ridez",3)).trips[0].seatsLeft,0);
  await api("ridez/safety",2,{target:trip,duration:"30 MIN"},403);
  await api("ridez/safety",3,{target:trip,duration:"30 MIN",contacts:["host"],consent:true},400);
  await api("ridez/follow",3,{handle:"host"});
  await api("ridez/follow",1,{handle:"visitor2"});
  await api("ridez/safety",3,{target:trip,duration:"30 MIN",contacts:["host"],consent:true});
  now+=31*60000;worlds.sweep();worlds.sweep();
  for(let i=0;i<3;i++){now+=60000;worlds.sweep();}
  assert.equal(db.prepare("SELECT COUNT(*) n FROM inbox_notices WHERE account_id=1 AND title='Ride check-in overdue'").get().n,1);
  await api("ridez/safety",3,{target:trip,action:"resolve"});
  assert.equal((await api("ridez",3)).checks[0].resolved,1);

  await api("ridez/tip-profile",1,{cash:"My handle or https://example.org/profile",venmo:"",attach:true});
  assert.ok(!("closingTips" in (await api("ridez",3)).trips[0]));
  await api(tripPath+"/close",1,{});
  assert.equal((await api("ridez",3)).trips[0].closingTips.cash,"My handle or https://example.org/profile");
  assert.ok(!("closingTips" in (await api("ridez",4)).trips[0]));
  await api("zaydark/dots",null,undefined,401);await api("zaydark/dots",4,undefined,403);
  await api("zaydark/consent",1,{adult:true},400);
  await api("zaydark/consent",1,{adult:true,birthDate:"2015-11-30"},400);
  await api("zaydark/consent",1,{adult:true,birthDate:"1990-04-12"});await api("zaydark/consent",2,{adult:true,birthDate:"1991-09-03"});
  await api("zaydark/presence",1,{visible:true,lat:45.51234,lng:-122.67869,mode:"CHAT",duration:"30 MIN",standOut:true,radius:2});
  const [dot]=await api("zaydark/dots",2);
  assert.deepEqual(dot,{lat:45.5,lng:-122.7,standOut:1});
  assert.equal((await api("zaydark",2)).presence,null);
  const controller=new AbortController();
  const response=await fetch(base+"zaydark/stream",{headers:{"x-test-account":"2"},signal:controller.signal});
  const reader=response.body.getReader();await reader.read();
  await api("zaydark/chat",1,{body:"Hello Portland"});
  const update=new TextDecoder().decode((await reader.read()).value);
  assert.match(update,/Hello Portland/);assert.doesNotMatch(update,/owner|email|sender|host/i);
  controller.abort();await reader.cancel().catch(()=>{});
  await api("zaydark/safety",1,{duration:"30 MIN"});
  now+=31*60000;worlds.sweep();
  assert.deepEqual(await api("zaydark/dots",2),[]);
  assert.equal(db.prepare("SELECT COUNT(*) n FROM inbox_notices WHERE account_id=1 AND title='Safety check-in due'").get().n,1);
  await api("zaydark/safety",1,{action:"resolve"});
  now=Date.parse("2026-11-30T14:00:00Z");
  assert.deepEqual((await api("afterz",1)).rooms,[]);
});
