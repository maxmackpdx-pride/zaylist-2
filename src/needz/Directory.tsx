import { useEffect, useState } from "react";
import { CRISIS_LINES, isCrisisQuery, rankForCrisis } from "./crisisSearch";

type Resource = {id:string;name:string;desc:string;scope:string;categories:string[];serviceTags?:string[];aliases?:string[];
  addr?:string;phone?:string;phoneLabel?:string;logo?:string;hours?:string;url?:string;howToStart?:string;
  locations?:{name:string;address:string;hours?:string}[];programs?:{name:string;desc?:string;url?:string}[];sourceChecked?:string;sourceUrl?:string};
type Directory = {categories:{id:string;name:string}[];resources:Resource[]};
let loading:Promise<Directory>|undefined;
export function loadResources() {
  return loading ??= fetch(import.meta.env.BASE_URL+"data/needz.json").then(r=>{
    if(!r.ok) throw new Error("Couldn’t load resources.");
    return r.json() as Promise<Directory>;
  }).catch(e=>{loading=undefined;throw e;});
}
export function matchResources(resources:Resource[], query:string){
  const text=(r:Resource)=>[r.name,r.scope,r.desc,r.phone,r.addr,...(r.aliases||[]),...(r.serviceTags||[])].filter(Boolean).join(" ").toLowerCase();
  const match=(r:Resource)=>text(r).includes(query.trim().toLowerCase()) || (/^[\d()+ .-]+$/.test(query) && query.replace(/\D/g,"").length>=3 && r.phone?.replace(/\D/g,"").includes(query.replace(/\D/g,"")));
  return isCrisisQuery(query)?rankForCrisis(resources,query,text,r=>!!match(r)):resources.filter(match);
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
        {r.phone&&<p><a href={r.phone}>{r.phoneLabel||"Call"} · {r.phone.replace(/^tel:/,"")}</a></p>}
        {r.url&&<p><a href={r.url} target="_blank" rel="noreferrer">Visit website</a></p>}
        {r.locations?.map((p,i)=><p key={i}>{p.name} · {p.address} {p.hours}</p>)}
        {r.programs?.map((p,i)=><p key={i}>{p.url?<a href={p.url} target="_blank" rel="noreferrer">{p.name}</a>:p.name} {p.desc}</p>)}
        {r.sourceChecked&&<small>Source checked {r.sourceChecked}</small>}
      </div>}</div>)}
  </section>;
}
