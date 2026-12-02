import {MemberDoor} from "./MemberDoor";
import {housingDrafts,PreviewHouseForm,PreviewHouseActions} from "./preview/Housing";
import HouseholdIntroductions from "./HouseholdIntroductions";
import {preview} from "./worldService";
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
  const draftRows=housingDrafts.useValue();
  const current=preview?draftRows.find(r=>r.id===row.id)||row:row;
  const cover=coverFor(current);
  return <article className="wz hz hz-open" style={worldInk("var(--w-houz)")} data-open-listing={current.id}>
    {cover && <img className="world-housing-photo" src={cover} alt="" loading="lazy"/>}
    <p className="eyebrow">{intents[current.type]||"Housing"}</p>

    {current.body && <p>{current.body}</p>}
    {current.description && current.description!==current.body && <p>{current.description}</p>}
    <dl className="hz-lines">{lines(current,true).map(l=><div className="hz-line" key={l.label}><dt className="mono">{l.label}</dt><dd>{l.value}</dd></div>)}</dl>
    {preview?<MemberDoor label="Sign in for household actions"><PreviewHouseActions row={current}/></MemberDoor>:<HousingActions id={current.id} onArchived={()=>close("houz:"+current.id)}/>}
  </article>;
}

export default function Houz({active,pendingHouzId,clearPendingHouz,filter,onFilter}: {
  nav:Nav;active:boolean;filter:string;onFilter:(value:string)=>void;pendingHouzId?:number|null;clearPendingHouz?:()=>void;
}) {
  const {toast}=useStore();
  const {open,close}=useDropIns();
  const local=housingDrafts.useValue(),[ceiling,setCeiling]=useState(""),[area,setArea]=useState(""),[openings,setOpenings]=useState("");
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
  const openListing=useCallback((row:any)=>open({id:"houz:"+row.id,remember:true,title:listingTitle(row),accent:"var(--w-houz)",content:<HousingDetail initial={row}/>}),[open]);
  useEffect(()=>{
    if(!active || pendingHouzId==null || !loaded)return;
    const row=(preview?[...local,...rows]:rows).find(r=>r.id===pendingHouzId);
    if(row)openListing(row);else toast("This listing is unavailable.");
    clearPendingHouz?.();
  },[active,loaded,pendingHouzId,rows,local,openListing,clearPendingHouz,toast]);
  const combined=preview?[...local,...rows]:rows;
  const visible=combined.filter(r=>{
    const amount=String(r.rent||r.budget||"").replaceAll(",","").match(/\d+(?:\.\d+)?/);
    return (!filter||r.type===filter)&&(!ceiling||!!amount&&Number(amount[0])<=Number(ceiling))&&(!area||String(r.areas||"").toLowerCase().includes(area.trim().toLowerCase()))&&(!openings||Number(r.seeking)>=Number(openings));
  });
  return <div className="wz hz" style={worldInk("var(--w-houz)")}>
    <div className="housing-search">
      <label className="housing-intent"><span>Housing type</span>
        <select value={filter} onChange={e=>onFilter(e.target.value)}>
          <option value="">All listings</option>{Object.entries(intents).map(([key,label])=><option value={key} key={key}>{label}</option>)}
        </select>
      </label>
      <details className="housing-filters"><summary>Filters{(ceiling || area || openings) && " •"}</summary><div className="world-form-stack">
        <label>Monthly rent or budget ceiling<input type="number" min={0} className="wz-input" value={ceiling} onChange={e=>setCeiling(e.target.value)}/></label>
        <label>Area<input className="wz-input" value={area} onChange={e=>setArea(e.target.value)}/></label>
        <label>Minimum openings<input type="number" className="wz-input" min={0} max={12} value={openings} onChange={e=>setOpenings(e.target.value)}/></label>
        </div></details>
    </div>
    {failed && <p role="alert">Couldn’t load housing. <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry</button></p>}
    {!loaded && <p role="status">Loading listings…</p>}
    {loaded && !failed && !visible.length && <p className="wz-empty">No listings in this category.</p>}
    <DrawerCollection key={filter} layout="list" title={filter?intents[filter]:"Housing listings"} rows={visible} render={r=>{
      const cover=coverFor(r);
      return <WorldCard key={r.id} title={listingTitle(r)} kind={intents[r.type]||"Housing"} meta={lines(r).slice(0,2).map(l=>l.value).join(" · ")}
        art={cover?<img src={cover} alt="" loading="lazy"/>:null} onOpen={()=>openListing(r)}/>;
    }}/>
    {preview?<MemberDoor label="Sign in to post housing"><button className="btn-word" onClick={()=>open({id:"houz:post",title:"Post housing",accent:"var(--w-houz)",presentation:"form",content:<PreviewHouseForm onSaved={()=>{onFilter("");setArea("");setOpenings("");setCeiling("");close("houz:post");}}/>})}>Post housing</button></MemberDoor>:<ListingComposer kind="housing" onSaved={()=>retry(n=>n+1)}/>}
    <HouseholdIntroductions/>
  </div>;
}
