import {useSyncExternalStore} from "react";
import {hasDemoMember,openAccount} from "../../you/account";

/** Member-scoped preview data. Public browsing always sees the original catalogue. */
export function demoState<T>(name:string,initial:T){
  const key="zaylist-2:preview:world:"+name+":v1";
  let current=initial,encoded:string|null=null;
  const listeners=new Set<()=>void>();
  function sync(){
    try{
      const stored=localStorage.getItem(key);
      if(stored!==encoded){current=stored?JSON.parse(stored):initial;encoded=stored;}
    }catch{/* Storage may be unavailable on private browsers. */}
  }
  function snapshot(){if(!hasDemoMember())return initial;sync();return current;}
  const subscribe=(fn:()=>void)=>{
    const storage=(e:StorageEvent)=>{if(e.key===key)fn();};
    listeners.add(fn);window.addEventListener("storage",storage);window.addEventListener("account-changed",fn);
    return()=>{listeners.delete(fn);window.removeEventListener("storage",storage);window.removeEventListener("account-changed",fn);};
  };
  return {read:snapshot,useValue:()=>useSyncExternalStore(subscribe,snapshot),update:(change:(old:T)=>T)=>{
    if(!hasDemoMember()){openAccount();return;}
    sync();const next=change(current);
    try{const json=JSON.stringify(next);localStorage.setItem(key,json);encoded=json;}catch{/* Keep this session usable when storage is full. */}
    current=next;listeners.forEach(fn=>fn());
  }};
}
