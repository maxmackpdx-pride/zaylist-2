import { useEffect, useState } from "react";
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
export function focusResource(query="",id=""){landing={query,id};}

export default function NeedzDirectory(){
  const [start]=useState(()=>landing);
  const [q,query]=useState(start.query);
  const [id,select]=useState(start.id);
  const [cat,category]=useState("");
  const [data,setData]=useState<Directory|null>(null);
  const [failed,error]=useState(false);
  const [attempt,retry]=useState(0);
  useEffect(()=>{landing={query:"",id:""};let active=true;loadResources().then(d=>{if(active)setData(d);}).catch(()=>{if(active)error(true);});return()=>{active=false;};},[attempt]);
  useEffect(()=>{if(id && data)document.getElementById("needz-"+id)?.scrollIntoView({block:"nearest"});},[id,data]);
  const rows=matchResources((data?.resources||[]).filter(r=>!cat || r.categories.includes(cat)),q);
  return <section className="needz-hub">
    <label>Find a resource<input className="search-input" type="search" value={q} placeholder="Service, organization or phone" onChange={e=>{query(e.target.value);select("");}}/></label>
    {data && <label>Category<select className="search-input" value={cat} onChange={e=>category(e.target.value)}>
      <option value="">All resources</option>{data.categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>}
    <details open={isCrisisQuery(q)||undefined}><summary className="needz-row">Immediate help</summary>
      {CRISIS_LINES.map(l=><p key={l.name}><a href={"tel:"+l.tel}>{l.name} · {l.number}</a></p>)}</details>
    {failed && <p role="alert">Couldn’t load resources. <button className="btn-word" onClick={()=>{error(false);retry(n=>n+1);}}>Retry</button></p>}
    {!data&&!failed && <p role="status">Loading resources…</p>}
    {data&&!rows.length&&<p>No resources match this search.</p>}
    {rows.map(r=><div key={r.id} id={"needz-"+r.id}>
      <button type="button" className="needz-row" aria-expanded={id===r.id} onClick={()=>select(r.id===id?"":r.id)}>
        <span className="dir-row-main"><strong>{r.name}</strong><span>{r.scope}</span></span>
      </button>
      {id===r.id&&<div className="needz-detail"><p>{r.desc}</p>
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
      </div>}</div>)}
  </section>;
}
