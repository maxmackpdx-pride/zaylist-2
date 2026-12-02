import FormCard from "../components/dropins/FormCard";
import { useRef, useState, type FormEvent } from "react";
import { openAccount } from "../you/account";
import { request, reasonText, staticPreview, useResource } from "./client";
import "./community.css";

export function AccessMessage({error,retry}:{error?:Error & {status?:number}; retry?:()=>void}) {
  if(staticPreview) return <p className="stub-note">This shared feature requires the server-backed sandbox.</p>;
  if(error?.status===401) return <button className="btn-word" onClick={openAccount}>Sign in to participate</button>;
  if(error) return <div role="alert"><p>{error.message}</p>{retry && <button className="btn-word" onClick={retry}>Try again</button>}</div>;
  return <p role="status">Loading…</p>;
}

export function ReportButton({kind,id}:{kind:"reply"|"mizzed"|"waypoint"|"board";id:number}) {
  const [open,setOpen]=useState(false),[reason,setReason]=useState("Privacy"),[done,setDone]=useState(false),[busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  if(staticPreview || !Number.isSafeInteger(id)) return null;
  if(done) return <p className="community-status" role="status">Report received.</p>;
  async function submit(e:FormEvent) {
    e.preventDefault(); if(busy) return;
    setBusy(true);setError("");
    try { await request("/api/community/reports","POST",{kind,id,reason}); setDone(true); }
    catch(e) {if((e as any).status===401) openAccount(); setError(reasonText(e));}
    finally {setBusy(false);}
  }
  return open ? <FormCard title="Report" initiallyOpen onClose={()=>setOpen(false)}><form className="community-form" onSubmit={submit}>
    <label>Report reason<select value={reason} onChange={e=>setReason(e.target.value)}>{["Privacy","Harassment","Unsafe information","Spam","Other"].map(r=><option key={r}>{r}</option>)}</select></label>
    <div className="community-actions"><button className="btn-word" disabled={busy}>Send report</button></div>
    {error && <p role="alert">{error}</p>}
  </form></FormCard> : <button type="button" className="community-minor" onClick={()=>setOpen(true)}>Report {kind==="mizzed"?"post":kind==="waypoint"?"tip":"reply"}</button>;
}

type Msg = {id:number;body:string;sentAt:string;mine:number;name?:string};
export type Thread = {id:number;name:string|null;consented:boolean};
type Conversation = {messages:Msg[];older:boolean;thread?:Thread};
export function ConversationView({path,anonymous=false,onSent}:{path:string;anonymous?:boolean;onSent?:()=>void}) {
  const {data,error,refresh}=useResource<Conversation>(path,true);
  const [older,setOlder]=useState<Msg[]>([]),[more,setMore]=useState<boolean|null>(null);
  const [draft,setDraft]=useState(""),[busy,setBusy]=useState(false),[failure,setFailure]=useState("");
  const key=useRef("");
  async function submit(e:FormEvent) {
    e.preventDefault(); if(!draft.trim() || busy) return;
    setBusy(true);setFailure("");key.current ||= crypto.randomUUID();
    try {await request(path,"POST",{body:draft.trim(),requestId:key.current});setDraft("");key.current="";refresh();onSent?.();}
    catch(e) {setFailure(reasonText(e));} finally {setBusy(false);}
  }
  if(error || !data) return <AccessMessage error={error} retry={refresh}/>;
  const first=older[0] || data.messages[0], thread=data.thread;
  const merged=Array.from(new Map([...older,...data.messages].map(m=>[m.id,m])).values()).sort((a,b)=>a.id-b.id);
  async function earlier() {
    setBusy(true);setFailure("");
    try { const next=await request<Conversation>(path+"?before="+first.id);setOlder(old=>[...next.messages,...old]);setMore(next.older); }
    catch(e){setFailure(reasonText(e));} finally {setBusy(false);}
  }
  async function reveal() {
    if(!thread) return;
    setBusy(true);setFailure("");
    try {await request(`/api/community/mizzed/threads/${thread.id}/reveal`,"POST",{reveal:!thread.consented}); refresh();}
    catch(e){setFailure(reasonText(e));} finally {setBusy(false);}
  }
  return <section className="community-room" aria-label={anonymous?"Private Mizzed conversation":"Group conversation"}>
    {thread && <div><p>{thread.name ? "Chatting with "+thread.name : "Names stay private until both people share."}</p>
      <button className="btn-word" disabled={busy} onClick={reveal}>{thread.consented?"Stop sharing my name":"Share my name"}</button></div>}
    {(more??data.older) && <button className="btn-word" disabled={busy} onClick={earlier}>Earlier messages</button>}
    {merged.length ? <ol className="community-messages">{merged.map(m=><li key={m.id}>
      <small>{m.mine?"You":anonymous ? thread?.name || "Anonymous" : m.name || "Member"}</small>
      <p>{m.body}</p>{anonymous && !m.mine && <ReportButton kind="reply" id={m.id}/>}
    </li>)}</ol> : <p>No messages yet.</p>}
    <form onSubmit={submit} className="community-form"><label>{anonymous?"Private reply":"Message"}<textarea maxLength={anonymous?400:500} value={draft} onChange={e=>{setDraft(e.target.value);key.current="";}} rows={2}/></label>
      <button className="btn-word" disabled={busy || !draft.trim()}>Send</button></form>
    {failure && <p role="alert">{failure}</p>}
  </section>;
}
