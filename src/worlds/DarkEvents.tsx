import {useEffect,useState} from "react";
import {useDropIns} from "../components/dropins/DropIns";
import {WorldCard,worldInk} from "./WorldCard";
import DrawerCollection from "../components/DrawerCollection";
import {worldRequest,preview} from "./worldService";
import {demoState} from "./preview/demoState";

const categories=["Gay favorites","BDSM","Swinger","Lesbian naughty"];
type Night={id:number;title:string;venue:string;starts:number;ends:number;occurrence:string};
type Listing=Night&{category:string;photo:string;canCheck:boolean;visibleCheck?:boolean;visibleCount?:number};
type Feed={rows:Listing[];editable?:Night[]};
const hour=3600000;
function samples():Listing[]{
  const today=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Los_Angeles"}).format(new Date());
  return categories.map((category,i)=>({id:-801-i,title:["Velvet Social","After Hours Salon","Open Circle","Low Light Social"][i],
    category,venue:"The Annex · demo venue",photo:["Phones away on the dance floor.","No photos or video.","Ask before taking any photo.","No photography indoors."][i],occurrence:today,
    starts:Date.now()-hour/2,ends:Date.now()+2*hour,canCheck:true}));
}
const demoVisits=demoState<Record<string,{credited:boolean;visible:boolean}>>("dark.event-visits",{});
function PublishPolicy({events,done}:{events:Night[];done:()=>void}){
  const [error,setError]=useState(""),[busy,setBusy]=useState(false);
  return <form className="world-form-stack" onSubmit={async e=>{e.preventDefault();const d=new FormData(e.currentTarget),row=events.find(r=>r.id===Number(d.get("event")));if(!row)return;
    setBusy(true);try{await worldRequest("zaydark/events/"+row.id+"/policy",{category:d.get("category"),photo:d.get("photo"),occurrence:row.occurrence});done();}catch(e){setError((e as Error).message);}finally{setBusy(false);}
  }}><label>Public event<select className="wz-input" name="event">{events.map(e=><option key={e.id} value={e.id}>{e.title}</option>)}</select></label>
    <label>Category<select className="wz-input" name="category">{categories.map(c=><option key={c}>{c}</option>)}</select></label>
    <label>Venue’s photo policy<textarea className="wz-input" name="photo" required maxLength={240}/></label>{error&&<p role="alert">{error}</p>}<button disabled={busy} className="btn-word">Publish to ZayDark events</button></form>;
}
function EventDetail({event,mode,credit,refresh}:{event:Listing;mode:string;credit:(n:number)=>void;refresh:()=>void}){
  const visits=demoVisits.useValue(),key=event.id+":"+event.occurrence,[visible,setVisible]=useState(!!event.visibleCheck),[busy,setBusy]=useState(false),[message,setMessage]=useState("");
  const checked=mode==="Profile" && (preview?!!visits[key]?.visible:visible);
  async function check(){
    setBusy(true);setMessage("");try{
      let earned=0;
      if(preview){earned=visits[key]?.credited?0:5;demoVisits.update(s=>({...s,[key]:{credited:true,visible:!checked&&mode==="Profile"}}));if(earned)credit(earned);}
      else{
        const coords=checked?null:await new Promise<GeolocationCoordinates>((resolve,reject)=>{
          if(!navigator.geolocation){reject(Error("Location is unavailable."));return;}
          navigator.geolocation.getCurrentPosition(p=>resolve(p.coords),()=>reject(Error("Allow location at the venue to check in.")),{enableHighAccuracy:true,timeout:12000,maximumAge:30000});
        });
        const r=await worldRequest<{earned?:number}>("zaydark/events/"+event.id+"/check-in",{occurrence:event.occurrence,...(coords?{lat:coords.latitude,lng:coords.longitude,accuracy:coords.accuracy}:{leave:true})});
        earned=r.earned||0;setVisible(!checked&&mode==="Profile");
      }
      setMessage(checked?"You left the event.":(mode==="Anonymous"?"Anonymous check-in.":"Checked in as your ZayDark profile.")+(earned?" +5 swipes.":""));refresh();
    }catch(e){setMessage((e as Error).message);}finally{setBusy(false);}
  }
  return <article className="world-form-stack dark-event-detail" style={worldInk("var(--w-zaydark, #ff0000)")}><header><p className="eyebrow">Photo policy</p><h3 className="display">{event.photo}</h3></header><p>{event.venue} · {new Date(event.starts).toLocaleString([], {weekday:"short",hour:"numeric",minute:"2-digit"})}</p>
    <p>{event.category}</p>{event.visibleCount!=null&&event.visibleCount>0&&<p>{event.visibleCount} visible {event.visibleCount===1?"check-in":"check-ins"}</p>}
    <p>{mode==="Anonymous"?"Your anonymous check-in is invisible.":"Your check-in uses tonight’s ZayDark profile."}</p>
    {event.canCheck?<button className="btn-word" disabled={busy} onClick={check}>{checked?"Leave check-in":preview?"Try demo check-in · +5 swipes":"Check in · +5 swipes"}</button>:<p>Check-in opens 30 minutes before the event.</p>}
    {message&&<p role="status">{message}</p>}</article>;
}
export function DarkEvents({mode,credit}:{mode:string;credit:(n:number)=>void}){
  const [data,setData]=useState<Feed|null>(null),[error,setError]=useState(""),[category,setCategory]=useState(categories[0]),{open,close}=useDropIns();
  async function load(){try{setData(preview?{rows:samples()}:await worldRequest<Feed>("zaydark/events"));setError("");}catch(e){setError((e as Error).message);}}
  useEffect(()=>{void load();},[]);
  if(!data)return <p role="status">{error||"Opening events…"}</p>;
  const rows=data.rows.filter(e=>e.category===category);
  return <section className="world-form-stack"><div className="world-action-rail" aria-label="Event categories">{categories.map(c=><button className="chip" key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div>
    <DrawerCollection title="Public events" rows={rows} render={r=><WorldCard key={r.id} title={r.title} kind={r.photo} meta={r.venue} onOpen={()=>open({id:"dark:event:"+r.id,title:r.title,accent:"var(--red)",content:<EventDetail event={r} mode={mode} credit={credit} refresh={load}/>})}/>}/>
    {!rows.length&&<p>No public events with a confirmed photo policy in this category.</p>}
    {!!data.editable?.length&&<button className="btn-word" onClick={()=>open({id:"dark:policy",title:"List a public event",presentation:"form",accent:"var(--red)",content:<PublishPolicy events={data.editable!} done={()=>{void load();close("dark:policy");}}/>})}>List a public event</button>}</section>;
}
