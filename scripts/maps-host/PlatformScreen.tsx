// The sandbox supplies viewer-authorized records. MapSurface owns WebGL, real district
// scenery, native waypoints, clustering, projected event holograms and hit testing.
import {useCallback,useSyncExternalStore} from "react";
import * as renderer from "maplibre-gl";
import "./houz/houz.css";
import {MapSurface} from "./map/MapSurface";
import {Protocol} from "pmtiles";
const protocol=new Protocol();
renderer.addProtocol("pmtiles",protocol.tile);
export default function PlatformScreen(){
  const host=window.zaylistMapHost;
  const state=useSyncExternalStore(host.subscribe,host.read,host.read);
  const ready=useCallback(map=>host.onReady(map,renderer),[host]);
  const status=useCallback(runtime=>host.onRuntime(runtime),[host]);
  return <main className={"app mode-"+state.mode} data-zaylist-native-map={state.mode==="boardz"?"houz":state.mode}>
    <MapSurface mode={state.mode} items={state.items} selected={null} onSelect={host.onSelect}
      onMapReady={ready} onRuntime={status} onCamera={host.onCamera}
      demoTime={state.time} showHolograms={state.holograms} drawerOpen={false}
      provider={state.provider} quality={state.quality} outdoorTerrain={state.terrain} />
  </main>;
}
