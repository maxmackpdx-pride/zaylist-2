import assert from "node:assert/strict";
import {once} from "node:events";
import {test} from "node:test";
import express from "express";
import Database from "better-sqlite3";
import {mountWorlds} from "../server/worlds.js";
import {mountInbox} from "../server/inbox.js";

test("event ride check-ins, matching and private pickup follow occurrence, time and membership",async t=>{
  const db=new Database(":memory:"), snap=new Database(":memory:"), app=express();
  const occurrence="2026-11-29T19:00:00-08:00";
  let now=Date.parse(occurrence);
  db.exec(`CREATE TABLE account_profiles(id INTEGER PRIMARY KEY,display_name TEXT,handle TEXT);
    INSERT INTO account_profiles VALUES(1,'Driver','driver'),(2,'Rider','rider'),(3,'Other','other');
    CREATE TABLE account_settings(id INTEGER PRIMARY KEY,share_location INTEGER);
    INSERT INTO account_settings VALUES(1,1),(2,0),(3,0);
    CREATE TABLE rsvps(account_id INTEGER,event_id INTEGER);
    INSERT INTO rsvps VALUES(1,4),(2,4),(3,4),(1,5),(1,6);`);
  snap.exec("CREATE TABLE events(id INTEGER PRIMARY KEY,title TEXT,venue_name TEXT,address TEXT,lat REAL,lng REAL,is_house_party INTEGER,date_start TEXT,date_end TEXT,status TEXT,is_public INTEGER,is_private INTEGER)");
  const add=snap.prepare("INSERT INTO events VALUES(?,?,?,?,45.5,-122.6,?,?,?,'LIVE',1,0)");
  add.run(4,"Test show","Public hall","Park St.",0,occurrence,"2026-11-29T22:00:00-08:00");
  add.run(5,"House show","Party","",1,occurrence,"2026-11-29T22:00:00-08:00");
  add.run(6,"Private venue","Sub Rosa PDX","",0,occurrence,"2026-11-29T22:00:00-08:00");
  app.use(express.json());
  app.use((req,res,next)=>{if(req.get("account"))req.account={id:Number(req.get("account"))};next();});
  mountInbox(app,db);const worlds=mountWorlds(app,db,()=>now,snap);
  const server=app.listen(0,"127.0.0.1");await once(server,"listening");
  t.after(()=>{worlds.close();server.closeAllConnections();server.close();db.close();snap.close();});
  async function call(uid,path="",body,code=200) {
    const res=await fetch("http://127.0.0.1:"+server.address().port+"/api/worlds/ridez"+path,{
      method:body?"POST":"GET",headers:{account:String(uid),"content-type":"application/json"},body:body?JSON.stringify(body):undefined});
    const json=await res.json();assert.equal(res.status,code,JSON.stringify(json));return json;
  }
  const scope={eventId:4,occurrence}, check={...scope,lat:45.5,lng:-122.6,accuracy:10};
  const post={...scope,kind:"offer",direction:"departing",area:"Riverside",meeting:"Lobby door",seats:1};
  assert.deepEqual((await call(1)).events.map(e=>e.id),[4]);
  await call(1,"",post,403);
  await call(1,"/check-in",{...check,lat:46},400);await call(1,"/check-in",{...check,accuracy:151},400);
  await call(1,"/check-in",check);const {id}=await call(1,"",post);
  assert.deepEqual((await call(2)).trips,[]);
  for(const uid of [2,3])await call(uid,"/check-in",check);
  assert.ok(!JSON.stringify((await call(2)).trips).includes("Lobby door"));
  await call(2,"/"+id+"/respond",{});
  const match=(await call(1)).trips[0].requests[0].id;
  await call(3,"/"+id+"/requests/"+match,{status:"accepted"},404);
  await call(1,"/"+id+"/requests/"+match,{status:"accepted"});
  assert.equal((await call(2)).trips[0].meeting,"Lobby door");
  assert.ok(!JSON.stringify((await call(3)).trips).includes("Lobby door"));
  db.prepare("UPDATE account_settings SET share_location=0 WHERE id=1").run();
  assert.ok(!JSON.stringify((await call(2)).trips).includes("Lobby door"));
  await call(2,"/check-in",{...scope,remove:true});assert.deepEqual((await call(2)).trips,[]);
  await call(2,"/check-in",check);
  assert.deepEqual(db.prepare("PRAGMA table_info(ridez_at_venue)").all().map(r=>r.name),["owner","event_id","occurrence","expires"]);
  now+=1800001;worlds.sweep();assert.deepEqual((await call(1)).trips,[]);
  await call(1,"/check-in",check);await call(2,"/check-in",check);
  snap.prepare("UPDATE events SET is_public=0 WHERE id=4").run();
  assert.deepEqual((await call(2)).trips,[]);await call(1,"/check-in",check,404);
});
