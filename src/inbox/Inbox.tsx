import {Reviews,useWorkspace} from "../admin/Workspace";
import {IntakeHistory} from "../community/MemberIntake";
import {createPortal} from "react-dom";
import FormCard from "../components/dropins/FormCard";
import {DarkPhotoGallery} from "../worlds/DarkPhotos";
import {RoomChat,useRoomRows,MessageReport} from "./RoomChat";
import {previewDirect,previewRows,removePreviewCopy,roomLabels,type RoomRow} from "./previewRooms";
import {memberPath,openMember} from "../you/memberNavigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { openAccount, useAccount } from "../you/account";
import type { NotifRow, NotifTarget } from "../shell/Drawer";
import "./inbox.css";

const preview = !!import.meta.env.VITE_PREVIEW;
type Notice = {id:number; kind:NotifTarget["kind"]; refId:string; title:string; sub:string; seen:number};
type Thread = {id:number; name:string; handle:string;canSend?:number;profileAvailable?:number};
type Message = {id:number; mine:number; body:string; sentAt:string};
type Page = {thread:Thread; messages:Message[]; older:boolean};
export type InboxState = {rows:Notice[]; unread:number; mailUnread:number; latestMail:number|null; state:"loading"|"ready"|"guest"|"error"};

function DirectMessageBody({body,onClose}:{body:string;onClose:()=>void}){
  const share=/^@([a-zA-Z0-9_]{3,32}) on Zaylist\n(.+)$/.exec(body);
  if(share && share[2]===new URL(memberPath(share[1]),location.origin).href){
    return <button type="button" className="btn-word" onClick={()=>{onClose();openMember(share[1]);}}>View @{share[1]}</button>;
  }
  return <p>{body}</p>;
}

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
async function readInbox(): Promise<InboxState> {
  try {
    const result=await request<Omit<InboxState,"state">>("?channel=notifications");
    return {...result,state:"ready"};
  } catch(error) {
    return emptyInbox((error as {status?:number}).status===401?"guest":"error");
  }
}

export function useInbox(): InboxState {
  const account = useAccount();
  const accountId = account?.id;
  const roomRows=useRoomRows(preview || !!accountId);
  const roomUnread=roomRows.reduce((sum,r)=>sum+(r.unread||0),0);
  const [data,setData]=useState<{owner:number; inbox:InboxState}|null>(null);
  useEffect(()=>{
    if(preview || accountId===undefined) return;
    let active=true, sequence=0;
    const read=async ()=>{
      if(document.hidden) return;
      sequence=sequence+1;
      const revision=sequence;
      const inbox=await readInbox();
      if(active && revision===sequence) setData({owner:accountId,inbox});
    };
    const changed=()=>{sequence=sequence+1;setData(null);};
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
  if(preview)return account?{...emptyInbox("ready"),unread:roomUnread,mailUnread:roomUnread}:emptyInbox(account===null?"guest":"loading");
  if(account===null)return emptyInbox("guest");
  if(data && accountId===data.owner)return {...data.inbox,unread:data.inbox.unread+roomUnread,mailUnread:data.inbox.mailUnread+roomUnread};
  return emptyInbox("loading");
}

function previewConversation(peer: string) {
  return previewRows().find(r=>r.kind==="dm" && r.refId===peer) || null;
}

function MailContent({state,initialThread,onClose,notices,initialRoom}:{initialRoom?:RoomRow|null;state:InboxState["state"];initialThread:number|null;onClose:()=>void;notices:NotifRow[]}) {
  const rooms=useRoomRows(state==="ready");
  const [room,setRoom]=useState<RoomRow|null>(initialRoom||null);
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
  const detailOpen=!!room || mode==="thread";
  useLayoutEffect(()=>{
    const announce=(open:boolean)=>window.dispatchEvent(new CustomEvent("zaylist:inbox-thread",{detail:open}));
    announce(detailOpen);
    return ()=>{announce(false);};
  },[detailOpen]);
  useEffect(()=>{
    if(preview || state!=="ready" || (mode!=="threads" && mode!=="thread")) return;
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
      inFlight=false;
      if(alive) setLoading(false);
    };
    void load(true);
    const timer=setInterval(load,4000);
    return ()=>{alive=false;clearInterval(timer);};
  },[mode,threadId,later,state]);
  const enter=useCallback((next:typeof mode,id:number|null=null)=>{
    setRoom(null);sequence.current++; sendKey.current=""; setError("");setBody("");setHandle("");
    setPage(null);setThreadId(id);setMode(next);
  },[]);
  async function send(e:FormEvent) {
    e.preventDefault();
    if(busy || !body.trim()) return;
    setBusy(true);setError("");
    const current=sequence.current;
    if(!sendKey.current) sendKey.current=crypto.randomUUID();
    try {
      const form=e.currentTarget;
      if(preview){
        const peer=previewDirect(handle,body);
        form.dispatchEvent(new Event("form-saved",{bubbles:true}));
        setRoom(previewConversation(peer));
        setMode("threads");
        setBody("");
        setHandle("");
      } else {
        const reply=await request<{threadId:number}>("/messages",{body,handle,threadId,requestId:sendKey.current});
        if(current===sequence.current){form.dispatchEvent(new Event("form-saved",{bubbles:true}));setBody("");sendKey.current="";setThreadId(reply.threadId);setMode("thread");setLater(n=>n+1);refresh();}
      }
    }catch(e){if(current===sequence.current)setError((e as Error).message);}
    setBusy(false);
  }
  async function older(){
    if(!page?.messages.length || busy) return;
    setBusy(true);const current=sequence.current;
    try{
      const result=await request<Page>(`/threads/${threadId}?before=${page.messages[0].id}`);
      if(current===sequence.current)setPage(prev=>prev?{...prev,older:result.older,messages:[...result.messages,...prev.messages]}:prev);
    }catch(e){setError((e as Error).message);}
    setBusy(false);
  }
  const composer=<form onSubmit={send}>
      {mode==="compose"&&<label>Member handle<input required autoComplete="off" placeholder="@handle" value={handle} onChange={e=>{sendKey.current="";setHandle(e.target.value);}}/></label>}
      <label>Message<textarea required maxLength={2000} rows={3} value={body} onChange={e=>{sendKey.current="";setBody(e.target.value);}}/></label>
      <button className="btn-word" disabled={busy || !body.trim()}>{busy?"Sending…":"Send message"}</button>
    </form>;
  if(room){
    const visible=rooms.find(r=>r.kind===room.kind && r.refId===room.refId);
    return <section className="inbox-content"><button className="btn-word" onClick={()=>enter("threads")}>Back to conversations</button>
      {visible?<><RoomChat kind={room.kind} refId={room.refId} title={visible.title}/>{room.kind==="match" && <DarkPhotoGallery peer={room.refId}/>}</>:<p>This conversation is unavailable.</p>}
      {["dm","match","mizzed"].includes(room.kind) && <button className="btn-word" onClick={async()=>{if(!window.confirm("Delete your copy of this conversation?"))return;
        try{if(preview)removePreviewCopy(room.kind,room.refId);else await request("/rooms/"+room.kind+"/"+encodeURIComponent(room.refId)+"/hide",{});enter("threads");window.dispatchEvent(new Event("room-changed"));}
        catch(e){setError((e as Error).message);}
      }}>Delete my copy</button>}{error && <p role="alert">{error}</p>}
    </section>;
  }
  return <section className="inbox-content" aria-label="Mail conversations">
    {preview && <p className="eyebrow">Device-only demo inbox</p>}
    <div className="inbox-actions">
      {mode!=="threads" && <button className="btn-word" onClick={()=>enter("threads")}>Back to conversations</button>}
      {mode==="threads" && <button className="btn-word" onClick={()=>enter("compose")}>New message</button>}
    </div>
    {mode==="threads" && <>{!loading&&!error&&!threads.length&&!rooms.length&&!notices.length && <p>No conversations yet.</p>}
      {rooms.map(r=><button type="button" className="notif-row" key={r.kind+":"+r.refId} onClick={()=>setRoom(r)}><strong>{r.title}</strong><span>{roomLabels[r.kind]}{r.unread?" · "+r.unread+" unread":""}</span></button>)}
      {notices.filter(n=>!["message","mizzed","room","feedback"].includes(n.target.kind)).slice(0,limit).map(n=><button type="button" className="notif-row" key={"system-"+n.id} onClick={()=>{onClose();n.onTap();}}><strong>{n.title}</strong><span>System · {n.sub}</span></button>)}
      {threads.slice(0,limit).map(t=><button className="notif-row" key={t.id} onClick={()=>enter("thread",t.id)}><strong>{t.name || t.handle}</strong><span>@{t.handle}</span></button>)}
      {threads.length>limit && <button className="btn-word" onClick={()=>setLimit(n=>n+10)}>More conversations</button>}</>}
    {mode==="thread" && page && <><h3>{page.thread.name} · @{page.thread.handle}</h3>
      {!!page.thread.profileAvailable && <button className="btn-word" onClick={()=>{onClose();openMember(page.thread.handle);}}>View profile</button>}
      {page.older && <button className="btn-word" disabled={busy} onClick={older}>Earlier messages</button>}
      <ol className="inbox-thread">{page.messages.map(m=><li key={m.id}><strong>{m.mine?"You":page.thread.name}</strong><DirectMessageBody body={m.body} onClose={onClose}/><time dateTime={m.sentAt}>{new Date(m.sentAt).toLocaleString()}</time>{!m.mine && <MessageReport kind="dm" refId={page.thread.id} message={m.id}/>}</li>)}</ol>
    </>}
    {mode==="thread" && page && <button className="btn-word" onClick={async()=>{if(!window.confirm("Delete your copy of this conversation?"))return;
      try{await request("/threads/"+threadId+"/hide",{});enter("threads");refresh();}catch(e){setError((e as Error).message);}
    }}>Delete my copy</button>}
    {loading && <p role="status">Loading…</p>}
    {mode==="compose" ? <FormCard title="New message" initiallyOpen onClose={()=>enter("threads")}>{composer}{error && <p role="alert">{error}</p>}</FormCard> : mode==="thread" && page && !!page.thread.canSend && composer}
    {error && <p role="alert">{error} <button className="btn-word" onClick={()=>{refresh();setLater(n=>n+1);}}>Refresh</button></p>}
  </section>;
}

export type DockChannel = "notifications" | "mail";

export function DockInbox({channel,onSelect,onClose,inbox,rows,threadId}:{
  channel:DockChannel;onSelect:(channel:DockChannel)=>void;onClose:()=>void;
  inbox:InboxState;rows:NotifRow[];threadId:number|null;
}) {
  const access=useWorkspace();
  const [office,setOffice]=useState("");
  const [announcement,setAnnouncement]=useState("");
  const desk=office==="Owner" ? access?.owner && office : access?.scopes.length && office;
  const select=(name:string)=>{
    setTicket(null);setAnnouncement("");
    if(name==="mail"||name==="notifications"){setOffice("");onSelect(name);}
    else setOffice(name);
  };
  const dialog=useRef<HTMLDialogElement>(null);
  const host=document.querySelector<HTMLElement>(".mdock-reveal");
  const [ticket,setTicket]=useState<string|number|null>(null);
  const rooms=useRoomRows(inbox.state==="ready"),[initialRoom,setInitialRoom]=useState<RoomRow|null>(null);
  const [limit,setLimit]=useState(10);
  const [readError,setReadError]=useState(false);
  const [attempt,setAttempt]=useState(0);
  const newest=channel==="mail" ? inbox.latestMail : Number(rows[0]?.id);
  const unread=channel==="mail" ? inbox.mailUnread : inbox.unread-inbox.mailUnread;
  useLayoutEffect(()=>{
    const node=dialog.current!;
    const previous=document.activeElement;
    if(!node || !host)return;
    const previousContent=host.querySelector<HTMLElement>(".drawer-scroll");
    previousContent?.setAttribute("inert","");
    node.show();
    node.querySelector<HTMLButtonElement>("button")?.focus({preventScroll:true});
    return ()=>{
      previousContent?.removeAttribute("inert");
      node.close();
      if(previous instanceof HTMLElement && previous.isConnected) previous.focus({preventScroll:true});
    };
  },[host]);
  useEffect(()=>{
    const key=(e:KeyboardEvent)=>{
      if(e.key==="Escape" && !document.querySelector("dialog:modal")){
        e.preventDefault();e.stopImmediatePropagation();onClose();
      }
    };
    window.addEventListener("keydown",key,true);
    return ()=>window.removeEventListener("keydown",key,true);
  },[onClose]);
  useEffect(()=>{
    setReadError(false);
    if(desk || preview || !unread || !newest || inbox.state!=="ready") return;
    let live=true;
    request("/seen",{channel,through:newest}).then(refresh).catch(()=>{if(live)setReadError(true);});
    return ()=>{live=false;};
  },[channel,newest,unread,inbox.state,attempt,desk]);
  if(!host)return null;
  return createPortal(<dialog ref={dialog} className="dock-inbox" aria-labelledby="dock-inbox-title"
    onCancel={event=>{event.preventDefault();onClose();}}
    onClick={event=>{if(event.target!==dialog.current)return;const box=dialog.current.getBoundingClientRect();
      if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)onClose();}}>
    <header className="dock-inbox-head"><h2 id="dock-inbox-title">{desk || (channel==="mail"?"Chats":"Notifications")}</h2>
      <button type="button" autoFocus className="btn-word" aria-label={"Close "+channel} onClick={onClose}>Close</button></header>
    <div className="hub-view-rail" role="group" aria-label="Inbox panels">
      <button type="button" className="chip" aria-pressed={!desk && channel==="notifications"} onClick={()=>select("notifications")}>Notifications</button>
      <button type="button" className="chip" aria-pressed={!desk && channel==="mail"} onClick={()=>select("mail")}>Chats</button>
      {!!access?.scopes.length && <button className="chip" aria-pressed={desk==="Admin"} onClick={()=>select("Admin")}>Admin</button>}
      {access?.owner && <button className="chip" aria-pressed={desk==="Owner"} onClick={()=>select("Owner")}>Owner</button>}
    </div>
    <div className="dock-inbox-scroll">
      {desk && access ? <Reviews key={desk} access={access} owner={desk==="Owner"}/> : announcement ? <article><button className="btn-word" onClick={()=>setAnnouncement("")}>Back to inbox</button><h3>Zaylist update</h3><p>{announcement}</p></article> : <>
      {ticket!==null && <><button className="btn-word" onClick={()=>setTicket(null)}>Back to inbox</button><IntakeHistory ticket={ticket}/></>}
      {readError && <p role="alert">Read status could not be saved. <button className="btn-word" onClick={()=>setAttempt(n=>n+1)}>Retry</button></p>}
      {ticket!==null ? null : inbox.state==="guest" ? <button className="btn-word" onClick={()=>{onClose();openAccount();}}>{preview?"Enter demo profile":"Sign in"} to open {channel}</button>
      : inbox.state==="loading" ? <p role="status">Loading {channel}…</p>
      : !preview && inbox.state==="error" ? <p role="alert">Inbox unavailable. <button className="btn-word" onClick={refresh}>Retry</button></p>
      : channel==="notifications" ? <>

        {rooms.filter(r=>r.unread && !rows.some(n=>n.target.kind==="room" && n.target.refId===r.kind+"/"+r.refId)).map(r=><button className="notif-row" key={r.kind+":"+r.refId} onClick={()=>{setInitialRoom(r);onSelect("mail");}}><strong>{r.title}</strong><span>{r.unread} new {r.unread===1?"message":"messages"} · {roomLabels[r.kind]}</span></button>)}
        {!rows.length && !rooms.some(r=>r.unread) && <p>No notifications yet.</p>}
        {rows.slice(0,limit).map(row=><button className="notif-row" key={row.id} onClick={()=>{if(row.target.kind==="announcement"){setAnnouncement(row.sub);return;}if(row.target.kind==="feedback"){setTicket(row.target.refId);return;}if(row.target.kind==="room"){const r=rooms.find(r=>r.kind+"/"+r.refId===row.target.refId);if(r){setInitialRoom(r);onSelect("mail");}return;}onClose();row.onTap();}}>
          <span className="notif-main"><strong className="notif-title">{row.title}</strong><span className="notif-sub">{row.sub}</span></span>
        </button>)}
        {rows.length>limit && <button className="btn-word" onClick={()=>setLimit(n=>n+10)}>More notifications</button>}
      </> : <MailContent initialRoom={initialRoom} notices={rows} state={inbox.state} initialThread={threadId} onClose={onClose} />}
      </>}
    </div>
  </dialog>,host);
}
