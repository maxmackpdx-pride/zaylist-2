import {useAccount,openAccount} from "../you/account";
import FormCard from "../components/dropins/FormCard";
import {MemberDoor} from "./MemberDoor";
import {useCallback,useEffect,useState} from "react";
import {api} from "../api";
import {useDropIns} from "../components/dropins/DropIns";
import DrawerCollection from "../components/DrawerCollection";
import {useStore,type Nav} from "../store";
import {WorldCard,worldInk} from "./WorldCard";
import {ListingComposer,GigActions} from "./ListingActions";
import {preview} from "./worldService";
import {demoState} from "./preview/demoState";

export type Gig={id:number;type:string;title:string;description:string;location:string;compensation:string;pay?:string;gig_date:string;gig_time?:string;mine?:boolean};
export const samplePosts=demoState<Gig[]>("gigz.posts",[]);
const responses=demoState<Record<number,string>>("gigz.responses",{});
const gigInk="var(--w-gigz)";
const typeLabel=(gig:Gig)=>gig.type==="LOOKING_FOR_WORK"?"Looking for work":"Posting a gig";
function PreviewPost({onSave}:{onSave:()=>void}){
  return <form className="world-form-stack" onSubmit={e=>{
    e.preventDefault();const d=new FormData(e.currentTarget);
    const record={id:-Date.now(),type:String(d.get("type")),title:String(d.get("role")).trim(),description:String(d.get("description")).trim(),compensation:String(d.get("pay")).trim(),location:String(d.get("area")).trim(),gig_date:String(d.get("shift")),mine:true};
    if(!record.title||!record.description)return;
    samplePosts.update(old=>[record,...old]);onSave();
  }}>
    <label>Post type<select name="type" className="wz-input"><option value="POSTING_GIG">Posting a gig</option><option value="LOOKING_FOR_WORK">Looking for work</option></select></label>
    <label>Role<input name="role" required maxLength={120} className="wz-input"/></label>
    <label>Shift or availability<input name="shift" required maxLength={80} className="wz-input"/></label>
    <label>Rate or pay terms<input name="pay" required maxLength={80} className="wz-input"/></label>
    <label>Neighborhood<input name="area" required maxLength={80} className="wz-input"/></label>
    <label>Description<textarea name="description" required maxLength={4000} className="wz-input"/></label>
    <label className="world-check"><input required type="checkbox"/> Work and gigs only. PG-13. No personals.</label>
    <p className="wz-row-sub">This post stays in this demo session.</p><button className="btn-word">Publish gig</button>
  </form>;
}
export function GigDetail({gig}:{gig:Gig}){
  const {open,close}=useDropIns(), notes=responses.useValue();
  const sent=notes[gig.id];
  const respond=()=>{
    const id="gig:respond:"+gig.id;
    open({id,title:"Respond to "+gig.title,accent:gigInk,presentation:"form",content:<form className="world-form-stack" onSubmit={e=>{
      e.preventDefault();const note=String(new FormData(e.currentTarget).get("note")||"").trim();if(!note)return;
      responses.update(old=>({...old,[gig.id]:note}));close(id);
    }}><label>Note to the poster<textarea name="note" required maxLength={1000} className="wz-input"/></label>
      <p className="wz-row-sub">Demo response. No message is sent to the original poster.</p><button className="btn-word">Send response</button></form>});
  };
  return <article className="wz world-form-stack" style={worldInk(gigInk)}>
    <p className="eyebrow">{typeLabel(gig)}</p><dl className="hz-lines">
      {Object.entries({Rate:gig.pay||gig.compensation,Shift:[gig.gig_date,gig.gig_time].filter(Boolean).join(" "),Area:gig.location}).filter(([,v])=>v).map(([k,v])=><div className="hz-line" key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    <p style={{whiteSpace:"pre-line"}}>{gig.description}</p>
    {preview ? gig.mine ? <button className="btn-word" onClick={()=>{samplePosts.update(rows=>rows.filter(g=>g.id!==gig.id));close("gig:"+gig.id);}}>Close posting</button>
      :sent?<><p role="status">Your demo response is pending.</p><button className="btn-word" onClick={()=>responses.update(({[gig.id]:_,...rest})=>rest)}>Withdraw response</button></>:<MemberDoor label="Sign in to respond"><button className="btn-word" onClick={respond}>Respond to this post</button></MemberDoor> : <GigActions id={gig.id}/>}
  </article>;
}
export function WallGigPost({onSaved}:{onSaved:()=>void}){
  const account=useAccount(),[writing,setWriting]=useState(false);
  const cell=(begin:()=>void)=><button type="button" className="mixed-wall-post is-gig" aria-label="Post a gig" onClick={begin}><span className="wall-placard-plus" aria-hidden="true">+</span><strong>Post a gig</strong></button>;
  if(!preview)return <ListingComposer kind="gig" onSaved={onSaved} trigger={cell}/>;
  return <>{cell(()=>account?setWriting(true):openAccount())}
    {account&&writing&&<FormCard title="Post a gig" initiallyOpen onClose={()=>setWriting(false)}><PreviewPost onSave={()=>{setWriting(false);onSaved();}}/></FormCard>}</>;
}
export default function Gigz({active,pendingGigId,clearPendingGig}:{nav:Nav;active:boolean;pendingGigId?:number|null;clearPendingGig?:()=>void}){
  const [rows,setRows]=useState<Gig[]|null>(null),[error,setError]=useState(false),[attempt,retry]=useState(0),[tab,setTab]=useState("");
  const mine=samplePosts.useValue(),{open,close}=useDropIns(),{toast}=useStore();
  useEffect(()=>{if(!active)return;let alive=true;
    const load=()=>{setError(false);api.gigs().then(r=>{if(alive)setRows(r);}).catch(()=>{if(alive)setError(true);});};
    load();window.addEventListener("listing-changed",load);return()=>{alive=false;window.removeEventListener("listing-changed",load);};
  },[active,attempt]);
  const show=useCallback((gig:Gig)=>open({id:"gig:"+gig.id,remember:true,title:gig.title,accent:gigInk,content:<GigDetail gig={gig}/>}),[open]);
  useEffect(()=>{if(!active||pendingGigId==null||!rows)return;
    const gig=[...mine,...rows].find(g=>g.id===pendingGigId);
    if(gig)show(gig);else toast("This gig is unavailable.");clearPendingGig?.();
  },[active,pendingGigId,rows,mine,clearPendingGig,show,toast]);
  const list=[...mine,...(rows||[])].filter(g=>!tab||g.type===tab);
  return <section className="wz gz" style={worldInk(gigInk)}>
    <header className="gigz-heading">
      <h2>Work board</h2>
      {preview ? <MemberDoor label="Sign in to post work">
        <button className="btn-word" onClick={()=>open({id:"gig:post",title:"Post to Gigz",accent:gigInk,presentation:"form",content:<PreviewPost onSave={()=>{setTab("");close("gig:post");}}/>})}>Post to Gigz</button>
      </MemberDoor> : <ListingComposer kind="gig" onSaved={()=>retry(n=>n+1)}/>}
    </header>
    <div className="room-switch" role="group" aria-label="Gigz board">
      {([["","All work"],["POSTING_GIG","Posting gigs"],["LOOKING_FOR_WORK","Looking for work"]] as const).map(([v,label])=>
        <button key={v} type="button" aria-pressed={tab===v} onClick={()=>setTab(v)}>{label}</button>)}
    </div>
    {error && <p role="alert">Gigz is unavailable. <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry</button></p>}
    {!rows&&!error && <p role="status">Loading work…</p>}
    {rows&&!list.length && <p>No posts on this side of the board yet.</p>}
    <DrawerCollection title="Work listings" showHeading={false} layout="list" rows={list} render={g=>
      <WorldCard key={g.id} kind={typeLabel(g)} title={g.title}
        meta={[g.pay||g.compensation,g.gig_date,g.location].filter(Boolean).join(" · ")} onOpen={()=>show(g)}/>}/>
  </section>;
}
