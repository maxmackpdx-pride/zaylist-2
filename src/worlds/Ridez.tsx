import {MemberDoor, RoomEntry} from "./MemberDoor";
import {takeRideDestination} from "./worldHandoffs";
import {TipForm,RideSafety} from "./RideControls";
import {RoomChat} from "../inbox/RoomChat";
import DrawerCollection from "../components/DrawerCollection";
import {useDropIns} from "../components/dropins/DropIns";
import {WorldCard,worldInk} from "./WorldCard";
import {useEffect,useState} from "react";
import type {Nav} from "../store";
import Demo,{DemoRideComposer} from "./preview/Ridez";
import {edge,preview,useWorldData,WorldFeedback} from "./worldService";
import "./worlds.css";
import "./ride-hologram.css";

type Dir="going"|"departing";
type Match={id:number;status:string;name?:string};
type TipProfile={cash:string;venmo:string;attach:boolean};
type Trip={closingTips?:TipProfile|null;id:number;mine:boolean;kind:"offer"|"request";area:string;direction:Dir;destination:string;seatsLeft:number;closed:boolean;match:Match|null;requests?:Match[];ownerName:string;eventId:number|null;meeting?:string|null};
type Check={target:number;due:number;resolved:number};
type ScheduledEvent={id:number;title:string;venue:string;occurrence:string;canCheck:boolean;checkedUntil:number|null};
type Data={tipProfile?:TipProfile;signedIn:boolean;shareMeeting:boolean;events?:ScheduledEvent[];trips:Trip[];checks:Check[];contacts:{handle:string;following:number;follower:number}[]};
interface Props {nav:Nav;active:boolean;pendingOfferId?:string|null;clearPendingOffer?:()=>void}
type Panel = {type:"route"; id:string} | {type:"compose"; dest?:string; kind:"offer"|"request"} | {type:"contacts"} | {type:"tips"};
function LiveRidez({nav,active,pendingOfferId,clearPendingOffer,panel}:Props & {panel?:Panel}) {
  const {open}=useDropIns();
  const [saved,setSaved]=useState(false);
  const {data,change,busy,error,setActionError}=useWorldData<Data>("ridez",active);
  const [direction,setDirection]=useState<Dir>("going"),[kind,setKind]=useState<"offer"|"request">(panel?.type==="compose"?panel.kind:"request");
  const [dest,setDest]=useState(panel?.type==="compose"?panel.dest||"":""),[area,setArea]=useState(""),[seats,setSeats]=useState("1"),[atEvent,setAtEvent]=useState(false);
  const [checkDur,setCheckDur]=useState("30 MIN"),[handle,setHandle]=useState(""),[selected,setSelected]=useState<string[]>([]),[consent,setConsent]=useState(false);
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
  const show=(next:Panel,title:string,id:string)=>open({id:"ridez:"+id,title,presentation:next.type==="compose"||next.type==="tips"?"form":next.type==="contacts"?"panel":"grow",accent:"var(--w-ridez)",content:<LiveRidez nav={nav} active panel={next}/>});
  useEffect(()=>{
    if(!active || !pendingOfferId || !data)return;
    if(pendingOfferId==="contacts")show({type:"contacts"},"Safety contacts","contacts");
    else show({type:"route",id:pendingOfferId},"Ride details",pendingOfferId);
    clearPendingOffer?.();
  },[pendingOfferId,active,!!data,clearPendingOffer]);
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
      {t.kind==="offer" && <div className="ride-holo" aria-label={t.seatsLeft+" passenger seats available"}><span className="ride-seat">{t.seatsLeft || "FULL"}</span><div className="ride-car" aria-hidden="true"><i/><b/><em/><em/></div><small>{t.seatsLeft===1?"Seat open":t.seatsLeft>0?"Seats open":"Ride filled"}</small></div>}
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
      {check && !check.resolved ? <div>
        <p className="wz-row-sub">{Date.now()>=check.due?"Safety check-in due":"Check-in at "+new Date(check.due).toLocaleTimeString([], {hour:"numeric",minute:"2-digit"})}</p>
        <button className="btn-word" disabled={busy} onClick={()=>change("/safety",{target:t.id,action:"resolve"})}>I’m safe</button>
      </div>:matched && !t.closed && <div className="wz-btn-row">
        <label>Check in after <select className="wz-input" aria-label="Ride safety timer" value={checkDur} onChange={e=>setCheckDur(e.target.value)}>{["30 MIN","1 HR","2 HRS"].map(d=><option key={d}>{d}</option>)}</select></label>
        {mutual.length ? <label>Trusted contacts<select className="wz-input" multiple aria-label="Trusted contacts" value={selected} onChange={e=>setSelected(Array.from(e.target.selectedOptions,x=>x.value).slice(0,3))}>{mutual.map(c=><option key={c.handle}>{c.handle}</option>)}</select></label>:<p className="wz-row-sub">Mutually follow a member in Safety contacts to set an alert.</p>}
        {!!mutual.length && <label><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/> If I miss three prompts, alert my selected contacts in their sandbox inbox.</label>}
        {!!mutual.length && <button className="btn-word" disabled={busy||!consent||!selected.length} onClick={()=>change("/safety",{target:t.id,duration:checkDur,contacts:selected,consent})}>Set check-in</button>}
      </div>}
      {matched && !t.closed && <RoomChat kind="ride" refId={String(t.id)} title={t.destination}/>}
      {t.kind==="offer" && (!t.closed || matched) && <RideSafety/>}
      {t.closingTips!==undefined && <section><h4>Tip your driver?</h4>{t.closingTips?.cash||t.closingTips?.venmo?<><p>{[t.closingTips.cash,t.closingTips.venmo].filter(Boolean).join(" · ")}</p><small>Tips are optional.</small></>:<p>No tip handles posted.</p>}</section>}
      {t.mine && !t.closed && <button className="btn-word" disabled={busy} onClick={()=>{if(confirm("Close this ride for everyone?")) void change("/"+t.id+"/close",{});}}>Close ride</button>}
    </article>;
  }

  const frame=worldInk("var(--w-ridez)");
  if(!data)return <div className="wz" style={frame}>{error?<WorldFeedback error={error}/>:<p role="status">Loading rides…</p>}</div>;
  if(!data.signedIn)return <div className="wz" style={frame}><RoomEntry room="ridez" label="Sign in for Ridez"/></div>;
  if(panel?.type==="route"){
    const row=data.trips.find(t=>String(t.id)===panel.id);
    return <section className="wz rz" style={frame}><WorldFeedback error={error}/>{row?card(row):<p>This ride is no longer available.</p>}</section>;
  }
  if(panel?.type==="tips")return <TipForm initial={data.tipProfile} save={value=>change("/tip-profile",value)}/>;
  if(panel?.type==="contacts")return <section className="wz rz world-form-stack" style={frame}><WorldFeedback error={error}/>
        <form className="rz-card glass" onSubmit={async e=>{e.preventDefault();if(await change("/follow",{handle}))setHandle("");}}>
          <label className="mz-field-like">Member handle<input required maxLength={33} className="wz-input" placeholder="@member" value={handle} onChange={e=>setHandle(e.target.value)}/></label>
          <button className="btn-word" disabled={busy}>Follow member</button>
        </form>{data.contacts.map(c=><div className="wz-btn-row" key={c.handle}><span>@{c.handle} · {c.follower && c.following?"Mutual":c.follower?"Follows you":"Following"}</span>
          <button className="btn-word" disabled={busy} onClick={()=>change("/follow",{handle:c.handle,enabled:!c.following})}>{c.following?"Unfollow":"Follow back"}</button></div>)}

  </section>;
  if(panel?.type==="compose")return <section className="wz rz world-form-stack" style={frame}>
    <WorldFeedback error={error}/>
    {saved?<p role="status">{kind==="offer"?"Ride offered.":"Ride requested."} View responses in My rides.</p>:<>
    <div className="world-action-rail" role="group" aria-label="Direction">{(["going","departing"] as const).map(d=><button type="button" key={d} className={"chip wz-cat-chip"+(direction===d?" is-on":"")} aria-pressed={direction===d} onClick={()=>{setDirection(d);setAtEvent(false);setEventId("");}}>{d==="going"?"Going there":"Heading home"}</button>)}</div>
    <button className="btn-word" onClick={()=>{setAtEvent(!atEvent);setDirection("departing");setEventId("");}}>{atEvent?"Use a destination instead":"Ride home from a scheduled event"}</button>
      {atEvent && <section className="rz-card glass">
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
      <form className="rz-card glass" onSubmit={async e=>{e.preventDefault();if(await change("",{kind,direction,destination:dest,area,seats:Number(seats),eventId:selectedEvent?.id,occurrence:selectedEvent?.occurrence,meeting:data.shareMeeting?meeting:""})){setSaved(true);}}}>
        <div className="wz-btn-row" role="group" aria-label="Ride type">{(["request","offer"] as const).map(k=><button type="button" className={"chip wz-cat-chip"+(kind===k?" is-on":"")} aria-pressed={kind===k} key={k} onClick={()=>setKind(k)}>{k==="offer"?"Offer seats":"Request a seat"}</button>)}</div>
        {selectedEvent?<p className="wz-row-sub">Event venue · {selectedEvent.venue}</p>:<label className="mz-field-like">Destination or event<input className="wz-input" required maxLength={70} value={dest} onChange={e=>setDest(e.target.value)}/></label>}
        <label className="mz-field-like">{direction==="departing"?"Ride-home neighborhood":"Departure neighborhood"}<input className="wz-input" required maxLength={70} value={area} onChange={e=>setArea(e.target.value)}/></label>
        {data.shareMeeting && <label className="mz-field-like">Meeting point for accepted riders (optional)<input className="wz-input" maxLength={140} value={meeting} onChange={e=>setMeeting(e.target.value)}/></label>}
        {kind==="offer" && <label className="mz-field-like">Available seats<input type="number" required className="wz-input" min={1} max={8} value={seats} onChange={e=>setSeats(e.target.value)}/></label>}
        {kind==="offer" && <RideSafety/>}
        <button className="btn-word" disabled={busy||mustCheck||(atEvent && !selectedEvent)}>{kind==="offer"?"Offer ride":"Request ride"}</button>
      </form>

    </>}
  </section>;
  const mine=data.trips.filter(t=>t.mine||t.match);
  const available=data.trips.filter(t=>!t.mine && !t.match && !t.closed && t.seatsLeft>0 && t.direction===direction);
  const tripCard=(t:Trip)=><WorldCard key={t.id} title={t.destination} kind={(t.kind==="offer"?"Ride offer":"Ride request")+" · "+t.ownerName}
    meta={[t.area,t.closed?"Closed":t.match?.status||t.seatsLeft+" seats"].join(" · ")} onOpen={()=>show({type:"route",id:String(t.id)},t.destination,String(t.id))}/>;
  return <div className="wz rz" style={frame}>
    <button className="room-where-to" onClick={()=>show({type:"compose",kind:"request"},"Where to?","compose:request")}>Where to? <span aria-hidden="true">↗</span></button>
    <div className="world-form-actions">{(["offer"] as const).map(k=>{const title=k==="offer"?"Offer a ride":"Request a ride";return <WorldCard key={k} title={title} kind={k==="offer"?"Driver":"Rider"} meta={k==="offer"?"Share available seats":"Choose your route"} onOpen={()=>show({type:"compose",kind:k},title,"compose:"+k)}/>;})}</div>
    <div className="world-action-rail" aria-label="Available route direction">{(["going","departing"] as const).map(d=><button className={"chip wz-cat-chip"+(d===direction?" is-on":"")} key={d} aria-pressed={d===direction} onClick={()=>setDirection(d)}>{d==="going"?"Going there":"Heading home"}</button>)}</div>
    <DrawerCollection title="Available routes" rows={available} render={tripCard}/>{!available.length && <p className="wz-empty">No available routes in this direction.</p>}
    <DrawerCollection title="My rides" rows={mine.filter(t=>!t.closed)} render={tripCard}/>
    <DrawerCollection title="Ride history" rows={mine.filter(t=>t.closed)} render={tripCard}/>
    <button className="btn-word" onClick={()=>show({type:"contacts"},"Safety contacts","contacts")}>Safety contacts</button> <button className="btn-word" onClick={()=>show({type:"tips"},"Tip handles","tips")}>Tip handles</button>
  </div>;
}
export function RideDetails({id,nav}:{id:string;nav:Nav}){return <LiveRidez nav={nav} active panel={{type:"route",id}}/>;}
export function RideComposer({nav,destination}:{nav:Nav;destination:string}){
  return preview?<MemberDoor><DemoRideComposer destination={destination}/></MemberDoor>:<LiveRidez nav={nav} active panel={{type:"compose",dest:destination,kind:"request"}}/>;
}
export default function Ridez(props:Props){
  const {open}=useDropIns();
  useEffect(()=>{if(!props.active)return;
    const receive=()=>{const destination=takeRideDestination();if(destination!==null)open({id:"ridez:destination",title:"Where to?",accent:"var(--w-ridez)",presentation:"form",content:<RideComposer nav={props.nav} destination={destination}/>});};
    receive();window.addEventListener("ridez-destination",receive);return()=>window.removeEventListener("ridez-destination",receive);
  },[props.active,props.nav,open]);
  return preview?<MemberDoor room="ridez" label="Sign in for Ridez"><Demo {...props}/></MemberDoor>:<LiveRidez {...props}/>;
}
