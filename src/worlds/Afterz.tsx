import {AfterzModeration,ManageInvites,InviteDecision} from "./AfterzInvites";
import {MemberDoor, RoomEntry} from "./MemberDoor";
import {RoomChat} from "../inbox/RoomChat";
import {AfterzHost,RoomFacts,audiences,type RoomSpec,type NightEvent} from "./AfterzHost";
import {takeAfterEvent} from "./worldHandoffs";
import type {EventRow} from "../api";
import AfterzSchedule from "./AfterzSchedule";
import {PartyRides} from "./PartyRides";
import DrawerCollection from "../components/DrawerCollection";
import {useDropIns} from "../components/dropins/DropIns";
import {RoomCapacity,WorldCard,worldInk} from "./WorldCard";
import {useEffect,useState} from "react";
import type { Nav } from "../store";
import AfterzBoard from "./AfterzBoard";
import Demo from "./preview/Afterz";
import {preview,worldRequest,useWorldData,WorldFeedback} from "./worldService";
import "./worlds.css";

const yellow=worldInk("var(--afterz-yellow)");
type Room=Partial<RoomSpec>&{id:number;name:string;mine:boolean;manage?:boolean;invite?:string;cohost?:string;hasCohost?:boolean;share?:string;spots:number;status:string|null;second:boolean;meeting?:string;chat?:{id:number;name:string;body:string}[];requests?:{id:number;status:string;second:number;name:string}[]};
type Data={canModerate?:boolean;events:NightEvent[];audiences:string[];signedIn:boolean;discovery:boolean;open:boolean;rooms:Room[]};
interface Props {nav:Nav;active:boolean;pendingRoomId?:string|number|null;clearPendingRoom?:()=>void}
type Panel={type:"room";id:number}|{type:"host";event?:EventRow|null};
function SharedInvitation({token,discovery,opened}:{token:string;discovery:boolean;opened:(id:number)=>Promise<void>}){
  const [card,setCard]=useState<{title:string;host:string;closes:number}|null>(null),[error,setError]=useState("");
  useEffect(()=>{let current=true;worldRequest<typeof card>("afterz/share/"+encodeURIComponent(token)).then(r=>{if(current)setCard(r);}).catch(e=>{if(current)setError(e.message);});return()=>{current=false;};},[token,discovery]);
  if(!card)return error?<p role="status">{error}</p>:null;
  return <article className="az-room glass"><h3>{card.title}</h3><p>{card.host} · closes {new Date(card.closes).toLocaleString()}</p>{discovery&&<button className="btn-word" onClick={async()=>{try{const r=await worldRequest<{id:number}>("afterz/share/"+encodeURIComponent(token),{});await opened(r.id);}catch(e){setError((e as Error).message);}}}>Open invitation</button>}{error&&<p role="alert">{error}</p>}</article>;
}
function LiveAfterz({nav,active,pendingRoomId,clearPendingRoom,panel}:Props & {panel?:Panel}) {
  const {open,close}=useDropIns();
  const {data,busy,change,error,read}=useWorldData<Data>("afterz",active);
  const [page,setPage]=useState("rooms");
  const [missing,setMissing]=useState(false);
  function openRoom(r:Room) {
    open({id:"afterz:"+r.id,title:r.name,accent:"var(--afterz-yellow)",content:<LiveAfterz nav={nav} active panel={{type:"room",id:r.id}}/>});
  }
  function openHost(event?:EventRow|null){open({id:"afterz:host",presentation:"form",title:"Host an Afterz",accent:"var(--afterz-yellow)",content:<LiveAfterz nav={nav} active panel={{type:"host",event}}/>});}
  useEffect(()=>{if(!active||!data?.discovery||panel)return;const receive=()=>{const event=takeAfterEvent();if(event)openHost(event);};receive();window.addEventListener("afterz-event",receive);return()=>window.removeEventListener("afterz-event",receive);},[active,data?.discovery,open,panel]);
  useEffect(()=>{
    if(pendingRoomId==null || !data?.discovery) return;
    const r=data.rooms.find(r=>String(r.id)===String(pendingRoomId));setMissing(!r);
    if(r)openRoom(r);
    clearPendingRoom?.();
  },[pendingRoomId,data?.discovery]);
  if(panel){
    const r=panel.type==="room" ? data?.rooms.find(r=>r.id===panel.id) : undefined;
    return <div className="wz az world-detail" style={yellow}><WorldFeedback error={error}/>
      {!data && !error && <p role="status">Loading room…</p>}
      {data && !data.discovery && <p className="wz-empty">Afterz discovery is required.</p>}
      {data?.discovery && (panel.type==="host" ? <AfterzHost events={data.events} event={panel.event} save={async value=>{if(await change("",value))close("afterz:host");}}/> : r ? <article className="az-room glass" key={r.id} id={"afterz-"+r.id} tabIndex={-1}>
        <RoomFacts r={r}/>
        {r.mine && <p className="wz-row-sub">Hosted by you</p>}
        <p className="az-spots mono">{r.spots===0?"FULL":r.spots===1?"1 SPOT LEFT":r.spots+" SPOTS LEFT"}</p>
        {r.invite&&<InviteDecision name={r.name} source={r.invite} onDecision={action=>change("/"+r.id+"/rsvp",{action})}/>}
        {r.cohost==="pending"&&<div className="world-action-rail"><span>Cohost invitation</span>{["accept","decline"].map(action=><button className="btn-word" key={action} onClick={()=>change("/"+r.id+"/cohost",{action})}>{action==="accept"?"Accept cohost role":"Decline role"}</button>)}</div>}
        {!r.invite && !r.mine && data?.signedIn && <div className="az-in">
          {!r.status && <button className="btn-word" disabled={busy} onClick={()=>change("/"+r.id+"/guest",{action:"remind"})}>Remind me</button>}
          {(!r.status || r.status==="reminded") && (data?.open?<button className="btn-word" disabled={busy} onClick={()=>change("/"+r.id+"/guest",{action:"request"})}>{r.spots || r.atMax==="Request only"?"Request a spot":"Join the waiting list"}</button>:<span className="az-meet">Reminder set for doors.</span>)}
          {r.status==="accepted" && <span className="chip az-in-chip">You’re in</span>}
          {r.status==="requested" && <span className="az-meet">Requested. Waiting for the host.</span>}
          {r.status==="revoked" && <p className="az-meet">The host revoked your invitation.</p>}
          {r.status==="declined" && <span className="az-meet">The host declined your request.</span>}
          {r.status==="waitlist" && <><span className="chip">Waitlist</span>{r.second?<span>Second noted.</span>:<button className="btn-word" disabled={busy} onClick={()=>change("/"+r.id+"/guest",{action:"second"})}>Second please</button>}</>}
          {r.status && !["declined","revoked"].includes(r.status) && <button className="btn-word" disabled={busy} onClick={()=>{if(confirm("Cancel your place or reminder for this room?")) void change("/"+r.id+"/guest",{action:"cancel"});}}>Cancel</button>}
        </div>}
        {(r.mine || r.status==="accepted") && <PartyRides room={r.id}/>}
        {r.meeting && <p className="az-meet">Meeting point · {r.meeting}</p>}
        {(r.mine||r.status==="accepted")&&<RoomChat kind="afterz" refId={String(r.id)} title={r.name}/>}
        {r.mine&&r.share&&<label>Private share link<input className="wz-input" readOnly value={location.origin+location.pathname+"?open=afterz&afterzInvite="+r.share} onFocus={e=>e.target.select()}/></label>}
        {r.mine&&<ManageInvites room={r.id} eventName={r.eventId?r.eventName:undefined}/>}
        {r.mine&&r.hasCohost&&<button className="btn-word" onClick={()=>change("/"+r.id+"/cohost",{action:"withdraw"})}>Remove cohost role or offer</button>}
        {r.mine && <button className="btn-word" disabled={busy} onClick={()=>{if(confirm("Close this room and end all invitations?"))void change("/"+r.id+"/close",{});}}>Close room</button>}
        {r.manage && r.requests?.map(g=><div key={g.id} className="az-in">
          <span>{g.name} · {g.status}{g.second?" · second please":""}</span>
          {r.mine&&r.theme==="Sex Party"&&!r.hasCohost&&g.status==="accepted"&&<button className="btn-word" onClick={()=>change("/"+r.id+"/cohost",{action:"offer",guest:g.id})}>Offer cohost role</button>}
          {g.status==="accepted" && data?.open && <button className="btn-word" disabled={busy} onClick={()=>{if(confirm("Revoke this invitation?"))void change("/"+r.id+"/requests/"+g.id,{status:"revoked"});}}>Revoke invitation</button>}
          {g.status!=="accepted" && data?.open && <div className="wz-btn-row">
            {r.spots>0 && <button className="btn-word" disabled={busy} onClick={()=>change("/"+r.id+"/requests/"+g.id,{status:"accepted"})}>Accept</button>}
            {g.status!=="waitlist" && <button className="btn-word" disabled={busy} onClick={()=>change("/"+r.id+"/requests/"+g.id,{status:"waitlist"})}>Waitlist</button>}
            <button className="btn-word" disabled={busy} onClick={()=>{if(confirm("Decline this guest’s request?")) void change("/"+r.id+"/requests/"+g.id,{status:"declined"});}}>Decline</button>
          </div>}
        </div>)}
      </article> : <p className="wz-empty">This room has closed.</p>)}
    </div>;
  }
  return <div className="wz az" style={yellow}>
    <p className="az-window mono">DOORS 9 PM – 6 AM · PORTLAND</p>
    <div className="wz-btn-row" role="group" aria-label="Afterz pages">{["rooms","board","my RSVPs"].map(p=><button key={p} className="chip wz-cat-chip" aria-pressed={page===p} onClick={()=>setPage(p)}>{p}</button>)}</div>
    <p className="stub-note"><b>Sandbox</b> Rooms, guest decisions and board posts are saved here.</p>
    <WorldFeedback error={error}/>
    {active&&new URLSearchParams(location.search).has("afterzInvite")&&<SharedInvitation token={new URLSearchParams(location.search).get("afterzInvite")!} discovery={!!data?.discovery} opened={async id=>{await read();open({id:"afterz:"+id,title:"Afterz invitation",accent:"var(--afterz-yellow)",content:<LiveAfterz nav={nav} active panel={{type:"room",id}}/>});}}/>}
    {missing && <p className="wz-row-sub">That room has closed.</p>}
    {!data && !error && <p role="status">Loading Afterz…</p>}
    {data && !data.discovery && (data.signedIn?<div className="az-room glass"><p className="wz-row-sub">Afterz discovery is for members 18 and older.</p><button className="btn-word" disabled={busy} onClick={()=>change("/discovery",{confirmed18:true})}>I’m 18+ · Discover Afterz</button></div>:<RoomEntry room="afterz" label="Sign in for Afterz"/>)}
    {page==="rooms" && data?.discovery && <>
      {data.rooms.length===0 && <p className="wz-empty">No rooms posted for tonight.</p>}
      <details className="world-form-stack"><summary>My party audiences</summary>{audiences.slice(1).map(a=><label key={a}><input type="checkbox" checked={data.audiences.includes(a)} disabled={busy} onChange={e=>change("/audiences",{picks:e.target.checked?[...data.audiences,a]:data.audiences.filter(x=>x!==a)})}/> {a}</label>)}</details>
      <p className="az-spots mono">{data.open?"Doors open":"Doors open at 9 PM"}</p>
      {data.canModerate&&<AfterzModeration/>}<ManageInvites/><button className="btn-word" onClick={()=>openHost()}>Host an Afterz</button>
      <DrawerCollection title="Tonight’s rooms" rows={data.rooms} render={r=><WorldCard key={r.id} art={<RoomCapacity spots={r.spots}/>} kind={r.theme || "Afterz room"} title={r.name} meta={r.invite?"You’re invited":r.area || r.status || (r.spots?"Invitation by request":"Waitlist")} onOpen={()=>openRoom(r)}/>}/>

    </>}
    {page==="my RSVPs" && data?.discovery && <AfterzSchedule nav={nav}/>}
    {page==="board" && data?.discovery && <AfterzBoard signedIn={data.signedIn}/>}
  </div>;
}
export default function Afterz(props:Props) {return preview?<MemberDoor room="afterz" label="Sign in for Afterz"><Demo {...props}/></MemberDoor>:<LiveAfterz {...props}/>;}
