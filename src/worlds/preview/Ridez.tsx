import {useEffect,useState} from "react";
import type {Nav} from "../../store";
import {useDropIns} from "../../components/dropins/DropIns";
import {RoomChat} from "../../inbox/RoomChat";
import {setPreviewRoom} from "../../inbox/previewRooms";
import DrawerCollection from "../../components/DrawerCollection";
import {WorldCard,worldInk} from "../WorldCard";
import {RideSafety,TipForm,type TipHandles} from "../RideControls";
import {demoState} from "./demoState";

type Kind="request"|"offer";
type Ride={id:string;kind:Kind;direction:"going"|"departing";from:string;to:string;seats:number;mine:boolean;state:"Open"|"Pending"|"Accepted"|"Declined"|"Closed";meeting?:string;inCar?:boolean;departure?:string};
export const rides=demoState<Ride[]>("ridez.trips",[
  {id:"offer-alex",kind:"offer",direction:"going",from:"Pearl District",to:"EveryBody Tuesdays",seats:2,mine:false,state:"Open",meeting:"The marked rideshare entrance"},
  {id:"ride-home",kind:"offer",direction:"departing",from:"Downtown",to:"Buckman",seats:1,mine:false,state:"Open",meeting:"The public pickup zone"}
]);
const tips=demoState<TipHandles>("ridez.tips",{cash:"",venmo:"",attach:false});
const orange="var(--w-ridez)";
export function DemoRideComposer({destination="",initialKind="request"}:{destination?:string;initialKind?:Kind}){
  const [kind,setKind]=useState(initialKind),[direction,setDirection]=useState<"going"|"departing">("going"),[saved,setSaved]=useState(false);
  if(saved)return <p role="status">Your demo {kind==="offer"?"offer":"request"} is on My rides.</p>;
  return <form className="wz rz world-form-stack" style={worldInk(orange)} onSubmit={e=>{
    e.preventDefault();const d=new FormData(e.currentTarget),area=String(d.get("area")).trim(),dest=String(d.get("destination")).trim();if(!area||!dest)return;
    rides.update(old=>[{id:crypto.randomUUID(),kind,direction,from:direction==="going"?area:dest,to:direction==="going"?dest:area,seats:Number(d.get("seats")||1),mine:true,state:"Open",meeting:String(d.get("meeting")||""),departure:String(d.get("departure")||"")},...old]);setSaved(true);
  }}>
    <label>Destination or event<input className="wz-input" name="destination" required maxLength={70} defaultValue={destination}/></label>
    <div className="world-action-rail" role="group" aria-label="Direction">{(["going","departing"] as const).map(d=><button key={d} type="button" className="chip wz-cat-chip" aria-pressed={direction===d} onClick={()=>setDirection(d)}>{d==="going"?"Going there":"Heading home"}</button>)}</div>
    <label>{direction==="going"?"Departure neighborhood":"Ride-home neighborhood"}<input className="wz-input" name="area" required maxLength={70}/></label>
    <div className="world-action-rail" role="group" aria-label="Ride type">{(["request","offer"] as const).map(k=><button className="chip wz-cat-chip" type="button" key={k} aria-pressed={k===kind} onClick={()=>setKind(k)}>{k==="request"?"Request a seat":"Offer seats"}</button>)}</div>
    {kind==="offer"&&<><label>Seats<input name="seats" className="wz-input" type="number" min={1} max={8} defaultValue={1} required/></label>
      <label>Meeting point for accepted riders<input name="meeting" className="wz-input" maxLength={140}/></label>
      <label>Leave by<input name="departure" className="wz-input" type="time"/></label><RideSafety/></>}
    <p className="wz-row-sub">This route stays in your demo session.</p><button className="btn-word">{kind==="offer"?"Offer ride":"Request ride"}</button>
  </form>;
}
export function DemoTrip({id}:{id:string}){
  const trip=rides.useValue().find(t=>t.id===id);
  if(!trip)return <p>Ride unavailable.</p>;
  const set=(state:Ride["state"])=>{
    rides.update(old=>old.map(r=>r.id===id?{...r,state,inCar:r.inCar||state==="Accepted"}:r));
    if(state==="Accepted"||state==="Open"||state==="Closed")setPreviewRoom("ride",id,trip.to,state==="Accepted");
    window.dispatchEvent(new Event("world-updated:ridez"));
  };
  return <article className="wz rz world-form-stack" style={worldInk(orange)}><p className="eyebrow">{trip.mine?"Your demo route":"Demo ride · Alex"}</p>
    <dl className="ride-route"><div><dt>From</dt><dd>{trip.from}</dd></div><div><dt>To</dt><dd>{trip.to}</dd></div></dl>
    <p role="status">{trip.state} · {trip.seats} {trip.seats===1?"seat":"seats"}{trip.departure?" · "+trip.departure:""}</p>
    {trip.state!=="Closed"&&<RideSafety/>}
    {!trip.mine&&trip.state==="Open"&&<div className="world-action-rail"><button className="btn-word" onClick={()=>set("Accepted")}>Accept demo offer</button><button className="btn-word" onClick={()=>set("Declined")}>Decline</button></div>}
    {trip.state==="Accepted"&&<><p>Meeting point · {trip.meeting}</p><a className="btn-word" href={"https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(trip.to+", Portland, OR")} target="_blank" rel="noreferrer">Directions</a>
      <RoomChat kind="ride" refId={id} title={trip.to}/><button className="btn-word" onClick={()=>set("Open")}>Withdraw</button></>}
    {(trip.mine||trip.state==="Accepted")&&trip.state!=="Closed"&&<button className="btn-word" onClick={()=>set("Closed")}>Finish demo ride</button>}
    {trip.state==="Closed"&&trip.inCar&&<p>No tip handles posted.</p>}
  </article>;
}
export default function Ridez({active,pendingOfferId,clearPendingOffer}:{nav:Nav;active:boolean;pendingOfferId?:string|null;clearPendingOffer?:()=>void}){
  const rows=rides.useValue(),profile=tips.useValue(),{open}=useDropIns(),[dir,setDir]=useState("going");
  const show=(r:Ride)=>open({id:"ridez:"+r.id,title:r.to,accent:orange,content:<DemoTrip id={r.id}/>});
  useEffect(()=>{if(active&&pendingOfferId){const r=rows.find(r=>r.id===pendingOfferId);if(r)show(r);clearPendingOffer?.();}},[active,pendingOfferId,clearPendingOffer,rows,open]);
  const front=(r:Ride)=><WorldCard key={r.id} title={r.to} kind={r.seats+" "+(r.seats===1?"seat":"seats")} meta={r.from+" · "+r.state} onOpen={()=>show(r)}/>;
  return <div className="wz rz" style={worldInk(orange)}>
    <button className="room-where-to" onClick={()=>open({id:"ridez:compose:request",title:"Where to?",accent:orange,presentation:"form",content:<DemoRideComposer/>})}>Where to? <span aria-hidden="true">↗</span></button>
    <div className="world-action-rail">{["going","departing"].map(d=><button className="chip wz-cat-chip" key={d} aria-pressed={d===dir} onClick={()=>setDir(d)}>{d==="going"?"Going":"Departing"}</button>)}
      <button className="btn-word" onClick={()=>open({id:"ridez:compose:offer",title:"Offer a ride",accent:orange,presentation:"form",content:<DemoRideComposer initialKind="offer"/>})}>Offer a ride</button></div>
    <DrawerCollection title="My rides" rows={rows.filter(r=>(r.mine||r.state==="Accepted") && r.state!=="Closed")} render={front}/>
    <DrawerCollection title="Available offers" rows={rows.filter(r=>!r.mine && r.state==="Open"&&r.direction===dir)} render={front}/>
    <DrawerCollection title="Ride history" rows={rows.filter(r=>r.state==="Closed"||r.state==="Declined")} render={front}/>
    <button className="btn-word" onClick={()=>open({id:"ridez:tips",title:"Tip handles",presentation:"form",accent:orange,content:<TipForm initial={profile} save={v=>{tips.update(()=>v);return true;}}/>})}>Tip handles</button>
  </div>;
}
