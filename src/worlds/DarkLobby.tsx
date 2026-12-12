import {DarkEvents} from "./DarkEvents";
import DarkAppeals from "./DarkAppeals";
import DarkPhotos,{DarkPhotoGallery,demoPrimaryPhoto} from "./DarkPhotos";
import {IntakeForm} from "../community/MemberIntake";
import {DarkParties} from "./DarkParties";
import {useCallback,useEffect,useState,type ReactNode} from "react";
import {useDropIns} from "../components/dropins/DropIns";
import {DarkRooms,DarkReport,RoomChat} from "../inbox/RoomChat";
import {demoReported,previewMatch,setPreviewNightMode} from "../inbox/previewRooms";
import {request} from "../community/client";
import {preview,worldRequest} from "./worldService";
import {demoState} from "./preview/demoState";

type Mode="Anonymous"|"Profile";
type Profile={tags?:string[];gender?:string;identity?:string;pronouns?:string;matchesOnly?:boolean;complete?:boolean;persona:string;description:string;intents:string[];discoverable:boolean};
type Peer={shared?:boolean;id:string;name:string;description:string;intents:string[]};
type Deck={self:Profile|null;night:{mode:Mode;ends:number}|null;peers:Peer[];likes:number;passes:number};
const goals=["Hookup","Dates","Friends","Chat","Buddy"];
const samples:Peer[]=[
  {id:"fern",name:"Fern",description:"Looking for a late coffee and a good conversation.",intents:["Friends","Chat","Buddy"]},
  {id:"river",name:"River",description:"A night out together.",intents:["Dates","Hookup","Chat"]}
];
const fresh={self:null as Profile|null,night:null as Deck["night"],decided:[] as string[],likes:8,passes:5,bank:0,day:""};
const demo=demoState("dark.deck",fresh);
const day=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"America/Los_Angeles"}).format(new Date());
const red="var(--w-zaydark,var(--red))";
async function runAction(
  setBusy: (busy: boolean) => void,
  setError: (message: string) => void,
  action: () => Promise<void>,
) {
  setBusy(true);
  try {
    await action();
  } catch (error) {
    setError((error as Error).message);
  } finally {
    setBusy(false);
  }
}

// A warning pauses the original attempt. Only an explicit Continue retries it
// with permission to reopen the existing conversation.
function withConfirmation(action: (confirmed: boolean, confirm: () => void) => Promise<void>) {
  const confirm = () => { void action(true, confirm); };
  return action(false, confirm);
}

function ProfileForm({profile,save}:{profile:Profile|null;save:(p:Profile)=>Promise<void>}){
  const [error,setError]=useState(""),[busy,setBusy]=useState(false);
  return <form className="world-form-stack" onSubmit={async e=>{e.preventDefault();const d=new FormData(e.currentTarget),intents=d.getAll("intent").map(String);
    if(!intents.length){setError("Choose at least one thing you want.");return;}
    await runAction(setBusy,setError,()=>save({persona:String(d.get("persona")).trim(),description:String(d.get("description")).trim(),tags:String(d.get("tags")||"").split(",").map(t=>t.trim()).filter(Boolean),gender:String(d.get("gender")||""),identity:String(d.get("identity")||""),pronouns:String(d.get("pronouns")||""),matchesOnly:d.has("matchesOnly"),intents,discoverable:d.has("deck")}));
  }}><label>Persona name<input className="wz-input" required name="persona" maxLength={48} defaultValue={profile?.persona}/></label>
    <p>Lead with what you want.</p><label>About you<textarea className="wz-input" name="description" maxLength={400} defaultValue={profile?.description}/></label>
    <fieldset><legend>Looking for</legend>{goals.map(v=><label className="world-check" key={v}><input type="checkbox" name="intent" value={v} defaultChecked={profile?.intents.includes(v)}/> {v}</label>)}</fieldset>
    <label>Tags, separated by commas<input className="wz-input" name="tags" defaultValue={profile?.tags?.join(", ")} maxLength={240}/></label>
    <details><summary>Identity and pronouns</summary>{(["gender","identity","pronouns"] as const).map(k=><label key={k}>{k.charAt(0).toUpperCase()+k.slice(1)}<input className="wz-input" name={k} defaultValue={profile?.[k]} maxLength={80}/></label>)}
      <label className="world-check"><input type="checkbox" name="matchesOnly" defaultChecked={profile?.matchesOnly!==false}/> Show identity details only to matches</label></details>
    <label className="world-check"><input type="checkbox" name="deck" defaultChecked={profile?.discoverable}/> Show me to people with matching intentions</label>
    <p>Your ZayDark persona stays separate from your Zaylist profile.</p>
    {error&&<p role="alert">{error}</p>}<button className="btn-word" disabled={busy}>Save profile</button></form>;
}
const slides=[
  ["Welcome to ZayDark","Adults only, free forever, and built on one rule: say who you're for, not who you're against."],
  ["Two ways to be here","Every night you pick: anonymous, or your ZayDark profile."],
  ["You only see your people","Set what you're looking for and the map, the deck, and the parties show you matches."],
  ["Parties are for somebody","Hosting? Say who it's for. Joining? Request, and you'll always get an answer."],
  ["Exclusive is fine. Rude is not.","Host the night you want, chase the type you want — just say who it's for."],
  ["A quick no is a kind thing","If it's not for you, say so fast and warm."],
  ["You're in control","Report anything and you'll get an answer."]
];
function Guide(){const [i,next]=useState(0);return <article className="world-form-stack"><p className="eyebrow">{i+1} of 7</p><h3 className="display">{slides[i][0]}</h3><p>{slides[i][1]}</p><div className="world-action-rail">{i>0&&<button className="btn-word" onClick={()=>next(i-1)}>Back</button>}{i<6&&<button className="btn-word" onClick={()=>next(i+1)}>Next</button>}</div></article>;}
export default function DarkLobby({controls}:{controls:ReactNode}){
  const state=demo.useValue(),[data,setData]=useState<Deck|null>(null),[page,setPage]=useState("Map"),[mode,setMode]=useState<Mode>("Anonymous"),[duration,setDuration]=useState("30 min");
  const [error,setError]=useState(""),[busy,setBusy]=useState(false),[editNight,setEditNight]=useState(false),[clock,tick]=useState(Date.now);
  const {open,close}=useDropIns();
  const load=useCallback(async()=>{if(preview)return;try{setData(await worldRequest<Deck>("zaydark/deck"));setError("");}catch(e){setError((e as Error).message);}},[]);
  useEffect(()=>{void load();const timer=setInterval(()=>{tick(Date.now());void load();},30000);return()=>clearInterval(timer);},[load]);
  useEffect(()=>{if(preview&&state.day!==day())demo.update(s=>({...s,day:day(),decided:[],likes:8,passes:5}));},[state.day,clock]);
  useEffect(()=>{const change=()=>{tick(Date.now());void load();};window.addEventListener("zaylist:dark-report",change);return ()=>window.removeEventListener("zaylist:dark-report",change);},[load]);
  const raw=preview?{...state,likes:state.likes+(state.bank||0),peers:samples.filter(p=>!demoReported("profile",p.id)&&state.self?.discoverable&&demoPrimaryPhoto()&&!!state.self.tags?.length&&state.self.intents.some(v=>p.intents.includes(v))&&!state.decided.includes(p.id))}:data;
  if(!raw)return <p role="status">{error||"Opening ZayDark…"} {error&&<button className="btn-word" onClick={load}>Retry</button>}</p>;
  const current=raw,night=current.night&&current.night.ends>clock?current.night:null;
  const profile=()=>open({id:"dark:profile",presentation:"form",title:"Your ZayDark profile",accent:red,content:<ProfileForm profile={current.self} save={async p=>{
    if(preview)demo.update(s=>({...s,self:p}));else {await worldRequest("zaydark/profile",p);await load();}close("dark:profile");
  }}/>});
  const complete=preview?demoPrimaryPhoto()&&!!current.self?.tags?.length:!!current.self?.complete;
  async function enter(){
    setError("");if(mode==="Profile"&&!current.self){profile();return;}
    if(mode==="Profile"&&!complete){setError("Add a first photo, a looking-for choice and a tag to appear as your profile.");return;}
    await runAction(setBusy,setError,async()=>{
      if(preview){let end=Date.now()+({"30 min":30,"1 hr":60,"2 hrs":120}[duration]||0)*60000;
        if(duration==="Until 6 AM"){end=Math.floor(Date.now()/3600000)*3600000+3600000;while(new Intl.DateTimeFormat("en-US",{timeZone:"America/Los_Angeles",hourCycle:"h23",hour:"2-digit"}).format(new Date(end))!=="06")end+=3600000;}
        setPreviewNightMode(mode,end);demo.update(s=>({...s,night:{mode,ends:end}}));}
      else{await worldRequest("zaydark/tonight",{mode,duration});await load();}tick(Date.now());setEditNight(false);
    });
  }
  if(!night||editNight)return <section className="wz zd world-form-stack"><h2 className="display room-question">Tonight I appear as</h2>
    <div className="world-action-rail">{(["Anonymous","Profile"] as const).map(v=><button key={v} className="chip" aria-pressed={mode===v} onClick={()=>setMode(v)}>{v==="Profile"?"My ZayDark profile":v}</button>)}</div>
    <label>For<select className="wz-input" value={duration} onChange={e=>setDuration(e.target.value)}>{["30 min","1 hr","2 hrs","Until 6 AM"].map(v=><option key={v}>{v}</option>)}</select></label>
    {mode==="Profile"&&current.self&&!complete&&<><button className="btn-word" onClick={profile}>Finish profile details</button><DarkPhotos onChange={()=>{tick(Date.now());void load();}}/></>}{error&&<p role="alert">{error}</p>}<button className="btn-word" disabled={busy} onClick={enter}>{mode==="Profile"&&!current.self?"Create your profile":"Go"}</button></section>;
  const decided=(p:Peer,like:boolean)=>demo.update(s=>({...s,decided:[...s.decided,p.id],likes:Math.max(0,s.likes-Number(like)),bank:like&&!s.likes?Math.max(0,(s.bank||0)-1):(s.bank||0),passes:s.passes-Number(!like)}));
  function swipe(p: Peer, like: boolean) {
    if (busy || !night) return;
    return withConfirmation(async (confirmed, confirm) => {
      setError("");
      const warn = () => open({
        id: "dark:known", title: "You know each other", accent: red, presentation: "float",
        content: <div>
          <p>You have already spoken as profiles. This continues in your original chat.</p>
          <button className="btn-word" onClick={() => close("dark:known")}>Cancel</button>
          <button className="btn-word" onClick={() => { close("dark:known"); confirm(); }}>Continue</button>
        </div>,
      });
      await runAction(setBusy, setError, async () => {
        let thread: string | null = null;
        if (preview) {
          if (like && p.id === "fern") {
            const result = previewMatch(p.id, night.mode, confirmed);
            if (result.warning) { warn(); return; }
            thread = p.id;
          }
          decided(p, like);
        } else if (like) {
          const result = await request<{matched:boolean;refId?:string;warning?:boolean}>(
            "/api/inbox/rooms/dark-directory", "POST", {action:"like",member:p.id,confirmExposure:confirmed},
          );
          if (result.warning) { warn(); return; }
          thread = result.refId || null;
          await load();
        } else {
          await worldRequest("zaydark/deck/pass", {member:p.id});
          await load();
        }
        if (thread) open({
          id: "dark:match:" + thread, title: "It’s a match", presentation: "float", accent: red,
          content: <><RoomChat kind="match" refId={thread} title="Your match"/><DarkPhotoGallery peer={thread}/></>,
        });
      });
    });
  }
  const peer=current.peers[0];
  return <section className="wz zd world-form-stack">
    <div className="world-action-rail" aria-label="ZayDark pages">{["Map","Deck","Chats","Events","Parties","Profile","Guide"].map(v=><button className="chip wz-cat-chip" aria-pressed={page===v} key={v} onClick={()=>setPage(v)}>{v}</button>)}</div>
    {page==="Map"&&<><p className="eyebrow">{night.mode==="Profile"?current.self?.persona:"Anonymous"} · until {new Date(night.ends).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}</p>{controls}<button className="btn-word" onClick={()=>setEditNight(true)}>Change tonight’s mode</button></>}
    {page==="Deck"&&<><p className="eyebrow">{current.likes} swipes · {current.passes} passes</p>{!current.self?.discoverable?<button className="btn-word" onClick={profile}>Set your matching preferences</button>:peer?<article className="zd-panel glass">{peer.shared&&<p className="eyebrow">Shared with you tonight</p>}<h3 className="display">{peer.name}</h3><p>{peer.intents.join(" · ")}</p><p>{peer.description}</p><DarkPhotoGallery peer={peer.id}/><div className="world-action-rail"><button className="btn-word" disabled={busy||!current.passes} onClick={()=>swipe(peer,false)}>Pass</button><button className="btn-word" disabled={busy||!current.likes} onClick={()=>swipe(peer,true)}>Like</button></div><DarkReport kind="profile" refId={peer.id}/></article>:<p>No more matching profiles tonight.</p>}</>}
    {page==="Events"&&<DarkEvents mode={night.mode} credit={n=>demo.update(s=>({...s,bank:(s.bank||0)+n}))}/>}
    {page==="Chats"&&<DarkRooms/>}{page==="Parties"&&<DarkParties/>}{page==="Profile"&&<><p>{current.self?.persona||"Create your separate ZayDark persona."}</p><button className="btn-word" onClick={profile}>{current.self?"Edit ZayDark profile":"Create ZayDark profile"}</button><DarkPhotos onChange={()=>{tick(Date.now());void load();}}/></>}
    {page==="Guide"&&<><Guide/><DarkAppeals/><IntakeForm kind="ZayDark idea"/></>}{error&&<p role="alert">{error}</p>}
  </section>;
}
