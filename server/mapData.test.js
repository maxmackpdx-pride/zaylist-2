// Run with node --test server/mapData.test.js.
import test from "node:test";
import assert from "node:assert/strict";
import Database from "better-sqlite3";
import {publicMapPlacements} from "./mapPlacements.js";
import {createConditionsService} from "./destinationConditions.js";
import {destinationAccess} from "./destinationAccess.js";

const now=Date.parse("2026-11-29T20:00:00Z");
const place={id:"state-park",name:"Park",lat:45.5,lng:-122.3,officialUrl:"https://stateparks.oregon.gov"};
function forecastService(period, updatedAt) {
  const calls=[];
  const fetcher=async url=>{
    calls.push(url);
    return {ok:true,json:async()=>({properties:url.includes("/points/") ? {forecast:"https://api.weather.gov/gridpoints/PQR/1,2/forecast"} : {updateTime:updatedAt,periods:[period]}})};
  };
  const read=createConditionsService({fetcher,lookup:id=>id===place.id?place:null,clock:()=>now});
  return {read,calls};
}
test("forecast is shared across simultaneous lookups, with honest missing observations",async()=>{
  const {read,calls}=forecastService({startTime:"2026-11-29T18:00Z",endTime:"2026-11-30T00:00Z",shortForecast:"Rain",windSpeed:"4 mph",temperature:null},"2026-11-29T19:00Z");
  const [a,b]=await Promise.all([read(place.id),read(place.id)]);
  assert.deepEqual(a,b); assert.equal(a.weather,"Rain");assert.equal(a.wind,"4 mph");assert.equal(a.access,null);
  assert.equal(await read("unknown"),null); await read(place.id); assert.equal(calls.length,2);
});
test("yesterday's forecast is never presented as current", async()=>{
  const {read}=forecastService({startTime:"2026-11-29T18:00Z",endTime:"2026-11-30T00:00Z",shortForecast:"Rain"},"2026-11-22T18:00Z");
  assert.equal((await read(place.id)).weather,null);
});
test("forest access requires a matching official ID, matching name, and consistent source statuses",async()=>{
  const forest={...place,id:"usfs-12.45"};
  const fetcher=statuses=>async()=>({ok:true,json:async()=>({features:statuses.map(([name,status])=>({attributes:{infra_cn:"12.45",recareaname:name,openstatus:status}}))})});
  assert.equal((await destinationAccess(forest,fetcher([["Park","seasonally closed"]]))).access,"Seasonally closed");
  assert.equal(await destinationAccess(forest,fetcher([["Other","open"]])),null);
  assert.equal(await destinationAccess(forest,fetcher([["Park","open"],["Park","closed"]])),null);
});
test("only unexpired, published placements of visible, unarchived records are returned",()=>{
  const db=new Database(":memory:");
  try {
    assert.deepEqual(publicMapPlacements(db),[]);
    db.exec(`CREATE TABLE housing_posts(id INTEGER, headline TEXT, status TEXT, hidden INTEGER, gone INTEGER);
      CREATE TABLE board_map_locations(board TEXT,post_id INTEGER,lat REAL,lng REAL,expires_at TEXT);
      CREATE TABLE board_post_archives(board TEXT,post_id INTEGER);`);
    for(let id=1;id<=6;id++) {
      db.prepare("INSERT INTO housing_posts VALUES(?,?,?,?,?)").run(id,"Post "+id,"ACTIVE",id===2?1:0,id===3?1:0);
      if(id!==6) db.prepare("INSERT INTO board_map_locations VALUES('houz',?,?,?,?)").run(id,45,-122,id===4?"2026-11-29T10:00Z":"2026-11-30T22:00Z");
    }
    db.prepare("INSERT INTO board_post_archives VALUES('housing',5)").run();
    assert.deepEqual(publicMapPlacements(db,new Date(now)).map(p=>p.postId),[1]);
  } finally { db.close(); }
});

test("member housing, gig, and market pins preserve exact IDs and publication limits", async()=>{
  const {initializeLocalMapPins,saveLocalMapPin,localMapPlacements}=await import("./mapPlacements.js");
  const {publicMarketPins}=await import("./market.js");
  const db=new Database(":memory:"),snap=new Database(":memory:");
  try {
    initializeLocalMapPins(db);
    snap.exec("CREATE TABLE businesses(id INTEGER PRIMARY KEY,name TEXT,active INTEGER,lat REAL,lng REAL,status TEXT)");
    snap.prepare("INSERT INTO businesses VALUES(?,?,?,?,?,?)").run(8,"Meeting place",1,45,-122,"OPEN");
    snap.prepare("INSERT INTO businesses VALUES(?,?,?,?,?,?)").run(9,"Closed place",1,45,-122,"CLOSED");
    db.exec("CREATE TABLE local_listings(id INTEGER PRIMARY KEY,kind TEXT,title TEXT,archived INTEGER)");
    db.exec("INSERT INTO local_listings VALUES(1,'housing','House',0),(2,'gig','Gig',0),(3,'housing','Private listing',0)");
    saveLocalMapPin(db,snap,1,8,now);saveLocalMapPin(db,snap,2,8,now);
    assert.throws(()=>saveLocalMapPin(db,snap,3,9,now),/published meeting point/);
    assert.deepEqual(localMapPlacements(db,snap,now).map(p=>[p.board,p.postId]),[["houz",-1],["gigz",-2]]);
    saveLocalMapPin(db,snap,1,null,now);
    assert.deepEqual(localMapPlacements(db,snap,now).map(p=>p.postId),[-2]);
    assert.deepEqual(localMapPlacements(db,snap,now+15*86400000),[]);
    saveLocalMapPin(db,snap,1,8,now+15*86400000);
    assert.equal(localMapPlacements(db,snap,now+15*86400000)[0].expiresAt,new Date(now+20*86400000).toISOString());
    db.exec("UPDATE local_listings SET archived=1 WHERE id=1");
    assert.deepEqual(localMapPlacements(db,snap,now+15*86400000),[]);
    db.exec("CREATE TABLE market_listings(id INTEGER PRIMARY KEY,family TEXT,title TEXT,lat REAL,lng REAL,status TEXT,expires_at TEXT)");
    db.exec("INSERT INTO market_listings VALUES(1,'sellz','Public',45,-122,'open','2099-01-01'),(2,'giftz','Pickup',45,-122,'selected','2099-01-01'),(3,'giftz','Private',NULL,NULL,'open','2099-01-01'),(4,'giftz','Past',45,-122,'open','2000-01-01')");
    assert.deepEqual(publicMarketPins(db).map(p=>[p.family,p.id,p.expiresAt]),[["sellz","member-1","2099-01-01"]]);
  } finally {db.close();snap.close();}
});
