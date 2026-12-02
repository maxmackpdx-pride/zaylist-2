import {IntakeForm} from "../community/MemberIntake";
import FormCard from "../components/dropins/FormCard";
import {request} from "../community/client";
import {useEffect,useState,type FormEvent} from "react";
import UserAvatar from "../components/UserAvatar";
import {closeMember,currentMember,memberRequest,openMember} from "./memberNavigation";
import {openAccount,useAccount} from "./account";
import type {YouProfile} from "./youApi";
import "./you.css";

type Profile=YouProfile & {self:boolean;published:boolean;isFollowing:boolean;counts:{followers:number;following:number}};
type LinkRow={handle:string;displayName:string};
type Tab="following"|"followers"|"blocked";
const title:Record<Tab,string>={following:"Following",followers:"Followers",blocked:"Blocked members"};

export function MemberVisibility({handle,dirty}:{handle:string;dirty:boolean}) {
  const [published,setPublished]=useState<boolean|null>(null);
  const [status,setStatus]=useState("");
  const [busy,setBusy]=useState(false);
  const [retry,setRetry]=useState(0);
  useEffect(()=>{
    let active=true;
    memberRequest<{published:boolean}>("me/visibility").then(value=>{if(active){setPublished(value.published);setStatus("");}})
      .catch(e=>{if(active)setStatus(e.message);});
    return ()=>{active=false;};
  },[retry]);
  async function toggle(){
    if(busy||published===null)return;
    setBusy(true);
    try{const data=await memberRequest<{published:boolean}>("me/visibility",{published:!published});setPublished(data.published);setStatus("");}
    catch(e){setStatus((e as Error).message);}finally{setBusy(false);}
  }
  return <section className="you-card glass">
    <h2 className="you-group-title eyebrow">Public profile</h2>
    <p className="you-hint">Share your saved name, handle, photos, bio, pronouns, location and links with anyone who opens your profile.</p>
    <div className="member-actions"><button className="btn-word" disabled={busy||dirty||published===null} onClick={toggle}>{published?"Hide profile":"Publish profile"}</button>
    <button className="btn-word" disabled={!handle||dirty} onClick={()=>openMember(handle)}>View profile</button></div>
    {dirty&&<p className="you-hint">Save your changes to view or publish them.</p>}
    {status&&<p role="alert">{status} <button className="btn-word" onClick={()=>setRetry(n=>n+1)}>Retry</button></p>}
  </section>;
}

function People({tab}:{tab:Tab}){
  const [rows,setRows]=useState<LinkRow[]|null>(null),[error,setError]=useState(""),[retry,setRetry]=useState(0);
  useEffect(()=>{
    let active=true;setRows(null);setError("");
    memberRequest<LinkRow[]>("me/people/"+tab).then(r=>{if(active)setRows(r);}).catch(e=>{if(active)setError(e.message);});
    return ()=>{active=false;};
  },[tab,retry]);
  async function unblock(handle:string){
    try{await memberRequest(encodeURIComponent(handle)+"/block",{block:false});setRetry(n=>n+1);}
    catch(e){setError((e as Error).message);}
  }
  return <section className="you-card glass"><h2>{title[tab]}</h2>
    {error&&<p role="alert">{error} <button className="btn-word" onClick={()=>setRetry(n=>n+1)}>Retry</button></p>}
    {!rows&&!error&&<p role="status">Loading members…</p>}
    {rows?.length===0&&<p>No members here yet.</p>}
    {rows?.map(p=><div key={p.handle} className="you-row">{tab==="blocked"?<><span className="you-row-main">@{p.handle}</span>
      <button className="btn-word" onClick={()=>unblock(p.handle)}>Unblock</button></>:
      <button className="btn-word" onClick={()=>openMember(p.handle)}>{p.displayName} · @{p.handle}</button>}</div>)}
  </section>;
}
function ProfileBody({handle}:{handle:string}){
  const user=useAccount();
  const [profile,setProfile]=useState<Profile|null>(null),[error,setError]=useState("");
  const [retry,setRetry]=useState(0),[busy,setBusy]=useState(false),[confirm,setConfirm]=useState(false);
  const [tab,setTab]=useState<Tab|null>(null);
  const [search,setSearch]=useState("");
  const [shareStatus,setShareStatus]=useState("");
  useEffect(()=>{
    let active=true;setError("");setProfile(null);
    memberRequest<Profile>(encodeURIComponent(handle)).then(r=>{if(active)setProfile(r);}).catch(e=>{if(active)setError(e.message);});
    return ()=>{active=false;};
  },[handle,retry,user?.id]);
  async function action(block:boolean) {
    if(!user){openAccount();return;}
    if(!profile||busy)return;
    setBusy(true);setError("");
    try{
      if(block){await memberRequest(handle+"/block",{block:true});setConfirm(false);setProfile(null);setError("Member blocked.");}
      else setProfile(await memberRequest<Profile>(handle+"/follow",{follow:!profile.isFollowing}));
    }catch(e){setError((e as Error).message);}finally{setBusy(false);}
  }
  function find(e:FormEvent){e.preventDefault();const value=search.trim().replace(/^@/,"");if(/^[a-z0-9_]{3,32}$/i.test(value))openMember(value);else setError("Enter a valid member handle.");}
  return <div className="you-page">
    {error&&<p role="status">{error} <button className="btn-word" onClick={()=>setRetry(n=>n+1)}>Refresh</button></p>}
    {!profile&&!error&&<p role="status">Loading profile…</p>}
    {profile&&<><section className="you-card glass">
      {profile.cover&&<img className="member-cover" src={profile.cover} alt=""/>}
      <div className="member-heading"><UserAvatar photoUrl={profile.avatar} avatarChoice={profile.avatarChoice} avatarRing={profile.avatarRing} displayName={profile.displayName} size={68}/>
        <div><h2>{profile.displayName}</h2><p className="mono">@{profile.handle}</p></div></div>
      {profile.published&&<button className="btn-word" onClick={async()=>{
        try{await navigator.clipboard.writeText(location.href);setShareStatus("Profile link copied.");}
        catch{setShareStatus(location.href);}
      }}>Copy profile link</button>}
      {shareStatus&&<p role="status">{shareStatus}</p>}
      {profile.self&&!profile.published&&<p>Only you can see this profile.</p>}
      {(profile.location||profile.pronouns)&&<p>{[profile.pronouns,profile.location].filter(Boolean).join(" · ")}</p>}
      {profile.bio&&<p>{profile.bio}</p>}
      {profile.links.filter(url=>/^https?:\/\//i.test(url)).map((url,i)=><p key={i}><a href={url} target="_blank" rel="noopener noreferrer">{url}</a></p>)}
      <p>{profile.counts.followers} {profile.counts.followers===1?"follower":"followers"} · {profile.counts.following} following</p>
      {!profile.self&&<div className="member-actions"><button className="btn-word" disabled={busy} onClick={()=>action(false)}>{profile.isFollowing?"Unfollow":"Follow"}</button>
        {user&&<><MessageMember handle={profile.handle}/><IntakeForm kind="Report account" subject={"@"+profile.handle}/></>}
        {user&&<button className="btn-word" disabled={busy} onClick={()=>setConfirm(!confirm)}>{confirm?"Cancel":"Block"}</button>}
        {confirm&&<button className="btn-word" disabled={busy} onClick={()=>action(true)}>Confirm block</button>}</div>}
    </section>
    {profile.self&&<><section className="you-card glass"><h2>People</h2>
      <div className="member-actions">{(["following","followers","blocked"] as Tab[]).map(t=><button key={t} className="btn-word" aria-pressed={tab===t} onClick={()=>setTab(tab===t?null:t)}>{title[t]}</button>)}</div>
      <form className="member-search" onSubmit={find}><label>Member handle<input required value={search} onChange={e=>setSearch(e.target.value)} placeholder="@handle"/></label><button className="btn-word">Open profile</button></form>
      </section>{tab&&<People tab={tab}/>}</>}
    </>}
  </div>;
}

function MessageMember({handle}:{handle:string}){
  const [body,setBody]=useState(""),[status,setStatus]=useState(""),[busy,setBusy]=useState(false);
  const [id,setId]=useState(()=>crypto.randomUUID());
  return <FormCard title="Message"><form className="community-form" onSubmit={async e=>{
    e.preventDefault();if(busy || !body.trim())return;const form=e.currentTarget;setBusy(true);
    try{await request("/api/inbox/messages","POST",{handle,body,requestId:id});setBody("");setId(crypto.randomUUID());setStatus("Message sent.");form.dispatchEvent(new Event("form-saved",{bubbles:true}));window.dispatchEvent(new Event("inbox-changed"));}
    catch(e){setStatus((e as Error).message);}finally{setBusy(false);}
  }}><label>Message @{handle}<textarea required maxLength={2000} value={body} onChange={e=>{setBody(e.target.value);setId(crypto.randomUUID());}}/></label>
    <button className="btn-word" disabled={busy||!body.trim()}>Send</button>{status&&<p role="status">{status}</p>}</form></FormCard>;
}

export default function MemberProfileOverlay(){
  const [handle,setHandle]=useState(currentMember);
  useEffect(()=>{
    const sync=()=>setHandle(currentMember());
    window.addEventListener("popstate",sync);window.addEventListener("member-navigation",sync);
    return ()=>{window.removeEventListener("popstate",sync);window.removeEventListener("member-navigation",sync);};
  },[]);
  useEffect(()=>{
    if(!handle)return;
    const escape=(e:KeyboardEvent)=>{
      if(e.key==="Escape" && !document.querySelector("dialog:modal")){e.preventDefault();e.stopPropagation();closeMember();}
    };
    document.addEventListener("keydown",escape,true);
    return ()=>document.removeEventListener("keydown",escape,true);
  },[handle]);
  if(!handle)return null;
  return <div className="overlay member-overlay" role="dialog" aria-label="Member profile" aria-modal="true">
    <header className="overlay-header"><span className="overlay-title display">Member profile</span>
      <button type="button" className="overlay-close" aria-label="Close member profile" onClick={closeMember}>✕</button></header>
    <div className="overlay-body">{import.meta.env.VITE_PREVIEW?<p className="you-page">Member profiles are available in the server-backed sandbox.</p>:<ProfileBody key={handle} handle={handle}/>}</div>
  </div>;
}
