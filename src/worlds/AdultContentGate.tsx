// Port of production's AdultContentGate. The server records consent per sandbox account.
import {useEffect,useState,useSyncExternalStore,type CSSProperties,type ReactNode} from "react";
import {openAccount} from "../you/account";
import {preview,worldRequest} from "./worldService";
const ACK_KEY="pdx-chat-18-ack-v1";
const ackEvent="zaylist:adult-chat-ack";
let sessionOnly=false, accountConsent=false;
function subscribe(listener:()=>void) {
  window.addEventListener(ackEvent,listener);window.addEventListener("storage",listener);
  return ()=>{window.removeEventListener(ackEvent,listener);window.removeEventListener("storage",listener);};
}
export function hasAdultChatAck() {
  if(!preview) return accountConsent;
  try{return sessionOnly || localStorage.getItem(ACK_KEY)==="1";}catch{return sessionOnly;}
}
export function useAdultChatAck(){return useSyncExternalStore(subscribe,hasAdultChatAck,()=>false);}
export default function AdultContentGate({children,onDecline}:{children:ReactNode;onDecline?:()=>void}) {
  const acked=useAdultChatAck(), [signed,setSigned]=useState<boolean|null>(null),[error,setError]=useState(""),[busy,setBusy]=useState(false);
  useEffect(()=>{
    if(preview) return;
    let seq=0;
    const check=async()=>{
      const n=++seq;accountConsent=false;setSigned(null);window.dispatchEvent(new Event(ackEvent));
      try {
        const data=await worldRequest<{signedIn:boolean;acknowledged:boolean}>("zaydark/consent");
        if(n!==seq)return;
        accountConsent=data.acknowledged;setSigned(data.signedIn);setError("");
      }catch(e){if(n===seq)setError((e as Error).message);}
      window.dispatchEvent(new Event(ackEvent));
    };
    void check();window.addEventListener("account-changed",check);
    return ()=>{++seq;window.removeEventListener("account-changed",check);};
  },[]);
  if(acked) return <>{children}</>;
  async function accept() {
    if(!preview && signed===false){openAccount();return;}
    setBusy(true);
    try {
      if(preview) {try{localStorage.setItem(ACK_KEY,"1");}catch{sessionOnly=true;}}
      else {await worldRequest("zaydark/consent",{adult:true});accountConsent=true;}
      window.dispatchEvent(new Event(ackEvent));
    }catch(e){setError((e as Error).message);}finally{setBusy(false);}
  }
  return <div className="wz zd zd-panel glass" style={{"--glass-edge":"var(--red)","--btn-edge":"var(--red)"} as CSSProperties} role="alertdialog" aria-label="18 and over only">
    <p className="eyebrow">18+ only</p><h4 className="display">Enter ZayDark</h4>
    <p className="wz-row-sub">ZayDark includes adult conversation. By entering you confirm you’re 18 or older. Keep exact meetup details to DMs.</p>
    {error && <p role="alert">{error}</p>}
    <div className="wz-btn-row"><button type="button" className="btn-word" disabled={busy || (!preview && signed===null && !error)} onClick={accept}>{!preview && signed===false?"Sign in to enter":"I’m 18+ · Enter"}</button>
      {onDecline && <button type="button" className="btn-word" onClick={onDecline}>Not now</button>}</div>
  </div>;
}
