import {useAccount} from "../you/account";
import {useEffect,useState} from "react";
import type {Map as LibreMap} from "maplibre-gl";
import {rides} from "./preview/Ridez";
import {worldRequest,preview} from "./worldService";
import {api,type BusinessRow} from "../api";
import {useDropIns} from "../components/dropins/DropIns";
import type {Nav} from "../store";
import {RideDetails} from "./Ridez";
import {DemoTrip} from "./preview/Ridez";

type Route={id:string;from:string;destination:string;direction:string;seats:number;closed:boolean;mine:boolean};
type Filter={direction:string;area:string;destination:string;seats:number};
const initial:Filter={direction:"",area:"",destination:"",seats:1};
// Use public neighborhood centers for area-level pins. Private pickup coordinates never enter this map.
const centers:Record<string,[number,number]>={"pearl district":[-122.682,45.531],"pearl":[-122.682,45.531],"downtown":[-122.68,45.519],"buckman":[-122.654,45.517],"cully":[-122.601,45.561],"inner se":[-122.654,45.511]};
export const rideFilters=()=>window.dispatchEvent(new Event("ride-filter-toggle"));
export function RidePins({map,nav}:{map:LibreMap;nav:Nav}){
  const account=useAccount();
  const demo=rides.useValue(),[live,setLive]=useState<Route[]>([]),[places,setPlaces]=useState<BusinessRow[]>([]),[filters,setFilters]=useState(initial),[expanded,setExpanded]=useState(false),{open}=useDropIns();
  const [,refresh]=useState(0);
  useEffect(()=>{const repaint=()=>refresh(v=>v+1);map.on("move",repaint);map.on("resize",repaint);return()=>{map.off("move",repaint);map.off("resize",repaint);};},[map]);
  useEffect(()=>{let alive=true;const toggle=()=>setExpanded(v=>!v);window.addEventListener("ride-filter-toggle",toggle);api.businesses().then(v=>{if(alive)setPlaces(v);}).catch(()=>{});
    const load=()=>{if(!preview)worldRequest<{trips:{id:number;area:string;destination:string;direction:string;seatsLeft:number;closed:boolean;mine:boolean}[]}>("ridez").then(d=>{if(alive)setLive(d.trips.map(t=>({id:String(t.id),from:t.direction==="going"?t.area:t.destination,destination:t.destination,direction:t.direction,seats:t.seatsLeft,closed:t.closed,mine:t.mine})));}).catch(()=>{if(alive)setLive([]);});};
    load();window.addEventListener("world-updated:ridez",load);const timer=setInterval(load,10000);return()=>{alive=false;clearInterval(timer);window.removeEventListener("world-updated:ridez",load);window.removeEventListener("ride-filter-toggle",toggle);};},[]);
  const routes=preview?demo.map(t=>({id:t.id,from:t.from,destination:t.to,direction:t.direction,seats:t.seats,closed:t.state==="Closed"||t.state==="Declined",mine:t.mine})):live;
  if(!account)return null;
  return <>{routes.filter(t=>!t.closed&&(!filters.direction||filters.direction===t.direction)&&t.seats>=filters.seats&&t.from.toLowerCase().includes(filters.area.toLowerCase())&&t.destination.toLowerCase().includes(filters.destination.toLowerCase())).map(t=>{
    const place=places.find(p=>p.name.toLowerCase()===t.from.toLowerCase()),coords=place?.lng!=null&&place.lat!=null?[place.lng,place.lat] as [number,number]:centers[t.from.toLowerCase()];
    if(!coords)return null;const pixel=map.project(coords);
    return <button key={t.id} type="button" className="ride-map-pin" style={{left:pixel.x,top:pixel.y}} aria-label={t.seats+" seats, "+t.from+" to "+t.destination}
      onClick={()=>open({id:"ridez:"+t.id,title:t.destination,accent:"var(--w-ridez)",content:preview?<DemoTrip id={t.id}/>:<RideDetails id={t.id} nav={nav}/>})}><b>{t.seats}</b><span className="ride-car" aria-hidden="true"/></button>;
  })}{expanded&&<section className="ride-map-filters"><label>Direction<select value={filters.direction} onChange={e=>setFilters({...filters,direction:e.target.value})}><option value="">Either</option><option value="going">Going</option><option value="departing">Departing</option></select></label>
    <label>From area<input value={filters.area} onChange={e=>setFilters({...filters,area:e.target.value})}/></label>
    <label>Destination or event<input value={filters.destination} onChange={e=>setFilters({...filters,destination:e.target.value})}/></label>
    <label>Seats needed<input type="number" min={0} max={8} value={filters.seats} onChange={e=>setFilters({...filters,seats:e.target.valueAsNumber||0})}/></label>
    <button className="btn-word" onClick={()=>setExpanded(false)}>Show rides</button></section>}</>;
}
