import {useState} from "react";
import {request,reasonText,useResource} from "../community/client";
import {AccessMessage} from "../community/Controls";
import {IntakeDesk} from "../community/MemberIntake";
import {PlaceReviewDesk} from "../components/PlaceClaimActions";
import EventSubmissions from "../events/EventSubmissions";
import {MarketReports} from "../market/GlitzMarket";
import ReportQueue from "../community/ReportQueue";
import {AccountReviewDesk} from "../you/AccountReview";
import {PropertyManagerDesk} from "../worlds/HousingManagement";
import type {Nav} from "../store";
import AdminDesk from "./AdminDesk";

type Access={owner:boolean;hosting:boolean;scopes:string[]};
export const useWorkspace=()=>useResource<Access>("/api/workspace",true).data;
const root="/api/sandbox/admin/work";
const reviewNames={events:"Event submissions",places:"Place claims",reports:"Reports"};
function SectionPicker({names,value,select}:{names:string[];value:string;select:(value:string)=>void}){
  if(names.length<2)return null;
  return <select className="work-picker" aria-label="Section" value={value} onChange={e=>select(e.target.value)}>
    {names.map(name=><option key={name}>{name}</option>)}
  </select>;
}
export function Reviews({access,owner=false}:{access:Access;owner?:boolean}){
  const [tab,select]=useState("");
  if(!access || (owner && !access.owner))return null;
  const names:string[]=owner?["Contact & support","Escalations","Accounts","Property managers"]:
    [...access.scopes.map(s=>reviewNames[s]),...(access.owner?["Market","Moderation"]:[])];
  const value=names.includes(tab)?tab:names[0];
  return <section className="work-panel">
    <SectionPicker names={names} value={value} select={select}/>
    {value==="Contact & support" && <IntakeDesk/>}
    {value==="Escalations" && <ReportQueue escalations/>}
    {value==="Accounts" && <AccountReviewDesk/>}
    {value==="Property managers" && <PropertyManagerDesk/>}
    {value===reviewNames.events && <EventSubmissions reviewOnly/>}
    {value===reviewNames.places && <PlaceReviewDesk/>}
    {value===reviewNames.reports && <ReportQueue/>}
    {value==="Market" && <MarketReports/>}
    {value==="Moderation" && <AdminDesk moderation/>}
  </section>;
}
type Member={id:number;handle:string;name:string;role:string;scopes:string[];assignments:number};
function Directory({group,add}:{group:string;add:()=>void}){
  const [q,search]=useState(""),[offset,page]=useState(0);
  const [change,setChange]=useState<{member:Member;scope:string;grant:boolean}|null>(null);
  const [busy,setBusy]=useState(false),[note,setNote]=useState("");
  const {data,error,refresh}=useResource<{more:boolean;rows:Member[]}>(root+"/members?"+new URLSearchParams({q,group,offset:String(offset)}));
  async function apply(){
    if(!change||busy)return;
    setBusy(true);
    await request(root+"/access","POST",{...change,member:change.member.id})
      .then(()=>setNote("Access updated for @"+change.member.handle+"."))
      .catch(e=>setNote(reasonText(e)))
      .finally(()=>{setChange(null);setBusy(false);refresh();});
  }
  if(change)return <section className="community-form">
    <h3>{change.grant?"Grant":"Remove"} {change.scope} access for @{change.member.handle}?</h3>
    <p>Existing event assignments stay in place.</p>
    <button className="btn-word" disabled={busy} onClick={apply}>Confirm change</button>
    <button className="btn-word" disabled={busy} onClick={()=>setChange(null)}>Cancel</button>
  </section>;
  return <>
    {group!=="Members" && <button className="btn-word" onClick={add}>{group==="Team"?"Add reviewer":"Add promoter"}</button>}
    <label className="community-form">Find by name or handle<input type="search" value={q} onChange={e=>{page(0);search(e.target.value);}}/></label>
    {note && <p role="status">{note}</p>}
    {!data?<AccessMessage error={error} retry={refresh}/>:<>
      {!data.rows.length && <p>No matching members.</p>}
      {data.rows.map(m=><details key={m.id}><summary>{m.name} · @{m.handle}<small>{[m.role,...m.scopes].join(" · ")}</small></summary>
        <p>{m.assignments} event team assignments</p>
        {m.role!=="owner" && <div className="permission-list">
          {["promoter","events","places","reports"].filter(s=>s!=="promoter"||m.role!=="full").map(scope=>{
            const has=scope==="promoter"?m.role==="promoter":m.scopes.includes(scope);
            return <button key={scope} type="button" role="switch" aria-checked={has} onClick={()=>setChange({member:m,scope,grant:!has})}>
              {scope==="promoter"?"Promoter":reviewNames[scope]}
            </button>;
          })}
        </div>}
      </details>)}
      {offset>0 && <button className="btn-word" onClick={()=>page(offset-25)}>Previous</button>}
      {data.more && <button className="btn-word" onClick={()=>page(offset+25)}>Next</button>}
    </>}
  </>;
}
type Preview={id:string;audience:string;message:string;count:number};
function Broadcast(){
  const [audience,choose]=useState("Community"),[message,write]=useState("");
  const [preview,setPreview]=useState<Preview|null>(null),[busy,setBusy]=useState(false),[note,setNote]=useState("");
  async function submit(){
    if(busy)return;
    setBusy(true);setNote("");
    const action = preview
      ? request<{count:number}>(root+"/send","POST",{id:preview.id}).then(sent=>{
          setNote("Delivered to "+sent.count+" inboxes. Device delivery depends on push settings.");
          setPreview(null);write("");
        })
      : request<Preview>(root+"/preview","POST",{audience,message}).then(setPreview);
    await action.catch(e=>{
      setNote(reasonText(e));
      if([404,409].includes(e.status))setPreview(null);
    }).finally(()=>setBusy(false));
  }
  return <section className="community-form">
    <h3>Push & Inbox</h3>
    <p>Only members with event updates enabled receive this. Push requires a subscribed device.</p>
    {preview?<><h4>{preview.audience} · {preview.count} recipients</h4><p>{preview.message}</p>
      <button className="btn-word" disabled={busy||!preview.count} onClick={submit}>Confirm and send</button>
      <button className="btn-word" disabled={busy} onClick={()=>setPreview(null)}>Edit</button></>:
      <><label>Audience<select disabled={busy} value={audience} onChange={e=>choose(e.target.value)}>
        {["Community","Promoters","Review team"].map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Announcement<textarea disabled={busy} maxLength={500} value={message} onChange={e=>write(e.target.value)}/></label>
        <button disabled={busy||!message.trim()} className="btn-word" onClick={submit}>Preview recipients</button></>}
    {note && <p role="status">{note}</p>}
  </section>;
}
function Audit(){
  const {data,error,refresh}=useResource<{id:number;handle:string;action:string;created:number}[]>(root+"/history");
  return !data?<AccessMessage error={error} retry={refresh}/>:<>
    {!data.length && <p>No access, placement or broadcast changes yet.</p>}
    {data.map(x=><p key={x.id}>{x.action}<small>@{x.handle} · {new Date(x.created).toLocaleString()}</small></p>)}</>;
}
function Sponsors(){
  const {data,error,refresh}=useResource<{id:number;sponsor:string;placement:string;active:number}[]>(root+"/sponsors");
  const [busy,setBusy]=useState(false),[failure,setFailure]=useState("");
  async function save(body:object,form?:HTMLFormElement){
    if(busy)return;
    setBusy(true);setFailure("");
    await request(root+"/sponsors","POST",body)
      .then(()=>{form?.reset();refresh();})
      .catch(e=>setFailure(reasonText(e)))
      .finally(()=>setBusy(false));
  }
  return !data?<AccessMessage error={error} retry={refresh}/>:<>
    <form className="community-form" onSubmit={e=>{e.preventDefault();void save(Object.fromEntries(new FormData(e.currentTarget)),e.currentTarget);}}>
      <label>Sponsor<input name="sponsor" required maxLength={100}/></label>
      <label>Placement<input name="placement" required maxLength={100}/></label>
      <button disabled={busy} className="btn-word">Save draft</button>
    </form>
    {failure && <p role="alert">{failure}</p>}
    {data.map(x=><article key={x.id}><h4>{x.sponsor} · {x.placement}</h4>
      <button disabled={busy} className="btn-word" onClick={()=>save({id:x.id,active:!x.active})}>{x.active?"Pause":"Activate"} in sandbox</button></article>)}
  </>;
}
function Catalogue({nav}:{nav:Nav}){
  const [q,search]=useState(""),[kind,select]=useState("Eventz");
  const events=kind==="Eventz";
  const {data,error,refresh}=useResource<{id:number;title:string;venue_name?:string;location?:string;description?:string;date_start?:string}[]>(events?"/api/events?limit=200":"/api/gigs");
  const rows=data?.filter(x=>[x.title,x.venue_name,x.location].join(" ").toLowerCase().includes(q.toLowerCase()));
  return <>
    <SectionPicker names={["Eventz","Gigz"]} value={kind} select={select}/>
    <label className="community-form">Find a listing<input type="search" value={q} onChange={e=>search(e.target.value)}/></label>
    {!rows?<AccessMessage error={error} retry={refresh}/>:rows.length?rows.map(x=>
      <details key={x.id}><summary>{x.title}<small>{x.venue_name||x.location} {x.date_start?.slice(0,10)}</small></summary>
        <p>{x.description}</p><button className="btn-word" onClick={()=>events?nav.openEvent(x.id):nav.openGigz?.(x.id)}>Open {events?"event":"gig"}</button></details>):<p>No matching listings.</p>}
  </>;
}
export default function Workspace({access,nav}:{access:Access;nav:Nav}){
  const groups={Inbox:["Reviews","Owner inbox"],People:["Team","Promoters","Members"],Publishing:["Catalogue","Push & Inbox","Sponsors"],Insights:["Activity","Audit log"]};
  const [panel,select]=useState("Team");
  if(!access?.scopes.length)return null;
  if(!access.owner)return <Reviews access={access}/>;
  return <section className="work-panel">
    <select className="work-picker" aria-label="Admin tools" value={panel} onChange={e=>select(e.target.value)}>
      {Object.entries(groups).map(([group,names])=><optgroup label={group} key={group}>
        {names.map(name=><option key={name}>{name}</option>)}
      </optgroup>)}
    </select>
    {panel==="Reviews" && <Reviews access={access}/>}
    {panel==="Owner inbox" && <Reviews access={access} owner/>}
    {["Members","Team","Promoters"].includes(panel)&&<Directory key={panel} group={panel} add={()=>select("Members")}/>}
    {panel==="Catalogue" && <Catalogue nav={nav}/>}
    {panel==="Push & Inbox" && <Broadcast/>}
    {panel==="Activity" && <AdminDesk/>}
    {panel==="Audit log" && <Audit/>}
    {panel==="Sponsors" && <Sponsors/>}
  </section>;
}
