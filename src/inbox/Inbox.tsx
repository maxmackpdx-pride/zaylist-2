import {openMember} from "../you/memberNavigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { openAccount, useAccount } from "../you/account";
import type { NotifRow, NotifTarget } from "../shell/Drawer";
import "./inbox.css";

const preview = !!import.meta.env.VITE_PREVIEW;
type Notice = {id:number; kind:NotifTarget["kind"]; refId:string; title:string; sub:string; seen:number};
type Thread = {id:number; name:string; handle:string;profileAvailable?:number};
type Message = {id:number; mine:number; body:string; sentAt:string};
type Page = {thread:Thread; messages:Message[]; older:boolean};
export type InboxState = {rows:Notice[]; unread:number; state:"loading"|"ready"|"guest"|"error"};

async function request<T>(path:string, body?:unknown):Promise<T> {
  const response = await fetch("/api/inbox"+path, body===undefined ? {cache:"no-store"} : {
    method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body)
  });
  if (!response.ok) {
    const data = await response.json().catch(()=>({}));
    throw Object.assign(new Error(data.error || "Inbox unavailable. Try again."), {status:response.status});
  }
  return response.json();
}
const refresh = () => window.dispatchEvent(new Event("inbox-changed"));
export function useInbox() {
  const account = useAccount();
  const [data,setData] = useState<InboxState>({rows:[],unread:0,state:"loading"});
  useEffect(() => {
    if (preview || account === undefined) return;
    if (!account) {setData({rows:[],unread:0,state:"guest"});return;}
    let active=true, seq=0;
    const load=async () => {
      if(document.hidden) return;
      const current=++seq;
      try {
        const result=await request<{rows:Notice[];unread:number}>("");
        if(active && current===seq) setData({...result,state:"ready"});
      } catch(e) {
        if(active && current===seq) setData({rows:[],unread:0,state:(e as any).status===401?"guest":"error"});
      }
    };
    void load();
    const timer=setInterval(load,8000);
    window.addEventListener("inbox-changed",load);
    document.addEventListener("visibilitychange",load);
    return () => {active=false; clearInterval(timer);window.removeEventListener("inbox-changed",load);document.removeEventListener("visibilitychange",load);};
  },[account === undefined ? "loading" : account?.id]);
  return data;
}

export function InboxContent({rows,state}:{rows:NotifRow[];state:InboxState["state"]}) {
  const [mode,setMode]=useState<"inbox"|"threads"|"compose"|"thread">("inbox");
  const [threadId,setThreadId]=useState<number|null>(null);
  const [threads,setThreads]=useState<Thread[]>([]);
  const [page,setPage]=useState<Page|null>(null);
  const [handle,setHandle]=useState("");
  const [body,setBody]=useState("");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);
  const sendKey=useRef("");
  const sequence=useRef(0);
  const [later,setLater]=useState(0);
  const newest=rows[0]?.id;
  useEffect(()=>{
    if(state!=="ready" || !newest) return;
    const unseen=rows.some(row=>row.unread);
    if(unseen) request("/seen",{through:Number(newest)}).then(refresh).catch(()=>setError("Couldn’t mark notifications as read."));
  },[state,newest,rows.some(row=>row.unread)]);
  useEffect(()=>{
    if(state!=="ready" || (mode!=="threads" && mode!=="thread")) return;
    let alive=true, inFlight=false;
    const load=async (first=false)=>{
      if(inFlight || document.hidden) return;
      inFlight=true;
      if(first) setLoading(true);
      try{
        if(mode==="threads"){
          const list=await request<Thread[]>("/threads");
          if(alive) setThreads(list);
        } else if(threadId){
          const result=await request<Page>("/threads/"+threadId);
          if(alive) setPage(prev=>{
            if(!prev || prev.thread.id!==threadId) return result;
            const old=prev.messages.filter(m=>m.id<(result.messages[0]?.id ?? 0));
            return {...result, older:old.length?prev.older:result.older, messages:[...old,...result.messages]};
          });
        }
        if(alive) setError("");
      } catch(e){if(alive) setError((e as Error).message);}
      finally{inFlight=false;if(alive) setLoading(false);}
    };
    void load(true);
    const timer=setInterval(load,4000);
    return ()=>{alive=false;clearInterval(timer);};
  },[mode,threadId,later,state]);
  const enter=useCallback((next:typeof mode,id:number|null=null)=>{
    sequence.current++; sendKey.current=""; setError("");setBody("");setHandle("");
    setPage(null);setThreadId(id);setMode(next);
  },[]);
  useEffect(()=>{
    if (state !== "ready") return;
    const url = new URL(window.location.href);
    const value = url.searchParams.get("thread");
    if (url.searchParams.get("open") !== "inbox" || !value || !/^[1-9][0-9]*$/.test(value) || !Number.isSafeInteger(Number(value))) return;
    enter("thread",Number(value));
    url.searchParams.delete("thread");
    history.replaceState(history.state,"",url);
  },[state,enter]);
  async function send(e:FormEvent) {
    e.preventDefault();
    if(busy || !body.trim()) return;
    setBusy(true);setError("");
    const current=sequence.current;
    sendKey.current ||= crypto.randomUUID();
    try {
      const reply=await request<{threadId:number}>("/messages",{body,handle,threadId,requestId:sendKey.current});
      if(current===sequence.current){setBody("");sendKey.current="";setThreadId(reply.threadId);setMode("thread");setLater(n=>n+1);refresh();}
    }catch(e){if(current===sequence.current)setError((e as Error).message);}
    finally{setBusy(false);}
  }
  async function older(){
    if(!page?.messages.length || busy) return;
    setBusy(true);const current=sequence.current;
    try{
      const result=await request<Page>(`/threads/${threadId}?before=${page.messages[0].id}`);
      if(current===sequence.current)setPage(prev=>prev?{...prev,older:result.older,messages:[...result.messages,...prev.messages]}:prev);
    }catch(e){setError((e as Error).message);}finally{setBusy(false);}
  }
  if(state==="guest") return <button className="btn-word" onClick={()=>openAccount()}>Sign in to see your inbox</button>;
  if(state==="loading") return <p role="status">Loading inbox…</p>;
  if(state==="error") return <div role="alert">Inbox unavailable. <button className="btn-word" onClick={refresh}>Retry</button></div>;
  return <section className="inbox-content" aria-label="Inbox">
    {mode==="inbox" && <>
      <button className="btn-word" onClick={()=>enter("threads")}>Messages</button>
      {rows.length===0 && <p>No notifications yet.</p>}
      {rows.map(n=><button key={n.id} className="notif-row" onClick={()=>n.target.kind==="message"?enter("thread",Number(n.target.refId)):n.onTap()}>
        <span className="notif-main"><span className="notif-title">{n.title}</span><span className="notif-sub">{n.sub}</span></span>
      </button>)}
    </>}
    {mode!=="inbox" && <div className="inbox-actions">
      <button className="btn-word" onClick={()=>enter(mode==="threads"?"inbox":"threads")}>{mode==="threads"?"Notifications":"Conversations"}</button>
      {mode==="threads" && <button className="btn-word" onClick={()=>enter("compose")}>New message</button>}
    </div>}
    {mode==="threads" && <>{!loading&&!error&&!threads.length && <p>No conversations yet.</p>}
      {threads.map(t=><button className="notif-row" key={t.id} onClick={()=>enter("thread",t.id)}>{t.name} · @{t.handle}</button>)}</>}
    {mode==="thread" && page && <><h3>{page.thread.name} · @{page.thread.handle}</h3>
      {!!page.thread.profileAvailable && <button className="btn-word" onClick={()=>openMember(page.thread.handle)}>View profile</button>}
      {page.older && <button className="btn-word" disabled={busy} onClick={older}>Earlier messages</button>}
      <ol className="inbox-thread">{page.messages.map(m=><li key={m.id}><strong>{m.mine?"You":page.thread.name}</strong><p>{m.body}</p><time dateTime={m.sentAt}>{new Date(m.sentAt).toLocaleString()}</time></li>)}</ol>
    </>}
    {loading && <p role="status">Loading…</p>}
    {(mode==="compose" || (mode==="thread" && !!page)) && <form onSubmit={send}>
      {mode==="compose"&&<label>Member handle<input required autoComplete="off" placeholder="@handle" value={handle} onChange={e=>{sendKey.current="";setHandle(e.target.value);}}/></label>}
      <label>Message<textarea required maxLength={2000} rows={3} value={body} onChange={e=>{sendKey.current="";setBody(e.target.value);}}/></label>
      <button className="btn-word" disabled={busy || !body.trim()}>{busy?"Sending…":"Send message"}</button>
    </form>}
    {error && <p role="alert">{error} <button className="btn-word" onClick={()=>{refresh();setLater(n=>n+1);}}>Refresh</button></p>}
  </section>;
}
