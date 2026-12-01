import AfterzBoard from "../AfterzBoard";
import AfterzSchedule from "../AfterzSchedule";
import type {Nav} from "../../store";
import {useState} from "react";
import DrawerCollection from "../../components/DrawerCollection";
import {useDropIns} from "../../components/dropins/DropIns";
import {RoomCapacity,WorldCard,worldInk} from "../WorldCard";
import {demoState} from "./demoState";

type Room={id:string;name:string;host:string;spots:number;state:"open"|"reminder"|"requested"|"waitlist"|"second";mine?:boolean};
const rooms=demoState<Room[]>([
  {id:"az-1",name:"Rooftop Wind-Down",host:"M.",spots:5,state:"open"},
  {id:"az-2",name:"Basement Listening Room",host:"J. + K.",spots:0,state:"waitlist"},
  {id:"az-3",name:"Kitchen Table Cards",host:"R.",spots:7,state:"open"}
]);
const paint=worldInk("var(--afterz-yellow)");
function RoomDetail({id}:{id:string}) {
  const room=rooms.useValue().find(r=>r.id===id);
  if(!room)return <p className="wz-empty">This room has closed.</p>;
  const status=(state:Room["state"])=>rooms.update(all=>all.map(r=>r.id===id?{...r,state}:r));
  return <div className="wz az world-detail" style={paint}><p className="eyebrow">Afterz · Sample room</p><h3 className="display">{room.name}</h3>
    <p className="az-spots mono">{room.spots?room.spots+" spots left":"Full"}</p><p>Hosted by {room.host}</p>
    {room.mine?<button className="btn-word" onClick={()=>rooms.update(all=>all.filter(r=>r.id!==id))}>Close sample room</button>:<>
    {room.state==="open" && <button className="btn-word" onClick={()=>status("reminder")}>Remind me</button>}
    {room.state==="reminder" && <button className="btn-word" onClick={()=>status("requested")}>Request a spot</button>}
    {room.state==="requested" && <p role="status">Sample request pending. An invitation requires host approval.</p>}
    {room.state==="waitlist" && <button className="btn-word" onClick={()=>status("second")}>Second please</button>}
    {room.state==="second" && <p role="status">Second request recorded in this preview.</p>}
    {["reminder","requested","second"].includes(room.state) && <button className="btn-word" onClick={()=>status(room.spots?"open":"waitlist")}>Cancel</button>}</>}
  </div>;
}
function Host(){
  const [name,setName]=useState(""),[seats,setSeats]=useState("4");const {close}=useDropIns();
  return <form className="wz az world-detail" style={paint} onSubmit={e=>{e.preventDefault();if(!name.trim())return;
    rooms.update(all=>[{id:"sample-"+Date.now(),name:name.trim(),host:"you",spots:Number(seats),state:"open",mine:true},...all]);close("afterz:host");}}>
    <label className="mz-field-like">Room name<input className="wz-input" required maxLength={60} value={name} onChange={e=>setName(e.target.value)}/></label>
    <label className="mz-field-like">Guest spots<input className="wz-input" type="number" required min={1} max={1000} value={seats} onChange={e=>setSeats(e.target.value)}/></label>
    <p className="wz-row-sub">This room appears in your browser session.</p><button className="btn-word">Open sample room</button></form>;
}
export default function Afterz({nav}:{nav:Nav;active:boolean}){
  const rows=rooms.useValue(),{open}=useDropIns();
  const [page,setPage]=useState("rooms");
  return <div className="wz az" style={paint}><p className="az-window mono">Doors 9 PM – 6 AM · Portland</p>
    <div className="world-action-rail" role="group" aria-label="Afterz pages">{["rooms","board"].map(k=><button type="button" className="chip wz-cat-chip" key={k} aria-pressed={page===k} onClick={()=>setPage(k)}>{k==="rooms"?"Rooms":"Board"}</button>)}</div>
    {page==="board"?<AfterzBoard signedIn/>:<>
    <button className="btn-word" onClick={()=>open({id:"afterz:host",title:"Host an Afterz",accent:"var(--afterz-yellow)",content:<Host/>})}>Host an Afterz</button>
    <DrawerCollection title="Sample rooms" rows={rows} render={r=><WorldCard key={r.id} art={<RoomCapacity spots={r.spots}/>} title={r.name} kind={r.spots?"Afterz room":"Waitlist"} meta={`Hosted by ${r.host}`} onOpen={()=>open({id:"afterz:"+r.id,title:r.name,accent:"var(--afterz-yellow)",content:<RoomDetail id={r.id}/>})}/>}/>
    <AfterzSchedule nav={nav}/></>}
  </div>;
}
