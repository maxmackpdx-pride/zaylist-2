import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import Database from "better-sqlite3";
import express from "express";
import { installAuth } from "../server/auth.js";
import { addNotice, mountInbox } from "../server/inbox.js";
import { parsePacificDateTime } from "../src/shared/pacificTime.js";

test("the two members share one conversation, keep their private inboxes, and can retry a send", async t => {
  const db=new Database(":memory:"), app=express();
  const snapshot=new Database(":memory:");
  snapshot.exec("CREATE TABLE events(id INTEGER PRIMARY KEY,status TEXT,is_public INTEGER,is_private INTEGER)");
  db.exec("CREATE TABLE pass_spots(id INTEGER PRIMARY KEY,event INTEGER,member INTEGER)");
  app.use(express.json()); installAuth(app,db); mountInbox(app,db,snapshot);
  t.after(()=>snapshot.close());
  const server=await new Promise(resolve=>{const listener=app.listen(0,"127.0.0.1",()=>resolve(listener));});
  t.after(async()=>{await new Promise(resolve=>server.close(resolve));db.close();});
  const base="http://127.0.0.1:"+server.address().port;
  const call=(path,cookie="",body)=>fetch(base+path,{method:body===undefined?"GET":"POST",
    headers:{Cookie:cookie,"Content-Type":"application/json"},body:body===undefined?undefined:JSON.stringify(body)});
  async function register(handle){
    const response=await call("/api/auth/register","",{email:handle+"@example.test",password:"a sandbox password",handle});
    assert.equal(response.status,201);return response.headers.getSetCookie().map(c=>c.split(";")[0]).join("; ");
  }
  const alice=await register("alicia"),bob=await register("bobby"),other=await register("outside");
  assert.equal((await call("/api/inbox")).status,401);
  const draft={handle:"@bobby",body:"See you there",requestId:randomUUID()};
  const results=await Promise.all([call("/api/inbox/messages",alice,draft),call("/api/inbox/messages",alice,draft)]);
  const [first,second]=await Promise.all(results.map(r=>r.json()));assert.deepEqual(first,second);
  const thread="/api/inbox/threads/"+first.threadId;
  assert.equal((await call(thread)).status,401);
  assert.equal((await call("/api/inbox/threads")).status,401);
  assert.equal((await call("/api/inbox/messages","",{threadId:first.threadId,body:"Guest",requestId:randomUUID()})).status,401);
  const page=await (await call(thread,bob)).json();
  assert.equal(page.messages.length,1);assert.equal(page.messages[0].mine,0);assert.equal(page.thread.handle,"alicia");
  assert.equal((await call(thread,other)).status,404);
  assert.deepEqual(await (await call("/api/inbox/threads",other)).json(),[]);
  const inbox=await (await call("/api/inbox",bob)).json();
  assert.equal(inbox.unread,1);assert.equal(inbox.rows[0].refId,String(first.threadId));
  await call("/api/inbox/seen",bob,{through:inbox.rows[0].id});
  assert.equal((await (await call("/api/inbox",bob)).json()).unread,0);
  await call("/api/inbox/messages",bob,{threadId:first.threadId,body:"Got it",requestId:randomUUID()});
  assert.equal((await (await call(thread,alice)).json()).messages.length,2);
  assert.equal((await call("/api/inbox/messages",alice,{...draft,body:"Changed"})).status,409);
  assert.equal((await call("/api/inbox/messages",alice,{...draft,handle:"outside"})).status,409);
  assert.deepEqual(await (await call("/api/inbox/threads",other)).json(),[]);
  assert.equal((await call("/api/inbox/messages",alice,{...draft,handle:"does_not_exist",requestId:randomUUID()})).status,404);
  const recipient=db.prepare("SELECT id FROM account_profiles WHERE handle='bobby'").get().id;
  snapshot.prepare("INSERT INTO events VALUES(42,'LIVE',1,0)").run();
  db.prepare("INSERT INTO pass_spots VALUES(8,42,?)").run(recipient);
  addNotice(db,recipient,"pass",8,"Guest spot","Public party");
  assert.equal((await (await call("/api/inbox",bob)).json()).unread,1);
  addNotice(db,recipient,"message",first.threadId,"New mail","");
  const notices=await (await call("/api/inbox?channel=notifications",bob)).json();
  assert.equal(notices.unread,2);assert.equal(notices.mailUnread,1);
  assert.ok(notices.rows.every(row=>row.kind!=="message"));
  await call("/api/inbox/seen",bob,{channel:"notifications",through:notices.latestMail});
  assert.equal((await (await call("/api/inbox",bob)).json()).mailUnread,1);
  addNotice(db,recipient,"pass",8,"Guest spot","Public party");
  const mixed=await (await call("/api/inbox",bob)).json();
  await call("/api/inbox/seen",bob,{channel:"mail",through:mixed.rows[0].id});
  const afterMail=await (await call("/api/inbox",bob)).json();
  assert.equal(afterMail.mailUnread,0);assert.equal(afterMail.unread,1);
  snapshot.prepare("UPDATE events SET is_private=1 WHERE id=42").run();
  const withdrawn=await (await call("/api/inbox",bob)).json();
  assert.equal(withdrawn.unread,0);
  assert.equal(withdrawn.rows.some(row=>row.kind==="pass"),false);

});

test("calendar export interprets Portland wall time without using the device zone",()=>{
  assert.equal(new Date(parsePacificDateTime("2026-11-29T18:00")).toISOString(),"2026-11-30T02:00:00.000Z");
  assert.equal(parsePacificDateTime("2026-03-08T02:30"),null);
  assert.equal(new Date(parsePacificDateTime("2026-11-01T01:30")).toISOString(),"2026-11-01T08:30:00.000Z");
});
