import {useEffect,useState} from "react";
import {useDropIns} from "../components/dropins/DropIns";
import {worldRequest,preview} from "./worldService";
import {demoState} from "./preview/demoState";

type Person={name:string;handle:string;always:boolean};
const people=demoState<Person[]>("afterz.people",[{name:"Rowan",handle:"rowan",always:false},{name:"Jordan M.",handle:"jordan",always:false}]);
export const outbox=demoState<Record<string,string[]>>("afterz.invite-outbox",{});
export function PrivateInvites({room,eventName}:{room?:string|number;eventName?:string}){
  const demoPeople=people.useValue(),[remote,setRemote]=useState<Person[]>([]),[error,setError]=useState(""),[message,setMessage]=useState(""),[busy,setBusy]=useState(false);
  const load=async()=>{if(!preview){const r=await worldRequest<{people:Person[]}>("afterz/people");setRemote(r.people);}};
  useEffect(()=>{load().catch(e=>setError(e.message));},[]);
  async function doIt(handle:string,action:"always"|"direct"|"event",always=false){
    setBusy(true);setError("");try{
      if(action==="always"){if(preview)people.update(rows=>rows.map(p=>p.handle===handle?{...p,always}:p));else await worldRequest("afterz/always",{handle,always});await load();}
      else if(preview){outbox.update(s=>({...s,[String(room)]:[...new Set([...(s[String(room)]||[]),action==="event"?"@event":handle])]}));}
      else await worldRequest("afterz/"+room+"/invite",{source:action,handle});
      setMessage(action==="always"?"List saved.":"Invitation sent to eligible people.");
    }catch(e){setError((e as Error).message);}finally{setBusy(false);}
  }
  const rows=preview?demoPeople:remote;
  return <div className="world-form-stack">{room&&eventName&&<button className="btn-word" disabled={busy} onClick={()=>doIt("","event")}>Invite everyone who was at {eventName}</button>}
    <p>People on your Always Invited list receive an invitation each time you host. Their RSVP can take them past a full house or waiting list.</p>
    {rows.length===0&&<p>Follow someone with a published profile to add them here.</p>}
    {rows.map(p=><div key={p.handle}><label className="world-check"><input type="checkbox" disabled={busy} checked={p.always} onChange={e=>doIt(p.handle,"always",e.target.checked)}/> {p.name} · Always Invited</label>{room&&<button className="btn-word" disabled={busy} onClick={()=>doIt(p.handle,"direct")}>Invite {p.name}</button>}</div>)}
    {message&&<p role="status">{message}</p>}{error&&<p role="alert">{error}</p>}</div>;
}
export function ManageInvites({room,eventName}:{room?:string|number;eventName?:string}){
  const {open}=useDropIns();return <button className="btn-word" onClick={()=>open({id:"afterz:people",title:room?"Invite people":"Always Invited",presentation:"form",accent:"var(--afterz-yellow)",content:<PrivateInvites room={room} eventName={eventName}/>})}>{room?"Invite people":"Always Invited"}</button>;
}
export function InviteDecision({name,source,onDecision}:{name:string;source:string;onDecision:(v:"accept"|"decline")=>Promise<boolean>|boolean}){
  const {open,close}=useDropIns(),id="afterz:rsvp:"+name;
  return <button className="btn-word" onClick={()=>open({id,title:"You’re invited",accent:"var(--afterz-yellow)",presentation:"float",content:<Rsvp name={name} source={source} decide={async v=>{if(await onDecision(v))close(id);}}/>})}>Review invitation</button>;
}
function Rsvp({name,source,decide}:{name:string;source:string;decide:(v:"accept"|"decline")=>Promise<void>}){
  const [busy,setBusy]=useState(false),[error,setError]=useState("");
  async function answer(v:"accept"|"decline"){setBusy(true);try{await decide(v);}catch(e){setError((e as Error).message);}finally{setBusy(false);}}
  return <div className="world-form-stack"><p className="eyebrow">{source==="always"?"Always Invited":source==="event"?"Event invite":"Private invite"}</p><h3>{name}</h3>{source==="always"&&<p>Your place is available even when the room is full.</p>}<div className="world-action-rail"><button className="btn-word" disabled={busy} onClick={()=>answer("decline")}>Not tonight</button><button className="btn-word" disabled={busy} onClick={()=>answer("accept")}>RSVP</button></div>{error&&<p role="alert">{error}</p>}</div>;
}
export function useDemoAlways(){return people.useValue().filter(p=>p.always).map(p=>p.handle);}

export function AfterzModeration(){
  const {open,close}=useDropIns();return <button className="btn-word" onClick={()=>open({id:"afterz:moderate",title:"Afterz moderation",presentation:"form",accent:"var(--afterz-yellow)",content:<RestrictionForm done={()=>close("afterz:moderate")}/>})}>Afterz moderation</button>;
}
function RestrictionForm({done}:{done:()=>void}){
  const [error,setError]=useState(""),[busy,setBusy]=useState(false);
  return <form className="world-form-stack" onSubmit={async e=>{e.preventDefault();const d=new FormData(e.currentTarget);setBusy(true);try{await worldRequest("afterz/moderation",{handle:d.get("handle"),ban:d.get("decision")==="ban"});done();}catch(e){setError((e as Error).message);}finally{setBusy(false);}}}>
    <label>Member handle<input className="wz-input" name="handle" required maxLength={35}/></label><label>Afterz access<select name="decision" className="wz-input"><option value="ban">Restrict Afterz access</option><option value="restore">Restore Afterz access</option></select></label>
    {error&&<p role="alert">{error}</p>}<button className="btn-word" disabled={busy}>Save decision</button></form>;
}
