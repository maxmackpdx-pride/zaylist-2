import {useCallback,useEffect,useMemo,useState,type CSSProperties} from "react";
import {api,type EventRow,type BusinessRow} from "../api";
import {useStore,type Nav} from "../store";
import {useDropIns} from "../components/dropins/DropIns";
import {dayColorVar} from "../components/board/EventFlyerFront";
import {EventArtwork} from "../components/EventArtwork";
import {eventDate} from "../shared/pacific";
import {useEventClock} from "../shared/eventCountdown";
import EventSubmissions from "../events/EventSubmissions";
import {GigDetail,WallGigPost,samplePosts,type Gig} from "./Gigz";
import {GrowingGrid} from "./PlacezGrid";
import {useOpenEventCard} from "./Placez";
import "./flyer-board.css";
import "./placez-grid.css";

const TZ="America/Los_Angeles";
const dayFmt=new Intl.DateTimeFormat("en-CA",{timeZone:TZ,year:"numeric",month:"2-digit",day:"2-digit"});
const weekday=new Intl.DateTimeFormat("en-US",{timeZone:TZ,weekday:"short"});
const day=(at:number)=>Date.parse(dayFmt.format(at)+"T12:00:00Z")/86400000;
const filters=["All dates","Today","This weekend"] as const;
const tags=["Sex positive","Nudity OK","Free","Ticketed","Door fee","21+","All ages","Public","House party"];
function tagged(e:EventRow,tag:string){
  if(!tag)return true;
  return [e.admission?.replaceAll("_"," "),e.age_requirement==="21_PLUS"?"21+":e.age_requirement?.replaceAll("_"," "),
    e.is_public&&"PUBLIC",e.is_house_party&&"HOUSE PARTY",e.is_sex_positive&&"SEX POSITIVE",e.nudity_ok&&"NUDITY OK"].includes(tag.toUpperCase());
}
type Cell={type:"event";event:EventRow}|{type:"gig";gig:Gig}|{type:"submit"|"post"};
function mix(events:EventRow[],gigs:Gig[],canSubmit:boolean){
  const items:Cell[]=[],posts=gigs.filter(g=>!!g.title);
  let i=0;
  for(const [index,event] of events.entries()){
    items.push({type:"event",event});
    if(index%6===1 && i<posts.length)items.push({type:"gig",gig:posts[i++]});
  }
  for(const gig of posts.slice(i))items.push({type:"gig",gig});
  if(canSubmit)items.splice(Math.min(5,items.length),0,{type:"submit"});
  items.splice(Math.min(13,items.length),0,{type:"post"});
  return items;
}
/** Keep a short date-ordered window on the wall. Show each print once before its repeats. */
function arrangeFlyers(rows:EventRow[],today:number){
  const groups=new Map<number,EventRow[]>();
  for(const e of rows){
    const date=day(eventDate(e.date_start).getTime());
    const window=Math.max(0,Math.floor((date-today)/3));
    const group=groups.get(window);
    if(group)group.push(e);else groups.set(window,[e]);
  }
  return [...groups.values()].flatMap(group=>{
    const first:EventRow[]=[],repeat:EventRow[]=[],art=new Set<string>(),titles=new Set<string>();
    for(const e of group){
      const key=e.poster_image_url || "cover-"+weekday.format(eventDate(e.date_start));
      const title=e.title.trim().toLowerCase();
      if(art.has(key)||titles.has(title))repeat.push(e);
      else {art.add(key);titles.add(title);first.push(e);}
    }
    return [...first,...repeat];
  });
}
const posterTime=new Intl.DateTimeFormat("en-US",{timeZone:TZ,hour:"numeric",minute:"2-digit"});
const posterDay=new Intl.DateTimeFormat("en-US",{timeZone:TZ,weekday:"short",day:"numeric",month:"short"});
function WallFlyer({event,index,open}:{event:EventRow;index:number;open:(e:EventRow,origin:HTMLElement)=>void}){
  const start=eventDate(event.date_start),withArt=!!event.poster_image_url;
  const accent=dayColorVar(event.date_start.slice(0,10));
  const {hearts,toggleHeart}=useStore(),heart=hearts.has("event:"+event.id);
  return <article className={"cell wall-flyer"+(withArt?" has-art":" type-flyer")} style={{"--flyer-edge":accent} as CSSProperties}>
    <button className="wall-flyer-open" type="button" aria-label={"Open "+event.title} onClick={ev=>open(event,ev.currentTarget)}>
      <span className="wall-flyer-art">
        <EventArtwork event={event} small loading={index<6?"eager":"lazy"}/>
        {!withArt&&<span className="wall-type-title">{event.title}</span>}
      </span>
      <span className="wall-flyer-caption">
        {withArt&&!event.poster_carries_title&&<strong>{event.title}</strong>}
        <time dateTime={event.date_start}>{posterDay.format(start)}<span> · {posterTime.format(start)}</span></time>
        <span className="wall-flyer-venue">{event.venue_name}</span>
      </span>
    </button>
    <button type="button" className="wall-save" aria-label={(heart?"Remove interest in ":"Mark interest in ")+event.title} aria-pressed={heart} onClick={()=>toggleHeart("event",event.id)}><span aria-hidden="true">{heart?"♥":"♡"}</span></button>
  </article>;
}

export default function FlyerWall({nav,onPoster}:{nav:Nav;onPoster?:(row:EventRow,origin:HTMLElement|null)=>void}){
  const [events,setEvents]=useState<EventRow[]>([]),[places,setPlaces]=useState<BusinessRow[]>([]),[gigs,setGigs]=useState<Gig[]>([]);
  const [filter,setFilter]=useState<typeof filters[number]>("All dates"),[tag,setTag]=useState(""),[revision,reload]=useState(0),[loading,setLoading]=useState(true),[error,setError]=useState("");
  const {open,activeId}=useDropIns(),{toast}=useStore(),now=useEventClock(activeId==="flyer-wall"),localGigs=samplePosts.useValue();
  const refresh=useCallback(()=>reload(n=>n+1),[]);
  useEffect(()=>{
    let current=true;
    setLoading(true);
    Promise.allSettled([api.events(500),api.gigs(),api.businesses()]).then(([e,g,p])=>{
      if(!current)return;
      if(e.status==="fulfilled")setEvents(e.value);
      if(g.status==="fulfilled")setGigs(g.value);
      if(p.status==="fulfilled")setPlaces(p.value);
      setError(e.status==="rejected"||g.status==="rejected"?"Some listings couldn’t load.":"");setLoading(false);
    });
    return()=>{current=false;};
  },[revision]);
  useEffect(()=>{
    window.addEventListener("event-catalogue-changed",refresh);window.addEventListener("listing-changed",refresh);
    return()=>{window.removeEventListener("event-catalogue-changed",refresh);window.removeEventListener("listing-changed",refresh);};
  },[refresh]);
  const upcoming=useMemo(()=>events.filter(e=>eventDate(e.date_end||e.date_start).getTime()>now).sort((a,b)=>eventDate(a.date_start).getTime()-eventDate(b.date_start).getTime()),[events,now]);
  const eventCard=useOpenEventCard(nav,places,upcoming);
  const matchDates=(at:number)=>{
    if(filter==="All dates")return true;
    if(!Number.isFinite(at))return false;
    if(filter==="Today")return day(at)===day(now);
    const ahead=(6-["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(weekday.format(now))+7)%7;
    const sat=day(now)+(ahead===6?-1:ahead);return day(at)===sat||day(at)===sat+1;
  };
  const visible=upcoming.filter(e=>tagged(e,tag)&&matchDates(eventDate(e.date_start).getTime())).sort((a,b)=>{
    const startA=eventDate(a.date_start).getTime(),startB=eventDate(b.date_start).getTime();
    return day(startA)-day(startB) || Number(!!b.poster_image_url)-Number(!!a.poster_image_url) || startA-startB;
  });
  const jobs=tag?[]:[...localGigs,...gigs].filter(g=>matchDates(eventDate(g.gig_date).getTime()));
  function gigCell(g:Gig){
    return <button type="button" key={"g"+g.id} className="wall-gig-cell" aria-label={"Open gig: "+g.title}
      onClick={()=>open({id:"gig:"+g.id,remember:true,title:g.title,accent:"var(--w-gigz)",presentation:"grow",content:<GigDetail gig={g}/>})}>
      <span className="wall-gig-mark"><img src={import.meta.env.BASE_URL+"brand/family/gigz.svg"} alt="Gigz"/></span>
      <strong>{g.title}</strong><small>{g.pay||g.compensation||g.location}</small>
    </button>;
  }
  return <div className="fw fbx bulletin-board mixed-flyer-wall">
    <header className="wall-masthead"><div className="wall-edition">{!loading && !error && <span><strong>{visible.length}</strong> {visible.length===1?"event":"events"} · <strong>{jobs.length}</strong> {jobs.length===1?"gig":"gigs"}</span>}</div><details>
      <summary>Filters{filter!=="All dates"||tag?" •":""}</summary><div className="wall-filter-pop">
      <div className="world-action-rail" role="group" aria-label="Flyer dates">{filters.map(f=><button type="button" key={f} className="chip" aria-pressed={f===filter} onClick={()=>setFilter(f)}>{f}</button>)}</div>
      <label>Event type<select value={tag} onChange={e=>setTag(e.target.value)}><option value="">All types</option>{tags.map(t=><option key={t}>{t}</option>)}</select></label></div></details></header>
    {error&&<p role="alert">{error} <button onClick={refresh} className="btn-word">Retry</button></p>}
    {loading&&!events.length&&!gigs.length&&<p role="status">Loading the wall…</p>}
    {!loading&&!error&&!visible.length&&!jobs.length&&<p className="wz-empty">Nothing on the wall fits these filters yet. <button type="button" className="btn-word" onClick={()=>{setFilter("All dates");setTag("");}}>Show all dates and types</button></p>}
    <EventSubmissions nav={nav} board={post=><GrowingGrid key={filter+tag} label="Flyers" className="mixed-wall-grid" items={mix(arrangeFlyers(visible,day(now)),jobs,!!post)} render={(cell,i)=>{
      if(cell.type==="event")return <WallFlyer key={"e"+cell.event.id} event={cell.event} index={i} open={onPoster??eventCard}/>;
      if(cell.type==="gig")return gigCell(cell.gig);
      if(cell.type==="post")return <WallGigPost key="post-gig" onSaved={()=>{refresh();toast("Gig posted.");}}/>;
      return <button type="button" key="post-event" className="mixed-wall-post" aria-label="Post your event" onClick={()=>post?.()}><span className="wall-placard-plus" aria-hidden="true">+</span><strong>Post your event</strong></button>;
    }}/>}/>
    <button className="wall-mizzed-link btn-word" onClick={()=>nav.openHub("mizzed")}>Mizzed Connections ↗</button>
  </div>;
}
