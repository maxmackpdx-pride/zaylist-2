import {IntakeForm} from "../community/MemberIntake";
import FormCard from "../components/dropins/FormCard";
import {request} from "../community/client";
import {useEffect,useState,type FormEvent} from "react";
import UserAvatar from "../components/UserAvatar";
import {closeMember,currentMember,memberPath,memberRequest,openMember} from "./memberNavigation";
import {openAccount,useAccount} from "./account";
import type {YouProfile} from "./youApi";
import "./you.css";
import "./member-card.css";
import {worldRequest} from "../worlds/worldService";

type Profile=YouProfile & {hostedEvents:{id:number;title:string;start:string;venue:string}[];self:boolean;published:boolean;isFollowing:boolean;counts:{followers:number;following:number}};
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
    catch(e){setStatus((e as Error).message);}setBusy(false);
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
function ActiveProfile({handle}:{handle:string}){
  const user=useAccount();
  return <ProfileBody key={handle+":"+user?.id} handle={handle} user={user}/>;
}
function ProfileBody({handle,user}:{handle:string;user:ReturnType<typeof useAccount>}){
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
    }catch(e){setError((e as Error).message);}setBusy(false);
  }
  function find(e:FormEvent){e.preventDefault();const value=search.trim().replace(/^@/,"");if(/^[a-z0-9_]{3,32}$/i.test(value))openMember(value);else setError("Enter a valid member handle.");}
  return <div className="you-page">
    {error&&<p role="status">{error} <button className="btn-word" onClick={()=>setRetry(n=>n+1)}>Refresh</button></p>}
    {!profile&&!error&&<p role="status">Loading profile…</p>}
    {profile&&<section className="member-card">
      <div className="member-banner">{profile.cover&&<img src={profile.cover} alt=""/>}</div>
      <div className="member-content">
        <UserAvatar className="member-portrait" photoUrl={profile.avatar} avatarChoice={profile.avatarChoice}
          avatarRing={profile.avatarRing} displayName={profile.displayName} size={130}/>
        <h2>{profile.displayName || profile.handle}</h2>
        <p className="member-handle">@{profile.handle}</p>
        {(profile.location||profile.pronouns)&&<p className="member-sub">{[profile.location,profile.pronouns].filter(Boolean).join(" · ")}</p>}
        {profile.bio&&<p className="member-bio">{profile.bio}</p>}
        <div className="member-counts">
          <span><b>{profile.counts.followers}</b> {profile.counts.followers===1?"follower":"followers"}</span>
          <span><b>{profile.counts.following}</b> following</span>
        </div>
        {profile.links.length>0&&<nav aria-label="Social links" className="member-socials">
          {profile.links.map((url,i)=>{
            const host=linkLabel(url);
            return host?<a key={i} href={url} target="_blank" rel="noopener noreferrer">{host}
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 13 13 3 M4 3h9v9"/>
              </svg></a>:null;
          })}
        </nav>}
        {!profile.published&&<p>Only you can see this profile.</p>}
        {!profile.self&&<div className="member-primary">
          {user?<MessageMember handle={profile.handle}/>:<button type="button" onClick={()=>openAccount()}>Message</button>}
          <button type="button" className="member-follow" disabled={busy} onClick={()=>action(false)}>{profile.isFollowing?"Unfollow":"Follow"}</button>
        </div>}
        {profile.published&&<div className="member-options">
          {user&&!profile.self&&<>
            <Vip handle={profile.handle} following={profile.isFollowing}/>
            <DarkShare handle={profile.handle}/>
          </>}
          {user&&<MessageMember profileLink={publicLink(profile.handle)} handle={profile.handle}/>}
          <button type="button" onClick={async()=>{
            const url=publicLink(profile.handle);
            setShareStatus("");
            try{
              if(navigator.share){await navigator.share({title:"@"+profile.handle,url});return;}
              await navigator.clipboard.writeText(url);setShareStatus("Profile link copied.");
            } catch(e){if((e as Error).name!=="AbortError")setShareStatus(url);}
          }}>Share off platform</button>
        </div>}
        {shareStatus&&<p role="status">{shareStatus}</p>}
        {!!profile.hostedEvents?.length&&<section className="member-events">
          <h3>Public events</h3>
          {profile.hostedEvents.map(event=><a key={event.id} href={import.meta.env.BASE_URL+"?event="+event.id}>
            <span><strong>{event.title}</strong><small>{[hostedDate(event.start),event.venue].filter(Boolean).join(" · ")}</small></span>
            <span aria-hidden="true">›</span>
          </a>)}
        </section>}
        {profile.self?<details className="member-private"><summary>People</summary>
          <div className="member-actions">{(["following","followers","blocked"] as Tab[]).map(t=><button key={t} className="btn-word" aria-pressed={tab===t} onClick={()=>setTab(tab===t?null:t)}>{title[t]}</button>)}</div>
          <form className="member-search" onSubmit={find}><label>Member handle<input required value={search} onChange={e=>setSearch(e.target.value)} placeholder="@handle"/></label><button className="btn-word">Open profile</button></form>
          {tab&&<People tab={tab}/>}
        </details>:user&&<details className="member-private"><summary>Report or block</summary>
          <div className="member-actions"><IntakeForm kind="Report account" subject={"@"+profile.handle}/>
            <button className="btn-word" disabled={busy} onClick={()=>setConfirm(!confirm)}>{confirm?"Cancel":"Block"}</button>
            {confirm&&<button className="btn-word" disabled={busy} onClick={()=>action(true)}>Confirm block</button>}
          </div>
        </details>}
      </div>
    </section>}
  </div>;
}

function hostedDate(value:string){
  const day=value?.slice(0,10);
  const date=new Date(day+"T12:00:00Z");
  return Number.isNaN(date.getTime())?day:date.toLocaleDateString("en-US",{
    month:"short",day:"numeric",year:"numeric",timeZone:"America/Los_Angeles",
  });
}

function publicLink(handle:string){
  return new URL(memberPath(handle),location.origin).href;
}
function linkLabel(value:string){
  try{
    const url=new URL(value);
    if(!["https:","http:"].includes(url.protocol))return null;
    return url.hostname.replace(/^www\./,"");
  }catch{return null;}
}

function Vip({handle,following}:{handle:string;following:boolean}){
  const [active,setActive]=useState<boolean|null>(null);
  const [busy,setBusy]=useState(false),[note,setNote]=useState("");
  useEffect(()=>{
    let mounted=true;
    worldRequest<{people:{handle:string;always:boolean}[]}>("afterz/people").then(({people})=>{
      if(mounted)setActive(people.find(p=>p.handle===handle)?.always??null);
    }).catch(e=>{if(mounted)setNote(e.message);});
    return ()=>{mounted=false;};
  },[following,handle]);
  return <FormCard title={active?"Remove from Afterz VIP":"Add to Afterz VIP"}>
    <p>{active?"Stop automatically inviting @"+handle+" to future Afterz?":
      "Always invite @"+handle+" when you host Afterz. Their RSVP can bypass a full house or waiting list."}</p>
    {active===null&&!note&&<p>{following?"Checking eligibility…":"Follow this member first."}</p>}
    {active!==null&&<button type="button" className="btn-word" disabled={busy} onClick={async()=>{
      setBusy(true);
      const saved=active?"Removed from Afterz VIP.":"Added to Afterz VIP.";
      try{
        await worldRequest("afterz/always",{handle,always:!active});
        setActive(!active);setNote(saved);
      } catch(e){setNote((e as Error).message);}setBusy(false);
    }}>{active?"Remove":"Always invite"}</button>}
    {note&&<p role="status">{note}</p>}
  </FormCard>;
}

function DarkShare({handle}:{handle:string}){
  const [busy,setBusy]=useState(false),[note,setNote]=useState("");
  return <FormCard title="Share my ZayDark profile">
    <p>Your persona can appear in @{handle}’s private ZayDark Deck tonight if you both meet the discovery settings. Your public username and private album stay hidden.</p>
    <button type="button" className="btn-word" disabled={busy} onClick={async()=>{
      setBusy(true);
      try{
        await worldRequest("zaydark/share-profile",{handle});
        setNote("Shared for this session if eligible.");
      }catch(e){setNote((e as Error).message);}setBusy(false);
    }}>Share for tonight</button>
    {note&&<p role="status">{note}</p>}
  </FormCard>;
}

function MessageMember({handle,profileLink}:{handle:string;profileLink?:string}){
  const [body,setBody]=useState(""),[recipient,setRecipient]=useState(""),[status,setStatus]=useState(""),[busy,setBusy]=useState(false);
  const [id,setId]=useState(()=>crypto.randomUUID());
  const message=profileLink?"@"+handle+" on Zaylist\n"+profileLink:body.trim();
  const to=profileLink?recipient.trim().replace(/^@/,""):handle;
  return <FormCard title={profileLink?"Send to a friend":"Message"}><form className="community-form" onSubmit={async e=>{
    e.preventDefault();if(busy || !message || !to)return;const form=e.currentTarget;setBusy(true);
    try{
      await request("/api/inbox/messages","POST",{handle:to,body:message,requestId:id});
      setBody("");setRecipient("");setId(crypto.randomUUID());setStatus("Sent to @"+to+".");
      form.dispatchEvent(new Event("form-saved",{bubbles:true}));window.dispatchEvent(new Event("inbox-changed"));
    }catch(e){setStatus((e as Error).message);}setBusy(false);
  }}>{profileLink?<><label>Friend’s username<input value={recipient} required maxLength={33} pattern="@?[a-zA-Z0-9_]{3,32}" placeholder="@handle"
    onChange={e=>{setRecipient(e.target.value);setId(crypto.randomUUID());setStatus("");}}/></label><p>{message}</p></>:
    <label>Message @{handle}<textarea required maxLength={2000} value={body} onChange={e=>{setBody(e.target.value);setId(crypto.randomUUID());setStatus("");}}/></label>}
    <button className="btn-word" disabled={busy||!message||!to}>Send</button>{status&&<p role="status">{status}</p>}</form></FormCard>;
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
    <div className="overlay-body">{import.meta.env.VITE_PREVIEW?<p className="you-page">Member profiles are available in the server-backed sandbox.</p>:<ActiveProfile handle={handle}/>}</div>
  </div>;
}
