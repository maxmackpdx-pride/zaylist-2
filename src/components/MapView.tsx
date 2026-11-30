import {useEffect, useRef, useState} from "react";
import type {Map as LibreMap, StyleSpecification} from "maplibre-gl";
import type maplibregl from "maplibre-gl";
export type MapRenderer = typeof maplibregl;
import "../mapz/map.css";

// Provider order from zaylist-maps/src/data/providers.ts.
const providers = [
  "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
  "https://tiles.openfreemap.org/styles/dark",
];

function absoluteTemplate(value:string, base:string) {
  return new URL(value,base).href.replace(/%7B/gi,"{").replace(/%7D/gi,"}");
}

async function loadOnlineStyle(url:string, labels:boolean, signal:AbortSignal) {
  const response=await fetch(url,{signal:AbortSignal.any([signal,AbortSignal.timeout(6000)])});
  if(!response.ok) throw Error("Basemap unavailable");
  const style:StyleSpecification=await response.json();
  if(style.version!==8 || !style.sources || !Array.isArray(style.layers)) throw Error("Invalid basemap");
  if(!labels) style.layers=style.layers.filter(layer=>layer.type!=="symbol");
  const base=response.url || url;
  if(typeof style.sprite==="string") style.sprite=absoluteTemplate(style.sprite,base);
  if(style.glyphs) style.glyphs=absoluteTemplate(style.glyphs,base);
  for(const source of Object.values(style.sources)) {
    if(source.type!=="vector" && source.type!=="raster") continue;
    if(source.url) source.url=absoluteTemplate(source.url,base);
    if(source.tiles) source.tiles=source.tiles.map(tile=>absoluteTemplate(tile,base));
  }
  return style;
}

export default function MapView({
  center = [-122.6784,45.5152], zoom = 11, labels = true, interactive = true,
  className, onReady, onDispose, attribution = "bottom-right",
}: {
  center?: [number,number]; zoom?:number; labels?:boolean; interactive?:boolean;
  className?:string; onReady?:(map:LibreMap, renderer:MapRenderer)=>void; onDispose?:()=>void;
  attribution?:"top-left"|"bottom-right";
}) {
  const ref=useRef<HTMLDivElement>(null);
  const ready=useRef(onReady); ready.current=onReady;
  const disposed=useRef(onDispose); disposed.current=onDispose;
  const [attempt,setAttempt]=useState({provider:0});
  const [failure,setFailure]=useState("");
  const initial=useRef({center,zoom,interactive,attribution});
  const provider=attempt.provider;
  const usingLocal=provider===providers.length;
  const [coverage,setCoverage]=useState("");

  useEffect(()=>{
    const container=ref.current;
    if(!container) return;
    const abort=new AbortController();
    let map:LibreMap | undefined;
    let observer:ResizeObserver | undefined;
    let timer:ReturnType<typeof setTimeout>;
    let hasTile=false;
    let localNotice="";
    let switching=false;
    setFailure("");
    setCoverage("");

    function providerFailed() {
      if(abort.signal.aborted || switching || hasTile) return;
      if(!usingLocal) {
        switching=true;
        setAttempt({provider:provider+1});
      } else {
        setFailure("Basemap unavailable. You can still use the drawer.");
      }
    }
    async function start() {
      let renderer:MapRenderer;
      try {
        const [module] = await Promise.all([import("maplibre-gl"),import("maplibre-gl/dist/maplibre-gl.css")]);
        renderer=module.default;
      } catch {
        if(!abort.signal.aborted) setFailure("Map download unavailable. You can still use the drawer.");
        return;
      }
      if(abort.signal.aborted) return;
      let style:StyleSpecification;
      try {
        if(usingLocal) {
          const {portlandOfflineStyle,PORTLAND_OFFLINE_NOTICE}=await import("../mapz/portland-offline");
          style=portlandOfflineStyle();
          localNotice=PORTLAND_OFFLINE_NOTICE;
        } else {
          style=await loadOnlineStyle(providers[provider],labels,abort.signal);
        }
      } catch {
        providerFailed();
        return;
      }
      if(abort.signal.aborted) return;
      try {
        const instance=new renderer.Map({container,style,center:initial.current.center,zoom:initial.current.zoom,interactive:initial.current.interactive,attributionControl:false,fadeDuration:0});
        map=instance;
        instance.addControl(new renderer.AttributionControl({compact:true}),initial.current.attribution);
        const tileSources=new Set(Object.entries(style.sources)
          .filter(([,source])=>source.type==="vector" || source.type==="raster").map(([id])=>id));
        instance.once("style.load",()=>{if(!abort.signal.aborted) ready.current?.(instance,renderer);});
        instance.on("sourcedata",event=>{
          // MapLibre also fires load when all requested tiles errored. A real
          // basemap tile, excluding our trails and terrain, proves delivery.
          const localReady=usingLocal && event.sourceId==="portland-offline" && event.isSourceLoaded;
          const onlineReady=tileSources.has(event.sourceId) && event.tile?.state==="loaded";
          if(!switching && !hasTile && (onlineReady || localReady)) {
            hasTile=true;
            clearTimeout(timer);
            setCoverage(localNotice);
            setFailure("");
          }
        });
        instance.on("error",()=>{}); // An individual glyph or tile may fail while the rest renders.
        instance.on("webglcontextlost",()=>setFailure("Map graphics paused. You can still use the drawer."));
        instance.on("webglcontextrestored",()=>{if(hasTile) setFailure("");});
        timer=setTimeout(providerFailed,15000);
        observer=new ResizeObserver(()=>instance.resize());
        observer.observe(container);
      } catch {
        if(!abort.signal.aborted) setFailure("Map graphics unavailable. You can still use the drawer.");
      }
    }
    void start();
    return ()=>{
      abort.abort();
      clearTimeout(timer);
      observer?.disconnect();
      disposed.current?.();
      map?.remove();
    };
  },[attempt,provider,usingLocal,labels]);
  return <>
    <div ref={ref} className={className} style={{position:"absolute",inset:0,background:"var(--z-black)"}}/>
    {coverage && !failure && <div className="map-local-coverage" role="status">
      <span>{coverage}</span>
      <button type="button" className="btn-word" onClick={()=>setAttempt({provider:0})}>Retry online</button>
    </div>}
    {failure && <div className="map-status" role="status"><span>{failure}</span>
      <button className="btn-word" type="button" onClick={()=>setAttempt({provider:0})}>Retry map</button>
    </div>}
  </>;
}
