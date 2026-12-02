import {worldRequest,preview} from "./worldService";
import {useEffect,useState} from "react";
import type {EventRow} from "../api";
export const themes=["Chill","Cozy","Sex Party","Keep Dancing","Sunrise"];
export const audiences=["Everyone 18+","Gay men","Bi/pan men","Couples","Women","Trans & enby folks","Bears","Kink folks"];
export type RoomSpec={theme:string;area:string;bring:string;tone:string;profileMode:string;audience:string;photoPolicy:string;eventName:string;eventId?:number;occurrence?:string;cohost?:string;linkOnly?:boolean;starts:number;atMax:string};
export const defaultRoom:RoomSpec={theme:"Chill",area:"",bring:"",tone:"",profileMode:"Zaylist",audience:"Everyone 18+",photoPolicy:"",eventName:"",starts:0,atMax:"Request only"};
export type HostData=RoomSpec&{name:string;meeting:string;seats:number};
export type NightEvent={id:number;title:string;occurrence:string;starts:number;ends:number};
export function AfterzHost({event,events=[],save}:{event?:EventRow|null;events?:NightEvent[];save:(d:HostData)=>Promise<void>|void}){
  const [theme,setTheme]=useState(themes[0]),[error,setError]=useState(""),[busy,setBusy]=useState(false),[bring,setBring]=useState("");
  const [selected,select]=useState(String(event?.id||"")),[profileMode,chooseMode]=useState("Zaylist"),[choices,setChoices]=useState<{key:string;name:string}[]>([]);
  const linked=events.find(e=>String(e.id)===selected);
  const sex=theme==="Sex Party";
  useEffect(()=>{let current=true;if(!sex)return;
    if(preview)setChoices(profileMode==="Zaylist"?[{key:"rowan",name:"Rowan"}]:[]);
    else worldRequest<{choices:{key:string;name:string}[]}>("afterz/cohost-choices?mode="+profileMode).then(r=>{if(current)setChoices(r.choices);}).catch(()=>{if(current)setChoices([]);});
    return()=>{current=false;};
  },[sex,profileMode]);
  return <form className="wz az world-form-stack" onSubmit={async e=>{
    e.preventDefault();if(busy)return;const d=new FormData(e.currentTarget),str=(k:string)=>String(d.get(k)||"").trim();
    const starts=str("starts")?new Date(str("starts")).getTime():0;
    if(starts && (starts<Date.now()||starts>Date.now()+72*3600000)){setError("Pick a start within the next three days.");return;}
    setBusy(true);setError("");try{await save({theme,name:str("name"),area:str("area"),meeting:str("meeting"),seats:Number(str("seats")),tone:str("tone"),bring,starts,atMax:str("atMax"),eventName:linked?.title||"",eventId:linked?.id,linkOnly:!linked,occurrence:linked?.occurrence,cohost:sex?str("cohost"):"",profileMode:sex?profileMode:"Zaylist",audience:sex?str("audience"):"Everyone 18+",photoPolicy:sex?str("photoPolicy"):""});}catch(err){setError((err as Error).message);}finally{setBusy(false);}
  }}>
    <label>What kind of night is it?<select className="wz-input" value={theme} onChange={e=>setTheme(e.target.value)}>{themes.map(t=><option key={t}>{t}</option>)}</select></label>
    <label>Room name<input className="wz-input" name="name" required maxLength={60}/></label>
    <label>The night in one line<input className="wz-input" name="tone" maxLength={180}/></label>
    <label>Event and date<select className="wz-input" value={linked?selected:""} onChange={e=>select(e.target.value)}><option value="">Link-only gathering</option>{events.map(e=><option key={e.id} value={e.id}>{e.title} · {new Date(e.starts).toLocaleDateString()}</option>)}</select></label>
    {event&&!events.some(e=>e.id===event.id)&&<small>This event is outside the hosting window. Choose an eligible event or host link-only.</small>}
    {!linked&&<label>Start time · within three days<input name="starts" className="wz-input" type="datetime-local"/></label>}
    <div className="world-form-actions"><label>Guest spots<input name="seats" className="wz-input" type="number" min={1} max={500} defaultValue={4} required/></label><label>When full<select name="atMax" className="wz-input"><option>Request only</option><option>Waiting list</option></select></label></div>
    {sex&&<><label>This Afterz is for<select name="audience" className="wz-input" defaultValue="" required><option value="" disabled>Pick an audience</option>{audiences.map(a=><option key={a}>{a}</option>)}</select></label>
      <small>“For women” means all women. “For men” means all men.</small>
      <label>Guests appear as<select name="profileMode" value={profileMode} onChange={e=>chooseMode(e.target.value)} className="wz-input"><option>Zaylist</option><option>ZayDark</option></select></label>
      <label>Cohost<select key={profileMode} className="wz-input" name="cohost"><option value="">Host solo</option>{choices.map(p=><option key={p.key} value={p.key}>{p.name}</option>)}</select></label>
      <label>Photo policy<input name="photoPolicy" className="wz-input" defaultValue="No photos, ever" required maxLength={160}/></label></>}
    <label>Please bring<input className="wz-input" name="bring" value={bring} onChange={e=>setBring(e.target.value)} maxLength={160}/></label>
    <div className="world-action-rail">{(sex?["Towels","Water"]:["Ice","Snacks","Mixers"]).map(x=><button type="button" className="chip" key={x} onClick={()=>setBring(old=>[...new Set([...old.split(",").map(v=>v.trim()).filter(Boolean),x])].join(", "))}>{x}</button>)}</div>
    <label>Public area<input name="area" className="wz-input" maxLength={70} required placeholder="Neighborhood"/></label>
    <label>Private meeting point<input name="meeting" className="wz-input" maxLength={200} required/></label><small>Only accepted guests see the exact location.</small>
    <label className="world-check"><input required type="checkbox"/> I’m 18 or older.</label>
    {error&&<p role="alert">{error}</p>}<button className="btn-word" disabled={busy}>Post the Afterz</button>
  </form>;
}
export function RoomFacts({r}:{r:Partial<RoomSpec>}){
  return <><p className="eyebrow">{[r.theme,r.eventName&&"After "+r.eventName,r.area].filter(Boolean).join(" · ")}</p>
    {r.tone&&<p>{r.tone}</p>}{r.bring&&<div><h4 className="eyebrow">Please bring</h4><p>{r.bring}</p></div>}
    {r.theme==="Sex Party"&&<><p>{r.audience} · {r.profileMode} profiles</p><p>Consent is the whole night. Anything can be stopped by anyone at any time, no reason needed, no hard feelings — that’s the rule of the house, and the host enforces it.</p><p>Photo policy · {r.photoPolicy}</p></>}</>;
}
