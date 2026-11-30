import {useEffect,useRef,useState} from "react";
import {useStore, type Nav} from "../store";
import type {EventRow} from "../api";
import {OpenEvent} from "./Placez";
import {DrawerMiniCard} from "../components/board/DrawerMiniCard";
import {api} from "../api";
import BoardPushPin from "../mizzed/BoardPushPin";
import {edge,preview,SignIn,useRevealRecord,useWorldData,WorldFeedback} from "./worldService";
import "./worlds.css";

const yellow=edge("var(--afterz-yellow)");
type Room={id:number;name:string;mine:boolean;spots:number;status:string|null;second:boolean;meeting?:string;chat?:{id:number;name:string;body:string}[];requests?:{id:number;status:string;second:number;name:string}[]};
type Data={signedIn:boolean;discovery:boolean;open:boolean;rooms:Room[]};
interface Props {nav:Nav;active:boolean;pendingRoomId?:string|number|null;clearPendingRoom?:()=>void}
function LiveAfterz({nav,active,pendingRoomId,clearPendingRoom}:Props) {
  const {data,busy,change,error}=useWorldData<Data>("afterz",active);
  const {rsvps}=useStore();
  const [detail,setDetail]=useState<EventRow|null>(null);
  const opener=useRef<{element:HTMLElement; scroller:HTMLElement|null; top:number}|null>(null);
  function openSaved(event:EventRow,element:HTMLElement) {
    const scroller=element.closest<HTMLElement>(".drawer-scroll");
    opener.current={element,scroller,top:scroller?.scrollTop??0};
    nav.setDetent("full");setDetail(event);scroller?.scrollTo({top:0});
  }
  function closeSaved() {
    setDetail(null);
    nav.setDetent("rest");
    const target=opener.current;
    requestAnimationFrame(()=>{target?.scroller?.scrollTo({top:target.top});target?.element.focus({preventScroll:true});});
  }
  useEffect(()=>{if(!active || !data?.signedIn)setDetail(null);},[active,data?.signedIn]);
  const [saved,setSaved]=useState<EventRow[]>([]),[scheduleError,setScheduleError]=useState(false);
  useEffect(()=>{
    setSaved([]);setScheduleError(false);
    if(!active || !data?.signedIn || !rsvps.size) return;
    let current=true;
    void Promise.allSettled([...rsvps].map(id=>api.event(id))).then(results=>{
      if(!current)return;
      setSaved(results.flatMap(x=>x.status==="fulfilled"?[x.value]:[]).sort((a,b)=>a.date_start.localeCompare(b.date_start)));
      setScheduleError(results.some(x=>x.status==="rejected"));
    });
    return ()=>{current=false;};
  },[active,data?.signedIn,rsvps]);
  const [page,setPage]=useState("rooms"),[hosting,setHosting]=useState(false),[name,setName]=useState(""),[meeting,setMeeting]=useState(""),[seats,setSeats]=useState("4");
  const [chatDraft,setChatDraft]=useState<Record<number,string>>({});
  const [rows,setRows]=useState<any[]>([]),[body,setBody]=useState(""),[boardError,setBoardError]=useState(""),[sending,setSending]=useState(false);
  useEffect(()=>{if(pendingRoomId!=null) setPage("rooms");},[pendingRoomId]);
  const missing=useRevealRecord("afterz",pendingRoomId,!!data?.discovery && page==="rooms",clearPendingRoom);
  useEffect(()=>{
    if(!active || !data?.discovery || page!=="board") return;
    let alive=true;
    const load=()=>api.board("afterz").then(x=>{if(alive){setRows(x);setBoardError("");}}).catch(()=>{if(alive)setBoardError("Couldn’t load this board. Try again.");});
    void load(); const t=setInterval(load,8000); return ()=>{alive=false;clearInterval(t);};
  },[active,page,data?.discovery]);
  async function post() {
    if(sending || !body.trim()) return;
    setSending(true);
    try{const item=await api.postBoard("afterz","person",body.trim());setRows(old=>[item,...old.filter(row=>row.id!==item.id)]);setBody("");setBoardError("");}
    catch{setBoardError("Your post wasn’t saved. Try again.");}finally{setSending(false);}
  }
  return <>
  {detail && data?.signedIn && <div className="wz wz-open-state"><OpenEvent key={detail.id} e={detail} pool={saved} upcoming={saved}
    onClose={closeSaved} onOpen={setDetail} onGigz={()=>{closeSaved();nav.goWorld("placez");}} nav={nav}/></div>}
  <div className="wz az" style={detail?{...yellow,display:"none"}:yellow}>
    <div className="world-drawer-intro">
      <p className="eyebrow">Portland · Invitation only</p>
      <h3 className="display world-drawer-title">Where’s the Afterz?</h3>
    </div>
    {data?.discovery && <div className="world-drawer-rail" role="group" aria-label="Afterz pages">
      <button className="btn-word" aria-pressed={page==="rooms"} onClick={()=>setPage("rooms")}>Tonight</button>
      <button className="btn-word" aria-pressed={page==="board"} onClick={()=>setPage("board")}>Board</button>
    </div>}
    <WorldFeedback error={error}/>
    {missing && <p className="wz-row-sub">That room has closed.</p>}
    {!data && !error && <p role="status">Loading Afterz…</p>}
    {data && !data.discovery && (data.signedIn?<div className="az-room glass"><p className="wz-row-sub">Afterz discovery is for members 18 and older.</p><button className="btn-word" disabled={busy} onClick={()=>change("/discovery",{confirmed18:true})}>I’m 18+ · Discover Afterz</button></div>:<SignIn text="Sign in for Afterz"/>)}
    {page==="rooms" && data?.discovery && <>
      <section className="glass world-drawer-window">
        <p className="eyebrow">Invitation window · 9 PM to 6 AM</p>
        <h4 className="display world-drawer-title">{data.open?"Open now":"Opens at 9 PM"}</h4>
        <p className="wz-row-sub">{data.open?"Request a spot in a room below.":"Set a reminder on a listed room before doors."}</p>
      </section>
      <h4 className="eyebrow world-drawer-kicker">Tonight’s rooms</h4>
      {data.rooms.length===0 && <p className="wz-empty">No rooms posted for tonight.</p>}
      {data.rooms.map(r=><article className="az-room glass" key={r.id} id={"afterz-"+r.id} tabIndex={-1}>
        <header className="world-card-head">
          <div>{r.mine && <p className="eyebrow">Your room</p>}<h4 className="display az-room-name">{r.name}</h4></div>
          <p className="az-spots mono">{r.spots===0?"FULL":r.spots===1?"1 SPOT LEFT":r.spots+" SPOTS LEFT"}</p>
        </header>
        {!r.mine && data.signedIn && <div className="az-in">
          {!r.status && <button className="btn-word" disabled={busy} onClick={()=>change("/"+r.id+"/guest",{action:"remind"})}>Remind me</button>}
          {r.status==="reminded" && (data.open?<button className="btn-word" disabled={busy} onClick={()=>change("/"+r.id+"/guest",{action:"request"})}>I want to come</button>:<span className="az-meet">Reminder set for doors.</span>)}
          {r.status==="accepted" && <span className="chip az-in-chip">You’re in</span>}
          {r.status==="requested" && <span className="az-meet">Requested. Waiting for the host.</span>}
          {r.status==="revoked" && <p className="az-meet">The host revoked your invitation.</p>}
          {r.status==="declined" && <span className="az-meet">The host declined your request.</span>}
          {r.status==="waitlist" && <><span className="chip">Waitlist</span>{r.second?<span>Second noted.</span>:<button className="btn-word" disabled={busy} onClick={()=>change("/"+r.id+"/guest",{action:"second"})}>Second please</button>}</>}
          {r.status && !["declined","revoked"].includes(r.status) && <button className="btn-word" disabled={busy} onClick={()=>{if(confirm("Cancel your place or reminder for this room?")) void change("/"+r.id+"/guest",{action:"cancel"});}}>Cancel</button>}
        </div>}
        {r.meeting && <p className="az-meet">Meeting point · {r.meeting}</p>}
        {r.chat && <details><summary className="btn-word">Room chat</summary><div role="log">{r.chat.map(m=><p key={m.id}><b>{m.name}</b> {m.body}</p>)}</div>
          <form className="wz-btn-row" onSubmit={async e=>{e.preventDefault();if(await change("/"+r.id+"/chat",{body:chatDraft[r.id]}))setChatDraft(p=>({...p,[r.id]:""}));}}>
            <label className="mz-field-like">Room message<input className="wz-input" required maxLength={500} value={chatDraft[r.id]||""} onChange={e=>setChatDraft(p=>({...p,[r.id]:e.target.value}))}/></label>
            <button className="btn-word" disabled={busy}>Send</button></form></details>}
        {r.mine && <button className="btn-word" disabled={busy} onClick={()=>{if(confirm("Close this room and end all invitations?"))void change("/"+r.id+"/close",{});}}>Close room</button>}
        {r.mine && r.requests?.map(g=><div key={g.id} className="az-in">
          <span>{g.name} · {g.status}{g.second?" · second please":""}</span>
          {g.status==="accepted" && data.open && <button className="btn-word" disabled={busy} onClick={()=>{if(confirm("Revoke this invitation?"))void change("/"+r.id+"/requests/"+g.id,{status:"revoked"});}}>Revoke invitation</button>}
          {g.status!=="accepted" && data.open && <div className="wz-btn-row">
            {r.spots>0 && <button className="btn-word" disabled={busy} onClick={()=>change("/"+r.id+"/requests/"+g.id,{status:"accepted"})}>Accept</button>}
            {g.status!=="waitlist" && <button className="btn-word" disabled={busy} onClick={()=>change("/"+r.id+"/requests/"+g.id,{status:"waitlist"})}>Waitlist</button>}
            <button className="btn-word" disabled={busy} onClick={()=>{if(confirm("Decline this guest’s request?")) void change("/"+r.id+"/requests/"+g.id,{status:"declined"});}}>Decline</button>
          </div>}
        </div>)}
      </article>)}
      {!data.signedIn ? <SignIn text="Sign in for Afterz"/>:hosting?<form className="az-host-form glass" onSubmit={async e=>{
        e.preventDefault(); if(await change("",{name,meeting,seats:Number(seats)})){setHosting(false);setName("");setMeeting("");}
      }}>
        <p className="wz-row-sub">Afterz members can discover your room. Only accepted guests see the meeting point.</p>
        <label className="mz-field-like">Room name<input required className="wz-input" maxLength={60} value={name} onChange={e=>setName(e.target.value)}/></label>
        <label className="mz-field-like">Guest spots<input required type="number" min={1} max={1000} className="wz-input" value={seats} onChange={e=>setSeats(e.target.value)}/></label>
        <label className="mz-field-like">Private meeting point<input required className="wz-input" maxLength={200} value={meeting} onChange={e=>setMeeting(e.target.value)}/></label>
        <div className="wz-btn-row"><button className="btn-word" disabled={busy}>Open the room</button><button type="button" className="btn-word" onClick={()=>setHosting(false)}>Cancel</button></div>
      </form>:<button className="btn-word az-host-btn" onClick={()=>setHosting(true)}>Host an Afterz</button>}
    </>}
    {page==="rooms" && data?.discovery && data.signedIn && <section className="world-drawer-section" aria-label="Your RSVPs">
      <h4 className="eyebrow world-drawer-kicker">Your RSVPs</h4>
      {!!saved.length && <div className="world-drawer-scroll">{saved.map(event=><DrawerMiniCard key={event.id} event={event} now={Date.now()} onOpen={openSaved}/>)}</div>}
      {scheduleError && <p className="wz-empty">Some events couldn’t be loaded.</p>}
      {!rsvps.size && <p className="wz-empty">No events in your schedule yet.</p>}
    </section>}
    {page==="board" && data?.discovery && <section className="wz-board boardz-punk-scope fx" aria-label="Afterz board">
      {data?.signedIn ? <form className="wz-board-composer" onSubmit={e=>{e.preventDefault();void post();}}>
        <input aria-label="Afterz board post" value={body} maxLength={240} onChange={e=>setBody(e.target.value)}/><button className="btn-word" disabled={sending||!body.trim()}>Post</button>
      </form>:<SignIn text="Sign in to post"/>}
      <WorldFeedback error={boardError}/>{!boardError && !rows.length && <p className="wz-empty">No Afterz board posts yet.</p>}
      {rows.map(p=><div className="wz-post-wrap" key={p.id}><BoardPushPin postKey={"afterz-"+p.id}/><div className="wz-paper-post"><span className="wz-paper-body">{p.body}</span></div></div>)}
    </section>}
  </div></>;
}
export default function Afterz(props:Props) {return preview?<div className="wz az" style={yellow}><p className="az-window mono">DOORS 9 PM – 6 AM · PORTLAND</p><p className="eyebrow">Invitation · Tonight</p><p className="wz-empty">Sign in to see available rooms and manage invitations.</p><p className="eyebrow">Your RSVPs</p><p className="wz-empty">Your saved events appear here.</p></div>:<LiveAfterz {...props}/>;}
