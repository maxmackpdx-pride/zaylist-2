import AfterzSchedule from "./AfterzSchedule";
import {RideComposer} from "./Ridez";
import DrawerCollection from "../components/DrawerCollection";
import {useDropIns} from "../components/dropins/DropIns";
import {RoomCapacity,WorldCard,worldInk} from "./WorldCard";
import {useEffect,useState} from "react";
import type { Nav } from "../store";
import AfterzBoard from "./AfterzBoard";
import Demo from "./preview/Afterz";
import {preview,SignIn,useWorldData,WorldFeedback} from "./worldService";
import "./worlds.css";

const yellow=worldInk("var(--afterz-yellow)");
type Room={id:number;name:string;mine:boolean;spots:number;status:string|null;second:boolean;meeting?:string;chat?:{id:number;name:string;body:string}[];requests?:{id:number;status:string;second:number;name:string}[]};
type Data={signedIn:boolean;discovery:boolean;open:boolean;rooms:Room[]};
interface Props {nav:Nav;active:boolean;pendingRoomId?:string|number|null;clearPendingRoom?:()=>void}
type Panel={type:"room";id:number}|{type:"host"};
function LiveAfterz({nav,active,pendingRoomId,clearPendingRoom,panel}:Props & {panel?:Panel}) {
  const {open,close}=useDropIns();
  const {data,busy,change,error}=useWorldData<Data>("afterz",active);
  const [page,setPage]=useState("rooms"),[name,setName]=useState(""),[meeting,setMeeting]=useState(""),[seats,setSeats]=useState("4");
  const [chatDraft,setChatDraft]=useState<Record<number,string>>({});
  const [missing,setMissing]=useState(false);
  function openRoom(r:Room) {
    open({id:"afterz:"+r.id,title:r.name,accent:"var(--afterz-yellow)",content:<LiveAfterz nav={nav} active panel={{type:"room",id:r.id}}/>});
  }
  function openHost(){open({id:"afterz:host",title:"Host an Afterz",accent:"var(--afterz-yellow)",content:<LiveAfterz nav={nav} active panel={{type:"host"}}/>});}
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
      {data?.discovery && (panel.type==="host" ? <form className="az-host-form glass" onSubmit={async e=>{
        e.preventDefault(); if(await change("",{name,meeting,seats:Number(seats)})){close("afterz:host");}
      }}>
        <p className="wz-row-sub">Afterz members can discover your room. Only accepted guests see the meeting point.</p>
        <label className="mz-field-like">Room name<input required className="wz-input" maxLength={60} value={name} onChange={e=>setName(e.target.value)}/></label>
        <label className="mz-field-like">Guest spots<input required type="number" min={1} max={1000} className="wz-input" value={seats} onChange={e=>setSeats(e.target.value)}/></label>
        <label className="mz-field-like">Private meeting point<input required className="wz-input" maxLength={200} value={meeting} onChange={e=>setMeeting(e.target.value)}/></label>
        <div className="wz-btn-row"><button className="btn-word" disabled={busy}>Open the room</button><button type="button" className="btn-word" onClick={()=>close("afterz:host")}>Cancel</button></div>
      </form> : r ? <article className="az-room glass" key={r.id} id={"afterz-"+r.id} tabIndex={-1}>
        <h3 className="display az-room-name">{r.name}</h3>
        {r.mine && <p className="wz-row-sub">Hosted by you</p>}
        <p className="az-spots mono">{r.spots===0?"FULL":r.spots===1?"1 SPOT LEFT":r.spots+" SPOTS LEFT"}</p>
        {!r.mine && data?.signedIn && <div className="az-in">
          {!r.status && <button className="btn-word" disabled={busy} onClick={()=>change("/"+r.id+"/guest",{action:"remind"})}>Remind me</button>}
          {r.status==="reminded" && (data?.open?<button className="btn-word" disabled={busy} onClick={()=>change("/"+r.id+"/guest",{action:"request"})}>I want to come</button>:<span className="az-meet">Reminder set for doors.</span>)}
          {r.status==="accepted" && <span className="chip az-in-chip">You’re in</span>}
          {r.status==="requested" && <span className="az-meet">Requested. Waiting for the host.</span>}
          {r.status==="revoked" && <p className="az-meet">The host revoked your invitation.</p>}
          {r.status==="declined" && <span className="az-meet">The host declined your request.</span>}
          {r.status==="waitlist" && <><span className="chip">Waitlist</span>{r.second?<span>Second noted.</span>:<button className="btn-word" disabled={busy} onClick={()=>change("/"+r.id+"/guest",{action:"second"})}>Second please</button>}</>}
          {r.status && !["declined","revoked"].includes(r.status) && <button className="btn-word" disabled={busy} onClick={()=>{if(confirm("Cancel your place or reminder for this room?")) void change("/"+r.id+"/guest",{action:"cancel"});}}>Cancel</button>}
        </div>}
        {(r.mine || r.status==="accepted") && <button className="btn-word" onClick={()=>open({id:"ridez:afterz:"+r.id,title:"Plan a ride",accent:"var(--w-ridez)",content:<RideComposer nav={nav} destination=""/>})}>Plan a ride</button>}
        {r.meeting && <p className="az-meet">Meeting point · {r.meeting}</p>}
        {r.chat && <details><summary className="btn-word">Room chat</summary><div role="log">{r.chat.slice(-30).map(m=><p key={m.id}><b>{m.name}</b> {m.body}</p>)}</div>
          <form className="wz-btn-row" onSubmit={async e=>{e.preventDefault();if(await change("/"+r.id+"/chat",{body:chatDraft[r.id]}))setChatDraft(p=>({...p,[r.id]:""}));}}>
            <label className="mz-field-like">Room message<input className="wz-input" required maxLength={500} value={chatDraft[r.id]||""} onChange={e=>setChatDraft(p=>({...p,[r.id]:e.target.value}))}/></label>
            <button className="btn-word" disabled={busy}>Send</button></form></details>}
        {r.mine && <button className="btn-word" disabled={busy} onClick={()=>{if(confirm("Close this room and end all invitations?"))void change("/"+r.id+"/close",{});}}>Close room</button>}
        {r.mine && r.requests?.map(g=><div key={g.id} className="az-in">
          <span>{g.name} · {g.status}{g.second?" · second please":""}</span>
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
    <div className="wz-btn-row" role="group" aria-label="Afterz pages">{["rooms","board"].map(p=><button key={p} className="chip wz-cat-chip" aria-pressed={page===p} onClick={()=>setPage(p)}>{p}</button>)}</div>
    <p className="stub-note"><b>Sandbox</b> Rooms, guest decisions and board posts are saved here.</p>
    <WorldFeedback error={error}/>
    {missing && <p className="wz-row-sub">That room has closed.</p>}
    {!data && !error && <p role="status">Loading Afterz…</p>}
    {data && !data.discovery && (data.signedIn?<div className="az-room glass"><p className="wz-row-sub">Afterz discovery is for members 18 and older.</p><button className="btn-word" disabled={busy} onClick={()=>change("/discovery",{confirmed18:true})}>I’m 18+ · Discover Afterz</button></div>:<SignIn text="Sign in for Afterz"/>)}
    {page==="rooms" && data?.discovery && <>
      {data.rooms.length===0 && <p className="wz-empty">No rooms posted for tonight.</p>}
      <p className="az-spots mono">{data.open?"Doors open":"Doors open at 9 PM"}</p>
      <button className="btn-word" onClick={openHost}>Host an Afterz</button>
      <DrawerCollection title="Tonight’s rooms" rows={data.rooms} render={r=><WorldCard key={r.id} art={<RoomCapacity spots={r.spots}/>} kind={r.mine?"Hosted by you":"Afterz room"} title={r.name} meta={r.status || (r.spots?"Invitation by request":"Waitlist")} onOpen={()=>openRoom(r)}/>}/>
      <AfterzSchedule nav={nav}/>
    </>}
    {page==="board" && data?.discovery && <AfterzBoard signedIn={data.signedIn}/>}
  </div>;
}
export default function Afterz(props:Props) {return preview?<Demo {...props}/>:<LiveAfterz {...props}/>;}
