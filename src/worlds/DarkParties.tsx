import {useCallback,useEffect,useRef,useState} from "react";
import {worldRequest,preview} from "./worldService";
import {audiences} from "./AfterzHost";
import {demoState} from "./preview/demoState";
import {WorldCard} from "./WorldCard";
import {RoomChat,DarkReport} from "../inbox/RoomChat";
import {demoReported,setPreviewRoom} from "../inbox/previewRooms";
import {useDropIns} from "../components/dropins/DropIns";
import DrawerCollection from "../components/DrawerCollection";

type Spec={title:string;kind:string;area:string;starts:number;ends:number;audience:string;description:string;tags:string;rules:string;photo:string;capacity:number};
type Person={key:string;name:string};
type Party=Spec&{owner?:boolean;cohost?:"pending"|"accepted";hasCohost?:boolean;cohostPeople?:{id:number;name:string}[];id:number;spots:number;host:string;mine:boolean;meeting?:string;status:string;requests?:{id:number;name:string}[]};
const seed:Party={id:1,title:"Friday warm-up",kind:"My place",area:"Inner SE",starts:Date.now()+86400000,ends:Date.now()+108000000,audience:"Everyone 18+",description:"A low-key night before the weekend.",tags:"Music",rules:"Phones away.",photo:"No photos, ever",capacity:10,spots:4,host:"Anonymous",mine:false,status:""};
const demo=demoState("dark.parties",{rows:[seed,{...seed,id:2,title:"Listening Lounge · demo",cohost:"pending" as const}],picks:[] as string[],cohostChoices:[] as Person[]}),changed=()=>window.dispatchEvent(new Event("dark-parties"));
function useParties(){const [,tick]=useState(0);const state=demo.useValue(),[data,setData]=useState<typeof state|null>(null),[error,setError]=useState("");
  const load=useCallback(async()=>{if(preview)return;try{setData(await worldRequest("zaydark/parties"));setError("");}catch(e){setError((e as Error).message);}},[]);
  useEffect(()=>{let active=true;const refresh=()=>{if(active)void load();};refresh();window.addEventListener("dark-parties",refresh);const timer=setInterval(refresh,10000);return()=>{active=false;window.removeEventListener("dark-parties",refresh);clearInterval(timer);};},[load]);
  useEffect(()=>{const change=()=>{tick(n=>n+1);void load();};window.addEventListener("zaylist:dark-report",change);return()=>window.removeEventListener("zaylist:dark-report",change);},[load]);
  return {data:preview?{...state,rows:state.rows.filter(r=>!demoReported("party",r.id))}:data,error,load};
}
function PartyForm({onSaved,choices}:{onSaved:()=>void;choices:Person[]}){
  const nonce=useRef(crypto.randomUUID()),[error,setError]=useState(""),[busy,setBusy]=useState(false);
  return <form className="world-form-stack" onSubmit={async e=>{e.preventDefault();const d=new FormData(e.currentTarget),str=(k:string)=>String(d.get(k)||"").trim();
    const body={cohost:str("cohost"),title:str("title"),kind:str("kind"),area:str("area"),starts:new Date(str("starts")).getTime(),ends:new Date(str("ends")).getTime(),audience:str("audience"),description:str("description"),tags:str("tags"),rules:str("rules"),photo:str("photo"),capacity:Number(d.get("capacity")),meeting:str("meeting"),nonce:nonce.current};
    if(body.starts<=Date.now()||body.starts>Date.now()+10*86400000||body.ends<=body.starts){setError("Start within ten days and choose a later end.");return;}
    setBusy(true);try{if(preview){const id=-Date.now();demo.update(s=>({...s,rows:[{...body,cohost:undefined,id,spots:body.capacity,host:"You",mine:true,owner:true,hasCohost:!!body.cohost,status:""},...s.rows]}));setPreviewRoom("party",id,body.title,true,{expires:body.ends});}
      else await worldRequest("zaydark/parties",body);changed();onSaved();}catch(e){setError((e as Error).message);}finally{setBusy(false);}
  }}>
    <label>Party name<input name="title" className="wz-input" required maxLength={70}/></label>
    <label>Optional cohost<select className="wz-input" name="cohost"><option value="">Host solo</option>{choices.map(p=><option key={p.key} value={p.key}>{p.name}</option>)}</select></label><small>A cohost must accept. You can also invite an accepted guest later.</small>
    <label>Starts within ten days<input name="starts" className="wz-input" type="datetime-local" required/></label><label>Ends<input name="ends" className="wz-input" type="datetime-local" required/></label>
    <label>Location type<select name="kind" className="wz-input">{["My place","Adult venue","Other","On the go"].map(v=><option key={v}>{v}</option>)}</select></label>
    <label>Public area<input name="area" className="wz-input" required maxLength={70}/></label><label>Exact location · accepted guests only<input name="meeting" className="wz-input" required maxLength={180}/></label>
    <label>What kind of night?<textarea className="wz-input" name="description" required maxLength={600}/></label><label>Tags<input className="wz-input" name="tags" maxLength={120}/></label>
    <label>This party is for<select className="wz-input" name="audience" required defaultValue=""><option value="" disabled>Pick an audience</option>{audiences.map(v=><option key={v}>{v}</option>)}</select></label>
    <small>“For women” means all women. “For men” means all men.</small>
    <label>House rules<input name="rules" className="wz-input" maxLength={300}/></label><label>Photo policy<input name="photo" className="wz-input" required maxLength={180} defaultValue="No photos, ever"/></label>
    <label>Capacity<input className="wz-input" type="number" name="capacity" min={1} defaultValue={8} required/></label>
    <p>The host answers every request. Only accepted guests see the exact meeting point.</p>
    {error&&<p role="alert">{error}</p>}<button className="btn-word" disabled={busy}>Post party</button></form>;
}
function PartyDetail({id}:{id:number}){
  const {data,error,load}=useParties(),r=data?.rows.find(v=>v.id===id),[failure,setFailure]=useState(""),[busy,setBusy]=useState(false);
  async function act(which:string,b:Record<string,unknown>){setBusy(true);try{if(preview){demo.update(s=>({...s,rows:s.rows.map(v=>{
      if(v.id!==id)return v;
      if(which==="cohost"){
        if(b.action==="accept")return {...v,cohost:"accepted" as const,status:"accepted",mine:true,owner:false,meeting:"Demo meeting point · private entrance"};
        if(b.action==="decline")return {...v,cohost:undefined};
        return {...v,hasCohost:b.action==="offer"};
      }
      return {...v,status:b.action==="withdraw"?"":"pending"};
    })}));if(which==="cohost"&&b.action==="accept"&&r)setPreviewRoom("party",id,r.title,true,{expires:r.ends});}else await worldRequest("zaydark/parties/"+id+"/"+which,b);changed();await load();}catch(e){setFailure((e as Error).message);}finally{setBusy(false);}}
  if(!r)return <p>{error||(data?"This party is unavailable.":"Opening party…")}</p>;
  return <article className="world-form-stack"><p className="eyebrow">{r.area} · {new Date(r.starts).toLocaleString()}</p>
    <p>{r.description}</p><p>{r.audience} · {r.spots} spots</p><p>Hosted by {r.host}{r.tags?" · "+r.tags:""}</p>{r.rules&&<p>House rules · {r.rules}</p>}<p>Photo policy · {r.photo}</p>
    <p>Consent is the whole night. Anything can be stopped by anyone, at any time.</p>
    {r.cohost==="pending"&&<div className="world-action-rail"><span>You were invited to cohost.</span><button className="btn-word" disabled={busy} onClick={()=>act("cohost",{action:"accept"})}>Accept cohost role</button><button className="btn-word" disabled={busy} onClick={()=>act("cohost",{action:"decline"})}>Decline role</button></div>}
    {r.cohost==="accepted"&&<p>You cohost this party.</p>}
    {r.owner&&r.hasCohost&&<button className="btn-word" disabled={busy} onClick={()=>act("cohost",{action:"withdraw"})}>Remove cohost role or offer</button>}
    {r.owner&&!r.hasCohost&&r.cohostPeople?.map(p=><button key={p.id} disabled={busy} className="btn-word" onClick={()=>act("cohost",{action:"offer",guest:p.id})}>Invite {p.name} to cohost</button>)}
    {r.mine||r.status==="accepted"?<><p>Meeting point · {r.meeting}</p><RoomChat kind="party" refId={r.id} title={r.title}/></>:r.status?<><p role="status">{r.status==="declined"?"Thanks for asking — not this time.":"Your request is pending."}</p>
      {r.status==="pending"&&<button className="btn-word" disabled={busy} onClick={()=>act("guest",{action:"withdraw"})}>Withdraw</button>}</>:r.spots>0&&<button disabled={busy} className="btn-word" onClick={()=>act("guest",{action:"request"})}>Request to join</button>}
    {r.requests?.map(q=><div key={q.id}><span>{q.name}</span>{["accepted","declined"].map(v=><button key={v} className="btn-word" onClick={()=>act("decide",{request:q.id,status:v})}>{v==="accepted"?"Accept":"Decline kindly"}</button>)}</div>)}
    {!r.mine&&<DarkReport kind="party" refId={id}/>}
    {failure&&<p role="alert">{failure}</p>}</article>;
}
export function DarkParties(){
  const {data,error,load}=useParties(),{open,close}=useDropIns(),[failure,setFailure]=useState("");
  if(!data)return <p>{error||"Opening parties…"}</p>;
  async function setPicks(picks:string[]){try{if(preview)demo.update(s=>({...s,picks}));else await worldRequest("zaydark/parties/preferences",{picks});await load();}catch(e){setFailure((e as Error).message);}}
  const rows=data.rows.filter(r=>r.ends>Date.now()&&(r.mine||r.audience==="Everyone 18+"||data.picks.includes(r.audience)||r.status==="accepted"));
  return <div className="world-form-stack"><button className="btn-word" onClick={()=>open({id:"dark:host",presentation:"form",title:"Throw a private party",accent:"var(--red)",content:<PartyForm choices={data.cohostChoices||[]} onSaved={()=>close("dark:host")}/>})}>Throw a private party</button>
    <details><summary>My party audiences</summary>{audiences.slice(1).map(a=><label className="world-check" key={a}><input type="checkbox" checked={data.picks.includes(a)} onChange={e=>setPicks(e.target.checked?[...data.picks,a]:data.picks.filter(v=>v!==a))}/> {a}</label>)}</details>
    <DrawerCollection title="Private parties" rows={rows} render={r=><WorldCard key={r.id} title={r.title} kind={r.audience} meta={r.area+" · "+r.spots+" spots"} onOpen={()=>open({id:"dark:party:"+r.id,title:r.title,accent:"var(--red)",content:<PartyDetail id={r.id}/>})}/>}/>
    {!rows.length&&<p>No parties match tonight.</p>}{failure&&<p role="alert">{failure}</p>}</div>;
}
