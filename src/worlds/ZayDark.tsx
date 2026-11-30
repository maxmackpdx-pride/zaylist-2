import {useEffect,useRef,useState} from "react";
import type {Nav} from "../store";
import AdultContentGate from "./AdultContentGate";
import {edge,preview,useWorldData,WorldFeedback} from "./worldService";
import "./worlds.css";
const durations=["30 MIN","1 HR","2 HRS","UNTIL 6 AM"];
type Presence={mode:string;radius:number;standout:number;expires:number};
type Message={id:number;body:string;time:number};
type Data={presence:Presence|null;check:{due:number;resolved:number}|null;chat:Message[]};
interface Props{nav:Nav;active:boolean}
function Clock({time}:{time:number}){return <time dateTime={new Date(time).toISOString()}>{new Date(time).toLocaleTimeString([], {hour:"numeric",minute:"2-digit"})}</time>;}
function LiveDark({active,nav}:Props){
  const {data,busy,change,error,setActionError}=useWorldData<Data>("zaydark",active);
  const [view,setView]=useState<"status"|"chat"|"check">("status");
  const [style,setStyle]=useState(false),[duration,setDuration]=useState("30 MIN"),[radius,setRadius]=useState(2),[mode,setMode]=useState("LOOKING");
  const [show,setShow]=useState(true),[locating,setLocating]=useState(false),[checkDur,setCheckDur]=useState("1 HR"),[body,setBody]=useState("");
  const [stream,setStream]=useState<Message[]>([]),[streamError,setStreamError]=useState(false);
  const generation=useRef(0);
  useEffect(()=>{
    if(!active) return;
    const connection=new EventSource("/api/worlds/zaydark/stream");
    connection.onmessage=e=>{try{setStream(JSON.parse(e.data));setStreamError(false);}catch{setStreamError(true);}};
    connection.onerror=()=>setStreamError(true);
    const reset=()=>{generation.current++;connection.close();setStream([]);setBody("");};
    window.addEventListener("account-changed",reset);
    return ()=>{reset();window.removeEventListener("account-changed",reset);};
  },[active]);
  const present=data?.presence;
  useEffect(()=>{if(present){setStyle(!!present.standout);setRadius(present.radius);setMode(present.mode);setShow(true);}},[present?.expires]);
  async function hide(){
    generation.current++;setLocating(false);
    if(await change("/presence",{visible:false})){setShow(false);window.dispatchEvent(new Event("zaylist:presence"));}
  }
  function enter() {
    if(!show){void hide();return;}
    if(!navigator.geolocation){setActionError("This browser has no location access.");return;}
    const token=++generation.current;setLocating(true);
    navigator.geolocation.getCurrentPosition(async pos=>{
      if(generation.current!==token)return;
      const cell=(n:number)=>Math.round(n*20)/20;
      try{if(await change("/presence",{visible:true,lat:cell(pos.coords.latitude),lng:cell(pos.coords.longitude),standOut:style,radius,mode,duration})) window.dispatchEvent(new Event("zaylist:presence"));}
      finally{setLocating(false);}
    },()=>{if(generation.current===token){setLocating(false);setActionError("Location was unavailable. Allow location to join the map.");}}, {enableHighAccuracy:false,timeout:12000,maximumAge:60000});
  }
  const chat=(stream.at(-1)?.id||0)>(data?.chat?.at(-1)?.id||0)?stream:data?.chat||[];
  return <div className="wz zd" style={edge("var(--red)")}>
    <div className="world-drawer-intro"><p className="eyebrow">Portland · Members</p><h3 className="display world-drawer-title">After dark</h3></div>
    <div className="world-drawer-rail zd-rail" role="group" aria-label="ZayDark pages">
      <button className="btn-word" aria-pressed={view==="status"} onClick={()=>setView("status")}>Status</button>
      <button className="btn-word" aria-pressed={view==="chat"} onClick={()=>setView("chat")}>City chat</button>
      <button className="btn-word" aria-pressed={view==="check"} onClick={()=>setView("check")}>Check in</button>
      <button className="btn-word" onClick={()=>nav.openHub("needz")}>Needz</button>
    </div>
    <WorldFeedback error={error}/>
    {!data && !error && <p role="status">Loading ZayDark…</p>}
    {data && view==="status" && <section className="zd-panel glass" aria-label="Your status">
      <header className="world-card-head"><div><p className="eyebrow">Your status</p><h4 className="display world-drawer-title">{present?"Visible now":"Off the map"}</h4></div><button className="btn-word" onClick={()=>nav.openYou("edit-profile")}>Edit profile</button></header>
      <p className="wz-row-sub">The map is optional. You can use city chat without appearing on it.</p>
      <div className="zd-toggle-row"><span className="zd-toggle-label">Presence</span>
        <button className={"chip wz-cat-chip"+(show?" is-on":"")} aria-pressed={show} onClick={()=>setShow(true)}>Show me</button>
        <button className={"chip wz-cat-chip"+(!show?" is-on":"")} aria-pressed={!show} disabled={busy} onClick={hide}>Hide me</button></div>
      <div className="zd-toggle-row"><span className="zd-toggle-label">Style</span>{["Anonymous","Stand out"].map((s,i)=><button className={"chip wz-cat-chip"+(style===!!i?" is-on":"")} key={s} aria-pressed={style===!!i} onClick={()=>setStyle(!!i)}>{s}</button>)}</div>
      <label className="zd-slider-row"><span className="zd-toggle-label">Radius · {radius} mi</span><input type="range" aria-label="Radius in miles" min={0.5} max={10} step={0.5} value={radius} onChange={e=>setRadius(Number(e.target.value))}/></label>
      <label className="zd-slider-row"><span className="zd-toggle-label">Status</span><select className="wz-input" value={mode} onChange={e=>setMode(e.target.value)}>{["LOOKING","CHILL","CHAT"].map(s=><option key={s}>{s}</option>)}</select></label>
      <div className="zd-durations" role="group" aria-label="Presence duration">{durations.map(d=><button key={d} className={"chip wz-cat-chip"+(duration===d?" is-on":"")} aria-pressed={duration===d} onClick={()=>setDuration(d)}>{d}</button>)}</div>
      {show && <button className="btn-word world-drawer-primary" onClick={enter} disabled={locating||busy}>{locating?"Locating…":present?"Update map status":"Join the map"}</button>}
      {present && <p className="zd-status-line">On the map until <Clock time={present.expires}/></p>}
    </section>}
    {data && view==="check" && <section className="zd-panel glass" aria-label="Safety check-in">
      <h4 className="display world-drawer-title">Safety check-in</h4>
      {data.check && !data.check.resolved ? <><p className="zd-status-line">Check-in {data.check.due>Date.now()?"scheduled for":"due at"} <Clock time={data.check.due}/></p><button className="btn-word" disabled={busy} onClick={()=>change("/safety",{action:"resolve"})}>I’m safe</button></> :
        <><p className="wz-row-sub">Your reminder appears in your sandbox inbox.</p><div className="zd-durations" role="group" aria-label="Check-in time">{durations.map(d=><button className={"chip wz-cat-chip"+(d===checkDur?" is-on":"")} aria-pressed={d===checkDur} key={d} onClick={()=>setCheckDur(d)}>{d}</button>)}</div>
        <button className="btn-word world-drawer-primary" disabled={busy} onClick={()=>change("/safety",{duration:checkDur})}>Set check-in</button></>}
    </section>}
    {data && view==="chat" &&     <section className="zd-chat glass"><p className="eyebrow">City chat</p><div className="zd-chat-list" role="log">
      {!chat.length && <p className="wz-empty">No city messages yet.</p>}
      {chat.map(m=><p key={m.id} className="zd-chat-msg"><span className="mono zd-chat-who">Anonymous</span> {m.body}</p>)}</div>
      {streamError && <p className="wz-row-sub" role="status">Reconnecting to city chat…</p>}
      <form className="zd-chat-input-row" onSubmit={async e=>{e.preventDefault();if(await change("/chat",{body}))setBody("");}}><input className="wz-input" maxLength={240} placeholder="Say it anonymously…" aria-label="City chat message" value={body} onChange={e=>setBody(e.target.value)}/><button className="btn-word" disabled={busy||!body.trim()}>Send</button></form>
    </section>}
  </div>;
}
export default function ZayDark(props:Props){
  if(!props.active)return null;
  return <AdultContentGate onDecline={()=>props.nav.goWorld("placez")}>{preview?<div className="wz zd" style={edge("var(--red)")}><p className="eyebrow">Your status</p><p className="wz-empty">Sign in to manage your presence.</p><p className="eyebrow">City chat</p><p className="wz-empty">Sign in to join the conversation.</p></div>:<LiveDark {...props}/>}</AdultContentGate>;
}
