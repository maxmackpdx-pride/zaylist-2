import {useRef,useState,type FormEvent} from "react";
import {AccessMessage} from "./Controls";
import {request,reasonText,useResource} from "./client";

type Post={id:number;name:string;mine:boolean;parent:number|null;title:string;body:string;createdAt:string;score:number;vote:number;replies:number};
type Board={posts:Post[];more:boolean;reports?:{id:number;reason:string;title:string;body:string}[]};
type Change=(path:string,method:string,body?:object)=>Promise<boolean>;

function Compose({parent,post,change,onDone}:{parent?:number;post?:Post;change:Change;onDone?:()=>void}) {
  const [title,setTitle]=useState(post?.title??""),[body,setBody]=useState(post?.body??""),[busy,setBusy]=useState(false);
  const key=useRef("");
  async function submit(e:FormEvent) {
    e.preventDefault();if(busy || (!title.trim() && !body.trim())) return;
    setBusy(true);key.current ||= crypto.randomUUID();
    const ok=post ? await change("/board/"+post.id+"/edit","PUT",{title,body})
      : await change("/board","POST",{title,body,parent,requestId:key.current});
    setBusy(false);
    if(ok){setTitle("");setBody("");key.current="";onDone?.();}
  }
  const reply=parent!=null || post?.parent!=null;
  return <form className="community-form" onSubmit={submit}>
    {!reply && <label>Post title<input value={title} maxLength={160} onChange={e=>{key.current="";setTitle(e.target.value);}}/></label>}
    <label>{reply?"Reply":"Post text"}<textarea value={body} maxLength={2000} onChange={e=>{key.current="";setBody(e.target.value);}}/></label>
    <button className="btn-word" disabled={busy || (!title.trim() && !body.trim())}>{post?"Save edit":reply?"Post reply":"Publish post"}</button>
  </form>;
}

function Item({row,path,canPost,manage,change,refresh}:{row:Post;path:string;canPost:boolean;manage:boolean;change:Change;refresh:()=>void}) {
  const [editing,setEditing]=useState(false),[report,setReport]=useState(false),[reason,setReason]=useState("");
  const [replies,setReplies]=useState(false),[remove,setRemove]=useState(false),[sent,setSent]=useState(false);
  return <article className="board-post">
    {row.title && <h4>{row.title}</h4>}<p className="board-post-body">{row.body}</p><p className="board-post-meta mono">{row.name}</p>
    <div className="community-actions">
      {canPost && <>{([1,-1] as const).map(value=><button className="btn-word" key={value} aria-pressed={row.vote===value}
        onClick={()=>change("/board/"+row.id+"/vote","PUT",{value:row.vote===value?0:value})}>{value===1?"Upvote":"Downvote"}</button>)}</>}
      <span aria-label="Vote score">{row.score}</span>
      {row.parent==null && <button className="btn-word" aria-expanded={replies} onClick={()=>setReplies(!replies)}>Replies ({row.replies})</button>}
      {!!row.mine && canPost && <button className="btn-word" onClick={()=>setEditing(!editing)}>Edit post</button>}
      {(manage || (row.mine && canPost)) && <button className="btn-word" onClick={()=>setRemove(!remove)}>Remove post</button>}
      {canPost && !row.mine && !sent && <button className="btn-word" onClick={()=>setReport(!report)}>Report post</button>}
    </div>
    {remove && <button className="btn-word" onClick={()=>change("/board/"+row.id,"DELETE")}>Confirm removal</button>}
    {report && !sent && <form className="community-form" onSubmit={async e=>{e.preventDefault();if(await change("/board/"+row.id+"/report","POST",{reason})) setSent(true);}}>
      <label>Reason for report<textarea required minLength={5} maxLength={500} value={reason} onChange={e=>setReason(e.target.value)}/></label>
      <button className="btn-word">Send report</button></form>}
    {sent && <p role="status">Report received.</p>}
    {editing && <Compose post={row} change={change} onDone={()=>setEditing(false)}/>}
    {replies && <ClubBoard path={path} parent={row.id} canPost={canPost} manage={manage} afterChange={refresh}/>}
  </article>;
}

export default function ClubBoard({path,parent,canPost,manage,afterChange}:{path:string;parent?:number;canPost:boolean;manage:boolean;afterChange?:()=>void}) {
  const [cursors,setCursors]=useState<number[]>([]),[error,setError]=useState("");
  const cursor=cursors[cursors.length-1];
  const params=new URLSearchParams();
  if(parent!=null) params.set("parent",String(parent));
  if(cursor) params.set("before",String(cursor));
  const {data,error:readError,refresh}=useResource<Board>(path+"/board?"+params,true);
  const change:Change=async (suffix,method,body)=>{
    setError("");
    try {
      await request(path+suffix,method,body);
      refresh();afterChange?.();return true;
    } catch(e){setError(reasonText(e));return false;}
  };
  if(readError || !data) return <AccessMessage error={readError} retry={refresh}/>;
  return <div className="community-room" aria-label={parent?"Club replies":"Club board posts"}>
    {canPost && <Compose parent={parent} change={change}/>}
    {data.posts.length===0 && <p>{parent?"No replies yet.":"No club posts yet."}</p>}
    {data.posts.map(row=><Item key={row.id} row={row} path={path} manage={manage} canPost={canPost} change={change} refresh={refresh}/>)}
    <div className="community-actions">
      {!!cursors.length && <button className="btn-word" onClick={()=>setCursors(s=>s.slice(0,-1))}>Newer</button>}
      {data.more && <button className="btn-word" onClick={()=>setCursors(s=>[...s,data.posts[data.posts.length-1].id])}>Older</button>}
    </div>
    {parent==null && !!data.reports?.length && <details><summary>Reported posts</summary>
      {data.reports.map(r=><article key={r.id}><p>{r.title} {r.body}</p><p>{r.reason}</p>
        <div className="community-actions"><button className="btn-word" onClick={()=>change("/board-reports/"+r.id,"PUT",{decision:"keep"})}>Keep post</button>
        <button className="btn-word" onClick={()=>change("/board-reports/"+r.id,"PUT",{decision:"remove"})}>Remove reported post</button></div>
      </article>)}</details>}
    {error && <p role="alert">{error}</p>}
  </div>;
}
