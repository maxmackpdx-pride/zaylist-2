import FormCard from "../components/dropins/FormCard";
import {HouseholdRoster,PropertyManagerEntry,type RosterEntry} from "./HousingManagement";
import {useEffect,useRef,useState,type FormEvent} from "react";
import {openAccount,useAccount} from "../you/account";
import {edge,preview,WorldFeedback} from "./worldService";

type Kind="housing"|"gig";
type Entry={householdSize?:number;sourceUrl?:string;mapVenue?:number|null;type:string;title:string;body:string;area:string;price:string;date:string;openings:number;hasPhoto?:boolean};
type Ask={id:number;kind:string;status:string;note:string;name?:string;thread:number|null;createdAt?:number;nudged?:number};
type Detail={local:boolean;signedIn:boolean;mine:boolean;canReview?:boolean;type:string;openings:number;ask:Ask|null;requests?:Ask[];member?:boolean;sourceUrl?:string;edit?:Entry;
  workspace?:{id:number;kind:string;title:string;detail:string}[];members?:RosterEntry[]};
const labels:Record<string,string>={MANAGED:"Managed property",OFFERING:"Offering a room",LOOKING:"Looking for a place",FORMING:"Forming a household",POSTING_GIG:"Posting a gig",LOOKING_FOR_WORK:"Looking for work"};
const publishChange=(kind:Kind)=>window.dispatchEvent(new CustomEvent("listing-changed",{detail:kind}));
async function api<T>(path:string,body?:unknown):Promise<T>{
  const r=await fetch("/api/listings/"+path,body===undefined?{cache:"no-store"}:{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  const data=await r.json().catch(()=>null);
  if(!r.ok || data==null){if(r.status===401)openAccount();throw new Error(data?.error||"Couldn’t reach this listing. Try again.");}
  return data;
}
async function photoValue(file:File) {
  const bitmap=await createImageBitmap(file);
  try{
    const scale=Math.min(1,1050/Math.max(bitmap.width,bitmap.height));
    const c=document.createElement("canvas");c.width=Math.max(1,Math.round(bitmap.width*scale));c.height=Math.max(1,Math.round(bitmap.height*scale));
    const ctx=c.getContext("2d");if(!ctx)throw new Error("This photo could not be opened.");
    ctx.drawImage(bitmap,0,0,c.width,c.height);
    const data=c.toDataURL("image/jpeg",.78);
    if(data.length>850000)throw new Error("Choose a smaller photo.");return data;
  }finally{bitmap.close();}
}
function Form({kind,id,entry,managed,onSaved,onClose}:{kind:Kind;managed?:boolean;id?:number;entry?:Entry;onSaved:()=>void;onClose:()=>void}){
  const [form,setForm]=useState<Entry>(entry||{type:kind==="gig"?"POSTING_GIG":managed?"MANAGED":"OFFERING",title:"",body:"",area:"",price:"",date:"",openings:1});
  const [rules,setRules]=useState(false),[photo,setPhoto]=useState(""),[busy,setBusy]=useState(false),[reading,setReading]=useState(false),[error,setError]=useState("");
  const [venues,setVenues]=useState<{id:number;name:string}[]|null>(null);
  const [venueError,setVenueError]=useState(false);
  const [venueAttempt,setVenueAttempt]=useState(0);
  useEffect(()=>{
    const controller=new AbortController();
    setVenueError(false);
    fetch("/api/map/meeting-venues",{signal:controller.signal}).then(r=>{if(!r.ok)throw Error();return r.json();})
      .then(v=>{if(!controller.signal.aborted)setVenues(v);}).catch(()=>{if(!controller.signal.aborted)setVenueError(true);});
    return ()=>controller.abort();
  },[venueAttempt]);
  const photoVersion=useRef(0);
  const field=(name:keyof Entry,val:any)=>setForm(old=>({...old,[name]:val}));
  async function submit(e:FormEvent){e.preventDefault();if(busy||reading)return;setBusy(true);setError("");
    try{await api(kind+(id?"/"+id+"/edit":""),{...form,photo,acceptRules:rules});publishChange(kind);onSaved();}catch(e){setError((e as Error).message);}finally{setBusy(false);}
  }
  const selects=kind==="gig"?["POSTING_GIG","LOOKING_FOR_WORK"]:["OFFERING","LOOKING","FORMING"];
  const needsPhoto=kind==="housing" && ["LOOKING","OFFERING"].includes(form.type) && !entry?.hasPhoto;
  return <FormCard title={entry?"Edit listing":kind==="gig"?"Post to Gigz":"Post housing"} initiallyOpen onClose={onClose}><form className="az-host-form glass" style={edge(kind==="housing"?"var(--cyan)":"var(--violet)")} onSubmit={submit}>
    {!entry && !managed && <label className="mz-field-like">Post type<select aria-label="Post type" className="wz-input" value={form.type} onChange={e=>field("type",e.target.value)}>{selects.map(t=><option key={t} value={t}>{labels[t]}</option>)}</select></label>}
    <label className="mz-field-like">Headline<input className="wz-input" required maxLength={120} value={form.title} onChange={e=>field("title",e.target.value)}/></label>
    {form.type==="LOOKING" && <label>Household size<select className="wz-input" value={form.householdSize||0} onChange={e=>field("householdSize",Number(e.target.value))}><option value={0}>Two or three people</option><option value={2}>Two people</option><option value={3}>Three people</option></select></label>}
    {form.type==="MANAGED" && <label className="mz-field-like">Rental listing URL<input className="wz-input" type="url" required maxLength={500} value={form.sourceUrl||""} onChange={e=>field("sourceUrl",e.target.value)}/></label>}
    <label className="mz-field-like">Description<textarea className="wz-input" required maxLength={4000} value={form.body} onChange={e=>field("body",e.target.value)}/></label>
    <label className="mz-field-like">Neighborhood or area<input className="wz-input" maxLength={80} value={form.area} onChange={e=>field("area",e.target.value)}/></label>
    <label className="mz-field-like">{kind==="gig"?"Compensation":["OFFERING","MANAGED"].includes(form.type)?"Rent":"Budget"}<input className="wz-input" maxLength={80} value={form.price} onChange={e=>field("price",e.target.value)}/></label>
    <label className="mz-field-like">{kind==="gig"?"Gig date":"Move-in date"}<input className="wz-input" maxLength={80} value={form.date} onChange={e=>field("date",e.target.value)}/></label>
    {form.type==="FORMING" && <label className="mz-field-like">Openings<input className="wz-input" type="number" required min={0} max={12} value={form.openings} onChange={e=>field("openings",e.target.valueAsNumber)}/></label>}
    {kind==="housing" && <label className="mz-field-like">Cover photo<input className="wz-input" type="file" required={needsPhoto} accept="image/*" onChange={async e=>{
      const n=++photoVersion.current,file=e.target.files?.[0];setPhoto("");if(!file){setReading(false);return;}setReading(true);
      try{const next=await photoValue(file);if(n===photoVersion.current){setPhoto(next);setError("");}}catch{if(n===photoVersion.current)setError("Couldn’t read that photo. Choose a smaller image.");}finally{if(n===photoVersion.current)setReading(false);}
    }}/></label>}
    {venues && venues.length>0 && <label className="mz-field-like">Public map meeting point (optional)
      <select className="wz-input" value={form.mapVenue??""} onChange={e=>field("mapVenue",e.target.value?Number(e.target.value):null)}>
        <option value="">Keep off the map</option>{venues.map(v=><option key={v.id} value={v.id}>{v.name}</option>)}
      </select>
      <small>The pin marks this public venue. First placements last up to 14 days.</small>
    </label>}
    {venueError && <button type="button" className="btn-word" onClick={()=>setVenueAttempt(n=>n+1)}>Retry public meeting points</button>}
    {kind==="gig" && <label><input type="checkbox" required checked={rules} onChange={e=>setRules(e.target.checked)}/> Work and gigs only. PG-13. No personals.</label>}
    <WorldFeedback error={error}/><div className="wz-btn-row"><button className="btn-word" disabled={busy||reading||needsPhoto&&!photo}>{entry?"Save changes":"Publish"}</button></div>
  </form></FormCard>;
}
export function ListingComposer({kind,onSaved,trigger}:{kind:Kind;onSaved:()=>void;trigger?:(begin:()=>void)=>React.ReactNode}){
  const user=useAccount(),[open,setOpen]=useState(false),[managed,setManaged]=useState(false);
  if(preview)return null;
  const label=kind==="housing"?"Post housing":"Post to Gigz";
  const begin=()=>{setManaged(false);user?setOpen(true):openAccount();};
  return <>{trigger?trigger(begin):<button className="btn-word" disabled={user===undefined} onClick={begin}>{label}</button>}
    {open && user && <Form managed={managed} kind={kind} onSaved={()=>{setOpen(false);onSaved();}} onClose={()=>setOpen(false)}/>}
    {kind==="housing" && <PropertyManagerEntry onPublish={()=>{setManaged(true);setOpen(true);}}/>}</>;
}
function Actions({kind,id,onArchived}:{kind:Kind;id:number;onArchived?:()=>void}){
  const user=useAccount(),[data,setData]=useState<Detail|null>(null),[version,reload]=useState(0),[error,setError]=useState("");
  const [note,setNote]=useState(""),[busy,setBusy]=useState(false),[edit,setEdit]=useState(false),[thread,setThread]=useState<number|null>(null);
  const [workKind,setWorkKind]=useState("place"),[title,setTitle]=useState(""),[detail,setDetail]=useState("");
  const key=useRef("");
  useEffect(()=>{setData(null);setEdit(false);setThread(null);setNote("");key.current="";},[kind,id,user?.id]);
  useEffect(()=>{
    if(preview)return;let alive=true, seq=0;
    async function load(){const n=++seq;try{const d=await api<Detail>(kind+"/"+id);if(alive&&n===seq)setData(d);}catch(e){if(alive&&n===seq)setError((e as Error).message);}}
    void load();const poll=setInterval(load,7000);return ()=>{alive=false;clearInterval(poll);};
  },[kind,id,version,user?.id]);
  async function send(path:string,body:unknown) {
    if(busy)return;setBusy(true);setError("");
    try{const d=await api<{thread?:number}>(kind+"/"+id+path,body);if(d.thread)setThread(d.thread);reload(i=>i+1);publishChange(kind);window.dispatchEvent(new Event("inbox-changed"));return true;}
    catch(e){setError((e as Error).message);return false;}finally{setBusy(false);}
  }
  if(preview)return <p className="stub-note">Static preview · Messages and posting require the sandbox server.</p>;
  if(!data)return <p role="status">{error||"Loading listing actions…"}</p>;
  if(!data.local)return <div><p className="stub-note">Snapshot listing · The original poster has no linked sandbox account.</p>
    {data.sourceUrl && <a className="btn-word" href={data.sourceUrl} target="_blank" rel="noreferrer">Open original listing</a>}</div>;
  if(edit && data.edit)return <Form kind={kind} id={id} entry={data.edit} onSaved={()=>{setEdit(false);reload(i=>i+1);}} onClose={()=>setEdit(false)}/>;
  const ask=data.ask, acceptedThread=thread||ask?.thread;
  const chatLink=(threadId:number)=><a className="btn-word" href={"?open=inbox&thread="+threadId}>Open conversation</a>;
  function answer(a:Ask,action:string){
    if(["decline","withdraw"].includes(action)&&!confirm(action==="decline"?"Decline this request?":"Withdraw your request?"))return;
    void send("/requests/"+a.id,{action});
  }
  return <section aria-label={kind==="housing"?"Household actions":"Gig actions"}>
    <WorldFeedback error={error}/>
    {!data.signedIn && data.type!=="MANAGED" && <button className="btn-word" onClick={openAccount}>Sign in to respond</button>}
    {data.type==="MANAGED" && data.sourceUrl && <a className="btn-word" href={data.sourceUrl} target="_blank" rel="noopener noreferrer">View rental listing</a>}
    {data.canReview && <div>{data.mine && <div className="wz-btn-row"><button className="btn-word" onClick={()=>setEdit(true)}>Edit post</button>
      <button className="btn-word" disabled={busy} onClick={async()=>{if(confirm("Archive this listing?") && await send("/archive",{})){onArchived?.();}}}>Archive</button></div>}
      {data.requests?.map(a=><article className="rz-card glass" key={a.id}><p>{a.name} · {a.kind} · {a.status}</p><p>{a.note}</p>
        {a.status==="PENDING" && <div className="wz-btn-row"><button className="btn-word" disabled={busy} onClick={()=>answer(a,"accept")}>Accept</button>
          <button className="btn-word" disabled={busy} onClick={()=>answer(a,"decline")}>Decline</button></div>}{a.thread && chatLink(a.thread)}</article>)}
    </div>}
    {data.signedIn && data.type!=="MANAGED" && !data.mine && (kind==="gig" || !ask || ask.status==="WITHDRAWN") && <FormCard title={kind==="gig"?"Message poster":data.type==="FORMING"?(data.openings?"Ask to join":"Join waitlist"):"Request chat"}><form onSubmit={async e=>{
      e.preventDefault();key.current ||= crypto.randomUUID();
      if(await send("/request",{note,key:key.current,intent:data.type==="FORMING"?"JOIN":"CHAT"})){setNote("");key.current="";}
    }}><label className="mz-field-like">{kind==="housing"?"Request note":"Message the poster"}<textarea className="wz-input" required maxLength={1000} value={note} onChange={e=>{setNote(e.target.value);key.current="";}}/></label>
      <button className="btn-word" disabled={busy||!note.trim()}>{kind==="gig"?"Send message":data.type==="FORMING"?(data.openings?"Ask to join":"Join waitlist"):"Request chat"}</button>
    </form></FormCard>}
    {ask && <><p>{ask.kind} · {ask.status}</p>
      {(ask.status==="PENDING" || ask.status==="ACCEPTED" && ask.kind==="WAITLIST") && <button className="btn-word" disabled={busy} onClick={()=>answer(ask,"withdraw")}>Withdraw</button>}
      {ask.status==="PENDING" && !ask.nudged && Date.now()-(ask.createdAt||Date.now())>=2*86400000 && <button className="btn-word" disabled={busy} onClick={()=>answer(ask,"nudge")}>Nudge once</button>}</>}
    {acceptedThread && chatLink(acceptedThread)}
    {data.workspace && <details><summary className="btn-word">Household workspace</summary>
      <HouseholdRoster members={data.members||[]} lead={data.mine} canReview={!!data.canReview} busy={busy} send={body=>send("/roster",body)}/>
      {data.workspace.map(w=><p key={w.id}>{w.title} · {w.detail}</p>)}
      <FormCard title="Add to household workspace"><form onSubmit={async e=>{e.preventDefault();if(await send("/workspace",{kind:workKind,title,detail})){setTitle("");setDetail("");}}}>
        <label className="mz-field-like">Add to workspace<select className="wz-input" value={workKind} onChange={e=>{setWorkKind(e.target.value);setDetail("");}}><option value="place">Place</option><option value="date">Date</option></select></label>
        <label className="mz-field-like">Title<input className="wz-input" required maxLength={120} value={title} onChange={e=>setTitle(e.target.value)}/></label>
        <label className="mz-field-like">{workKind==="place"?"Place details":"Date"}<input className="wz-input" required type={workKind==="place"?"text":"date"} maxLength={120} value={detail} onChange={e=>setDetail(e.target.value)}/></label>
        <button className="btn-word" disabled={busy}>Add {workKind}</button>
      </form></FormCard></details>}
  </section>;
}
export function GigActions({id}:{id:number}){return <Actions kind="gig" id={id}/>;}
export function HousingActions({id,onArchived}:{id:number;onArchived:()=>void}){return <Actions kind="housing" id={id} onArchived={onArchived}/>;}
