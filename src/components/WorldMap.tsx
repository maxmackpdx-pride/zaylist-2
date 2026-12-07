import {RidePins,rideFilters} from "../worlds/RidePins";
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
import {FallbackMap} from "./MapView";
import NativeMap from "../mapz/NativeMap";
import "../mapz/port/hologram.css";

type Point = {lat:number; lng:number; standOut:boolean};
type Layer = MapLayer;
export interface RoomMapPosition {camera?:CameraOptions;layers?:Layer[];terrain?:boolean;}
const CITY_CAMERA:CameraOptions={center:[-122.6757,45.5241],zoom:14.5,pitch:45,bearing:-12};
const PUBLIC_LAYERS:Layer[]=["Places","Events","Resources","Mizzed","Gigz","Giftz","Sellz"];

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

export default function WorldMap({world,room=world,nav,onReady,onBoard,housingFilter,memory}:{
  world:WorldKey;room?:string; memory:Map<string,RoomMapPosition>; nav:Nav; housingFilter?:string; onReady?:(map:LibreMap | null)=>void; onBoard?:(family:BoardFamily,id:string|number)=>void;
}) {
  const [map,setMap]=useState<LibreMap|null>(null);
  const [fallback,setFallback]=useState(false);
  const [catalog,setCatalog]=useState<{world:WorldKey; entities:Entity[]}|null>(null);
  const [failure,setFailure]=useState("");
  const [attempt,reload]=useState(0);
  const [revision,refresh]=useState(0);
  const [clock,setClock]=useState(()=>new Date().toISOString());
  const [filterOpen,setFilterOpen]=useState(false);
  const layers=memory.get(room)?.layers??PUBLIC_LAYERS;
  const [picker,setPicker]=useState<Entity[]|null>(null);
  const [moving,setMoving]=useState(false);
  const terrain=memory.get(room)?.terrain??false;
  function remember(options:Partial<RoomMapPosition>){
    memory.set(room,{...memory.get(room),...options});
    refresh(n=>n+1);
  }
  const [terrainError,setTerrainError]=useState(false);
  const [locationStatus,setLocationStatus]=useState("");
  const geolocationAttempt=useRef(0);
  useEffect(()=>{setLocationStatus("");return ()=>{geolocationAttempt.current++;};},[world,map]);
  function locate() {
    if (!map) return;
    if (!navigator.geolocation) {setLocationStatus("Location is unavailable on this device.");return;}
    const attempt=++geolocationAttempt.current;
    setLocationStatus("Locating…");
    navigator.geolocation.getCurrentPosition(position=>{
      if (attempt!==geolocationAttempt.current) return;
      setLocationStatus("");
      map.easeTo({center:[position.coords.longitude,position.coords.latitude],zoom:Math.max(12,map.getZoom()),duration:300});
    },()=>{if(attempt===geolocationAttempt.current) setLocationStatus("Location unavailable. Check your browser’s location permission.");},
      {enableHighAccuracy:false,timeout:8000,maximumAge:60000});
  }
  const stage=useRef<HTMLDivElement>(null);
  const acknowledged=useAdultChatAck();
  const dots=useDots(world==="zaydark" && acknowledged);
  const ready=useCallback((m:LibreMap)=>{setMap(m);onReady?.(m);},[onReady]);
  const dispose=useCallback(()=>{setMap(null);onReady?.(null);},[onReady]);

  useEffect(()=>{
    const changed=()=>reload(n=>n+1);
    window.addEventListener("zaylist:market-changed",changed);
    window.addEventListener("account-changed",changed);
    window.addEventListener("listing-changed",changed);
    return ()=>{window.removeEventListener("listing-changed",changed);window.removeEventListener("zaylist:market-changed",changed);window.removeEventListener("account-changed",changed);};
  },[]);
  useEffect(()=>{
    let active=true;
    setPicker(null);setFilterOpen(false);setFailure("");
    const request=room==="glitz"?Promise.resolve({entities:[],unavailable:[]}):mapCatalog(world);
    request.then(({entities,unavailable})=>{if(active){setCatalog({world,entities});setFailure(unavailable.length?unavailable.join(", ")+" unavailable.":"");}})
      .catch(()=>{if(active) setFailure("Map locations couldn’t load.");});
    return ()=>{active=false;};
  },[world,room,attempt]);

  useEffect(()=>{
    if(!map) return;
    const width=map.getContainer().clientWidth;
    const outdoor:CameraOptions={center:[-122.42,45.54],zoom:Math.max(8.1,Math.min(9.6,8.4+Math.log2(Math.max(320,width)/390))),pitch:35,bearing:0};
    const drawer=stage.current?.closest(".phone")?.querySelector<HTMLElement>(".mdock");
    const updatePadding=()=>{
      const h=map.getContainer().clientHeight;
      const sheetHeight=drawer?.getBoundingClientRect().height || h*.5;
      stage.current?.parentElement?.style.setProperty("--map-sheet-height",sheetHeight+"px");
      const bottom=Math.min(h*.64,sheetHeight+14);
      map.setPadding({top:Math.min(88,h*.24),bottom:fallback?bottom:Math.min(18,h*.04),left:0,right:0});
      if(!fallback)map.resize();
      refresh(n=>n+1);
    };
    updatePadding();
    // Flicker fix (Dec 7, 2026): the drawer fires ResizeObserver on every
    // animation frame of a drag/transition, and running setPadding +
    // map.resize() + a React re-render per frame starved the map canvas —
    // the basemap blacked out for the whole sheet motion while DOM pins
    // stayed up. Coalesce: the --map-sheet-height var still tracks the
    // sheet live (cheap, no GL work), but the padding/resize/re-render
    // applies once, 120ms after the sheet goes quiet. At-rest padding is
    // unchanged.
    let settleTimer:ReturnType<typeof setTimeout>|undefined;
    const schedulePadding=()=>{
      const hNow=map.getContainer().clientHeight;
      stage.current?.parentElement?.style.setProperty("--map-sheet-height",(drawer?.getBoundingClientRect().height || hNow*.5)+"px");
      clearTimeout(settleTimer);settleTimer=setTimeout(updatePadding,120);
    };
    const housingCamera:CameraOptions={center:[-122.64,45.53],zoom:7.8,pitch:0,bearing:0};
    map.jumpTo(memory.get(room)?.camera ?? (world==="houz"?housingCamera:world==="ridez"?{center:[-122.676,45.527],zoom:12.8,pitch:28,bearing:0}:world==="outzide"?outdoor:world==="zaydark"?{center:[-122.6784,45.5152],zoom:11,pitch:0,bearing:0}:CITY_CAMERA));
    function settle(){
      setMoving(false); refresh(n=>n+1);
      memory.set(room,{...memory.get(room),camera:{
        center:map.getCenter().toArray() as [number,number],zoom:map.getZoom(),pitch:map.getPitch(),bearing:map.getBearing()
      }});
    }
    function projectMoving(){
      for(const node of stage.current?.querySelectorAll<HTMLElement>("[data-anchor]") || []){
        const point=map.project([Number(node.dataset.lng),Number(node.dataset.lat)]);
        node.style.left=point.x+"px";node.style.top=point.y+"px";
      }
    }
    const start=()=>setMoving(true);
    map.on("movestart",start); map.on("move",projectMoving); map.on("moveend",settle);
    const observer=new ResizeObserver(schedulePadding);
    if(drawer) observer.observe(drawer);
    refresh(n=>n+1);
    return ()=>{clearTimeout(settleTimer);observer.disconnect();map.off("movestart",start);map.off("move",projectMoving);map.off("moveend",settle);};
  },[map,world,room,memory,fallback]);
  useEffect(()=>{
    const timer=window.setInterval(()=>setClock(new Date().toISOString()),60000);
    const stop=onPosterAspect(()=>refresh(n=>n+1));
    return ()=>{clearInterval(timer);stop();};
  },[]);

  useEffect(()=>{
    if(map && world==="outzide") return installPublicTrails(map);
  },[map,world]);
  useEffect(()=>{
    if(fallback && map && world==="outzide" && terrain) return enableElevation(map,()=>{remember({terrain:false});setTerrainError(true);});
  },[map,world,terrain,fallback]);

  const boardRoom=room==="gigz" || room==="mizzed";
  const nativeRows=useMemo(()=>{
    if(room==="glitz" || catalog?.world!==world)return [];
    return catalog.entities.filter(e=>{
      if(boardRoom)return false;
      if(world==="houz")return Boolean(e.seeker)&&(!housingFilter||housingFilter==="LOOKING");
      if(room==="needz")return e.layer==="Resources";
      if(room==="scenez")return e.category==="group";
      if(world==="outzide")return true;
      if(world!=="placez" || ["mizzed","gigz","sellz","giftz"].includes(e.category))return false;
      if(e.layer)return layers.includes(e.layer);
      return Boolean(e.events.length && layers.includes("Events") || e.category!=="eventz" && layers.includes("Places"));
    });
  },[catalog,world,room,boardRoom,layers,housingFilter]);
  const nativeIds=useMemo(()=>new Set(nativeRows.map(r=>r.id)),[nativeRows]);
  const view=useMemo(()=>{
    if(!map || room==="glitz" || catalog?.world!==world) return null;
    const container=map.getContainer(), width=container.clientWidth;
    const drawer=stage.current?.closest(".phone")?.querySelector(".mdock");
    const height=Math.max(0,Math.min(container.clientHeight,(drawer?.getBoundingClientRect().top??Infinity)-container.getBoundingClientRect().top));
    const candidates=catalog.entities.filter(entity=>{
      if(boardRoom)return entity.category===room;
      if(room==="needz")return entity.layer==="Resources";
      if(room==="scenez")return entity.category==="group";
      if(world==="houz") return !housingFilter || housingFilter==="LOOKING";
      if(world!=="placez") return true;
      if(entity.layer) return layers.includes(entity.layer);
      if(entity.events.length && layers.includes("Events")) return true;
      if(entity.category==="eventz") return false;
      return layers.includes("Places");
    });
    const groups=clusterOutdoorPlaces(fallback?candidates:candidates.filter(e=>!nativeIds.has(e.id)),c=>map.project(c),map.getZoom(),null,width<700,{width,height})
      .filter(group=>group.x>=0 && group.y>=44 && group.x<=width && group.y<=height);
    const holos=fallback && !boardRoom && world==="placez" && layers.includes("Events") ? candidates.filter(entity=>entity.events.length)
      .map(entity=>({entity,...map.project(entity.coordinates)})) : [];
    const aspects=new Map<string,number>();
    for(const {entity} of holos) for(const event of entity.events){const ratio=posterAspect(event.poster);if(ratio && event.poster) aspects.set(event.poster,ratio);}
    const placements=solveMapzHolograms(holos,{width,height,zoom:map.getZoom(),demoTime:clock,topInset:120,posterAspects:aspects});
    return {groups,placements,byId:new Map(candidates.map(entity=>[entity.id,entity]))};
  },[map,world,catalog,layers,clock,revision,housingFilter,nativeIds,fallback,room,boardRoom]);

  const select=(entity:Entity, event?:string)=>{
    setPicker(null);
    if(event) return nav.openEvent(Number(event));
    if(entity.target.kind==="event") nav.openEvent(Number(entity.target.id));
    if(entity.target.kind==="place") nav.openPlace(Number(entity.target.id));
    if(entity.target.kind==="destination") nav.openDestination(String(entity.target.id));
    if(entity.target.kind==="resource"){focusResource("",String(entity.target.id));nav.openHub("needz");}
    if(["house","gig","mizzed","sellz","giftz"].includes(entity.target.kind)) onBoard?.(entity.target.kind as BoardFamily,entity.target.id);
  };
  return <>
    {fallback?<FallbackMap housing={world==="houz"} labels={world!=="zaydark"} attribution="top-left" onReady={ready} onDispose={dispose}/>:<NativeMap key={world==="zaydark"?String(acknowledged):"map"} world={world} rows={nativeRows} terrain={terrain} onSelect={(id,event)=>{const e=nativeRows.find(r=>r.id===id);if(e)select(e,event);}} onReady={ready} onDispose={dispose} onFallback={()=>setFallback(true)}/>}
    <div className="map-stage" ref={stage} aria-label="Map locations">
      {map&&world==="ridez"&&<RidePins map={map} nav={nav}/>}
      {view?.groups.map(group=>{
        const first=group.members[0], multi=group.members.length>1;
        return <button key={first.id} type="button" className={first.seeker?"map-pin hauz-map-pin":"map-pin"} data-group={multi || undefined}
          aria-describedby={!multi&&first.seeker?.blurb?"map-blurb-"+first.id:undefined}
          aria-label={multi?"Choose a location near "+first.name:first.name}
          data-anchor="" data-lng={group.lng} data-lat={group.lat} style={{left:group.x,top:group.y}}
          onClick={()=>multi?setPicker(group.members):select(first)}>
          {first.seeker ? <>
            <span className="hauz-map-photo">
              {first.seeker.photo?<img src={first.seeker.photo} alt=""/>:<span aria-hidden="true">◎</span>}
            </span>
            {!multi&&<span className="hauz-map-blurb">
              <strong>{first.name}</strong>
              <span id={"map-blurb-"+first.id}>{first.seeker.blurb}</span>
            </span>}
          </> : ["mizzed","gigz","sellz","giftz"].includes(first.category)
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
    {map && <nav className="map-tools" aria-label="Map controls">
      <button type="button" aria-label="Zoom in" onClick={()=>map.zoomIn({duration:180})}>+</button>
      <button type="button" aria-label="Zoom out" onClick={()=>map.zoomOut({duration:180})}>−</button>
      <button type="button" aria-label="Find my location" onClick={locate}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/></svg>
      </button>
      {world==="ridez" && <button type="button" aria-label="Filter rides" onClick={rideFilters}>☷</button>}
      {room==="placez" && <button type="button" aria-label="Map layers" aria-expanded={filterOpen} onClick={()=>setFilterOpen(!filterOpen)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 8 9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 17l9 5 9-5"/></svg>
      </button>}
      {world==="outzide" && <button type="button" aria-label="3D terrain" aria-pressed={terrain} onClick={()=>{setTerrainError(false);remember({terrain:!terrain});}}>3D</button>}
    </nav>}
    {locationStatus && <p className="map-tool-message" role="status">{locationStatus}</p>}
    {terrainError && <p className="map-tool-message" role="status">Elevation unavailable</p>}
    {map && room==="placez" && filterOpen && <fieldset className="map-layer-menu glass" aria-label="Visible map layers">
      <legend>Map layers</legend>
      {PUBLIC_LAYERS.map(layer=><label key={layer}><input type="checkbox" checked={layers.includes(layer)}
        onChange={()=>remember({layers:layers.includes(layer)?layers.filter(i=>i!==layer):[...layers,layer]})}/>{layer}</label>)}
      <button className="btn-word" onClick={()=>setFilterOpen(false)}>Done</button>
    </fieldset>}
    {picker && <div className="map-picker" role="group" aria-label="Locations at this point">
      <button type="button" className="btn-word map-close" onClick={()=>setPicker(null)}>Close</button>
      {picker.map(entity=><button type="button" key={entity.id} className="map-pick" onClick={()=>select(entity)}>{entity.name}</button>)}
    </div>}
    {failure && <div className="map-status map-layer-failure" role="status"><span>{failure}</span><button className="btn-word" onClick={()=>reload(n=>n+1)}>Retry locations</button></div>}
  </>;
}
