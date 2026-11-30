import {useState} from "react";
import {AccessMessage, ConversationView} from "./Controls";
import {request, reasonText, useResource} from "./client";

type Visit = {day:string; arrival:number; departure:number; here:boolean};
type Trips = {days:string[]; visits:Visit[]};
const hours = Array.from({length:16}, (_,i)=>i+7);
const hourLabel = (hour:number) => (hour%12 || 12) + (hour<12 ? " am" : " pm");

function VisitForm({path,day,today,visit,onChange}:{
  path:string; day:string; today:string; visit?:Visit; onChange:()=>void;
}) {
  const [arrival,setArrival]=useState(visit?.arrival ?? 10);
  const [departure,setDeparture]=useState(visit?.departure ?? 13);
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState("");
  async function change(action:"save"|"remove"|"verify") {
    if (busy) return;
    setBusy(true); setNotice("");
    try {
      if (action==="verify") {
        if (!navigator.geolocation) throw new Error("Location is unavailable on this device.");
        const fix=await new Promise<GeolocationPosition>((resolve,reject)=>
          navigator.geolocation.getCurrentPosition(resolve,reject,{enableHighAccuracy:true,timeout:15000,maximumAge:0}));
        await request(path+"/here","POST",{lat:fix.coords.latitude,lng:fix.coords.longitude});
      } else if(action==="save") await request(path,"PUT",{arrival,departure});
      else await request(path,"DELETE");
      setNotice(action==="verify" ? "Your arrival is verified." : action==="save" ? "Beach visit saved." : "Beach visit removed.");
      onChange();
    } catch(error) {
      setNotice(error && typeof error==="object" && "code" in error
        ? "Location could not be verified. Check location access and try again."
        : reasonText(error));
    } finally {setBusy(false);}
  }
  return <form className="community-form" onSubmit={event=>{event.preventDefault();void change("save");}}>
    {day>=today && <>
      <label>Arrive (Pacific)<select value={arrival} onChange={e=>{
        const next=Number(e.target.value);setArrival(next);if (departure<=next) setDeparture(Math.min(22,next+3));
      }}>{hours.filter(n=>n<=21).map(n=><option value={n} key={n}>{hourLabel(n)}</option>)}</select></label>
      <label>Leave (Pacific)<select value={departure} onChange={e=>setDeparture(Number(e.target.value))}>
        {hours.filter(n=>n>arrival).map(n=><option value={n} key={n}>{hourLabel(n)}</option>)}
      </select></label>
    </>}
    <div className="community-actions">
      {day>=today && <button className="btn-word" disabled={busy}>Save beach visit</button>}
      {visit && <button className="btn-word" type="button" disabled={busy} onClick={()=>void change("remove")}>Remove visit</button>}
    </div>
    {visit && day===today && (visit.here ? <p>Arrival verified</p> : <>
      <p>Confirm you’re here with a one-time location check. Your coordinates are discarded.</p>
      <button className="btn-word" type="button" disabled={busy} onClick={()=>void change("verify")}>Verify my arrival</button>
    </>)}
    {notice && <p role="status">{notice}</p>}
  </form>;
}

export default function BeachVisit({id,chat,onChange}:{id:string;chat:boolean;onChange:()=>void}) {
  const path="/api/community/beach/"+encodeURIComponent(id)+"/visits";
  const {data,error,refresh}=useResource<Trips>(path);
  const [selection,setSelection]=useState("");
  if (!data || error) return <AccessMessage error={error} retry={refresh}/>;
  const choices=[...new Set([...data.visits.map(v=>v.day),...data.days])].sort();
  const day=choices.includes(selection) ? selection : data.days[0];
  const visit=data.visits.find(v=>v.day===day);
  return <section className="community-form" aria-label="River Brats beach visit">
    <label>Beach day<select value={day} onChange={e=>setSelection(e.target.value)}>
      {choices.map(d=><option key={d} value={d}>{d===data.days[0] ? "Today · " : ""}{d}</option>)}
    </select></label>
    {chat
      ? visit ? <ConversationView key={day} path={"/api/community/rooms/beach/"+id+":"+day}/> : <p>Save a visit for this day to join its beach chat.</p>
      : <VisitForm key={day} path={path+"/"+day} day={day} today={data.days[0]} visit={visit}
        onChange={()=>{refresh();onChange();}}/>}
  </section>;
}
