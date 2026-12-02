import {useEffect,useState,useRef} from "react";
import type {DestinationCard} from "../api";
import {request,staticPreview} from "../community/client";
import {useDropIns} from "../components/dropins/DropIns";
import DrawerCollection from "../components/DrawerCollection";
import {demoState} from "./preview/demoState";
import {WorldCard} from "./WorldCard";
import {useAccount,openAccount} from "../you/account";

const path="/api/community/outdoor-invites",ink="var(--w-outzide)";
const options=["Nude-friendly","Either way","Keep it clothed"];
type Kind="Buddy"|"Outing";
type Invite={id:number;place:string;area:string;kind:Kind;title:string;starts:number;spots:number;clothing:string;difficulty:string;turnaround:string;meet?:string;mine:boolean;status?:string;requests?:{id:number;name:string;status:string}[]};
const samples=demoState<Invite[]>("outdoor.invites",[]);
function useInvites(){
  const demo=samples.useValue(),[rows,setRows]=useState<Invite[]>([]),[error,setError]=useState(""),account=useAccount();
  useEffect(()=>{if(staticPreview||!account)return;let alive=true;
    const load=()=>request<Invite[]>(path).then(r=>{if(alive){setRows(r);setError("");}}).catch(e=>{if(alive)setError(e.message);});
    load();window.addEventListener("outdoor-plans",load);return()=>{alive=false;window.removeEventListener("outdoor-plans",load);};},[account?.id]);
  return {rows:staticPreview?demo:account?rows:[],error:staticPreview?"":error};
}
export function OutdoorPost({kind,place,onSaved}:{kind:Kind;place:Pick<DestinationCard,"id"|"name">;onSaved:()=>void}){
  const [error,setError]=useState(""),[busy,setBusy]=useState(false),nonce=useRef(crypto.randomUUID());
  return <form className="world-form-stack" onSubmit={async e=>{e.preventDefault();if(busy)return;const d=new FormData(e.currentTarget),str=(key:string)=>String(d.get(key)||"").trim();
    const body={kind,place:place.id,title:str("title"),starts:new Date(str("starts")).getTime(),capacity:Number(d.get("capacity")||1),clothing:str("clothing"),difficulty:str("difficulty"),turnaround:str("turnaround"),meet:str("meet"),nonce:nonce.current};
    if(!Number.isFinite(body.starts)||body.starts<=Date.now()){setError("Choose a future start.");return;}
    setBusy(true);setError("");try{if(staticPreview)samples.update(rows=>[{...body,id:-Date.now(),area:place.name,spots:body.capacity,mine:true},...rows]);else await request(path,"POST",body);
      window.dispatchEvent(new Event("outdoor-plans"));onSaved();
    }catch(err){setError((err as Error).message);}finally{setBusy(false);}
  }}><p className="eyebrow">{place.name}</p>
    <label>{kind==="Buddy"?"Who would you like to go with?":"Outing title"}<input name="title" className="wz-input" required maxLength={120}/></label>
    <label>Start time<input name="starts" className="wz-input" type="datetime-local" required/></label>
    {kind==="Outing"&&<label>Guest spots<input name="capacity" className="wz-input" type="number" defaultValue={4} min={1} max={100} required/></label>}
    <label>Clothing preference<select className="wz-input" required defaultValue="" name="clothing"><option value="" disabled>Choose the plan</option>{options.map(v=><option key={v}>{v}</option>)}</select></label>
    <p className="wz-row-sub">Nudity preference is about the outing itself. Photos from the day follow Outzide’s normal photo rules.</p>
    <label>Difficulty<input name="difficulty" className="wz-input" required maxLength={100}/></label>
    <label>Turnaround plan<input name="turnaround" className="wz-input" required maxLength={120}/></label>
    <label>Meeting point · accepted guests only<input name="meet" className="wz-input" required maxLength={180}/></label>
    <p>First meet at the trailhead or somewhere public. Tell someone your plan.</p>
    {error&&<p role="alert">{error}</p>}<button className="btn-word" disabled={busy}>{kind==="Buddy"?"Post buddy invitation":"Post outing"}</button></form>;
}
function InviteDetail({id}:{id:number}){
  const {rows,error}=useInvites(),r=rows.find(x=>x.id===id),[failure,setFailure]=useState(""),[busy,setBusy]=useState(false);
  if(!r)return <p>{error||"Loading invitation…"}</p>;
  async function act(target:string,body:object){if(busy)return;setBusy(true);try{
    if(staticPreview)samples.update(a=>a.map(v=>v.id===id?{...v,status:"Pending"}:v));else await request(path+"/"+id+"/"+target,"POST",body);
    window.dispatchEvent(new Event("outdoor-plans"));setFailure("");
  }catch(err){setFailure((err as Error).message);}finally{setBusy(false);}}
  return <article className="world-form-stack"><p className="eyebrow">{r.area} · {r.clothing}</p><p>{new Date(r.starts).toLocaleString()} · {r.spots} spots</p>
    <p>Difficulty · {r.difficulty}</p><p>Turnaround · {r.turnaround}</p>
    {r.meet?<p>Meeting point · {r.meet}</p>:<p>The host shares the meeting point on acceptance.</p>}
    {r.mine?r.requests?.map(q=><div key={q.id}><p>{q.name} requested a spot</p>{["Accepted","Declined"].map(s=><button key={s} className="btn-word" disabled={busy} onClick={()=>act("decision",{request:q.id,status:s})}>{s==="Accepted"?"Accept":"Decline kindly"}</button>)}</div>):r.status?<p role="status">{r.status}</p>:r.spots>0&&<button className="btn-word" disabled={busy} onClick={()=>act("request",{})}>Request a spot</button>}
    {failure&&<p role="alert">{failure}</p>}</article>;
}
export function OutdoorBoard({places}:{places:DestinationCard[]}){
  const {rows,error}=useInvites(),[filter,setFilter]=useState(""),[place,setPlace]=useState(""),{open,close}=useDropIns(),account=useAccount();
  const dest=places.find(p=>p.id===place)||places[0];
  return <section className="world-form-stack"><label>Destination<select className="wz-input" value={dest?.id||""} onChange={e=>setPlace(e.target.value)}>{places.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
    <div className="world-action-rail">{(["Buddy","Outing"] as const).map(kind=><button key={kind} className="btn-word" onClick={()=>{if(!dest)return;if(!account){openAccount();return;}
      const id="outzide:create:"+kind;open({id,presentation:"form",title:kind==="Buddy"?"Find a buddy":"Host an outing",accent:ink,content:<OutdoorPost kind={kind} place={dest} onSaved={()=>close(id)}/>});}}>{kind==="Buddy"?"Find a buddy":"Host an outing"}</button>)}</div>
    <label>Clothing plan<select className="wz-input" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">All plans</option>{options.map(v=><option key={v}>{v}</option>)}</select></label>
    <DrawerCollection title="Buddies & outings" rows={rows.filter(v=>!filter||v.clothing===filter)} render={r=><WorldCard key={r.id} title={r.title} kind={r.kind+" · "+r.clothing} meta={r.area} onOpen={()=>open({id:"outzide:invite:"+r.id,title:r.title,accent:ink,content:<InviteDetail id={r.id}/>})}/>}/>
    {error&&<p role="alert">{error}</p>}</section>;
}
