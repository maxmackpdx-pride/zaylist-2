import {useEffect,useState} from "react";

type Config = {publicKey:string|null;direct:boolean};
async function request<T>(path:string,method="GET",data?:unknown):Promise<T>{
  const response=await fetch("/api/push/"+path,{method,cache:"no-store",
    ...(data===undefined?{}:{headers:{"Content-Type":"application/json"},body:JSON.stringify(data)})});
  const result=await response.json();
  if(!response.ok) throw new Error(result.error || "Device settings are unavailable.");
  return result as T;
}
function keyBytes(key:string):ArrayBuffer{
  const encoded=key.replace(/-/g,"+").replace(/_/g,"/");
  return Uint8Array.from(atob(encoded+"=".repeat((4-encoded.length%4)%4)),c=>c.charCodeAt(0)).buffer;
}
const sameKey=(a:ArrayBuffer|null,b:ArrayBuffer)=>a!==null && new Uint8Array(a).length===new Uint8Array(b).length &&
  new Uint8Array(a).every((value,index)=>value===new Uint8Array(b)[index]);
const canPush=()=>window.isSecureContext && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
async function registration(){
  const sw=await navigator.serviceWorker.getRegistration(import.meta.env.BASE_URL);
  if(sw?.active) return sw;
  await navigator.serviceWorker.register(import.meta.env.BASE_URL+"sw.js",{scope:import.meta.env.BASE_URL});
  return Promise.race([navigator.serviceWorker.ready,new Promise<never>((_,reject)=>
    setTimeout(()=>reject(new Error("Reopen Zaylist to finish setting up this device.")),8000))]);
}

export default function DevicePush(){
  const [config,setConfig]=useState<Config|null>(null);
  const [active,setActive]=useState(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [revision,setRevision]=useState(0);
  useEffect(()=>{
    let alive=true;
    async function sync() {
      const data=await request<Config>("config");
      let current=false;
      if(data.publicKey && canPush() && Notification.permission==="granted") {
        const reg=await navigator.serviceWorker.getRegistration(import.meta.env.BASE_URL);
        const sub=await reg?.pushManager.getSubscription();
        if(sub && sameKey(sub.options.applicationServerKey,keyBytes(data.publicKey))) {
          current=(await request<{subscribed:boolean}>("status","POST",{endpoint:sub.endpoint})).subscribed;
        }
      }
      if(alive){setActive(current);setConfig(data);setError("");}
    }
    void sync().catch(e=>{if(alive)setError(e.message);});
    return ()=>{alive=false;};
  },[revision]);
  async function toggleDevice(){
    if(!config?.publicKey || busy) return;
    setBusy(true);setError("");
    try{
      if(!active && await Notification.requestPermission()!=="granted")
        throw new Error("Allow notifications in this device’s settings to enable alerts.");
      const reg=await registration();
      let sub=await reg.pushManager.getSubscription();
      if(active){
        if(sub) {
          await request("subscribe","DELETE",{endpoint:sub.endpoint});
          setActive(false);
          await sub.unsubscribe();
        }
        setActive(false);
      } else {
        const key=keyBytes(config.publicKey);
        if(sub && !sameKey(sub.options.applicationServerKey,key)){
          await request("subscribe","DELETE",{endpoint:sub.endpoint});
          if(!await sub.unsubscribe()) throw new Error("Could not renew this device’s subscription. Try again.");
          sub=null;
        }
        sub ||= await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key});
        await request("subscribe","POST",sub.toJSON());
        setActive(true);
      }
    }catch(e){setError((e as Error).message);}
    finally{setBusy(false);}
  }
  async function toggleDirect(){
    if(!config || busy) return;
    setBusy(true);setError("");
    try{const next=await request<{direct:boolean}>("preferences","PUT",{direct:!config.direct});setConfig({...config,direct:next.direct});}
    catch(e){setError((e as Error).message);}finally{setBusy(false);}
  }
  const supported=canPush();
  return <>
    {config && <div className="you-switch-row">
      <span className="you-switch-text"><span className="you-switch-label">Direct messages</span><span className="you-switch-sub">A private conversation has a new message</span></span>
      <button type="button" role="switch" className={"you-switch"+(config.direct?" on":"")} aria-label="Direct message alerts" aria-checked={config.direct} disabled={busy} onClick={toggleDirect}><span className="you-switch-knob"/></button>
    </div>}
    <div className="you-switch-row">
      <span className="you-switch-text"><span className="you-switch-label">Alerts on this device</span>
        <span className="you-switch-sub">{!config ? "Checking device settings…" : !config.publicKey ? "Device delivery awaits sandbox configuration." : !supported ? "Use a browser that supports alerts. On iPhone, open Zaylist from the Home Screen." : "The lock screen shows a private inbox alert."}</span>
      </span>
      {config?.publicKey && supported && <button type="button" role="switch" className={"you-switch"+(active?" on":"")} aria-label="Alerts on this device" aria-checked={active} disabled={busy} onClick={toggleDevice}><span className="you-switch-knob"/></button>}
    </div>
    {error && <p role="alert" className="you-error">{error} <button className="btn-word" onClick={()=>setRevision(n=>n+1)}>Refresh</button></p>}
  </>;
}
