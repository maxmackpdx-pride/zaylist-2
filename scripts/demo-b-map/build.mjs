// Rebuild the checked-in map renderer from the exact upstream commit and lockfile.
// Usage: node scripts/demo-b-map/build.mjs [local zaylist-maps checkout]
import {execFileSync as run} from "node:child_process";
import {mkdtemp,readFile,writeFile,cp,mkdir,readdir,stat,rm,rename} from "node:fs/promises";
import {createHash} from "node:crypto";
import path from "node:path";
import {fileURLToPath} from "node:url";
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.resolve(here,"../..");
const version="1.0.40",commit="80a3886c6400402f84df7ef2890e29fd9df7f531",repository="https://github.com/maxmackpdx-pride/zaylist-maps.git";
const expectedSurfaceSha256="beb187eb5ad426e980e4ed07a8452e13b87d71f27900f382277482a8cbfb9af2";
const temp=await mkdtemp(path.join(root,".demo-b-map-build-")),src=path.join(temp,"repo");
try{
  await mkdir(src);
  run("git",["init","--quiet",src]);
  run("git",["fetch","--quiet","--depth=1",process.argv[2]||repository,commit],{cwd:src});
  run("git",["checkout","--quiet","--detach","FETCH_HEAD"],{cwd:src});
  if(run("git",["rev-parse","HEAD"],{cwd:src,encoding:"utf8"}).trim()!==commit)throw Error("Unexpected maps revision");
  const upstreamSurfaceSha256=createHash("sha256").update(await readFile(path.join(src,"src/map/MapSurface.tsx"))).digest("hex");
  if(upstreamSurfaceSha256!==expectedSurfaceSha256)throw Error("Unexpected upstream MapSurface digest");
  run("npm",["ci","--no-audit","--no-fund"],{cwd:src,stdio:"inherit"});
  const replace=async(file,before,after)=>{const name=path.join(src,file),text=await readFile(name,"utf8");if(!text.includes(before))throw Error("Map source changed: "+file);await writeFile(name,text.replace(before,after));};
  await cp(path.join(here,"PlatformScreen.tsx"),path.join(src,"src/PlatformScreen.tsx"));
  // Keep the native ESM mount, renderer and release versions. Only the application
  // screen is replaced so the host can own its existing drawer and member session.
  await replace("src/mount.tsx","import App from './App';","import App from './PlatformScreen';");
  await replace("src/mount.tsx","export {mountDestinationCard} from \"./mountDestinationCard\";","");
  await replace("src/mount.tsx","export {mountMapPicker} from \"./mountMapPicker\";","");
  await replace("src/map/MapSurface.tsx","useState<any>(carto)","useState<any>(provider?.style ?? carto)");
  // A quick room or identity change can detach the map before a queued native
  // load event runs. Ignore the stale generation before touching its instance.
  await replace("src/map/MapSurface.tsx","const onLoad=useCallback(()=>{const map=mapRef.current!.getMap();",
    "const onLoad=useCallback(()=>{const map=mapRef.current?.getMap();if(!map)return;");
  // Private rooms draw only account-authorized host overlays. Never initialize
  // the map studio's local social session, sample people or invitation fixtures.
  await replace("src/map/MapSurface.tsx","import {getSocialOverlay,useSocialState} from '../social';","");
  await replace("src/map/MapSurface.tsx","const social=useSocialState();","");
  await replace("src/map/MapSurface.tsx","const overlay=useMemo(()=>(mode==='zaydark'||mode==='afterz'&&afterzDemo)?getSocialOverlay(mode==='afterz'?'Afterz':'ZayDark',demoTime,social):null,[mode,demoTime,social,afterzDemo]);","const overlay=null;");
  await replace("src/map/MapSurface.tsx","{privateMode&&(mode!=='afterz'||afterzDemo)&&","{overlay&&privateMode&&");
  await replace("src/map/MapSurface.tsx","{mode,nightPoints=[]","{mode,outdoorTerrain=true,nightPoints=[]");
  await replace("src/map/MapSurface.tsx","{nightPoints?:NightPoint[]","{outdoorTerrain?:boolean,nightPoints?:NightPoint[]");
  await replace("src/map/MapSurface.tsx","outdoorTerrain:!coarse||phoneTerrain.current","outdoorTerrain:outdoorTerrain && (!coarse||phoneTerrain.current)");
  await replace("src/map/MapSurface.tsx","[mode,ready,quality","[outdoorTerrain,mode,ready,quality");
  await writeFile(path.join(src,"src/platform-entry.ts"),"export {mount,MAP_RELEASE_VERSION,MAP_HOST_CONTRACT,MAP_API_CONTRACT} from './mount';\n");
  await replace("vite.release.config.ts","entry:'src/mount.tsx'","entry:'src/platform-entry.ts'");
  run("node",["scripts/prepare-maplibre-worker.mjs"],{cwd:src,stdio:"inherit"});
  run(path.join(src,"node_modules/.bin/vite"),["build","--config","vite.release.config.ts"],{cwd:src,stdio:"inherit"});
  run("node",["scripts/namespace-release-assets.mjs"],{cwd:src,stdio:"inherit"});
  const release=path.join(src,"dist-release"),out=path.join(temp,"v"+version);await mkdir(out);
  const makePortable=s=>s.replaceAll("/map-assets/v"+version+"/","./").replaceAll("maplibre-worker-6.16.0.cjs","maplibre-worker-6.16.0.js?classic.cjs");
  // Relative URLs resolve within the versioned frame on both the site and Pages.
  const files=await readdir(release,{recursive:true});
  for(const file of files){const ext=path.extname(file),from=path.join(release,file);if(!(await stat(from)).isFile())continue;
    const isCss=file.startsWith("assets/")&&ext===".css";
    if(file!=="map.js"&&!file.startsWith("chunks/")&&!isCss&&file!=="brand/barlow-condensed-900.woff2"&&!file.startsWith("waypoints/")&&!file.startsWith("outdoor-scene/")&&!file.startsWith("afterz-skins/")&&file!=="card-assets/boardz/punk/paper-grain.svg"&&!file.startsWith("maplibre-worker"))continue;
    const name=isCss?"map.css":file.replace("maplibre-worker-6.16.0.cjs","maplibre-worker-6.16.0.js"),dest=path.join(out,name);await mkdir(path.dirname(dest),{recursive:true});
    if([".js",".css",".json",".svg"].includes(ext))await writeFile(dest,makePortable(await readFile(from,"utf8")));else await cp(from,dest);
  }
  await cp(path.join(here,"scene.html"),path.join(out,"scene.html"));
  const notices=[];
  for(const name of ["maplibre-gl","@vis.gl/react-maplibre","pmtiles","maplibre-contour","three","supercluster","react","react-dom"]){
    const folder=path.join(src,"node_modules",name),license=(await readdir(folder)).find(n=>/^licen[cs]e(?:[.-]|$)/i.test(n));
    if(license)notices.push(name+"\n\n"+await readFile(path.join(folder,license),"utf8"));
  }
  await writeFile(path.join(out,"THIRD-PARTY-NOTICES.txt"),notices.join("\n\n"));

  const digest=createHash("sha256").update(await readFile(path.join(out,"map.js"))).digest("hex");
  await writeFile(path.join(out,"release.json"),JSON.stringify({repository,commit,upstreamSurfaceSha256,version,hostContract:"zaylist-map-host/v1",apiContract:"zaylist-map-api/v1",renderer:"MapLibre GL JS 6.16.0",mapSha256:digest},null,2)+"\n");
  const target=path.join(root,"b/map-engine","v"+version+"-"+commit.slice(0,7));await mkdir(path.dirname(target),{recursive:true});await rm(target,{recursive:true,force:true});await rename(out,target);
}finally{await rm(temp,{recursive:true,force:true});}
