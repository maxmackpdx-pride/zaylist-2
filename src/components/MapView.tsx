import {useEffect, useRef, useState} from "react";
import type {Map as LibreMap, StyleSpecification} from "maplibre-gl";
import type maplibregl from "maplibre-gl";
export type MapRenderer = typeof maplibregl;
import "../mapz/map.css";
import {housingStyle} from "../mapz/housing";

// Providers and fallback order from zaylist-maps/src/data/providers.ts (80a3886).
const providers = [
  "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
  "https://tiles.openfreemap.org/styles/dark",
];
export default function MapView({
  center = [-122.6784,45.5152], zoom = 11, labels = true, interactive = true,
  className, onReady, onDispose, attribution = "bottom-right", housing = false,
}: {
  center?: [number,number]; zoom?:number; labels?:boolean; interactive?:boolean;
  className?:string; onReady?:(map:LibreMap, renderer:MapRenderer)=>void; onDispose?:()=>void;
  housing?:boolean;
  attribution?:"top-left"|"bottom-right";
}) {
  const ref=useRef<HTMLDivElement>(null);
  const ready=useRef(onReady); ready.current=onReady;
  const disposed=useRef(onDispose); disposed.current=onDispose;
  const [attempt,retry]=useState(0);
  const [failure,setFailure]=useState("");
  const initial=useRef({center,zoom,interactive,attribution});
  useEffect(()=>{
    const container=ref.current;
    if(!container) return;
    const abort=new AbortController();
    let map:LibreMap;
    let styleIndex=0;
    let styleGeneration=0;
    let observer:ResizeObserver;
    let loaded=false;
    let announced=false;
    let stallTimer:ReturnType<typeof setTimeout>;
    setFailure("");
    const nextStyle=()=>{
      if(abort.signal.aborted) return;
      clearTimeout(stallTimer);
      if(styleIndex>=providers.length) {
        setFailure("Basemap unavailable. You can still use the drawer.");
        return;
      }
      const url=providers[styleIndex++];
      const revision=++styleGeneration;
      let styleStarted=false;
      void (async()=>{
        try {
          // Pass the style itself to MapLibre. Filtering symbols before the first
          // render prevents an address/POI-label flash on the anonymous map.
          const r=await fetch(url,{signal:AbortSignal.any([abort.signal,AbortSignal.timeout(6000)])});
          if(!r.ok) throw Error("Basemap unavailable");
          const style:StyleSpecification=await r.json();
          if(style.version!==8 || !style.sources || !Array.isArray(style.layers)) throw Error("Invalid basemap");
          if(!labels) style.layers=style.layers.filter(layer=>layer.type!=="symbol");
          if(abort.signal.aborted || revision!==styleGeneration) return;
          // The provider can return relative sprite or glyph URLs in a style document.
          if(typeof style.sprite==="string") style.sprite=new URL(style.sprite,url).href;
          if(style.glyphs && !/^https?:/.test(style.glyphs)) style.glyphs=new URL(style.glyphs,url).href.replaceAll("%7B","{").replaceAll("%7D","}");
          styleStarted=true;
          map.setStyle(housing ? housingStyle(style,getComputedStyle(container).getPropertyValue("--w-houz").trim()) : style,{diff:false});
          stallTimer=setTimeout(()=>{if(!loaded && !announced) nextStyle(); else if(!loaded) setFailure("Map tiles are slow to load. Locations remain available.");},15000);
        } catch { if(!styleStarted && !abort.signal.aborted && revision===styleGeneration) nextStyle(); }
      })();
    };
    async function start() {
      let renderer:MapRenderer;
      try {
        const [module] = await Promise.all([
          import("maplibre-gl"), import("maplibre-gl/dist/maplibre-gl.css"),
        ]);
        renderer = module.default;
      } catch {
        if (!abort.signal.aborted) setFailure("Map download unavailable. You can still use the drawer.");
        return;
      }
      if (abort.signal.aborted) return;
      try {
        map=new renderer.Map({container,style:null,center:initial.current.center,zoom:initial.current.zoom,interactive:initial.current.interactive,attributionControl:false,fadeDuration:0,renderWorldCopies:!housing});
        map.addControl(new renderer.AttributionControl({compact:true}),initial.current.attribution);
        map.on("style.load",()=>{
          if(!announced){announced=true;ready.current?.(map, renderer);}
          // Ported markers and the camera can be operated as soon as the style
          // exists. Slow glyphs or imagery must never hold a drawer destination.
        });
        map.once("load",()=>{
          loaded=true;
          clearTimeout(stallTimer);
          setFailure("");
          if(!announced){announced=true;ready.current?.(map, renderer);}
        });
        map.on("error",()=>{
          // A failed optional glyph or individual tile can coexist with a usable
          // map. Provider recovery is driven by a bounded initial-load deadline.
        });
        map.on("webglcontextlost",()=>setFailure("Map graphics paused. You can still use the drawer."));
        map.on("webglcontextrestored",()=>setFailure(""));
        observer=new ResizeObserver(()=>map.resize());
        observer.observe(container);
        nextStyle();
      } catch {
        setFailure("Map graphics unavailable. You can still use the drawer.");
      }
    }
    void start();
    return ()=>{
      abort.abort(); clearTimeout(stallTimer); observer?.disconnect();
      disposed.current?.(); map?.remove();
    };
  },[attempt,labels,housing]);
  return <>
    <div ref={ref} className={className} style={{position:"absolute",inset:0,background:"var(--z-black)"}}/>
    {failure && <div className="map-status" role="status"><span>{failure}</span><button className="btn-word" type="button" onClick={()=>retry(n=>n+1)}>Retry map</button></div>}
  </>;
}
