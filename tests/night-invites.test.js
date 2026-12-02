import test from "node:test";
import assert from "node:assert/strict";
import {once} from "node:events";
import Database from "better-sqlite3";
import express from "express";
import {mountWorlds} from "../server/worlds.js";
import {mountInbox} from "../server/inbox.js";
import {bank} from "../server/darkCredits.js";

test("night events, private invites, capacity and cohosting enforce recipient decisions across accounts",async t=>{
  const db=new Database(":memory:"),snapshot=new Database(":memory:"),app=express();
  const occurrence="2026-12-02T21:00:00-08:00",start=Date.parse(occurrence);
  let now=start;
  db.exec(`CREATE TABLE account_profiles(id INTEGER PRIMARY KEY,display_name TEXT,handle TEXT);
    CREATE TABLE rsvps(account_id INTEGER,event_id INTEGER);
    CREATE TABLE host_event_roles(event INTEGER PRIMARY KEY,member INTEGER);
    INSERT INTO host_event_roles VALUES(4,1)`);
  snapshot.exec("CREATE TABLE events(id INTEGER PRIMARY KEY,title TEXT,venue_name TEXT,address TEXT,lat REAL,lng REAL,is_house_party INTEGER,date_start TEXT,date_end TEXT,status TEXT,is_public INTEGER,is_private INTEGER)");
  const add=snapshot.prepare("INSERT INTO events VALUES(?,?,'Public hall','Public St',45.5,-122.6,?,?,?,'LIVE',?,0)");
  for(const [id,name,house,pub] of [[4,"Night show",0,1],[5,"Private house",1,1],[6,"Unlisted",0,0]])add.run(id,name,house,occurrence,"2026-12-03T01:00:00-08:00",pub);
  app.use(express.json());app.use((req,_res,next)=>{const id=Number(req.get("member"));if(id)req.account={id,role:id===8?"owner":"member"};next();});
  mountInbox(app,db);
  const world=mountWorlds(app,db,()=>now,snapshot),server=app.listen(0,"127.0.0.1");await once(server,"listening");
  t.after(()=>{world.close();server.closeAllConnections();server.close();db.close();snapshot.close();});
  const root="http://127.0.0.1:"+server.address().port+"/api/worlds/";
  async function api(uid,path,body,status=200){
    const res=await fetch(root+path,{method:body?"POST":"GET",headers:{member:String(uid),"content-type":"application/json"},body:body?JSON.stringify(body):undefined});
    const json=await res.json();assert.equal(res.status,status,path+" "+JSON.stringify(json));return json;
  }
  for(let id=1;id<=8;id++){
    db.prepare("INSERT INTO account_profiles VALUES(?,?,?)").run(id,"Public "+id,"p"+id);
    db.prepare("INSERT INTO member_publications VALUES(?,1)").run(id);
    db.prepare("INSERT INTO rsvps VALUES(?,4)").run(id);
    await api(id,"afterz/discovery",{confirmed18:true});
  }
  db.exec("INSERT INTO member_follows VALUES(1,2),(1,3),(1,6)");
  const host={name:"After the show",meeting:"Private desk",seats:1,eventId:4,occurrence,atMax:"Waiting list"};
  await api(1,"afterz",{...host,eventId:5},400);await api(1,"afterz",{...host,eventId:6},400);await api(1,"afterz",{...host,occurrence:"wrong"},400);
  assert.deepEqual((await api(1,"afterz")).events.map(e=>e.id),[4]);
  await api(1,"afterz/always",{handle:"p2",always:true});await api(1,"afterz/always",{handle:"p5",always:true},404);
  const room=(await api(1,"afterz",{...host,eventName:"Spoofed title"})).id,path="afterz/"+room;
  async function inbox(uid){const response=await fetch(root.replace("/worlds/","/inbox"),{headers:{member:String(uid)}});return response.json();}
  assert.equal((await inbox(2)).rows.filter(r=>r.title==="You have an Afterz invitation").length,1);
  const getRoom=async uid=>(await api(uid,"afterz")).rooms.find(r=>r.id===room);
  assert.equal((await getRoom(4)).eventName,"Night show");assert.equal((await getRoom(2)).invite,"always");assert.ok(!("meeting" in await getRoom(2)));
  await api(2,path+"/invite",{source:"event"},404);
  await api(7,"afterz/moderation",{handle:"p6",ban:true},404);await api(8,"afterz/moderation",{handle:"p6",ban:true});
  const gps={eventId:4,occurrence,lat:45.5,lng:-122.6,accuracy:20};
  for(const u of [3,4,6,7])await api(u,"ridez/check-in",gps);
  db.exec("INSERT INTO member_blocks VALUES(7,1)");
  assert.deepEqual(await api(1,path+"/invite",{source:"event"}),{ok:true});
  assert.equal((await getRoom(3)).invite,"event");assert.equal((await getRoom(4)).invite,"event");assert.ok(!(await getRoom(5)).invite);
  assert.equal(await getRoom(6),undefined);assert.equal(await getRoom(7),undefined);
  assert.equal(db.prepare("SELECT count(*) n FROM afterz_invites WHERE member IN (5,6,7)").get().n,0);
  await api(3,path+"/rsvp",{action:"accept"});assert.equal((await getRoom(3)).meeting,"Private desk");
  await api(4,path+"/rsvp",{action:"accept"});assert.equal((await getRoom(4)).status,"waitlist");assert.ok(!("meeting" in await getRoom(4)));
  await api(2,path+"/rsvp",{action:"accept"});assert.equal((await getRoom(2)).meeting,"Private desk");assert.equal((await getRoom(2)).spots,0);
  assert.equal((await getRoom(4)).status,"waitlist");assert.equal((await inbox(2)).rows.filter(r=>r.title==="You have an Afterz invitation").length,0);await api(2,path+"/rsvp",{action:"accept"},404);
  const linkedOnly=await api(1,"afterz",{name:"Share only",meeting:"Never in teaser",seats:4,linkOnly:true});
  const privateRow=async uid=>(await api(uid,"afterz")).rooms.find(r=>r.id===linkedOnly.id);
  assert.equal(await privateRow(4),undefined);
  const secret=(await privateRow(1)).share;
  assert.deepEqual(Object.keys(await api(0,"afterz/share/"+secret)).sort(),["closes","host","title"]);
  await api(7,"afterz/share/"+secret,undefined,404);await api(5,"afterz/"+linkedOnly.id+"/guest",{action:"request"},404);
  await api(4,"afterz/share/"+secret,{});assert.equal((await privateRow(4)).name,"Share only");assert.ok(!("meeting" in await privateRow(4)));
  assert.equal(await privateRow(3),undefined);
  await api(1,"afterz/"+linkedOnly.id+"/close",{});assert.equal(db.prepare("SELECT meeting FROM afterz_rooms WHERE id=?").get(linkedOnly.id).meeting,"");
  await api(0,"afterz/share/"+secret,undefined,404);
  const adult={name:"Private social",theme:"Sex Party",profileMode:"Zaylist",audience:"Everyone 18+",photoPolicy:"No photography.",cohost:"p2",meeting:"Private door",seats:5};
  const {id:after}=await api(1,"afterz",adult),findAfter=async uid=>(await api(uid,"afterz")).rooms.find(r=>r.id===after);
  assert.equal((await findAfter(2)).cohost,"pending");assert.ok(!("requests" in await findAfter(2)));
  await api(3,"afterz/"+after+"/guest",{action:"request"});const request=(await findAfter(1)).requests.find(g=>g.status==="requested").id;
  await api(2,"afterz/"+after+"/requests/"+request,{status:"accepted"},404);await api(3,"afterz/"+after+"/cohost",{action:"accept"},404);
  await api(2,"afterz/"+after+"/cohost",{action:"accept"});await api(2,"afterz/"+after+"/requests/"+request,{status:"accepted"});
  await api(1,"afterz/"+after+"/cohost",{action:"withdraw"});assert.ok(!("requests" in await findAfter(2)));

  await api(0,"zaydark/events",undefined,401);await api(1,"zaydark/events",undefined,403);
  for(const uid of [1,2,3,4]){
    await api(uid,"zaydark/consent",{adult:true,birthDate:"1990-03-02"});await api(uid,"zaydark/profile",{persona:"Night "+uid,tags:["Music"],intents:["Chat"],description:"",discoverable:true});
    db.prepare("INSERT INTO dark_media VALUES(?,?,1,?)").run("test-photo-"+uid,uid,Buffer.from("reviewed photo fixture"));
    await api(uid,"zaydark/tonight",{mode:uid===3?"Anonymous":"Profile",duration:"2 hrs"});
  }
  const policy={occurrence,category:"BDSM",photo:"Venue policy: phones away."};
  await api(2,"zaydark/events/4/policy",policy,404);await api(1,"zaydark/events/4/policy",policy);
  let feed=await api(3,"zaydark/events");assert.equal(feed.rows[0].photo,policy.photo);assert.ok(!feed.editable);
  await api(3,"zaydark/events/4/check-in",{...gps,lat:48},400);
  assert.equal((await api(3,"zaydark/events/4/check-in",gps)).earned,0); // Already awarded by verified check-in at this occurrence.
  assert.equal(bank(db,3),5);assert.equal(db.prepare("SELECT COUNT(*) n FROM dark_event_visits").get().n,0);
  assert.equal((await api(2,"zaydark/events/4/check-in",gps)).earned,5);
  feed=await api(3,"zaydark/events");assert.equal(feed.rows[0].visibleCount,1);assert.doesNotMatch(JSON.stringify(feed),/Night 2|Public 2/);
  await api(2,"zaydark/tonight",{mode:"Anonymous",duration:"1 hr"});assert.equal((await api(3,"zaydark/events")).rows[0].visibleCount,0);
  const party={title:"Quiet night",area:"Inner SE",meeting:"Secret room",starts:now+hour,ends:now+hour*2,capacity:4,audience:"Everyone 18+",kind:"My place",description:"Guests only",photo:"No photos",nonce:"one"};
  const {id}=await api(1,"zaydark/parties",party),p="zaydark/parties/"+id;
  const row=async uid=>(await api(uid,"zaydark/parties")).rows.find(r=>r.id===id);
  await api(2,p+"/guest",{action:"request"});await api(1,p+"/decide",{request:(await row(1)).requests[0].id,status:"accepted"});
  const guest=(await row(1)).cohostPeople[0];
  await api(1,p+"/cohost",{action:"offer",guest:guest.id});assert.equal((await row(2)).cohost,"pending");assert.ok(!("requests" in await row(2)));
  await api(3,p+"/guest",{action:"request"});const pending=(await row(1)).requests[0];
  await api(2,p+"/decide",{request:pending.id,status:"accepted"},404);await api(3,p+"/cohost",{action:"accept"},404);
  await api(2,p+"/cohost",{action:"accept"});await api(2,p+"/decide",{request:pending.id,status:"accepted"});
  assert.equal((await row(3)).meeting,"Secret room");await api(1,p+"/cohost",{action:"withdraw"});assert.ok(!("requests" in await row(2)));
  now=start+10*3600000;assert.deepEqual((await api(1,"afterz")).events,[]);
});
const hour=3600000;
