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

export default function NeedzDirectory(){
  const [focus,setFocus]=useState(()=>landing);
  const [cat,category]=useState("");
  const [data,setData]=useState<Directory|null>(null);
  const [failed,error]=useState(false);
  const [attempt,retry]=useState(0);
  const {open}=useDropIns();
  const openResource=useCallback((resource:Resource)=>open({
    id:"needz:"+resource.id, title:resource.name, accent:"var(--w-needz)", content:<ResourceDetails r={resource}/>
  }),[open]);
  useEffect(()=>{
    landing={query:"",id:""};
    const receive=()=>{setFocus(landing);category("");landing={query:"",id:""};};
    window.addEventListener("needz-focus",receive);
    return ()=>window.removeEventListener("needz-focus",receive);
  },[]);
  useEffect(()=>{let active=true;loadResources().then(d=>{if(active)setData(d);}).catch(()=>{if(active)error(true);});return()=>{active=false;};},[attempt]);
  useEffect(()=>{
    if(!focus.id || !data)return;
    const record=data.resources.find(r=>r.id===focus.id);
    if(record)openResource(record);
    setFocus(previous=>({...previous,id:""}));
  },[data,focus.id,openResource]);
  const rows=matchResources((data?.resources||[]).filter(r=>!cat || r.categories.includes(cat)),focus.query);
  return <section className="needz-hub">
    <details open={isCrisisQuery(focus.query)||undefined}><summary className="needz-row">Immediate help</summary>
      {CRISIS_LINES.map(l=><p key={l.name}><a href={"tel:"+l.tel}>{l.name} · {l.number}</a></p>)}</details>
    {data && <nav className="world-section-rail" aria-label="Resource categories">
      {[{id:"",name:"All"},...data.categories].map(item=><button className="chip" key={item.id} aria-pressed={cat===item.id}
        onClick={()=>{category(item.id);setFocus({id:"",query:""});}}>{item.name}</button>)}
    </nav>}
    {failed && <p role="alert">Couldn’t load resources. <button className="btn-word" onClick={()=>{error(false);retry(n=>n+1);}}>Retry</button></p>}
    {!data&&!failed && <p role="status">Loading resources…</p>}
    {data&&!rows.length&&<p>No services match this selection.</p>}
    <DrawerCollection title="Services" key={cat+focus.query} rows={rows} size={8} layout="list" render={r=>(
      <button key={r.id} className="world-front" onClick={()=>openResource(r)}>
        <small>{r.scope}</small><strong>{r.name}</strong>{r.howToStart && <small>{r.howToStart}</small>}
      </button>)}/>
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
