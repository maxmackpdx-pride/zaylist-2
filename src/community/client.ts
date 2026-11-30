import { useCallback, useEffect, useState } from "react";
export const staticPreview = !!import.meta.env.VITE_PREVIEW;
export async function request<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const response = await fetch(path, {method, cache:"no-store", headers:body ? {"Content-Type":"application/json"} : undefined, body:body ? JSON.stringify(body) : undefined});
  if (!response.ok) {
    const detail = await response.json().catch(() => ({}));
    throw Object.assign(new Error(detail.error || "Could not complete this request. Try again."), {status:response.status});
  }
  return response.json();
}

export function useResource<T>(path:string | null, poll=false) {
  const [revision, setRevision] = useState(0);
  const [state, setState] = useState<{path:string|null; data?:T; error?:Error & {status?:number}}>({path:null});
  const refresh = useCallback(() => setRevision(v=>v+1), []);
  useEffect(() => {
    if (!path || staticPreview) return;
    let current=true, serial=0;
    const read = async () => {
      const id=++serial;
      try {
        const data=await request<T>(path);
        if(current && id===serial) setState({path,data});
      } catch(e) {
        if(current && id===serial) setState({path,error:e as Error});
      }
    };
    void read();
    const accountChanged=()=>{setState({path:null});void read();};
    window.addEventListener("account-changed",accountChanged);
    const timer=poll ? window.setInterval(()=>{if (!document.hidden) void read();},5000):undefined;
    return () => {current=false; window.clearInterval(timer);window.removeEventListener("account-changed",accountChanged);};
  }, [path,revision,poll]);
  return {...(state.path===path ? state : {}), refresh};
}
export const reasonText = (e:unknown) => e instanceof Error ? e.message : "Could not save. Try again.";
