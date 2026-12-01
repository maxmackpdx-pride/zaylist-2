import {useCallback, useEffect, useRef, useState, type CSSProperties} from "react";
import {openAccount} from "../you/account";

export const preview = !!import.meta.env.VITE_PREVIEW;
export const edge = (name:string) => ({"--btn-edge":name, "--glass-edge":name, "--chip-edge":name} as CSSProperties);
export function SignIn({text}:{text:string}) {
  return <button type="button" className="btn-word" onClick={()=>openAccount()}>{text}</button>;
}
export async function worldRequest<T>(path:string, body?:unknown):Promise<T> {
  const res=await fetch("/api/worlds/"+path,body===undefined?{cache:"no-store"}:{
    method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)
  });
  if (!res.ok) {
    const info=await res.json().catch(()=>({}));
    throw Object.assign(new Error(info.error || "Couldn’t reach the sandbox. Try again."),{status:res.status});
  }
  return res.json();
}
export function useWorldData<T>(world:string,active:boolean) {
  const [data,setData]=useState<T|null>(null), [fault,setFault]=useState(""), [guest,setGuest]=useState(false);
  const [busy,setBusy]=useState(false), lock=useRef(false), seq=useRef(0);
  const read=useCallback(async()=>{
    const n=++seq.current;
    try { const next=await worldRequest<T>(world); if(seq.current===n){setData(next);setGuest(false);setFault("");} }
    catch(err){if(seq.current===n){setGuest((err as any).status===401);setData(null);setFault((err as Error).message);}}
  },[world]);
  useEffect(()=>{
    if(!active) { setData(null);return; }
    void read();
    const refresh=()=>{if(!document.hidden) void read();};
    const timer=window.setInterval(refresh,6000);
    const identity=()=>{setData(null);setActionError("");void read();};
    const changed=(e:Event)=>{if((e as CustomEvent).detail!==seq)void read();};
    window.addEventListener("world-updated:"+world,changed);
    window.addEventListener("account-changed",identity);document.addEventListener("visibilitychange",refresh);
    return ()=>{++seq.current;clearInterval(timer);window.removeEventListener("world-updated:"+world,changed);window.removeEventListener("account-changed",identity);document.removeEventListener("visibilitychange",refresh);};
  },[active,read,world]);
  const [actionError,setActionError]=useState("");
  async function change(path:string,body:unknown) {
    if(lock.current) return false;
    lock.current=true;setBusy(true);setActionError("");
    try {
      await worldRequest(world+path,body);
      window.dispatchEvent(new CustomEvent("world-updated:"+world,{detail:seq}));
      await read();
      window.dispatchEvent(new Event("inbox-changed"));return true;
    } catch(err) {if((err as any).status===401) openAccount();setActionError((err as Error).message);return false;}
    finally{lock.current=false;setBusy(false);}
  }
  return {data,guest,error:actionError||fault,setActionError,busy,change,read};
}
export function WorldFeedback({error}:{error:string}) {
  return error?<p className="wz-row-sub" role="alert">{error}</p>:null;
}

export function useRevealRecord(prefix:string,id:string|number|null|undefined,ready:boolean,clear?:()=>void) {
  const [missing,setMissing]=useState(false);
  useEffect(()=>{
    if(id==null || !ready) return;
    const el=document.getElementById(prefix+"-"+id);
    setMissing(!el);
    if(el) { el.scrollIntoView({block:"center"});el.focus({preventScroll:true}); }
    clear?.();
  },[id,ready,prefix,clear]);
  return missing;
}
