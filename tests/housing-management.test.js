import assert from "node:assert/strict";
import test from "node:test";
import {once} from "node:events";
import {fileURLToPath} from "node:url";
import express from "express";
import Database from "better-sqlite3";
import {mountInbox} from "../server/inbox.js";
import {mountListings} from "../server/listings.js";
import {openSnapshot} from "../server/snapshot.js";

test("Manager review and household leadership stay scoped to their own sandbox records",async t=>{
  const db=new Database(":memory:");const snap=openSnapshot(fileURLToPath(new URL("../server/",import.meta.url))).db;
  db.exec("CREATE TABLE account_restrictions(account_id INTEGER PRIMARY KEY,until_at TEXT);CREATE TABLE account_profiles(id INTEGER PRIMARY KEY,display_name TEXT,handle TEXT)");
  for(const [id,name] of [[1,"Reviewer"],[2,"Rental"],[3,"Lead"],[4,"Colead"],[5,"Member"]])
    db.prepare("INSERT INTO account_profiles VALUES (?,?,?)").run(id,name,name.toLowerCase());
  const app=express();app.use(express.json());app.use((req,res,next)=>{
    const id=Number(req.header("X-Test"));if(id) req.account={id,role:id===1?"owner":"guest"};next();
  });mountInbox(app,db);mountListings(app,db,snap);
  const server=app.listen(0,"127.0.0.1");await once(server,"listening");
  t.after(()=>{server.closeAllConnections();server.close();db.close();snap.close();});
  const base="http://127.0.0.1:"+server.address().port+"/api/";
  async function api(path,id,body,status=200) {
    const opts={headers:{"X-Test":String(id),"Content-Type":"application/json"}};
    if(body)Object.assign(opts,{method:"POST",body:JSON.stringify(body)});
    const res=await fetch(base+path,opts),result=await res.json();assert.equal(res.status,status,JSON.stringify(result));return result;
  }
  const managed={type:"MANAGED",title:"Oak St unit",body:"Entire unit",price:"1500",sourceUrl:"https://units.example.test/10"};
  await api("listings/housing",2,managed,403);await api("housing-manager/me",0,null,401);
  const request={company:"Example rentals",site:"https://units.example.test",proof:"Public business listing"};
  const {id}=await api("housing-manager/apply",2,request);
  assert.equal((await api("housing-manager/apply",2,request)).id,id);
  await api("housing-manager/review",3,null,403);await api("housing-manager/review/"+id,2,{status:"approved",reviewed:true},403);
  await api("housing-manager/review/"+id,1,{status:"approved"},400);
  await api("housing-manager/review/"+id,1,{status:"approved",reviewed:true});
  assert.equal((await api("housing-manager/me",2)).manager.membership,"trialing");
  await api("listings/housing",2,{...managed,sourceUrl:"https://other.example.test/10"},400);
  const {id:unit}=await api("listings/housing",2,managed);const unitPath="listings/housing/"+unit;
  assert.equal((await api(unitPath,4)).sourceUrl,managed.sourceUrl);
  await api(unitPath+"/request",4,{note:"I'd like to chat"},400);await api(unitPath+"/edit",4,managed,404);
  await api("housing-manager/membership/2",1,{status:"lapsed"});await api("listings/housing",2,managed,403);
  assert.equal((await api("housing-manager/me",2)).application.status,"approved");await api(unitPath,4,null,404);
  await api("housing-manager/membership/2",1,{status:"active"});assert.equal((await api(unitPath,4)).sourceUrl,managed.sourceUrl);
  await api("housing-manager/membership/2",1,{status:"revoked"});await api(unitPath,2,null,404);
  const {id:house}=await api("listings/housing",3,{type:"FORMING",title:"House",body:"Open",openings:2});
  const path="listings/housing/"+house;
  const first=await api(path+"/request",4,{intent:"JOIN",note:"Join"});await api(path+"/requests/"+first.id,3,{action:"accept"});
  const second=await api(path+"/request",5,{intent:"JOIN",note:"Join"});
  await api(path+"/roster",4,{action:"promote",id:first.id},404);
  await api(path+"/roster",3,{action:"promote",id:first.id});assert.equal((await api(path,4)).canReview,true);
  await api(path+"/requests/"+second.id,4,{action:"accept"});const d=await api(path,4);
  assert.ok(d.members.some(row=>row.name==="Colead" && row.role==="COLEAD"));assert.ok(d.requests.every(row=>row.thread===null));
  const received=db.prepare("SELECT sender FROM direct_messages WHERE request_id=?").get("listing-ask-"+second.id);assert.equal(received.sender,4);
  await api(path+"/roster",4,{kind:"PET",action:"add",name:"Pip"});assert.ok((await api(path,5)).members.some(r=>r.kind==="PET"));
  await api(path+"/roster",3,{action:"remove",id:first.id,kind:"MEMBER"});
  const former=await api(path,4);assert.equal(former.canReview,false);assert.equal(former.workspace,undefined);assert.equal(former.members,undefined);
  assert.equal((await api(path,5)).openings,1);await api(path+"/workspace",4,{kind:"place",title:"Place",detail:"Cafe"},404);
});
