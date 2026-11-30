import {useEffect,useRef} from "react";
const recipes=new Set(["bc-garibaldi","silver-falls","rooster-rock","usfs-6485821010602","usfs-5435010324","dayuse-or-smith-rock-state-park","dayuse-wa-palouse-falls-state-park-heritage-site","cape-disappointment","hurricane-hill","sol-duc-falls","usfs-5250.005571","usfs-7682.004621","dayuse-or-latourell-falls-trailhead-guy-w-talbot","cape-lookout","bc-brandywine"]);
export default function DestinationBlend({id}:{id:string}) {
  const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const element=ref.current;
    if(!element || !recipes.has(id)) return;
    const controller=new AbortController();
    const observe=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting) return;
      observe.disconnect();
      void (async()=>{
        await import("./port/blend-art.css");
        const {mountBlend,hasBlend}=await import("./port/blend-art.js");
        if(controller.signal.aborted || !hasBlend(id)) return;
        await mountBlend(element,id,{variant:"tall",hud:false,signal:controller.signal});
      })().catch(()=>{if(!controller.signal.aborted) element.replaceChildren();});
    });
    observe.observe(element);
    const failed=(e:Event)=>{if(e.target instanceof HTMLImageElement){controller.abort();element.replaceChildren();}};
    element.addEventListener("error",failed,true);
    return ()=>{controller.abort();observe.disconnect();element.removeEventListener("error",failed,true);};
  },[id]);
  return recipes.has(id)?<div ref={ref} className="oz-shipped-blend" aria-hidden="true"/>:null;
}
