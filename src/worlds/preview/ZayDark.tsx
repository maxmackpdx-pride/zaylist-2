import {useState} from "react";
import type {DarkSection} from "../ZayDark";
import {worldInk} from "../WorldCard";
import {demoState} from "./demoState";

const durations=["30 min","1 hr","2 hrs","Until 6 AM"];
type Message={id:number;name:string;body:string};
const sample=demoState("dark.presence",{
  presence:"",check:"",chat:[
    {id:1,name:"anon-fox",body:"River side is quiet tonight."},
    {id:2,name:"anon-owl",body:"Anyone near the bridges?"},
    {id:3,name:"anon-fox",body:"City looks better from the water."}
  ] as Message[]
});
function when(d:string){
  const now=new Date();const due=new Date(now);
  if(d==="Until 6 AM"){due.setHours(6,0,0,0);if(due<=now)due.setDate(due.getDate()+1);}
  else due.setMinutes(due.getMinutes()+(d==="30 min"?30:d==="1 hr"?60:120));
  return due.toLocaleTimeString([], {hour:"numeric",minute:"2-digit"});
}
export default function DemoDark({section}:{section:DarkSection}){
  const state=sample.useValue(),[radius,setRadius]=useState(2),[status,setStatus]=useState("Looking"),[style,setStyle]=useState("Anonymous");
  const [duration,setDuration]=useState("30 min"),[draft,setDraft]=useState("");
  function send(){
    const body=draft.trim();if(!body)return;
    sample.update(s=>({...s,chat:[...s.chat,{id:Date.now(),name:"You",body}].slice(-30)}));setDraft("");
  }
  const times=<div className="zd-durations" role="group" aria-label="Duration">{durations.map(d=><button key={d} className="chip wz-cat-chip" aria-pressed={d===duration} onClick={()=>setDuration(d)}>{d}</button>)}</div>;
  return <div className="wz zd world-detail" style={worldInk("var(--red)")}>
    <p className="wz-row-sub">Preview only · Changes stay in this browser session.</p>
    {section==="presence" && <section className="zd-panel glass"><div className="zd-toggle-row">{["Anonymous","Stand out"].map(v=><button key={v} className="chip wz-cat-chip" aria-pressed={v===style} onClick={()=>setStyle(v)}>{v}</button>)}</div>
      <label className="zd-slider-row">Radius · {radius} mi<input type="range" min={0.5} max={10} step={0.5} value={radius} onChange={e=>setRadius(Number(e.target.value))}/></label>
      <label className="mz-field-like">Status<select className="wz-input" value={status} onChange={e=>setStatus(e.target.value)}>{["Looking","Chill","Chat"].map(v=><option key={v}>{v}</option>)}</select></label>
      {times}<button className="btn-word" onClick={()=>sample.update(s=>({...s,presence:[status,style,radius+" mi","until "+when(duration)].join(" · ")}))}>Preview presence</button>
      {state.presence && <><p role="status">{state.presence}</p><button className="btn-word" onClick={()=>sample.update(s=>({...s,presence:""}))}>Hide me</button></>}</section>}
    {section==="safety" && <section className="zd-panel glass">{times}<button className="btn-word" onClick={()=>sample.update(s=>({...s,check:when(duration)}))}>Preview check-in</button>
      {state.check && <><p role="status">Sample check-in due at {state.check}.</p><button className="btn-word" onClick={()=>sample.update(s=>({...s,check:""}))}>I’m safe</button></>}</section>}
    {section==="chat" && <section className="zd-chat glass"><div className="zd-chat-list" role="log">{state.chat.map(m=><p key={m.id}><b>{m.name}</b> {m.body}</p>)}</div>
      <form className="zd-chat-input-row" onSubmit={e=>{e.preventDefault();send();}}><input className="wz-input" aria-label="City chat message" maxLength={240} value={draft} onChange={e=>setDraft(e.target.value)}/><button className="btn-word" disabled={!draft.trim()}>Send</button></form></section>}
  </div>;
}
