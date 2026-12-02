import { useCallback, useEffect, useState } from "react";
import { api } from "../api";
import {HousingActions,ListingComposer} from "./ListingActions";
import { useStore, type Nav } from "../store";
import {useDropIns} from "../components/dropins/DropIns";
import DrawerCollection from "../components/DrawerCollection";
import {WorldCard, worldInk} from "./WorldCard";
import "./worlds.css";

const LABELS: Record<string,string>={rent:"Monthly rent",budget:"Budget",deposit:"Deposit",areas:"Areas",move_in:"Move-in",move_timeline:"Timing",beds:"Bedrooms",baths:"Bathrooms",parking:"Parking",outdoor:"Outdoor space",tags:"Tags",seeking:"Seeking",access:"Access",culture:"Household",living_style:"Living style"};
function lines(row:any,full=false) {
  const keys=full?Object.keys(LABELS):["rent","budget","areas","move_in"];
  return keys.flatMap(k=>{
    let value=row[k];
    if(value===null||value===undefined||value==="")return [];
    if(typeof value==="string" && value.trim().startsWith("[")){try{value=JSON.parse(value).join(", ");}catch{return [];}}
    if(k==="seeking" && !value)return [];
    if(["outdoor","parking"].includes(k) && typeof value==="string" && /^[A-Z_]+$/.test(value)){
      const phrase=value.toLowerCase().replaceAll("_"," ");value=phrase[0].toUpperCase()+phrase.slice(1);
    }
    return value!==""?[{label:LABELS[k],value:String(value)}]:[];
  });
}
function listingTitle(r:any){return r.headline||r.title||r.name||"Housing post";}


const intents:Record<string,string>={OFFERING:"Room available",LOOKING:"Looking for a room",FORMING:"Forming a household",MANAGED:"Managed property"};
function coverFor(row:any):string|undefined {
  let urls=row.photo_urls;
  if(typeof urls==="string"){try{urls=JSON.parse(urls);}catch{return;}}
  const cover=Array.isArray(urls)?urls[0]:undefined;
  if(typeof cover!=="string" || !cover)return;
  if(cover.startsWith("/hausing/demo/"))return import.meta.env.BASE_URL+cover.slice(1);
  return cover;
}

function HousingDetail({initial}:{initial:any}){
  const [row,setRow]=useState(initial);
  const {close}=useDropIns();
  useEffect(()=>{
    let alive=true;
    const refresh=()=>api.housing().then(rows=>{
      if(!alive)return;
      const current=rows.find(r=>r.id===initial.id);
      if(current)setRow(current);else close("houz:"+initial.id);
    }).catch(()=>{});
    window.addEventListener("listing-changed",refresh);
    return ()=>{alive=false;window.removeEventListener("listing-changed",refresh);};
  },[initial.id,close]);
  const cover=coverFor(row);
  return <article className="wz hz hz-open" style={worldInk("var(--w-houz)")} data-open-listing={row.id}>
    {cover && <img className="world-housing-photo" src={cover} alt="" loading="lazy"/>}
    <p className="eyebrow">{intents[row.type]||"Housing"}</p>
    <h3 className="display hz-title">{listingTitle(row)}</h3>
    {row.body && <p>{row.body}</p>}
    {row.description && row.description!==row.body && <p>{row.description}</p>}
    <dl className="hz-lines">{lines(row,true).map(l=><div className="hz-line" key={l.label}><dt className="mono">{l.label}</dt><dd>{l.value}</dd></div>)}</dl>
    <HousingActions id={row.id} onArchived={()=>close("houz:"+row.id)}/>
  </article>;
}

export default function Houz({active,pendingHouzId,clearPendingHouz,filter,onFilter}: {
  nav:Nav;active:boolean;filter:string;onFilter:(value:string)=>void;pendingHouzId?:number|null;clearPendingHouz?:()=>void;
}) {
  const {toast}=useStore();
  const {open}=useDropIns();
  const [failed,setFailed]=useState(false),[attempt,retry]=useState(0);
  const [rows,setRows]=useState<any[]>([]),[loaded,setLoaded]=useState(false);
  useEffect(()=>{
    if(!active)return;
    let alive=true;
    const load=()=>{setFailed(false);api.housing().then(value=>{if(alive)setRows(value);})
      .catch(()=>{if(alive)setFailed(true);}).finally(()=>{if(alive)setLoaded(true);});};
    load();
    window.addEventListener("listing-changed",load);
    return ()=>{alive=false;window.removeEventListener("listing-changed",load);};
  },[active,attempt]);
  const openListing=useCallback((row:any)=>open({id:"houz:"+row.id,title:listingTitle(row),accent:"var(--w-houz)",content:<HousingDetail initial={row}/>}),[open]);
  useEffect(()=>{
    if(!active || pendingHouzId==null || !loaded)return;
    const row=rows.find(r=>r.id===pendingHouzId);
    if(row)openListing(row);else toast("This listing is unavailable.");
    clearPendingHouz?.();
  },[active,loaded,pendingHouzId,rows,openListing,clearPendingHouz,toast]);
  const visible=filter?rows.filter(r=>r.type===filter):rows;
  return <div className="wz hz" style={worldInk("var(--w-houz)")}>
    <div className="world-action-rail" aria-label="Housing types">
      {[["","All listings"],...Object.entries(intents)].map(([key,label])=>
        <button type="button" key={key} className={"chip wz-cat-chip"+(key===filter?" is-on":"")} aria-pressed={key===filter} onClick={()=>onFilter(key)}>{label}</button>)}
    </div>
    {failed && <p role="alert">Couldn’t load housing. <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry</button></p>}
    {!loaded && <p role="status">Loading listings…</p>}
    {loaded && !failed && !visible.length && <p className="wz-empty">No listings in this category.</p>}
    <DrawerCollection key={filter} title={filter?intents[filter]:"Housing listings"} rows={visible} render={r=>{
      const cover=coverFor(r);
      return <WorldCard key={r.id} title={listingTitle(r)} kind={intents[r.type]||"Housing"} meta={lines(r).slice(0,2).map(l=>l.value).join(" · ")}
        art={cover?<img src={cover} alt="" loading="lazy"/>:null} onOpen={()=>openListing(r)}/>;
    }}/>
    <ListingComposer kind="housing" onSaved={()=>retry(n=>n+1)}/>
  </div>;
}
