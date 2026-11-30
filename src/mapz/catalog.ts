import { api, type BusinessRow, type EventRow } from "../api";
import { parsePacificDateTime } from "../shared/pacific";
import type { WorldKey } from "../store";
import type { Entity, MapEvent, BoardFamily, MapLayer, RideMarker } from "./types";
import {loadResources} from "../needz/Directory";
import type { WaypointId } from "../components/livingMapWaypointMarkup";

function coordinates(lat:unknown,lng:unknown): [number,number] | null {
  if (typeof lat !== "number" || typeof lng !== "number" || !Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat)>85 || Math.abs(lng)>180) return null;
  return [lng,lat];
}

const points:Record<string,[WaypointId,string]> = {
  venue:["venue","var(--cyan)"], bar:["bar","var(--magenta)"], group:["club","var(--violet)"],
  cafe:["cafe","var(--acid-green)"], shop:["shop","var(--orange)"], healthcare:["plus","var(--cyan)"],
  nonprofit:["plus","var(--acid-green)"], campground:["outz","var(--orange)"],
};

export function publicCityEntities(businesses:BusinessRow[], events:EventRow[], now:number):Entity[] {
  const entities:Entity[]=[];
  const byName=new Map<string,Entity>();
  for (const row of businesses) {
    const coord=coordinates(row.lat,row.lng);
    if (!coord) continue;
    const [waypoint,accent]=points[row.type] || ["venue","var(--cyan)"];
    const entity:Entity={id:"place-"+row.id,mode:"mapz",name:row.name,category:row.type,coordinates:coord,waypoint,accent,logo:row.logoSvg || undefined,
      target:{kind:"place", id:row.id},events:[]};
    entities.push(entity);
    byName.set(row.name.trim().toLowerCase(),entity);
  }
  for (const row of events) {
    const coord=coordinates(row.lat,row.lng);
    const start=parsePacificDateTime(row.date_start), end=parsePacificDateTime(row.date_end);
    if (!coord || start===null || (end!==null && now>=end) || row.is_public===0 || row.is_house_party===1 || (row as EventRow & {is_private?:number}).is_private===1) continue;
    const name=(row.venue_name || "").trim(), key=name.toLowerCase();
    const event:MapEvent={id:String(row.id),title:row.title,startAt:new Date(start).toISOString(),poster:row.poster_image_url||undefined,timeLabel:""};
    let venue=byName.get(key);
    // Names coincide across cities. Require a nearby public coordinate before attaching.
    if (!venue || Math.abs(venue.coordinates[0]-coord[0])>.003 || Math.abs(venue.coordinates[1]-coord[1])>.003) {
      const venueKey=key+":"+coord.join(",");
      venue=byName.get(venueKey);
      if (!venue) {
        venue={id:"event-"+row.id, name:name||row.title,mode:"mapz",category:"eventz",coordinates:coord,waypoint:"eventz",accent:"var(--acid-yellow)",
          target:{kind:"event",id:row.id},events:[]};
        byName.set(venueKey,venue); entities.push(venue);
      }
    }
    venue.events.push(event);
  }
  return entities;
}

const boardTypes: Record<string,[BoardFamily,MapLayer,WaypointId,string]> = {
  houz:["house","Hoüz","hauz","var(--cyan)"], gigz:["gig","Gigz","gigz","var(--violet)"],
  mizzed:["mizzed","Mizzed","mizzed","var(--magenta)"], giftz:["giftz","Giftz","giftz","var(--acid-yellow)"],
  sellz:["sellz","Sellz","sells","var(--acid-green)"],
};
async function boardEntities(world:WorldKey):Promise<Entity[]> {
  // Published placements are intentionally absent from the browser-only export.
  if(import.meta.env.VITE_PREVIEW) return [];
  const response=await fetch("/api/board-map-locations");
  if(!response.ok) throw Error("Board locations unavailable");
  const list=await response.json() as {board:string;postId:number|string;title:string;lat:number;lng:number;expiresAt:string}[];
  return list.flatMap(row=>{
    const def=boardTypes[row.board], coord=coordinates(row.lat,row.lng);
    if(!def || !coord || !(Date.parse(row.expiresAt)>Date.now()) || (world==="houz" && row.board!=="houz")) return [];
    const [family,layer,waypoint,accent]=def;
    return [{id:row.board+"-"+row.postId, name:row.title || layer+" post",mode:world==="houz"?"houz":"mapz",
      layer,category:row.board,coordinates:coord,events:[],waypoint,accent,
      target:{kind:family,id:family==="mizzed"?"snap-"+row.postId:row.postId}} as Entity];
  });
}

async function resourceEntities():Promise<Entity[]> {
  const {resources}=await loadResources();
  return resources.flatMap(row=>{
    const location=row as typeof row & {lat?:number;lng?:number};
    const coord=coordinates(location.lat,location.lng);
    if(!coord) return [];
    return [{id:"needz-"+row.id,name:row.name,mode:"mapz",category:"resource",layer:"Resources",
      waypoint:"plus",accent:"var(--acid-green)",coordinates:coord,events:[],target:{kind:"resource",id:row.id}} as Entity];
  });
}

export async function mapCatalog(world:WorldKey):Promise<{entities:Entity[];unavailable:string[]}> {
  if (world==="ridez") {
    if(import.meta.env.VITE_PREVIEW) return {entities:[],unavailable:[]};
    const response=await fetch("/api/worlds/ridez/map",{cache:"no-store"});
    if(!response.ok) throw Error("Ride locations unavailable");
    const rows=await response.json() as (RideMarker & {id:number;venue:string;lat:number;lng:number;direction:string})[];
    const entities:Entity[]=rows.flatMap(row=>{
      const coord=coordinates(row.lat,row.lng);
      if(!coord || row.expires<=Date.now()) return [];
      const direction=row.direction==="departing"?"from":"to";
      return [{id:"ride-"+row.id,name:"Carpool "+direction+" "+row.venue,mode:"ridez",category:"ridez",coordinates:coord,
        waypoint:"carpool",accent:"var(--orange)",events:[],ride:row,target:{kind:"ride",id:row.id}}];
    });
    return {entities,unavailable:[]};
  }
  if (world==="placez") {
    const [biz, events, resources, board]=await Promise.allSettled([api.businesses(),api.events(200),resourceEntities(),boardEntities(world)] as const);
    const records=publicCityEntities(biz.status==="fulfilled"?biz.value:[],events.status==="fulfilled"?events.value:[],Date.now());
    const errors=[biz,events,resources,board].flatMap((r,i)=>r.status==="rejected"?[["Places","Events","Resources","Board posts"][i]]:[]);
    return {entities:[...records,...(resources.status==="fulfilled"?resources.value:[]),...(board.status==="fulfilled"?board.value:[])],unavailable:errors};
  }
  if(world==="houz") return {entities:await boardEntities(world),unavailable:[]};
  if (world==="outzide") {
    const {directory}=await api.destinations();
    const entities=directory.flatMap(row=>{
      const coord=coordinates(row.lat,row.lng);
      return coord ? [{id:row.id,name:row.name,coordinates:coord,mode:"outzide",category:row.kind,waypoint:"outz",accent:"var(--orange)",events:[],target:{kind:"destination",id:row.id}} as Entity] : [];
    });
    return {entities,unavailable:[]};
  }
  return {entities:[],unavailable:[]};
}
