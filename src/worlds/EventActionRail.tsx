import {rideTo,hostAfter} from "./worldHandoffs";
import { useState } from "react";
import type {EventRow} from "../api";
import type {Nav} from "../store";

const actions = [
  {key:"ridez", label:"Ridez", glyph:"🚕"},
  {key:"afterz", label:"Afterz", glyph:"🌙"},
  {key:"transport", label:"Transport", glyph:"⌖"},
  {key:"website", label:"Website", glyph:"◎"},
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
        <span aria-hidden="true">{action.glyph}</span><small>{action.label}</small></button>)}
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
