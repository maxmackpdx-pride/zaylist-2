import {useCallback, useEffect, useMemo, useRef, useState} from "react";
import type {Map as LibreMap, CameraOptions} from "maplibre-gl";
import type {Nav, WorldKey} from "../store";
import {mapCatalog} from "../mapz/catalog";
import {ClaudeHologram} from "../mapz/port/ClaudeHologram";
import {solveMapzHolograms} from "../mapz/port/hologram-layout";
import {onPosterAspect,posterAspect} from "../mapz/port/poster-aspect";
import {clusterOutdoorPlaces} from "../mapz/port/outdoor-clusters";
import type {Entity, MapLayer, BoardFamily} from "../mapz/types";
import {waypointHtml} from "./livingMapWaypointMarkup";
import {useAdultChatAck} from "../worlds/AdultContentGate";
import BoardPushPin from "../mizzed/BoardPushPin";
import {focusResource} from "../needz/Directory";
import {enableElevation,installPublicTrails} from "../mapz/terrain";
import MapView from "./MapView";
import {RideHologram} from "../worlds/RideHologram";
import "../mapz/port/hologram.css";

type Point = {lat:number; lng:number; standOut:boolean};
type Layer = MapLayer;
const CITY_CAMERA:CameraOptions={center:[-122.6757,45.5241],zoom:14.5,pitch:45,bearing:-12};
const PUBLIC_LAYERS:Layer[]=["Places","Events","Resources","Mizzed","Gigz","Giftz","Sellz","Hoüz"];

function useDots(active:boolean) {
  const [points,setPoints]=useState<Point[]>([]);
  useEffect(()=>{
    setPoints([]);
    if(!active || import.meta.env.VITE_PREVIEW) return;
    let controller:AbortController | null=null;
    let finished=false;
    async function refresh() {
      controller?.abort();
      const request=new AbortController(); controller=request;
      try {
        const r=await fetch("/api/worlds/zaydark/dots",{signal:request.signal,cache:"no-store"});
        const list=r.ok ? await r.json() : [];
        if(!request.signal.aborted && !finished) setPoints(Array.isArray(list)?list.filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lng)):[]);
      } catch { if(!request.signal.aborted && !finished) setPoints([]); }
    }
    void refresh();
    const timer=window.setInterval(refresh,30000);
    window.addEventListener("zaylist:presence",refresh);
    return ()=>{finished=true; controller?.abort(); clearInterval(timer); window.removeEventListener("zaylist:presence",refresh);};
  },[active]);
  return active ? points : [];
}

export default function WorldMap({world,nav,onReady,onBoard,onRide}:{
  onRide:(id:number)=>void; world:WorldKey; nav:Nav; onReady:(map:LibreMap | null)=>void; onBoard?:(family:BoardFamily,id:string|number)=>void;
}) {
  const [map,setMap]=useState<LibreMap|null>(null);
  const [catalog,setCatalog]=useState<{world:WorldKey; entities:Entity[]}|null>(null);
  const [failure,setFailure]=useState("");
  const [attempt,reload]=useState(0);
  const [revision,refresh]=useState(0);
  const [clock,setClock]=useState(()=>new Date().toISOString());
  const [filterOpen,setFilterOpen]=useState(false);
  const [layers,setLayers]=useState<Layer[]>(PUBLIC_LAYERS);
  const [picker,setPicker]=useState<Entity[]|null>(null);
  const [moving,setMoving]=useState(false);
  const [terrain,setTerrain]=useState(false);
  const [terrainError,setTerrainError]=useState(false);
  const stage=useRef<HTMLDivElement>(null);
  const cameras=useRef(new Map<WorldKey,CameraOptions>());
  const acknowledged=useAdultChatAck();
  const dots=useDots(world==="zaydark" && acknowledged);
  const ready=useCallback((m:LibreMap)=>{setMap(m);onReady(m);},[onReady]);
  const dispose=useCallback(()=>{setMap(null);onReady(null);},[onReady]);

  useEffect(()=>{
    const changed=()=>reload(n=>n+1);
    const identity=()=>{setCatalog(null);setPicker(null);changed();};
    window.addEventListener("zaylist:market-changed",changed);
    window.addEventListener("account-changed",identity);
    window.addEventListener("listing-changed",changed);
    return ()=>{window.removeEventListener("listing-changed",changed);window.removeEventListener("zaylist:market-changed",changed);window.removeEventListener("account-changed",identity);};
  },[]);
  useEffect(()=>{
    let active=true;
    setPicker(null);setFilterOpen(false);setFailure("");
    let sequence=0;
    async function read(){
      const version=++sequence;
      try {
        const {entities,unavailable}=await mapCatalog(world);
        if(!active || version!==sequence) return;
        setCatalog({world,entities});setFailure(unavailable.length?unavailable.join(", ")+" unavailable.":"");
      } catch {
        if(active && version===sequence){setCatalog(null);setPicker(null);setFailure("Map locations couldn’t load.");}
      }
    }
    void read();
    if(world!=="ridez" || import.meta.env.VITE_PREVIEW)return ()=>{active=false;};
    const refreshRides=()=>{if(!document.hidden)void read();};
    const timer=window.setInterval(refreshRides,6000);
    window.addEventListener("inbox-changed",refreshRides);document.addEventListener("visibilitychange",refreshRides);
    return ()=>{active=false;clearInterval(timer);window.removeEventListener("inbox-changed",refreshRides);document.removeEventListener("visibilitychange",refreshRides);};
  },[world,attempt]);

  useEffect(()=>{
    if(!map) return;
    const width=map.getContainer().clientWidth;
    const outdoor:CameraOptions={center:[-122.42,45.54],zoom:Math.max(8.1,Math.min(9.6,8.4+Math.log2(Math.max(320,width)/390))),pitch:35,bearing:0};
    const drawer=map.getContainer().closest(".phone")?.querySelector<HTMLElement>(".mdock");
    const updatePadding=()=>{
      const h=map.getContainer().clientHeight;
      const bottom=Math.min(h*.64,(drawer?.getBoundingClientRect().height || 145)+14);
      map.setPadding({top:88,bottom,left:0,right:0});
      refresh(n=>n+1);
    };
    updatePadding();
    map.jumpTo(cameras.current.get(world) ?? (world==="outzide"?outdoor:world==="zaydark"?{center:[-122.6784,45.5152],zoom:11,pitch:0,bearing:0}:CITY_CAMERA));
    function settle(){
      setMoving(false); refresh(n=>n+1);
      if(world!=="zaydark") cameras.current.set(world,{center:map.getCenter(),zoom:map.getZoom(),pitch:map.getPitch(),bearing:map.getBearing()});
    }
    function projectMoving(){
      for(const node of stage.current?.querySelectorAll<HTMLElement>("[data-anchor]") || []){
        const point=map.project([Number(node.dataset.lng),Number(node.dataset.lat)]);
        node.style.left=point.x+"px";node.style.top=point.y+"px";
      }
    }
    const start=()=>setMoving(true);
    map.on("movestart",start); map.on("move",projectMoving); map.on("moveend",settle);
    const observer=new ResizeObserver(updatePadding);
    if(drawer) observer.observe(drawer);
    refresh(n=>n+1);
    return ()=>{observer.disconnect();map.off("movestart",start);map.off("move",projectMoving);map.off("moveend",settle);};
  },[map,world]);
  useEffect(()=>{
    const timer=window.setInterval(()=>setClock(new Date().toISOString()),60000);
    const stop=onPosterAspect(()=>refresh(n=>n+1));
    return ()=>{clearInterval(timer);stop();};
  },[]);

  useEffect(()=>{
    if(map && world==="outzide") return installPublicTrails(map);
  },[map,world]);
  useEffect(()=>{
    if(map && world==="outzide" && terrain) return enableElevation(map,()=>{setTerrain(false);setTerrainError(true);});
  },[map,world,terrain]);

  const view=useMemo(()=>{
    if(!map || catalog?.world!==world) return null;
    const container=map.getContainer(), width=container.clientWidth;
    const drawer=container.closest(".phone")?.querySelector(".mdock");
    const height=Math.max(0,Math.min(container.clientHeight,(drawer?.getBoundingClientRect().top??Infinity)-container.getBoundingClientRect().top));
    const candidates=catalog.entities.filter(entity=>{
      if(entity.ride && entity.ride.expires<=Date.now())return false;
      if(world!=="placez") return true;
      if(entity.layer) return layers.includes(entity.layer);
      if(entity.events.length && layers.includes("Events")) return true;
      if(entity.category==="eventz") return false;
      return layers.includes("Places");
    });
    const groups=clusterOutdoorPlaces(candidates,c=>map.project(c),map.getZoom(),null,width<700,{width,height},world==="ridez"?36:0)
      .filter(group=>group.x>=0 && group.y>=44 && group.x<=width && group.y<=height);
    const holos=world==="placez" && layers.includes("Events") ? candidates.filter(entity=>entity.events.length)
      .map(entity=>({entity,...map.project(entity.coordinates)})) : [];
    const aspects=new Map<string,number>();
    for(const {entity} of holos) for(const event of entity.events){const ratio=posterAspect(event.poster);if(ratio && event.poster) aspects.set(event.poster,ratio);}
    const placements=solveMapzHolograms(holos,{width,height,zoom:map.getZoom(),demoTime:clock,topInset:120,posterAspects:aspects});
    return {groups,placements,byId:new Map(candidates.map(entity=>[entity.id,entity]))};
  },[map,world,catalog,layers,clock,revision]);

  const select=(entity:Entity, event?:string)=>{
    setPicker(null);
    if(event) return nav.openEvent(Number(event));
    if(entity.target.kind==="ride")return onRide(Number(entity.target.id));
    if(entity.target.kind==="event") nav.openEvent(Number(entity.target.id));
    if(entity.target.kind==="place") nav.openPlace(Number(entity.target.id));
    if(entity.target.kind==="destination") nav.openDestination(String(entity.target.id));
    if(entity.target.kind==="resource"){focusResource("",String(entity.target.id));nav.openHub("needz");}
    if(["house","gig","mizzed","sellz","giftz"].includes(entity.target.kind)) onBoard?.(entity.target.kind as BoardFamily,entity.target.id);
  };
  return <>
    <MapView labels={world!=="zaydark"} attribution="top-left" onReady={ready} onDispose={dispose}/>
    <div className="map-stage" ref={stage} aria-label="Map locations">
      {view?.groups.map(group=>{
        const first=group.members[0], multi=group.members.length>1;
        return <button key={first.id} type="button" className="map-pin" data-group={multi || undefined}
          aria-label={multi?"Choose a location near "+first.name:first.ride?first.name+", "+first.ride.seatsLeft+" seats open":first.name}
          data-anchor="" data-lng={group.lng} data-lat={group.lat} style={{left:group.x,top:group.y}}
          onClick={()=>multi?setPicker(group.members):select(first)}>
          {first.ride ? <RideHologram seats={first.ride.seatsLeft} ride={first.ride} grouped={multi}/> : ["houz","mizzed","gigz","sellz","giftz"].includes(first.category)
            ? <span className="map-paper-pin" aria-hidden="true"><BoardPushPin postKey={first.id}/></span>
            : <span aria-hidden="true" dangerouslySetInnerHTML={{__html:waypointHtml({id:first.waypoint,size:30,color:first.accent,logoUrl:first.logo})}}/>}
        </button>;
      })}
      {!moving && view?.placements.map(placement=>{
        const e=view.byId.get(placement.id);
        if(!e) return null;
        return <div key={e.id} className="holo-anchor" style={{left:placement.anchor.x,top:placement.anchor.y}}>
          <ClaudeHologram entity={e} form={placement.form} placement={placement} demoTime={clock}
            reducedMotion={window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("calm-mode")}
            onSelect={(_,id)=>select(e,id)}/>
        </div>;
      })}
      {map && dots.map((dot,i)=>{const p=map.project([dot.lng,dot.lat]);return <span key={i} className="zd-dot" aria-hidden="true"
        data-anchor="" data-lng={dot.lng} data-lat={dot.lat} style={{left:p.x,top:p.y,opacity:dot.standOut?1:0.75}}/>;})}
    </div>
    {world==="outzide" && map && <div className="map-filter">
      <button type="button" className="btn-word" aria-pressed={terrain} onClick={()=>{setTerrainError(false);setTerrain(!terrain);}}>3D terrain</button>
      {terrainError && <span className="map-terrain-error" role="status">Elevation unavailable</span>}
    </div>}
    {world==="placez" && map && <div className="map-filter">
      <button type="button" className="btn-word" aria-expanded={filterOpen} onClick={()=>setFilterOpen(!filterOpen)}>Layers</button>
      {filterOpen && <fieldset className="glass" aria-label="Visible map layers">{PUBLIC_LAYERS.map(layer=><label key={layer}>
        <input type="checkbox" checked={layers.includes(layer)} onChange={()=>setLayers(old=>old.includes(layer)?old.filter(i=>i!==layer):[...old,layer])}/>{layer}
      </label>)}</fieldset>}
    </div>}
    {picker && <div className="map-picker" role="group" aria-label="Locations at this point">
      <button type="button" className="btn-word map-close" onClick={()=>setPicker(null)}>Close</button>
      {picker.map(previous=>view?.byId.get(previous.id)).filter((entity):entity is Entity=>!!entity).map(entity=><button type="button" key={entity.id} className="map-pick" onClick={()=>select(entity)}>{entity.name}{entity.ride && " · "+entity.ride.seatsLeft+" seats · Ride #"+entity.target.id}</button>)}
    </div>}
    {failure && <div className="map-status map-layer-failure" role="status"><span>{failure}</span><button className="btn-word" onClick={()=>reload(n=>n+1)}>Retry locations</button></div>}
  </>;
}
