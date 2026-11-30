import {useEffect,useRef,useState} from "react";

export interface RideCheck {
  target:number;
  due:number;
  resolved:number;
  location?:{captured:number;expires:number}|null;
}
export type SafetyAlert={token:string;handle:string;captured:number;expires:number};
type Props={
  check:RideCheck;
  busy:boolean;
  change:(path:string,body:unknown)=>Promise<boolean>;
};

function localTime(timestamp:number) {
  return new Date(timestamp).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});
}

export function RideSafetyCheck({check,busy,change}:Props) {
  const [locating,setLocating]=useState(false),[error,setError]=useState("");
  const generation=useRef(0);
  useEffect(()=>{
    const cancel=()=>{generation.current++;setLocating(false);setError("");};
    window.addEventListener("account-changed",cancel);
    return ()=>{generation.current++;window.removeEventListener("account-changed",cancel);};
  },[check.target,check.due]);
  async function share() {
    if(!navigator.geolocation){setError("Location is unavailable on this device.");return;}
    const capture=++generation.current;
    setLocating(true);setError("");
    try {
      const position=await new Promise<GeolocationPosition>((resolve,reject)=>
        navigator.geolocation.getCurrentPosition(resolve,reject,{enableHighAccuracy:true,maximumAge:0,timeout:12000}));
      if(capture===generation.current) await change("/safety-location",{target:check.target,due:check.due,shareForThisRide:true,
        lat:position.coords.latitude,lng:position.coords.longitude});
    } catch {if(capture===generation.current)setError("Couldn’t get your location. Your check-in is still active.");}
    finally {if(capture===generation.current)setLocating(false);}
  }
  return <section className="rz-safety-check" aria-label="Ride safety check-in">
    <p className="wz-row-sub">{Date.now()>=check.due?"Safety check-in due":"Check in at "+localTime(check.due)}</p>
    <div className="wz-btn-row">
      <button className="btn-word" disabled={busy} onClick={()=>change("/safety",{target:check.target,action:"resolve"})}>I’m safe</button>
      <a className="btn-word" href="tel:911">Call 911</a>
    </div>
    {check.location ? <p className="wz-row-sub">Location saved at {localTime(check.location.captured)} for this ride. Access ends by {localTime(check.location.expires)}.</p> :
      <p className="wz-row-sub">After three missed prompts, your chosen contacts can open a location you save here. Access ends when you check in, the ride ends, or 30 minutes after your timer is due.</p>}
    {error && <p className="wz-row-sub" role="alert">{error}</p>}
    <div className="wz-btn-row">
      <button className="btn-word" disabled={busy||locating} onClick={share}>{locating?"Getting location…":check.location?"Update saved location":"Share my location for this ride"}</button>
      {check.location && <button className="btn-word" disabled={busy} onClick={()=>{
        generation.current++;setLocating(false);
        void change("/safety-location",{target:check.target,remove:true});
      }}>Remove location</button>}
    </div>
  </section>;
}

export function RideSafetyAlerts({alerts}:{alerts:SafetyAlert[]}) {
  if(!alerts.length) return null;
  return <section className="rz-card glass" aria-label="Overdue ride check-ins">
    <p className="eyebrow">Overdue ride check-ins</p>
    {alerts.map(alert=><div key={alert.token}>
      <p className="wz-row-sub">@{alert.handle} missed three prompts. Location saved at {localTime(alert.captured)}.</p>
      <div className="wz-btn-row">
        <a className="btn-word" href={"/api/worlds/ridez/safety-map/"+alert.token} target="_blank" rel="noreferrer">Open last location in Maps</a>
        <a className="btn-word" href="tel:911">Call 911</a>
      </div>
    </div>)}
  </section>;
}
