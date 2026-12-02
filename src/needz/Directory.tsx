import type {Nav} from "../store";
import {worldInk} from "../worlds/WorldCard";
import DrawerCollection from "../components/DrawerCollection";
import {useDropIns} from "../components/dropins/DropIns";
import { useEffect, useState, useCallback } from "react";
import { CRISIS_LINES, isCrisisQuery, rankForCrisis } from "./crisisSearch";

type Resource = {id:string;name:string;desc:string;scope:string;categories:string[];serviceTags?:string[];aliases?:string[];
  addr?:string;phone?:string;phoneLabel?:string;logo?:string;hours?:string;url?:string;howToStart?:string;
  locations?:{name:string;address:string;hours?:string;phone?:string}[];programs?:{name:string;desc?:string;scope?:string;addr?:string;phone?:string;phoneLabel?:string;url?:string}[];sourceChecked?:string;sourceUrl?:string};
type Directory = {categories:{id:string;name:string}[];resources:Resource[]};
let loading:Promise<Directory>|undefined;
export function loadResources() {
  return loading ??= fetch(import.meta.env.BASE_URL+"data/needz.json").then(r=>{
    if(!r.ok) throw new Error("Couldn’t load resources.");
    return r.json() as Promise<Directory>;
  }).catch(e=>{loading=undefined;throw e;});
}
const digits = (value:string) => value.replace(/\D/g,"");
const callLink = (value:string) => value.startsWith("tel:") ? value : "tel:"+value;
export function matchResources(resources:Resource[],query:string) {
  const term = query.trim().toLowerCase();
  const phone = /^[\d()+ .-]+$/.test(term) ? digits(term) : "";
  const text = (r:Resource) => [
    r.name, r.scope, r.desc, r.addr, r.phone, ...(r.aliases||[]), ...(r.serviceTags||[]),
    ...(r.programs||[]).flatMap(p=>[p.name,p.desc,p.scope,p.addr]),
    ...(r.locations||[]).flatMap(l=>[l.name,l.address]),
  ].filter(Boolean).join(" ").toLowerCase();
  const matches = (r:Resource) => text(r).includes(term) || (phone.length >= 3 &&
    [r.phone,...(r.programs||[]).map(p=>p.phone),...(r.locations||[]).map(l=>l.phone)].some(value=>value && digits(value).includes(phone)));
  return isCrisisQuery(term) ? rankForCrisis(resources,term,text,matches) : resources.filter(matches);
}
let landing={query:"",id:""};
export function focusResource(query="",id="") {
  landing={query,id};
  window.dispatchEvent(new Event("needz-focus"));
}

const starts=[
  {id:"home",title:"Housing & shelter",hint:"Rent, a place to stay",cats:["safety"],guide:"Check intake and hours with the provider before you visit."},
  {id:"food",title:"Food & groceries",hint:"Pantries, meals, SNAP",cats:["food"],guide:"Choose a pantry or meal program, then check its pickup hours."},
  {id:"health",title:"Health & care",hint:"Clinics, testing, coverage",cats:["health","mental-health","harm-reduction"],guide:"Choose a provider and check how to start care."},
  {id:"work",title:"Work & money",hint:"Jobs, bills, money help",cats:["money","legal"],guide:"Check the program’s coverage area and eligibility."},
  {id:"people",title:"Find your people",hint:"Groups and community",cats:["community","family","youth","arts"],guide:"Find a group and see how to join."},
  {id:"unsure",title:"I’m not sure",hint:"Help me find a start",cats:[],guide:"Search for what’s on your mind, or browse the services below."}
];
function Category({start,records,nav,openResource}:{start:typeof starts[number];records:Resource[];nav?:Nav;openResource:(r:Resource)=>void}){
  const [query,search]=useState("");
  const rows=matchResources(records.filter(r=>!start.cats.length || r.categories.some(c=>start.cats.includes(c))),query);
  return <section className="world-form-stack"><p className="eyebrow">How to start</p><p>{start.guide}</p>
    {start.id==="home" && nav && <button className="btn-word" onClick={()=>nav.goWorld("houz")}>Our Haüz listings</button>}
    <label>Find a service<input type="search" className="wz-input" value={query} onChange={e=>search(e.target.value)}/></label>
    {!rows.length&&<p>No services match this search.</p>}
    <ResourceRows rows={rows} show={openResource}/></section>;
}
function ResourceRows({rows,show}:{rows:Resource[];show:(r:Resource)=>void}){
  return <DrawerCollection title="Services" rows={rows} size={8} layout="list" render={r=>(
    <button key={r.id} className="world-front" onClick={()=>show(r)}><small>{r.scope}</small><strong>{r.name}</strong>{r.howToStart && <small>{r.howToStart}</small>}</button>)}/>;
}
export default function NeedzDirectory({nav}:{nav?:Nav}){
  const [focus,setFocus]=useState(()=>landing);
  const [data,setData]=useState<Directory|null>(null),[failed,error]=useState(false),[attempt,retry]=useState(0);
  const {open}=useDropIns();
  const openResource=useCallback((resource:Resource)=>open({
    id:"needz:"+resource.id,title:resource.name,accent:"var(--w-needz)",content:<ResourceDetails r={resource}/>
  }),[open]);
  useEffect(()=>{landing={query:"",id:""};const receive=()=>{setFocus(landing);landing={query:"",id:""};};
    window.addEventListener("needz-focus",receive);return()=>window.removeEventListener("needz-focus",receive);},[]);
  useEffect(()=>{let active=true;loadResources().then(d=>{if(active)setData(d);}).catch(()=>{if(active)error(true);});return()=>{active=false;};},[attempt]);
  useEffect(()=>{if(!focus.id || !data)return;const record=data.resources.find(r=>r.id===focus.id);
    if(record)openResource(record);setFocus(p=>({...p,id:""}));},[data,focus.id,openResource]);
  return <section className="wz needz-hub" style={worldInk("var(--w-needz)")}>
    <p className="eyebrow">Oregon</p><h2 className="display room-question">What do you need?</h2>
    <details className="needz-talk" open={isCrisisQuery(focus.query)||undefined}><summary className="btn-word">I need someone to talk to</summary>
      {CRISIS_LINES.map(l=><div key={l.name}><strong>{l.name}</strong><div className="wz-btn-row"><a href={"tel:"+l.tel}>Call {l.number}</a>{l.text&&<a href={l.text.href}>{l.text.label}</a>}</div></div>)}</details>
    {failed && <p role="alert">Couldn’t load resources. <button className="btn-word" onClick={()=>{error(false);retry(n=>n+1);}}>Retry</button></p>}
    {!data&&!failed && <p role="status">Loading resources…</p>}
    {focus.query&&data?<><button className="btn-word" onClick={()=>setFocus({query:"",id:""})}>All starting points</button><ResourceRows rows={matchResources(data.resources,focus.query)} show={openResource}/></>:data&&
      <div className="needz-starts">{starts.map(s=><button type="button" className="world-front" key={s.id} onClick={()=>open({id:"needz:start:"+s.id,title:s.title,accent:"var(--w-needz)",content:<Category start={s} records={data.resources} nav={nav} openResource={openResource}/>})}><strong>{s.title}</strong><small>{s.hint}</small></button>)}</div>}
  </section>;
}
function ResourceDetails({r}:{r:Resource}) {
  return <div className="needz-detail"><p>{r.desc}</p>
        {r.howToStart&&<p>{r.howToStart}</p>}{r.addr&&<p>{r.addr}</p>}{r.hours&&<p>{r.hours}</p>}
        {r.phone&&<p><a href={callLink(r.phone)}>{r.phoneLabel||"Call"} · {r.phone.replace(/^tel:/,"")}</a></p>}
        {r.url&&<p><a href={r.url} target="_blank" rel="noreferrer">Visit website</a></p>}
        {r.locations?.map((loc,i)=><div className="needz-entry" key={loc.name+i}>
          <strong>{loc.name}</strong><p>{loc.address}</p>{loc.hours&&<p>{loc.hours}</p>}
          {loc.phone&&<a href={callLink(loc.phone)}>{loc.phone.replace(/^tel:/,"")}</a>}
        </div>)}
        {r.programs?.map((program,i)=><div className="needz-entry" key={program.name+i}>
          <strong>{program.url?<a href={program.url} target="_blank" rel="noreferrer">{program.name}</a>:program.name}</strong>
          {program.desc&&<p>{program.desc}</p>}{program.addr&&<p>{program.addr}</p>}
          {program.phone&&<a href={callLink(program.phone)}>{program.phoneLabel||program.phone.replace(/^tel:/,"")}</a>}
        </div>)}
        {r.sourceChecked&&<small>Source checked {r.sourceChecked}</small>}
    </div>;
}
