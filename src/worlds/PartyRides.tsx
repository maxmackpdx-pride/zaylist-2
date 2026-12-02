import {useEffect,useState} from "react";
import {useDropIns} from "../components/dropins/DropIns";
import {preview,worldRequest} from "./worldService";
import {demoState} from "./preview/demoState";
type Ride={id:number;kind:string;area:string;name:string;seats:number};
const demo=demoState<Record<string,Ride[]>>("afterz.rides",{});
export function PartyRides({room}:{room:string|number}){
  const local=demo.useValue(),[live,setLive]=useState<Ride[]>([]),[error,setError]=useState(""),[attempt,refresh]=useState(0),{open,close}=useDropIns();
  const endpoint="afterz/"+room+"/rides";
  useEffect(()=>{if(preview)return;let active=true;const load=()=>worldRequest<Ride[]>(endpoint).then(r=>{if(active)setLive(r);}).catch(e=>{if(active){setLive([]);setError(e.message);}});load();const timer=setInterval(load,8000);return()=>{active=false;clearInterval(timer);};},[endpoint,attempt]);
  const rows=preview?local[String(room)]||[]:live;
  return <section className="world-form-stack"><h4 className="eyebrow">Guest rides</h4>{rows.map(r=><p key={r.id}><strong>{r.kind} · {r.area}</strong> · {r.seats} {r.seats===1?"seat":"seats"} · {r.name}</p>)}
    <div className="world-action-rail">{["Offer a ride","Need a ride"].map(kind=><button key={kind} className="btn-word" onClick={()=>{const id="afterz:ride:"+room;
      open({id,title:kind,accent:"var(--afterz-yellow)",presentation:"form",content:<PartyRideForm kind={kind} save={async(area,seats)=>{
        if(preview)demo.update(s=>({...s,[String(room)]:[{id:Date.now(),area,seats,kind,name:"You"},...(s[String(room)]||[])]}));
        else await worldRequest(endpoint,{kind,area,seats});refresh(n=>n+1);close(id);
      }}/>});}}>{kind}</button>)}</div><small>Only people admitted to this Afterz can see its rides. Arrange pickup in the party chat.</small>{error&&<p role="alert">{error}</p>}</section>;
}
function PartyRideForm({kind,save}:{kind:string;save:(area:string,seats:number)=>Promise<void>}){
  const [error,setError]=useState(""),[busy,setBusy]=useState(false);
  return <form className="world-form-stack" onSubmit={async e=>{e.preventDefault();const d=new FormData(e.currentTarget),area=String(d.get("area")||"").trim();if(!area)return;setBusy(true);try{await save(area,Number(d.get("seats")));}catch(e){setError((e as Error).message);}finally{setBusy(false);}}}>
    <label>Neighborhood<input name="area" className="wz-input" maxLength={80} required/></label><label>Seats<input name="seats" className="wz-input" type="number" min={1} max={8} defaultValue={1} required/></label>
    {error&&<p role="alert">{error}</p>}<button className="btn-word" disabled={busy}>{kind}</button></form>;
}
