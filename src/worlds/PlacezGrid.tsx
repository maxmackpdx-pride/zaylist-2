import {useEffect,useRef,useState,type ReactNode} from "react";
import type {BusinessRow,EventRow} from "../api";

const norm=(name?:string|null)=>(name||"").normalize("NFKC").toLocaleLowerCase().trim().replace(/\s+/g," ");
export function venueIndex(places:BusinessRow[],events:EventRow[]){
  const byName=new Map<string,BusinessRow[]>(),venues=new Map<number,BusinessRow>(),shows=new Map<number,EventRow[]>();
  for(const p of places){
    const key=norm(p.name);
    byName.set(key,[...(byName.get(key)||[]),p]);
  }
  for(const event of events){
    const candidates=byName.get(norm(event.venue_name));
    if(!candidates)continue;
    const place=candidates.length===1?candidates[0]:candidates.find(p=>p.address && norm(p.address)===norm(event.address));
    if(!place)continue;
    venues.set(event.id,place);
    const list=shows.get(place.id);
    if(list)list.push(event);else shows.set(place.id,[event]);
  }
  return {venues,shows};
}

export function GrowingGrid<T>({items,render,label,className,step=18}:{items:T[];render:(v:T,i:number)=>ReactNode;label:string;className:string;step?:number}){
  const [count,setCount]=useState(step),more=useRef<HTMLButtonElement>(null);
  useEffect(()=>{
    const el=more.current;if(!el||typeof IntersectionObserver==="undefined")return;
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting))setCount(n=>Math.min(items.length,n+step));
    },{rootMargin:"180px 0px"});
    observer.observe(el);return()=>observer.disconnect();
  },[count,items.length,step]);
  return <section aria-label={label}><div className={className}>{items.slice(0,count).map(render)}</div>
    {items.length>count&&<button type="button" className="btn-word placez-load" ref={more} onClick={()=>setCount(count+step)}>Show more {label.toLowerCase()}</button>}</section>;
}
