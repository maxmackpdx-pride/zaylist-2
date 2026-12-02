import {ManageInvites,InviteDecision,outbox,useDemoAlways} from "../AfterzInvites";
import {parsePacificDateTime} from "../../shared/pacificTime.js";
import {api} from "../../api";
import type {NightEvent} from "../AfterzHost";
import {PartyRides} from "../PartyRides";
import AfterzBoard from "../AfterzBoard";
import AfterzSchedule from "../AfterzSchedule";
import {AfterzHost,RoomFacts,defaultRoom,type RoomSpec} from "../AfterzHost";
import {takeAfterEvent} from "../worldHandoffs";
import type {EventRow} from "../../api";
import type {Nav} from "../../store";
import {useEffect,useState} from "react";
import DrawerCollection from "../../components/DrawerCollection";
import {useDropIns} from "../../components/dropins/DropIns";
import {RoomChat} from "../../inbox/RoomChat";
import {setPreviewRoom} from "../../inbox/previewRooms";
import {RoomCapacity,WorldCard,worldInk} from "../WorldCard";
import {demoState} from "./demoState";

type Room=RoomSpec&{id:string;name:string;host:string;spots:number;state:"open"|"requested"|"waiting"|"second"|"accepted";mine?:boolean;offer?:"always"|"event"|"direct";remind?:boolean;meeting?:string};
const rooms=demoState<Room[]>("afterz.rooms",[
  {...defaultRoom,id:"az-1",name:"Rooftop Wind-Down",host:"M.",theme:"Chill",eventName:"EveryBody Tuesdays",area:"Inner SE",tone:"Shoes off, volume down.",bring:"Ice, snacks, a mixer",spots:5,state:"open"},
  {...defaultRoom,id:"az-2",name:"Basement Listening Room",host:"J. + K.",theme:"Cozy",area:"Buckman",tone:"Bring the record you want everyone to hear.",bring:"Records, refreshments",spots:0,state:"open",offer:"always",atMax:"Waiting list"},
  {...defaultRoom,id:"az-3",name:"Kitchen Table Cards",host:"R.",theme:"Sunrise",area:"Pearl District",spots:7,state:"open"}
]);
const paint=worldInk("var(--afterz-yellow)");
const demoMeetings:Record<string,string>={"az-2":"Demo meeting point · side entrance"};
function RoomDetail({id}:{id:string}){
  const r=rooms.useValue().find(row=>row.id===id),{close}=useDropIns(),[adult,setAdult]=useState(false);
  if(!r)return <p>This room has closed.</p>;
  const patch=(values:Partial<Room>)=>rooms.update(list=>list.map(row=>row.id===id?{...row,...values}:row));
  return <section className="wz az world-form-stack" style={paint}><RoomFacts r={r}/><p className="az-spots mono">{r.spots?r.spots+" spots left":"Waiting list"}</p>
    {r.offer && <InviteDecision name={r.name} source={r.offer} onDecision={action=>{
      if(action==="accept"){const admitted=r.offer==="always"||r.spots>0;patch({state:admitted?"accepted":"waiting",spots:Math.max(0,r.spots-1),offer:undefined,meeting:admitted?demoMeetings[r.id]:undefined});if(admitted)setPreviewRoom("afterz",id,r.name,true);}
      else patch({offer:undefined});return true;
    }}/>}
    {r.mine||r.state==="accepted"?<><p>Meeting point · {r.meeting}</p><PartyRides room={r.id}/><RoomChat kind="afterz" refId={id} title={r.name}/>
      {r.mine&&<ManageInvites room={id} eventName={r.eventId?r.eventName:undefined}/>}
      {r.mine&&r.cohost&&<p role="status">Cohost invitation pending.</p>}
      {r.mine&&<button className="btn-word" onClick={()=>{setPreviewRoom("afterz",id,r.name,false);rooms.update(list=>list.filter(row=>row.id!==id));close("afterz:"+id);}}>Close room</button>}</>:!r.offer&&<>
      <p>Hosted by {r.host}. The exact address comes after the host accepts you.</p>
      <label className="world-check"><input type="checkbox" checked={!!r.remind} onChange={e=>patch({remind:e.target.checked})}/> Remind me about this Afterz</label>
      {r.state==="open"?<><label className="world-check"><input type="checkbox" checked={adult} onChange={e=>setAdult(e.target.checked)}/> I’m 18 or older.</label>
        <button className="btn-word" disabled={!adult} onClick={()=>patch({state:r.spots||r.atMax==="Request only"?"requested":"waiting"})}>{r.spots||r.atMax==="Request only"?"Request a spot":"Join the waiting list"}</button></>:<>
        <p role="status">{r.state==="requested"?"Demo request pending · the host decides.":r.state==="second"?"Second please sent.":"You’re on the waiting list."}</p>
        {r.state==="waiting"&&<button className="btn-word" onClick={()=>patch({state:"second"})}>Second please</button>}<button className="btn-word" onClick={()=>patch({state:"open"})}>Withdraw request</button></>}</>}
  </section>;
}
export default function Afterz({nav,active,pendingRoomId,clearPendingRoom}:{nav:Nav;active:boolean;pendingRoomId?:string|number|null;clearPendingRoom?:()=>void}){
  const rows=rooms.useValue(),{open,close}=useDropIns(),[page,setPage]=useState("Rooms");
  const always=useDemoAlways(),[events,setEvents]=useState<NightEvent[]>([]);
  useEffect(()=>{let current=true;api.events(500).then(rows=>{const now=Date.now(),demoNight={id:-314,title:"After Hours Social · demo",occurrence:new Date(now).toISOString(),starts:now,ends:now+7200000};
    const choices=rows.flatMap(e=>{const starts=parsePacificDateTime(e.date_start),ends=parsePacificDateTime(e.date_end);return e.date_start && !e.is_house_party && starts!=null && ends!=null && now>=starts-72*3600000 && now<ends+1800000?[{id:e.id,title:e.title,starts,ends,occurrence:e.date_start}]:[];});if(current)setEvents([demoNight,...choices]);}).catch(()=>{});return()=>{current=false;};},[]);
  const host=(event?:EventRow|null)=>open({id:"afterz:host",title:"Host an Afterz",accent:"var(--afterz-yellow)",presentation:"form",content:<AfterzHost events={events} event={event} save={d=>{
    const id=crypto.randomUUID();outbox.update(s=>({...s,[id]:always}));rooms.update(all=>[{...d,id,host:"You",spots:d.seats,state:"accepted",mine:true},...all]);setPreviewRoom("afterz",id,d.name,true);setPage("Rooms");close("afterz:host");
  }}/>});
  const show=(r:Room)=>open({id:"afterz:"+r.id,title:r.name,accent:"var(--afterz-yellow)",content:<RoomDetail id={r.id}/>});
  useEffect(()=>{if(!active)return;const receive=()=>{if(!events.length)return;const event=takeAfterEvent();if(event)host(event);};receive();window.addEventListener("afterz-event",receive);return()=>window.removeEventListener("afterz-event",receive);},[active,open,close,events]);
  useEffect(()=>{if(!active||pendingRoomId==null)return;const r=rows.find(r=>r.id===String(pendingRoomId));if(r)show(r);clearPendingRoom?.();},[active,pendingRoomId,rows,clearPendingRoom]);
  return <div className="wz az" style={paint}><p className="az-window mono">Doors 9 PM – 6 AM · Pacific</p>
    <div className="world-action-rail" role="group" aria-label="Afterz pages">{["Rooms","Board","My RSVPs"].map(v=><button className="chip wz-cat-chip" key={v} aria-pressed={page===v} onClick={()=>setPage(v)}>{v}</button>)}</div>
    {page==="Board"?<AfterzBoard signedIn/>:page==="My RSVPs"?<AfterzSchedule nav={nav}/>:<>
      <DrawerCollection title="Tonight’s rooms" rows={rows} render={r=><WorldCard key={r.id} art={<RoomCapacity spots={r.spots}/>} title={r.name} kind={r.theme} meta={r.offer?"You’re invited":[r.area,r.spots?r.bring:"Waiting list"].filter(Boolean).join(" · ")} onOpen={()=>show(r)}/>}/>
      <ManageInvites/><button className="btn-word" onClick={()=>host()}>Host an Afterz</button></>}
  </div>;
}
