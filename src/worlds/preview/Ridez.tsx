import {useEffect,useState} from "react";
import type {Nav} from "../../store";
import {useDropIns} from "../../components/dropins/DropIns";
import DrawerCollection from "../../components/DrawerCollection";
import {WorldCard,worldInk} from "../WorldCard";
import {demoState} from "./demoState";

type Kind="request"|"offer";
type Ride={id:string;kind:Kind;from:string;to:string;seats:number;mine:boolean;state:"Open"|"Requested"|"Accepted"|"Declined"|"Closed"};
const rides=demoState<Ride[]>([{id:"offer-alex",kind:"offer",from:"Pearl District",to:"Downtown",seats:1,mine:false,state:"Open"}]);

export function DemoRideComposer({destination="",initialKind="request"}:{destination?:string;initialKind?:Kind}){
  const [direction,setDirection]=useState<"going"|"departing">("going");
  const [kind,setKind]=useState(initialKind),[from,setFrom]=useState(""),[to,setTo]=useState(destination),[seats,setSeats]=useState(1),[saved,setSaved]=useState("");
  return <form className="wz rz world-form-stack" style={worldInk("var(--w-ridez)")} onSubmit={e=>{
    e.preventDefault();if(!to.trim()||!from.trim()||saved)return;
    rides.update(old=>[{id:crypto.randomUUID(),kind,from:direction==="going"?from.trim():to.trim(),to:direction==="going"?to.trim():from.trim(),seats:kind==="offer"?seats:1,mine:true,state:"Open"},...old]);
    setSaved(kind==="offer"?"Ride offered in this preview.":"Ride requested in this preview.");
  }}>
    <div className="world-action-rail" aria-label="Ride type">{(["request","offer"] as const).map(k=><button className={"chip wz-cat-chip"+(k===kind?" is-on":"")} disabled={!!saved} type="button" key={k} aria-pressed={k===kind} onClick={()=>setKind(k)}>{k==="request"?"Request a seat":"Offer seats"}</button>)}</div>
    <div className="world-action-rail" role="group" aria-label="Direction">{(["going","departing"] as const).map(d=><button type="button" key={d} className="chip wz-cat-chip" disabled={!!saved} aria-pressed={d===direction} onClick={()=>setDirection(d)}>{d==="going"?"Going there":"Heading home"}</button>)}</div>
    <label>{direction==="going"?"From neighborhood":"Ride-home neighborhood"}<input className="wz-input" autoComplete="off" required maxLength={70} value={from} readOnly={!!saved} onChange={e=>setFrom(e.target.value)}/></label>
    <label>{direction==="going"?"Destination":"Leaving from"}<input className="wz-input" required maxLength={70} value={to} readOnly={!!saved} onChange={e=>setTo(e.target.value)}/></label>
    {kind==="offer" && <label>Available seats<input className="wz-input" type="number" min={1} max={8} value={seats} disabled={!!saved} onChange={e=>setSeats(e.target.valueAsNumber)} required/></label>}
    {saved?<p role="status">{saved}</p>:<><p className="wz-row-sub">Preview only. This route stays in this session.</p><button className="btn-word" disabled={!from.trim()||!to.trim()}>{kind==="request"?"Request ride":"Offer ride"}</button></>}
  </form>;
}
function DemoTrip({id}:{id:string}) {
  const trip=rides.useValue().find(t=>t.id===id);
  if(!trip)return <p>Ride unavailable.</p>;
  const set=(state:Ride["state"])=>rides.update(old=>old.map(r=>r.id===id?{...r,state}:r));
  return <article className="wz rz world-form-stack" style={worldInk("var(--w-ridez)")}>
    <p className="eyebrow">{trip.mine?"Your preview route":"Sample ride offer · Alex"}</p>
    <dl className="ride-route"><div><dt>From</dt><dd>{trip.from}</dd></div><div><dt>To</dt><dd>{trip.to}</dd></div></dl>
    <p role="status">{trip.state} · {trip.seats} {trip.seats===1?"seat":"seats"}</p>
    {trip.mine && trip.state!=="Closed" && <button className="btn-word" onClick={()=>set("Closed")}>Close preview ride</button>}
    {!trip.mine && trip.state==="Open" && <div className="world-action-rail"><button className="btn-word" onClick={()=>set("Accepted")}>Accept sample offer</button><button className="btn-word" onClick={()=>set("Declined")}>Decline</button></div>}
    {!trip.mine && trip.state==="Accepted" && <button className="btn-word" onClick={()=>set("Open")}>Withdraw</button>}
  </article>;
}
export default function Ridez({active,pendingOfferId,clearPendingOffer}:{nav:Nav;active:boolean;pendingOfferId?:string|null;clearPendingOffer?:()=>void}){
  const rows=rides.useValue(),{open}=useDropIns();
  const show=(row:Ride)=>open({id:"ridez:"+row.id,title:row.to,accent:"var(--w-ridez)",content:<DemoTrip id={row.id}/>});
  useEffect(()=>{if(active && pendingOfferId){const row=rows.find(r=>r.id===pendingOfferId);if(row)show(row);clearPendingOffer?.();}},[active,pendingOfferId,clearPendingOffer,rows,open]);
  const front=(r:Ride)=><WorldCard key={r.id} title={r.to} kind={(r.mine?"Your ":"Sample ")+(r.kind==="offer"?"offer":"request")} meta={r.from+" · "+r.state} onOpen={()=>show(r)}/>;
  return <div className="wz rz" style={worldInk("var(--w-ridez)")}>
    <div className="world-form-actions">{(["request","offer"] as const).map(k=>{const label=k==="offer"?"Offer a ride":"Request a ride";return <WorldCard key={k} title={label} kind={k==="offer"?"Driver":"Rider"} meta={k==="offer"?"Share available seats":"Choose your route"} onOpen={()=>open({id:"ridez:compose:"+k,title:label,accent:"var(--w-ridez)",content:<DemoRideComposer initialKind={k}/>})}/>;})}</div>
    <DrawerCollection title="Incoming offers" rows={rows.filter(r=>!r.mine && r.state==="Open")} render={front}/>
    <DrawerCollection title="My rides" rows={rows.filter(r=>r.mine || r.state!=="Open")} render={front}/>
    <p className="wz-row-sub">Ride matching is simulated in this preview.</p>
  </div>;
}
