import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";
import Database from "better-sqlite3";
import express from "express";
import { installAuth } from "../server/auth.js";
import { mountInbox } from "../server/inbox.js";
import { mountMarket } from "../server/market.js";

test("Giftz hands, private handoff, Sellz offers, artist photos and source-owned records", async t => {
  const db=new Database(":memory:"), snapshot=new Database(":memory:"), app=express();
  snapshot.exec("CREATE TABLE sellz_posts(id INTEGER PRIMARY KEY,title TEXT,status TEXT); INSERT INTO sellz_posts VALUES(1,'Snapshot item','ACTIVE')");
  app.use(express.json());installAuth(app,db);mountInbox(app,db);mountMarket(app,db,snapshot);
  const server=await new Promise(resolve=>{const s=app.listen(0,"127.0.0.1",()=>resolve(s));});
  t.after(async()=>{await new Promise(resolve=>server.close(resolve));db.close();snapshot.close();});
  const base="http://127.0.0.1:"+server.address().port;
  const call=async (user,method,path,data,status=200)=>{
    const r=await fetch(base+path,{method,headers:{Cookie:user,"Content-Type":"application/json"},body:data?JSON.stringify(data):undefined});
    const body=await r.text();assert.equal(r.status,status,path+" "+body.slice(0,350));
    return r.headers.get("content-type")?.includes("application/json")?JSON.parse(body):body;
  };
  const people=[];
  for(let i=0;i<5;i++){
    const r=await fetch(base+"/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:"guest"+i+"@example.test",handle:"member"+i,password:"LocalTestsOnly90210"})});
    assert.equal(r.status,201);people.push(r.headers.getSetCookie()[0].split(";")[0]);
  }
  const [owner,chosen,second,third,fourth]=people, start="/api/market", create={title:"Lamp",description:"Available for a local pickup.",type:"GIFT",requestId:randomUUID()};
  const gift=await call(owner,"POST",start+"/giftz",create,201),path=start+"/giftz/"+gift.id;
  assert.equal((await call(owner,"POST",start+"/giftz",create)).id,gift.id);
  for(const user of [chosen,second,third])await call(user,"POST",path+"/offer",{note:"I can pick up."});
  await call(fourth,"POST",path+"/offer",{note:"Fourth hand."},409);
  const offers=(await call(owner,"GET",path)).offers;assert.equal(offers.length,3);assert.equal((await call(second,"GET",path)).offers,undefined);
  await call(second,"POST",path+"/choose",{offerId:offers[0].id},404);
  await call(owner,"POST",path+"/choose",{offerId:offers[0].id});
  const packet={body:"Meet by the library.",lat:45.51,lng:-122.63,requestId:randomUUID()};
  await call(chosen,"POST",path+"/handoff",packet);await call(chosen,"POST",path+"/handoff",packet);
  assert.equal((await call(owner,"GET",path)).handoff.length,1);assert.equal((await call(third,"GET",path)).handoff,undefined);
  assert.equal((await call("","GET",start+"/pins")).length,0);await call(third,"POST",path+"/handoff",packet,404);
  await call(owner,"POST",path+"/finish",{});assert.equal((await call(chosen,"GET",path)).status,"gifted");
  await call(owner,"POST",path+"/reopen",{});assert.equal((await call(chosen,"GET",path)).handoff,undefined);
  await call(owner,"POST",path+"/choose",{offerId:offers[1].id});assert.equal((await call(second,"GET",path)).handoff.length,0);
  db.prepare("UPDATE accounts SET role='owner' WHERE id=1").run();
  await call(owner,"PUT",start+"/settings",{giftsOpen:false});await call(chosen,"POST",start+"/giftz",{...create,requestId:randomUUID()},409);
  const image="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRWQAAAAASUVORK5CYII=";
  const item={...create,cents:4500,photos:[image],lat:45.5,lng:-122.6,requestId:randomUUID()};
  const sell=await call(owner,"POST",start+"/sellz",item,201), s=start+"/sellz/"+sell.id;
  assert.equal((await call("","GET",start+"/pins"))[0].id,sell.id);
  await call(chosen,"POST",s+"/offer",{note:"Pickup?",cents:4000});
  await call(owner,"POST",s+"/choose",{offerId:(await call(owner,"GET",s)).offers[0].id});await call(owner,"POST",s+"/finish",{});
  assert.equal((await call("","GET",s)).status,"sold");
  const art=await call(chosen,"POST",start+"/artitz",{...item,title:"Member artwork",requestId:randomUUID()},201);
  assert.equal(art.artist,"member1");assert.equal((await fetch(base+art.photos[0])).headers.get("content-type"),"image/png");
  await call(chosen,"POST",start+"/sellz/1/offer",{note:"Mine?"},404);assert.equal((await call(owner,"GET",start+"/sellz/1")).source,"snapshot");
  await call(owner,"POST",s+"/report",{reason:"Review item"});await call(chosen,"GET",start+"/moderation",undefined,403);
  const [report]=await call(owner,"GET",start+"/moderation");await call(owner,"POST",start+"/moderation/"+report.id,{outcome:"remove"});
  await call(owner,"GET",s,undefined,404);
});
