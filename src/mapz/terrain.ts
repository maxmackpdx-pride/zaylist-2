import type {Map as LibreMap} from "maplibre-gl";

// zaylist-maps/src/map/outdoorLayers.ts. Mapterhorn uses RGB Terrarium at 512px.
export function enableElevation(map:LibreMap,onFailure:()=>void) {
  const id="outz-terrain";
  const reset=()=>{
    if(!map.getStyle()) return;
    if(map.getTerrain()?.source===id) map.setTerrain(null);
    if(map.getSource(id)) map.removeSource(id);
  };
  const error=(event:{error:Error; sourceId?:string})=>{
    if(event.sourceId===id || String(event.error).includes("mapterhorn")) { map.off("error",error);reset();onFailure(); }
  };
  try {
    map.addSource(id,{type:"raster-dem",tiles:["https://tiles.mapterhorn.com/{z}/{x}/{y}.webp"],tileSize:512,encoding:"terrarium",maxzoom:13,
      attribution:'<a href="https://mapterhorn.com/attribution/">© Mapterhorn elevation sources</a>'});
    map.setTerrain({source:id,exaggeration:1});
    map.on("error",error);
  } catch { reset();onFailure(); }
  return ()=>{map.off("error",error);reset();};
}
export function installPublicTrails(map:LibreMap) {
  const id="outz-public-trails";
  if(!map.getSource(id)) map.addSource(id,{type:"geojson",data:import.meta.env.BASE_URL+"data/usfs-trails.geojson",attribution:"Trails: USDA Forest Service"});
  if(!map.getLayer(id)) map.addLayer({id,type:"line",source:id,minzoom:10,
    paint:{"line-color":getComputedStyle(map.getContainer()).getPropertyValue("--orange").trim() || "orange","line-opacity":0.8,"line-width":2,"line-dasharray":[2,2]}});
  return ()=>{
    if(!map.getStyle()) return;
    if(map.getLayer(id)) map.removeLayer(id);
    if(map.getSource(id)) map.removeSource(id);
  };
}
