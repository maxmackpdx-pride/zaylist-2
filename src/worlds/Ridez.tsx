import {useEffect,useState} from "react";
import type {Nav} from "../store";
import {edge,preview,SignIn,useRevealRecord,useWorldData,WorldFeedback} from "./worldService";
import {RideSafetyCheck,RideSafetyAlerts,type RideCheck,type SafetyAlert} from "./RideSafetyCheck";
import "./worlds.css";
import {RideHologram} from "./RideHologram";

type Dir="going"|"departing";
type Match={id:number;status:string;name?:string};
type Trip={id:number;mine:boolean;kind:"offer"|"request";area:string;direction:Dir;destination:string;seatsLeft:number;closed:boolean;match:Match|null;requests?:Match[];ownerName:string;eventId:number|null;meeting?:string|null};
type ScheduledEvent={id:number;title:string;venue:string;occurrence:string;canCheck:boolean;checkedUntil:number|null};
type Data={signedIn:boolean;shareMeeting:boolean;events?:ScheduledEvent[];trips:Trip[];checks:RideCheck[];safetyAlerts:SafetyAlert[];contacts:{handle:string;following:number;follower:number}[]};
interface Props {nav:Nav;active:boolean;pendingOfferId?:string|null;clearPendingOffer?:()=>void}
function LiveRidez({nav,active,pendingOfferId,clearPendingOffer}:Props) {
  const {data,change,busy,error,setActionError}=useWorldData<Data>("ridez",active);
  const [view,setView]=useState<"routes"|"mine"|"safety">("routes");
  const [direction,setDirection]=useState<Dir>("going"),[kind,setKind]=useState<"offer"|"request">("request");
  const [dest,setDest]=useState(""),[area,setArea]=useState(""),[seats,setSeats]=useState("1"),[filter,setFilter]=useState(""),[atEvent,setAtEvent]=useState(false);
  const [checkDur,setCheckDur]=useState("30 MIN"),[handle,setHandle]=useState(""),[selected,setSelected]=useState<string[]>([]),[consent,setConsent]=useState(false);
  const [departure,setDeparture]=useState(""),[pinnedRide,setPinnedRide]=useState<string|null>(null);
  const [eventId,setEventId]=useState(""),[meeting,setMeeting]=useState(""),[locating,setLocating]=useState(false);
  const selectedEvent=(data?.events||[]).find(event=>event.id===Number(eventId));
  const mustCheck=direction==="departing" && !!selectedEvent && !selectedEvent.checkedUntil;
  async function checkVenue() {
    if(!selectedEvent || locating) return;
    const target={eventId:selectedEvent.id,occurrence:selectedEvent.occurrence};
    if(selectedEvent.checkedUntil){await change("/check-in",{...target,remove:true});return;}
    if(!navigator.geolocation){setActionError("Location is unavailable on this device.");return;}
    setLocating(true);
    try {
      const result=await new Promise<GeolocationPosition>((resolve,reject)=>navigator.geolocation.getCurrentPosition(resolve,reject,{enableHighAccuracy:true,maximumAge:0,timeout:12000}));
      await change("/check-in",{...target,lat:result.coords.latitude,lng:result.coords.longitude,accuracy:result.coords.accuracy});
    } catch {setActionError("Couldn’t verify your location. Check device permissions and try again near the venue.");}
    finally {setLocating(false);}
  }
  const mutual=data?.contacts.filter(c=>c.following && c.follower)||[];
  useEffect(()=>{
    if(pendingOfferId==="contacts")setView("safety");
    if(pendingOfferId && /^\d+$/.test(pendingOfferId)){setView("routes");setPinnedRide(pendingOfferId);}
    if(!active)setPinnedRide(null);
  },[pendingOfferId,active]);
  const missing=useRevealRecord("ride",pendingOfferId,!!data && view===(pendingOfferId==="contacts"?"safety":"routes"),clearPendingOffer);
  function decide(t:Trip,id:number,status:string) {
    if(status!=="accepted" && !confirm(status==="declined"?"Decline this ride response?":"Withdraw from this ride?")) return;
    void change("/"+t.id+"/requests/"+id,{status});
  }
  function card(t:Trip) {
    const match=t.match,check=data?.checks.find(c=>c.target===t.id);
    const matched=t.mine?t.requests?.some(r=>r.status==="accepted"):match?.status==="accepted";
    const origin=t.direction==="departing" ? t.meeting||t.destination : t.meeting||t.area;
    const to=t.direction==="departing" ? t.area : t.destination;
    const driving=new URL("https://www.google.com/maps/dir/");
    driving.search=new URLSearchParams({api:"1",origin,destination:to,travelmode:"driving"}).toString();
    return <article className="rz-card glass" tabIndex={-1} key={t.id} id={"ride-"+t.id} data-offer-id={t.id}>
      <p className="eyebrow">{t.kind==="offer"?"Carpool offer":"Ride request"} · {t.mine?"You":t.ownerName}</p>
      <p className="rz-status">{t.destination}</p><p className="wz-row-sub">{t.direction==="going"?"Going":"Departing"} · {t.area}</p>
      {t.kind==="offer" && <RideHologram seats={t.seatsLeft}/>}
      {t.closed && <p className="wz-row-sub">Closed</p>}
      {!t.mine && !match && !t.closed && t.seatsLeft>0 && <button className="btn-word" disabled={busy} onClick={()=>change("/"+t.id+"/respond",{})}>{t.kind==="offer"?"Request seat":"Offer a ride"}</button>}
      {match && <div><p className="rz-status">{match.status==="pending"?"Waiting for a response":match.status==="accepted"?"Accepted":match.status==="declined"?"Declined. Other routes are available below.":"Withdrawn"}</p>
        {!t.closed && ["pending","accepted"].includes(match.status) && <button className="btn-word" disabled={busy} onClick={()=>decide(t,match.id,"withdrawn")}>Withdraw</button>}
      </div>}
      {t.mine && t.requests?.map(r=><div key={r.id}>
        <p className="wz-row-sub">{r.name} · {r.status==="withdrawn" && t.kind==="request"?"Driver withdrew the offer":r.status}</p>
        {r.status==="pending" && !t.closed && <div className="wz-btn-row">
          {t.seatsLeft>0 && <button className="btn-word" disabled={busy} onClick={()=>decide(t,r.id,"accepted")}>Accept</button>}
          <button className="btn-word" disabled={busy} onClick={()=>decide(t,r.id,"declined")}>Decline</button></div>}
      </div>)}
      {matched && !t.closed && <div className="ride-route">
        <dl><div><dt>From</dt><dd>{origin}</dd></div><div><dt>To</dt><dd>{to}</dd></div></dl>
        {t.meeting && <p className="wz-row-sub">Meeting point shared with accepted riders.</p>}
        <a className="btn-word" href={driving.toString()} target="_blank" rel="noreferrer">Driving directions</a>
      </div>}
      {check && !check.resolved ? <RideSafetyCheck check={check} busy={busy} change={change}/>:matched && !t.closed && <div className="wz-btn-row">
        <label>Check in after <select className="wz-input" aria-label="Ride safety timer" value={checkDur} onChange={e=>setCheckDur(e.target.value)}>{["30 MIN","1 HR","2 HRS"].map(d=><option key={d}>{d}</option>)}</select></label>
        {mutual.length ? <label>Trusted contacts<select className="wz-input" multiple aria-label="Trusted contacts" value={selected} onChange={e=>setSelected(Array.from(e.target.selectedOptions,x=>x.value).slice(0,3))}>{mutual.map(c=><option key={c.handle}>{c.handle}</option>)}</select></label>:<p className="wz-row-sub">Mutually follow a member in Safety contacts to set an alert.</p>}
        {!!mutual.length && <label><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/> If I miss three prompts, alert my selected contacts in their sandbox inbox.</label>}
        {!!mutual.length && <button className="btn-word" disabled={busy||!consent||!selected.length} onClick={()=>change("/safety",{target:t.id,duration:checkDur,contacts:selected,consent})}>Set check-in</button>}
      </div>}
      {t.mine && !t.closed && <button className="btn-word" disabled={busy} onClick={()=>{if(confirm("Close this ride for everyone?")) void change("/"+t.id+"/close",{});}}>Close ride</button>}
    </article>;
  }
  const taken=(data?.trips||[]).filter(t=>t.mine||!!t.match);
  const available=(data?.trips||[]).filter(t=>!t.mine&&!t.match&&!t.closed&&t.seatsLeft>0 && t.direction===direction && (!selectedEvent || t.eventId===selectedEvent.id) && t.area.toLowerCase().includes(filter.toLowerCase().trim()));
  const focusedRide=(data?.trips || []).find(t=>String(t.id)===(pendingOfferId || pinnedRide) && !taken.includes(t) && !available.includes(t));
  const selectedRide=focusedRide || taken.find(t=>String(t.id)===(pendingOfferId || pinnedRide));
  return <div className="wz rz" style={edge("var(--orange)")}>
    <div className="world-drawer-intro"><p className="eyebrow">Portland · Carpools</p><h3 className="display world-drawer-title">Find your ride</h3></div>
    {data?.signedIn && <div className="world-drawer-rail" role="group" aria-label="Ridez pages">
      {([["routes","Find a ride"],["mine","My rides"],["safety","Safety"]] as const).map(([key,label])=>
        <button key={key} className="btn-word" aria-pressed={view===key} onClick={()=>{setView(key);if(key!=="routes"){setAtEvent(false);setEventId("");}}}>{label}</button>)}
    </div>}
    {view==="routes" && <div className="rz-mode" role="group" aria-label="Ride direction">{(["going","departing"] as Dir[]).map(d=><button aria-pressed={direction===d} className={"chip wz-cat-chip"+(d===direction?" is-on":"")} key={d} onClick={()=>setDirection(d)}>{d}</button>)}</div>}

    <WorldFeedback error={error}/>{missing && <p className="wz-row-sub">That ride is no longer available.</p>}
    {!data && !error && <p role="status">Loading rides…</p>}
    {data && !data.signedIn && <SignIn text="Sign in for Ridez"/>}
    {data?.signedIn && <>
      {view==="routes" && <button className="btn-word" aria-pressed={atEvent} onClick={()=>{setAtEvent(!atEvent);setEventId("");setDirection("departing");nav.setDetent(atEvent?"rest":"full");}}>{atEvent?"Close at-event view":"At the event · Ride home"}</button>}
      {view==="routes" && atEvent && <section className="rz-card glass">
        <label className="mz-field-like">Event from your schedule<select className="wz-input" value={eventId} onChange={e=>setEventId(e.target.value)}>
          <option value="">Choose an event</option>
          {(data.events||[]).map(event=><option value={event.id} key={event.id}>{event.title} · {event.occurrence.slice(0,10)}</option>)}
        </select></label>
        {!(data.events||[]).length && <p className="wz-row-sub">RSVP to an event with a public venue to see it here.</p>}
        {selectedEvent && (selectedEvent.canCheck ? <>
          <p className="wz-row-sub">{selectedEvent.checkedUntil?"Checked in until "+new Date(selectedEvent.checkedUntil).toLocaleTimeString([], {hour:"numeric",minute:"2-digit"}):"Verify once at the venue for up to 30 minutes of ride-home matching. GPS coordinates are discarded."}</p>
          <button className="btn-word" disabled={busy||locating} onClick={checkVenue}>{selectedEvent.checkedUntil?"End venue check-in":locating?"Checking location…":"Check in with GPS"}</button>
        </> : <p className="wz-row-sub">GPS check-in opens 30 minutes before the event and closes 30 minutes after.</p>)}
      </section>}
      {view!=="routes" && data.checks.filter(check=>!check.resolved && !data.trips.some(trip=>trip.id===check.target)).map(check=>
        <RideSafetyCheck key={check.target} check={check} busy={busy} change={change}/>)}
      {view==="routes" && selectedRide && <section aria-label="Selected ride">{card(selectedRide)}</section>}
      {view==="mine" && <section className="world-drawer-section"><h4 className="eyebrow world-drawer-kicker">Incoming offers and requests</h4>{taken.filter(t=>!t.closed).map(card)}
        {!taken.some(t=>!t.closed) && <p className="wz-empty">No active rides.</p>}</section>}
      {view==="routes" && <><form className="rz-card glass" onSubmit={async e=>{e.preventDefault();if(await change("",{kind,direction,destination:dest,area,seats:Number(seats),eventId:selectedEvent?.id,occurrence:selectedEvent?.occurrence,meeting:data.shareMeeting?meeting:"",departsAt:kind==="offer" && selectedEvent && departure ? new Date(departure).getTime():null})){setDest("");setArea("");setMeeting("");setDeparture("");setView("mine");}}}>
        <div className="wz-btn-row" role="group" aria-label="Ride type">{(["request","offer"] as const).map(k=><button type="button" className={"chip wz-cat-chip"+(kind===k?" is-on":"")} aria-pressed={kind===k} key={k} onClick={()=>setKind(k)}>{k==="offer"?"Offering":"Needing"}</button>)}</div>
        {selectedEvent?<p className="wz-row-sub">Event venue · {selectedEvent.venue}</p>:<label className="mz-field-like">Destination or event<input className="wz-input" required maxLength={70} value={dest} onChange={e=>setDest(e.target.value)}/></label>}
        <label className="mz-field-like">{direction==="departing"?"Ride-home neighborhood":"Departure neighborhood"}<input className="wz-input" required maxLength={70} value={area} onChange={e=>setArea(e.target.value)}/></label>
        {data.shareMeeting && <label className="mz-field-like">Meeting point for accepted riders (optional)<input className="wz-input" maxLength={140} value={meeting} onChange={e=>setMeeting(e.target.value)}/></label>}
        {kind==="offer" && selectedEvent && <label className="mz-field-like">Planned departure (optional)<input className="wz-input" type="datetime-local" value={departure} onChange={e=>setDeparture(e.target.value)}/></label>}
        {kind==="offer" && <label className="mz-field-like">Available seats<input type="number" required className="wz-input" min={1} max={8} value={seats} onChange={e=>setSeats(e.target.value)}/></label>}
        <button className="btn-word" disabled={busy||mustCheck||(atEvent && !selectedEvent)}>{kind==="offer"?"Offer ride":"Request ride"}</button>
      </form>
      <section className="world-drawer-section"><h4 className="eyebrow world-drawer-kicker">{direction==="departing"?"Ride home":"Available routes"}</h4>
        <label className="mz-field-like">Filter by neighborhood<input className="wz-input" type="search" value={filter} onChange={e=>setFilter(e.target.value)}/></label>
        {available.length?available.map(card):<p className="wz-empty">No matching routes yet.</p>}
      </section></>}
      {view==="safety" && <section className="world-drawer-section" id="ride-contacts" tabIndex={-1}>
      <RideSafetyAlerts alerts={data.safetyAlerts || []}/>
      <details open><summary className="btn-word">Safety contacts</summary>
        <form className="rz-card glass" onSubmit={async e=>{e.preventDefault();if(await change("/follow",{handle}))setHandle("");}}>
          <label className="mz-field-like">Member handle<input required maxLength={33} className="wz-input" placeholder="@member" value={handle} onChange={e=>setHandle(e.target.value)}/></label>
          <button className="btn-word" disabled={busy}>Follow member</button>
        </form>{data.contacts.map(c=><div className="wz-btn-row" key={c.handle}><span>@{c.handle} · {c.follower && c.following?"Mutual":c.follower?"Follows you":"Following"}</span>
          <button className="btn-word" disabled={busy} onClick={()=>change("/follow",{handle:c.handle,enabled:!c.following})}>{c.following?"Unfollow":"Follow back"}</button></div>)}
      </details></section>}
      {view==="mine" && <section className="world-drawer-section"><h4 className="eyebrow world-drawer-kicker">Request history</h4>{taken.some(t=>t.closed)?taken.filter(t=>t.closed).map(card):<p className="wz-empty">No past rides.</p>}</section>}
    </>}
  </div>;
}
export default function Ridez(props:Props) {return preview?<div className="wz rz" style={edge("var(--orange)")}><p className="eyebrow">Going · Departing</p><p className="wz-empty">Sign in to see ride offers and requests.</p></div>:<LiveRidez {...props}/>;}
