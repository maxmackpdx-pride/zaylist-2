// Share illustrative records between a drawer and its independently mounted cards.
import {useSyncExternalStore} from "react";
export function demoState<T>(initial:T) {
  let current=initial;
  const listeners=new Set<()=>void>();
  const subscribe=(listener:()=>void)=>{listeners.add(listener);return ()=>{listeners.delete(listener);};};
  return {
    useValue:()=>useSyncExternalStore(subscribe,()=>current),
    update:(change:(old:T)=>T)=>{current=change(current);listeners.forEach(listener=>listener());}
  };
}
