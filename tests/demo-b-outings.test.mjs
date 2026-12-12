import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

function demo() {
  const window={demoCalendarNow:()=>new Date(2026,11,2,9),SPOTS:{lake:{name:'Lake'}}};
  const document={body:{dataset:{pov:'host'}},dispatchEvent(){}};
  const sessionStorage={getItem:()=>null,setItem(){}};
  class FormData {
    constructor(form){this.get=name=>form.elements[name]?.value}
  }
  runInNewContext(readFileSync(new URL('../b/outings.js',import.meta.url),'utf8'),
    {window,document,sessionStorage,FormData,crypto,Event});
  return {api:window.DemoOutings,actor:document.body.dataset};
}
function form(visibility) {
  const fields={visibility,title:'Hike',meet:'Hidden gate','public-area':'Lake',date:'2026-12-04',time:'11:30',cap:'8'};
  const elements=Object.fromEntries(Object.entries(fields).map(([key,value])=>['fc-'+key,{value,setCustomValidity(){}}]));
  return {elements,querySelector:()=>null,reportValidity:()=>true};
}
test('only the host can promote a private plan and public details exclude guests and exact location',()=>{
  const {api,actor}=demo();
  api.save(form('private'),'lake');
  const [{id}]=api.privatePlans();
  api.saveGuests(id,[{name:'Guest',status:'Going'}]);
  assert.equal(api.privatePlans()[0].guests[0].status,'Going');
  assert.equal(api.get(id),null);
  actor.pov='other';
  assert.equal(api.privatePlans().length,0);
  assert.equal(api.save(form('public'),'lake',id),null);
  assert.equal(api.all().length,0);
  actor.pov='host';
  api.save(form('public'),'lake',id);
  assert.equal(api.privatePlans().length,0);
  assert.equal(api.hostedPlans()[0].guests[0].name,'Guest');
  assert.equal(api.all().length,1);
  assert.equal(api.all()[0].meeting,'Lake');
  assert.doesNotMatch(JSON.stringify(api.all()),/Hidden gate|Guest/);
});
