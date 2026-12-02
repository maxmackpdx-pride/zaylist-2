import {changePreviewMessage,setPreviewRoom} from "../inbox/previewRooms";
import { useRef,useState } from "react";
import type {MizzedPost} from "../api";
import {api} from "../api";
import {AccessMessage,ConversationView, type Thread} from "./Controls";
import {request,reasonText,staticPreview,useResource} from "./client";

export default function MizzedReplies({post,onCount}:{post:MizzedPost;onCount:(count:number)=>void}){
  const {data,error,refresh}=useResource<{canReply:boolean;threads:Thread[]}>(staticPreview?null:"/api/community/mizzed/"+post.id+"/threads",true);
  const [open,setOpen]=useState<number|null>(null),[draft,setDraft]=useState(""),[busy,setBusy]=useState(false),[failure,setFailure]=useState("");
  const key=useRef("");
  const thread=open??(data?.threads.length===1?data.threads[0].id:null);
  async function send(){
    if(busy || !draft.trim()) return;
    setBusy(true);setFailure("");key.current ||= crypto.randomUUID();
    try {
      const result=staticPreview ? await api.replyMizzed(post.id,draft.trim()) : await request<{replies:number;threadId:number}>("/api/sandbox/mizzed/"+post.id+"/reply","POST",{body:draft.trim(),requestId:key.current});
      if(staticPreview){setPreviewRoom("mizzed",post.id,post.title || post.spotted || "Mizzed reply",true);changePreviewMessage("mizzed",post.id,"send",draft.trim());}
      if(typeof result.replies==="number") onCount(result.replies);
      if(result.threadId) setOpen(result.threadId);
      setDraft("");key.current="";refresh();
    } catch(e){setFailure(reasonText(e));} finally {setBusy(false);}
  }
  if(staticPreview && post.author==="you")return <p>Private replies to your post appear here.</p>;
  if(staticPreview && post.expired) return <p>This post has expired.</p>;
  if(!staticPreview && (error || !data)) return <AccessMessage error={error} retry={refresh}/>;
  return <div className="community-room">
    {staticPreview && <p className="stub-note">Preview replies stay in this browser.</p>}
    {!staticPreview && data && data.threads.length>1 && <label>Private conversations<select value={thread??""} onChange={e=>setOpen(Number(e.target.value)||null)}>
      <option value="">Choose a conversation</option>{data.threads.map((t,i)=><option value={t.id} key={t.id}>{t.name || "Anonymous conversation "+(i+1)}</option>)}
    </select></label>}
    {!staticPreview && thread!=null ? <ConversationView key={thread} anonymous path={`/api/community/mizzed/threads/${thread}/messages`} onSent={()=>{refresh();api.mizzed().then(rows=>{const p=rows.find(x=>x.id===post.id);if(p) onCount(p.replies);}).catch(()=>{});}}/>
      : (staticPreview || data?.canReply) ? <form className="community-form" onSubmit={e=>{e.preventDefault(); void send();}}>
        <label>Your anonymous reply<textarea value={draft} onChange={e=>{setDraft(e.target.value);key.current="";}} maxLength={400} rows={3}/></label>
        <button className="btn-word" disabled={!draft.trim()||busy}>Reply</button>
      </form> : !data?.threads.length && <p>{post.sample?"Sample post. Private replies open on member posts.":post.expired?"This post has expired.":"No private conversations here yet."}</p>}
    {failure && <p role="alert">{failure}</p>}
  </div>;
}
