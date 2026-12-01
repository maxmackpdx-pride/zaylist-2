import {openMember} from "../you/memberNavigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { openAccount, useAccount } from "../you/account";
import type { NotifRow, NotifTarget } from "../shell/Drawer";
import "./inbox.css";

const preview = !!import.meta.env.VITE_PREVIEW;
type Notice = {id:number; kind:NotifTarget["kind"]; refId:string; title:string; sub:string; seen:number};
type Thread = {id:number; name:string; handle:string;profileAvailable?:number};
type Message = {id:number; mine:number; body:string; sentAt:string};
type Page = {thread:Thread; messages:Message[]; older:boolean};
export type InboxState = {rows:Notice[]; unread:number; mailUnread:number; latestMail:number|null; state:"loading"|"ready"|"guest"|"error"};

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
const emptyInbox = (state:InboxState["state"]):InboxState => ({state,rows:[],unread:0,mailUnread:0,latestMail:null});
export function useInbox(): InboxState {
  const account = useAccount();
  const accountId = account?.id;
  const [data,setData]=useState<{owner:number; inbox:InboxState}|null>(null);
  useEffect(()=>{
    if(preview || accountId===undefined) return;
    let active=true, sequence=0;
    const read=async ()=>{
      if(document.hidden) return;
      const revision=++sequence;
      try {
        const result=await request<Omit<InboxState,"state">>("?channel=notifications");
        if(active && revision===sequence) setData({owner:accountId,inbox:{...result,state:"ready"}});
      } catch(error) {
        if(active && revision===sequence) setData({owner:accountId,inbox:emptyInbox((error as {status?:number}).status===401?"guest":"error")});
      }
    };
    const changed=()=>{sequence++;setData(null);};
    void read();
    const timer=setInterval(read,8000);
    window.addEventListener("account-changed",changed);
    window.addEventListener("inbox-changed",read);
    document.addEventListener("visibilitychange",read);
    return ()=>{
      active=false;clearInterval(timer);
      window.removeEventListener("account-changed",changed);
      window.removeEventListener("inbox-changed",read);
      document.removeEventListener("visibilitychange",read);
    };
  },[accountId]);
  if (preview || account===null) return emptyInbox("guest");
  return data && accountId===data.owner ? data.inbox : emptyInbox("loading");
}

function MailContent({state,initialThread,onClose}:{state:InboxState["state"];initialThread:number|null;onClose:()=>void}) {
  const [mode,setMode]=useState<"threads"|"compose"|"thread">(initialThread ? "thread" : "threads");
  const [threadId,setThreadId]=useState<number|null>(initialThread);
  const [limit,setLimit]=useState(10);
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
  return <section className="inbox-content" aria-label="Mail conversations">
    <div className="inbox-actions">
      {mode!=="threads" && <button className="btn-word" onClick={()=>enter("threads")}>Back to conversations</button>}
      {mode==="threads" && <button className="btn-word" onClick={()=>enter("compose")}>New message</button>}
    </div>
    {mode==="threads" && <>{!loading&&!error&&!threads.length && <p>No conversations yet.</p>}
      {threads.slice(0,limit).map(t=><button className="notif-row" key={t.id} onClick={()=>enter("thread",t.id)}><strong>{t.name || t.handle}</strong><span>@{t.handle}</span></button>)}
      {threads.length>limit && <button className="btn-word" onClick={()=>setLimit(n=>n+10)}>More conversations</button>}</>}
    {mode==="thread" && page && <><h3>{page.thread.name} · @{page.thread.handle}</h3>
      {!!page.thread.profileAvailable && <button className="btn-word" onClick={()=>{onClose();openMember(page.thread.handle);}}>View profile</button>}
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

function PreviewMail() {
  const [opened,setOpened]=useState(false);
  return <section className="inbox-content" aria-label="Mail preview">
    <p className="eyebrow">Sample conversation · read-only</p>
    {opened ? <>
      <button className="btn-word" onClick={()=>setOpened(false)}>Back to conversations</button>
      <h3>Trail meetup</h3>
      <ol className="inbox-thread">
        <li><strong>Trail host</strong><p>Meet at the main trailhead before the group walk.</p></li>
        <li><strong>Guest</strong><p>I’ll meet the group there.</p></li>
      </ol>
    </> : <button className="notif-row" onClick={()=>setOpened(true)}>
      <strong>Trail meetup</strong><span>Trail host · Group walk</span>
    </button>}
    <p className="hub-access-note">Sign in to the server-backed sandbox to send private messages.</p>
  </section>;
}

export type DockChannel = "notifications" | "mail";

export function DockInbox({channel,onSelect,onClose,inbox,rows,threadId}:{
  channel:DockChannel;onSelect:(channel:DockChannel)=>void;onClose:()=>void;
  inbox:InboxState;rows:NotifRow[];threadId:number|null;
}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const [limit,setLimit]=useState(10);
  const [readError,setReadError]=useState(false);
  const [attempt,setAttempt]=useState(0);
  const newest=channel==="mail" ? inbox.latestMail : Number(rows[0]?.id);
  const unread=channel==="mail" ? inbox.mailUnread : inbox.unread-inbox.mailUnread;
  useLayoutEffect(()=>{
    const node=dialog.current!;
    const previous=document.activeElement;
    node.showModal();
    return ()=>{
      node.close();
      if(previous instanceof HTMLElement && previous.isConnected) previous.focus({preventScroll:true});
    };
  },[]);
  useEffect(()=>{
    setReadError(false);
    if(preview || !unread || !newest || inbox.state!=="ready") return;
    let live=true;
    request("/seen",{channel,through:newest}).then(refresh).catch(()=>{if(live)setReadError(true);});
    return ()=>{live=false;};
  },[channel,newest,unread,inbox.state,attempt]);
  return <dialog ref={dialog} className="dock-inbox" aria-labelledby="dock-inbox-title"
    onCancel={event=>{event.preventDefault();onClose();}}
    onClick={event=>{if(event.target!==dialog.current)return;const box=dialog.current.getBoundingClientRect();
      if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)onClose();}}>
    <header className="dock-inbox-head"><h2 id="dock-inbox-title">{channel==="mail"?"Mail":"Notifications"}</h2>
      <button type="button" autoFocus className="btn-word" aria-label={"Close "+channel} onClick={onClose}>Close</button></header>
    <div className="hub-view-rail" role="group" aria-label="Inbox panels">
      <button type="button" className="chip" aria-pressed={channel==="notifications"} onClick={()=>onSelect("notifications")}>Notifications</button>
      <button type="button" className="chip" aria-pressed={channel==="mail"} onClick={()=>onSelect("mail")}>Mail</button>
    </div>
    <div className="dock-inbox-scroll">
      {readError && <p role="alert">Read status could not be saved. <button className="btn-word" onClick={()=>setAttempt(n=>n+1)}>Retry</button></p>}
      {!preview && inbox.state==="guest" ? <button className="btn-word" onClick={()=>{onClose();openAccount();}}>Sign in to open {channel}</button>
      : !preview && inbox.state==="loading" ? <p role="status">Loading {channel}…</p>
      : !preview && inbox.state==="error" ? <p role="alert">Inbox unavailable. <button className="btn-word" onClick={refresh}>Retry</button></p>
      : channel==="notifications" ? <>
        {preview && <p className="eyebrow">Sample activity</p>}
        {!rows.length && <p>No notifications yet.</p>}
        {rows.slice(0,limit).map(row=><button className="notif-row" key={row.id} onClick={()=>{onClose();row.onTap();}}>
          <span className="notif-main"><strong className="notif-title">{row.title}</strong><span className="notif-sub">{row.sub}</span></span>
        </button>)}
        {rows.length>limit && <button className="btn-word" onClick={()=>setLimit(n=>n+10)}>More notifications</button>}
      </> : preview ? <PreviewMail/>
      : <MailContent state={inbox.state} initialThread={threadId} onClose={onClose} />}
    </div>
  </dialog>;
}
