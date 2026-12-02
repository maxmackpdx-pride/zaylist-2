import {useCallback,useEffect,useMemo,useRef,useState} from "react";
import type {Map as LibreMap, StyleSpecification} from "maplibre-gl";
import type {MapRenderer} from "../components/MapView";
import type {WorldKey} from "../store";
import type {Entity} from "./types";

const release=import.meta.env.BASE_URL+"map-assets/v1.0.40-363fb5f/";
const streets=new URL(import.meta.env.BASE_URL+"maps/portland-streets.webp",location.origin).href;
const styles=["https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json","https://tiles.openfreemap.org/styles/dark"];
const nativeMode=(world:WorldKey)=>world==="outzide" || world==="zaydark" || world==="afterz"?world:world==="houz"?"boardz":"mapz";
function savedStyle():StyleSpecification{return {version:8,sources:{
  portland:{type:"image",url:streets,coordinates:[[-122.783203125,45.6140374],[-122.51953125,45.6140374],[-122.51953125,45.39845],[-122.783203125,45.39845]]}},
  layers:[{id:"ground",type:"background",paint:{"background-color":"#0b0e12"}},{id:"portland-street-sheet",source:"portland",type:"raster"}]};}
function nativeEntity(row:Entity){
  const colors:Record<string,string>={"var(--cyan)":"#00ffff","var(--magenta)":"#ff1fa0","var(--violet)":"#7b00ff","var(--acid-green)":"#2bff00","var(--orange)":"#ff7b00","var(--acid-yellow)":"#ffdd00","var(--w-houz)":"#00ffff"};
  const city:Record<string,string>={resource:"needz",healthcare:"needz",nonprofit:"needz",group:"venue",campground:"venue",eventz:"venue",realestate:"service"};
  const absolute=(url:string)=>new URL(url,document.baseURI).href;
  return {id:row.id,mode:row.seeker?"boardz":row.mode,boardFamily:row.seeker?"houz":undefined,details:row.seeker?{listingKind:"looking",seekerPhoto:row.seeker.photo?absolute(row.seeker.photo):undefined}:undefined,name:row.name,coordinates:row.coordinates,category:row.mode==="outzide"?row.category:city[row.category]||(["bar","cafe","shop","restaurant","adult","venue","needz","service","houz"].includes(row.category)?row.category:"venue"),
    accent:colors[row.accent]||row.accent,description:row.seeker?.blurb||"",sourceLabel:"Zaylist",synthetic:false,tags:[],
    logo:row.logo?absolute(row.logo):undefined,events:row.events.map(e=>({...e,timeLabel:e.timeLabel||"",poster:e.poster?absolute(e.poster):undefined}))};
}
interface Runtime {engine?:string;webgl2?:boolean;loaded?:boolean;}
interface Surface {
  read:()=>object;subscribe:(listener:()=>void)=>(()=>void);
  onReady:(map:LibreMap|null,renderer:MapRenderer)=>void;onRuntime:(state:Runtime)=>void;onCamera:()=>void;
  onSelect:(id:string,event?:string)=>void;
}
type Frame=Window&{mountPlatformMap?:(host:Surface)=>{unmount:()=>void}};
export default function NativeMap({world,rows,terrain,onSelect,onReady,onDispose,onFallback,inline=false,localOnly=false,className=""}:{
  world:WorldKey;rows:Entity[];terrain:boolean;onSelect:(id:string,event?:string)=>void;
  onReady:(map:LibreMap,renderer:MapRenderer)=>void;onDispose:()=>void;onFallback:()=>void;
  inline?:boolean;localOnly?:boolean;className?:string;
}) {
  const [style,setStyle]=useState(savedStyle),[time,setTime]=useState(()=>new Date().toISOString());
  const boundary=useRef<HTMLIFrameElement>(null);
  const listeners=useRef(new Set<()=>void>()),mounted=useRef<{unmount:()=>void}|null>(null);
  const callbacks=useRef({onReady,onDispose,onFallback,onSelect});callbacks.current={onReady,onDispose,onFallback,onSelect};
  const [version,setVersion]=useState("");
  const mode=nativeMode(world);
  const items=useMemo(()=>rows.map(nativeEntity),[rows]);
  const provider=useMemo(()=>{
    const live=Object.keys(style.sources).some(id=>id!=="portland");
    const credit=live && JSON.stringify(style.sources).includes("carto")?" · © CARTO":"";
    return {style,attribution:"© OpenStreetMap · OpenMapTiles · OpenFreeMap"+credit};
  },[style]);
  const snapshot=useMemo(()=>({mode,items,provider,time,holograms:world==="placez" && !inline,quality:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"low":"balanced",terrain}),[mode,items,provider,time,world,terrain,inline]);
  const latest=useRef(snapshot);latest.current=snapshot;
  useEffect(()=>{for(const update of listeners.current)update();},[snapshot]);
  useEffect(()=>{const t=setInterval(()=>setTime(new Date().toISOString()),60000);return()=>clearInterval(t);},[]);
  useEffect(()=>{
    const abort=new AbortController();setStyle(savedStyle());
    if(localOnly)return ()=>abort.abort();
    async function load(){
      for(const endpoint of styles)try{
        const response=await fetch(endpoint,{signal:AbortSignal.any([abort.signal,AbortSignal.timeout(5500)])});
        if(!response.ok)continue;
        const vector=await response.json() as StyleSpecification;
        if(vector.version!==8||!Array.isArray(vector.layers))continue;
        if(world==="zaydark")vector.layers=vector.layers.filter(layer=>layer.type!=="symbol");
        if(typeof vector.sprite==="string")vector.sprite=new URL(vector.sprite,endpoint).href;
        if(vector.glyphs)vector.glyphs=new URL(vector.glyphs,endpoint).href.replaceAll("%7B","{").replaceAll("%7D","}");
        for(const source of Object.values(vector.sources))if("url" in source && typeof source.url==="string")source.url=new URL(source.url,endpoint).href;
        const saved=savedStyle();vector.sources.portland=saved.sources.portland;
        const line=vector.layers.findIndex(l=>l.type==="line"||l.type==="symbol");
        vector.layers.splice(line<0?vector.layers.length:line,0,saved.layers[1]);
        if(!abort.signal.aborted)setStyle(vector);return;
      }catch{if(abort.signal.aborted)return;}
    }
    void load();return()=>abort.abort();
  },[world,localOnly]);
  const start=useCallback(()=>{
    try {
      // A canceled frame navigation can finish on an opaque browser error page.
      const frame=boundary.current?.contentWindow as Frame|undefined;
      if(!frame?.mountPlatformMap){callbacks.current.onFallback();return;}
      mounted.current?.unmount();
      mounted.current=frame.mountPlatformMap({
        read:()=>latest.current,
        subscribe:fn=>{listeners.current.add(fn);return()=>{listeners.current.delete(fn);};},
        onSelect:(id,event)=>callbacks.current.onSelect(id,event),
        onCamera:()=>{},
        onReady:(m,renderer)=>m?callbacks.current.onReady(m,renderer):callbacks.current.onDispose(),
        onRuntime:data=>{if(data.engine)setVersion(data.engine);if(data.webgl2===false)callbacks.current.onFallback();}
      });
    }catch{callbacks.current.onFallback();}
  },[]);
  useEffect(()=>()=>{const handle=mounted.current;mounted.current=null;callbacks.current.onDispose();if(handle)queueMicrotask(()=>{try{handle.unmount();}catch{/* Frame already detached. */}});},[]);
  return <iframe ref={boundary} title="Interactive Zaylist map" className={"native-map-frame"+(inline?" native-map-frame--inline":"")+" "+className} data-map-release="1.0.40" data-map-engine={version} src={release+"scene.html"} allow="geolocation 'none'; camera 'none'; microphone 'none'" onLoad={start} onError={()=>callbacks.current.onFallback()}/>;
}
