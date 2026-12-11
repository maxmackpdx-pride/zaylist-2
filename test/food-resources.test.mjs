import test from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import {createFoodFinder,normalizeFoodResource,mountFoodResources} from '../server/foodResources.js';
const location=(id='pantry')=>({id,name:'Pantry',address:'1 Main St\nPortland, OR',website:['{}','javascript:alert(1)','https://pantry.example/order-online'],location_categories:[{id:4}],grouped_location_hours:[{days:[3],open_time:'2026-12-11T17:00',close_time:'2026-12-11T18:30'}],comment:'<p>Bring a bag &amp; ID</p>'});
test('normalizes provider details, rejects unsafe links, never invents open-now',()=>{
 const r=normalizeFoodResource(location());assert.equal(r.website,'https://pantry.example/order-online');assert.equal(r.hours[0],'Wed · 5:00 pm to 6:30 pm');assert.equal(r.notes,'Bring a bag & ID');assert.equal(r.address,'1 Main St Portland, OR');assert.ok(!('openNow' in r));assert.equal(normalizeFoodResource({id:'pin',name:'Pin'}),null);
});
test('slices detailed pages, removes mismatched categories, deduplicates and caches requests',async()=>{
 let calls=0;const f=createFoodFinder(async u=>{calls++;assert.equal(u.searchParams.get('user_search'),'97215');return {ok:true,json:async()=>({locations:[{id:'pin',name:'Pin'},location('page-two'),{...location('meal'),location_categories:[{id:2}]}],meta:{pagination:{page:2,count:1,total_pages:3}}})};});
 const [a,b]=await Promise.all([f('97215','groceries',2),f('97215','groceries',2)]);assert.equal(calls,1);assert.equal(a.resources[0].id,'page-two');assert.deepEqual(a,b);await f('97215','groceries',2);assert.equal(calls,1);
});
test('SNAP uses campaign data, stale cache is dated and expires after 24 hours',async()=>{
 let now=1000,failed=false;const f=createFoodFinder(async u=>{assert.equal(u.searchParams.get('active_campaign'),'true');if(failed)throw Error();return {ok:true,json:async()=>({locations:[location()],meta:{pagination:{page:1,count:1,total_pages:1}}})};},()=>now);
 const first=await f('98660','snap');failed=true;now+=1800001;const stale=await f('98660','snap');assert.equal(stale.stale,true);assert.equal(stale.fetchedAt,first.fetchedAt);now+=86400000;await assert.rejects(f('98660','snap'));
});
test('validates ZIP, type and page before lookup; failure includes a source fallback',async t=>{
 const app=express();let calls=0;mountFoodResources(app,{finder:async()=>{calls++;throw Error('offline');}});const server=app.listen(0);t.after(()=>server.close());const base=`http://127.0.0.1:${server.address().port}/api/food-resources`;
 for(const q of ['zip=abc','zip=97215&type=invalid','zip=97215&page=0'])assert.equal((await fetch(base+'?'+q)).status,400);assert.equal(calls,0);
 const res=await fetch(base+'?zip=97215');assert.equal(res.status,503);assert.match((await res.json()).sourceUrl,/q=97215/);
});
