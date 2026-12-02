import {rideTo,hostAfter} from "./worldHandoffs";
import { useState } from "react";
import type {EventRow} from "../api";
import type {Nav} from "../store";

const actions = [
  {key:"ridez", label:"Ridez", glyph:"🚕", path:"M4 15V9l2-5h12l2 5v6M4 10h16M6 15v3m12-3v3M7 13h2m6 0h2"},
  {key:"afterz", label:"Afterz", glyph:"🌙", path:"M19.8 13.2A8 8 0 0 1 10.9 3a8.1 8.1 0 1 0 8.9 10.2Z"},
  {key:"transport", label:"Transport", glyph:"⌖", path:"m3 10 17-7-7 17-2.4-8.6L3 10Z"},
  {key:"website", label:"Website", glyph:"◎", path:"M12 3a9 9 0 1 0 .01 0ZM3.5 9h17m-17 6h17M12 3c5 4.9 5 13.1 0 18-5-4.9-5-13.1 0-18Z"},
] as const;

export default function EventActionRail({event,nav,collapse,openMap,share}:{
  event:EventRow; nav:Nav; collapse():void; openMap():void; share():void;
}) {
  const [active,setActive]=useState<string|null>(null);
  const destination=event.address || (event.lat!=null && event.lng!=null ? event.lat+","+event.lng : event.venue_name);
  const directions="https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(destination || "");
  const website=event.cardDetails?.website || event.ticket_url;
  return <div className="event-shortcuts">
    <div className="event-shortcut-row" aria-label="Event actions">
      {actions.map(action=><button key={action.key} type="button" data-kind={action.key} aria-expanded={active===action.key}
        onClick={()=>setActive(current=>current===action.key ? null : action.key)}>
        <span aria-hidden="true">{event.cardDetails ? action.glyph : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={action.path}/></svg>}</span><small>{action.label}</small></button>)}
    </div>
    {active && <div className="event-shortcut-panel" aria-label={active+" options"}>
      {active==="ridez" && <button onClick={()=>{collapse();rideTo(nav,event.venue_name || event.title);}}>Request or offer a ride</button>}
      {active==="afterz" && <><button onClick={()=>{collapse();hostAfter(nav,event);}}>Host an Afterz</button><button onClick={()=>{collapse();nav.goWorld("afterz");}}>Explore Afterz rooms</button></>}
      {active==="transport" && <>
        {event.lat!=null && event.lng!=null && <button onClick={()=>{openMap();setActive(null);}}>Event map</button>}
        {destination && <a href={directions} target="_blank" rel="noreferrer">Directions</a>}
      </>}
      {active==="website" && <>
        {website && /^https?:\/\//i.test(website) && <a href={website} target="_blank" rel="noreferrer">Open event website</a>}
        <button onClick={share}>Share event link</button>
      </>}
    </div>}
  </div>;
}
