import FormCard from "../components/dropins/FormCard";
import {useEffect,useState,type FormEvent} from "react";
import {accountRequest,openAccount,useAccount} from "../you/account";

type ManagerState={manager:{company:string;membership:string}|null;application:{status:string;company:string;reviewNote:string}|null};
export type RosterEntry={id?:number;name:string;role:string;kind:string;species?:string};

export function PropertyManagerEntry({onPublish}:{onPublish:()=>void}){
  const user=useAccount(),[expanded,setExpanded]=useState(false),[info,setInfo]=useState<ManagerState|null>(null);
  const [error,setError]=useState(""),[busy,setBusy]=useState(false),[version,refresh]=useState(0);
  useEffect(()=>{
    setInfo(null);setError("");let alive=true;
    if(user && expanded)accountRequest<ManagerState>("/api/housing-manager/me").then(v=>{if(alive)setInfo(v);}).catch(e=>{if(alive)setError(e.message);});
    return ()=>{alive=false;};
  },[user?.id,expanded,version]);
  async function apply(e:FormEvent<HTMLFormElement>){
    e.preventDefault();if(busy)return;
    setBusy(true);setError("");
    try{await accountRequest("/api/housing-manager/apply",Object.fromEntries(new FormData(e.currentTarget)));refresh(n=>n+1);}
    catch(e){setError((e as Error).message);}finally{setBusy(false);}
  }
  return <details onToggle={e=>setExpanded(e.currentTarget.open)}><summary className="btn-word">Managed properties</summary>
    {!user && <button className="btn-word" onClick={openAccount}>Sign in to apply</button>}
    {expanded && user && !info && !error && <p role="status">Loading…</p>}
    {error && <p role="alert">{error} <button className="btn-word" onClick={()=>refresh(n=>n+1)}>Retry</button></p>}
    {info?.manager && <><p>{info.manager.company} · Approved in this sandbox</p>
      {info.manager.membership==="lapsed"?<p>Publishing is paused.</p>:<button className="btn-word" onClick={onPublish}>Post managed property</button>}</>}
    {info && !info.manager && <>
      {info.application && <p role="status">{info.application.company} · {info.application.status}{info.application.reviewNote && " · "+info.application.reviewNote}</p>}
      {info.application?.status!=="pending" && <FormCard title="Property manager application"><form onSubmit={apply}>
        <p>Apply to post whole units. The sandbox owner reviews the rental business details.</p>
        <label className="mz-field-like">Company<input className="wz-input" required maxLength={160} name="company"/></label>
        <label className="mz-field-like">Rental website<input className="wz-input" required type="url" maxLength={300} name="site"/></label>
        <label className="mz-field-like">Public business or domain reference (optional)<input className="wz-input" maxLength={500} name="proof"/></label>
        <label className="mz-field-like">Business license number (optional)<input className="wz-input" maxLength={200} name="license"/></label>
        <label className="mz-field-like">Note for reviewer (optional)<textarea className="wz-input" maxLength={1000} name="note"/></label>
        <button className="btn-word" disabled={busy}>Submit for review</button>
      </form></FormCard>}</>}
  </details>;
}

type Review={applications:{id:number;handle:string;company:string;site:string;proof:string;license:string;note:string}[];managers:{account:number;handle:string;company:string;membership:string}[]};
export function PropertyManagerDesk(){
  const user=useAccount(),[expanded,setExpanded]=useState(false),[data,setData]=useState<Review|null>(null);
  const [version,refresh]=useState(0),[error,setError]=useState(""),[busy,setBusy]=useState(false);
  useEffect(()=>{
    let alive=true;if(expanded && user?.role==="owner")accountRequest<Review>("/api/housing-manager/review").then(r=>{if(alive){setData(r);setError("");}}).catch(e=>{if(alive)setError(e.message);});
    return ()=>{alive=false;};
  },[expanded,version,user?.id,user?.role]);
  if(user?.role!=="owner" || import.meta.env.VITE_PREVIEW)return null;
  async function change(path:string,body:object){
    setBusy(true);setError("");try{await accountRequest("/api/housing-manager/"+path,body);refresh(n=>n+1);}catch(e){setError((e as Error).message);}finally{setBusy(false);}
  }
  return <details onToggle={e=>setExpanded(e.currentTarget.open)}><summary className="btn-word">Property-manager review</summary>
    {error && <p role="alert">{error} <button className="btn-word" onClick={()=>refresh(n=>n+1)}>Retry</button></p>}
    {expanded && !data && !error && <p role="status">Loading…</p>}
    {data && !data.applications.length && <p>No pending applications.</p>}
    {data?.applications.map(a=><form className="rz-card glass" key={a.id} onSubmit={e=>{
      e.preventDefault();const body=new FormData(e.currentTarget);const action=(e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement;
      void change("review/"+a.id,{status:action.value,reviewed:body.has("reviewed"),note:body.get("note")});
    }}>
      <h3>{a.company}</h3><p>@{a.handle} · <a href={a.site} target="_blank" rel="noopener noreferrer">{a.site}</a></p>
      {[a.proof,a.license,a.note].filter(Boolean).map((t,i)=><p key={i}>{t}</p>)}
      <label><input type="checkbox" name="reviewed"/> I reviewed the business details.</label>
      <label className="mz-field-like">Note to applicant (optional)<input className="wz-input" name="note" maxLength={500}/></label>
      <div className="wz-btn-row"><button className="btn-word" value="approved" disabled={busy}>Approve in sandbox</button>
        <button className="btn-word" value="declined" disabled={busy}>Decline</button></div>
    </form>)}
    {data?.managers.map(m=><div key={m.account}><p>{m.company} · @{m.handle} · {m.membership}</p><div className="wz-btn-row">
      <button className="btn-word" disabled={busy} onClick={()=>change("membership/"+m.account,{status:m.membership==="lapsed"?"active":"lapsed"})}>{m.membership==="lapsed"?"Resume publishing":"Pause publishing"}</button>
      <button className="btn-word" disabled={busy} onClick={()=>{if(confirm("Revoke sandbox approval and archive this manager’s sandbox listings?"))void change("membership/"+m.account,{status:"revoked"});}}>Revoke approval</button>
    </div></div>)}
  </details>;
}

export function HouseholdRoster({members,lead,canReview,busy,send}:{members:RosterEntry[];lead:boolean;canReview:boolean;busy:boolean;send:(body:object)=>Promise<boolean|undefined>}){
  return <><ul>{members.map((m,i)=><li key={m.kind+":"+String(m.id??i)}>
    {m.name} · {m.kind==="PET"?(m.species||"Pet"):m.kind==="OFFPLATFORM"?"Housemate":m.role==="LEAD"?"Lead":m.role==="COLEAD"?"Co-lead":"Member"}
    {canReview && m.id!=null && (m.kind!=="MEMBER" || lead) && <div className="wz-btn-row">
      {m.kind==="MEMBER" && <button className="btn-word" disabled={busy} onClick={()=>send({id:m.id,action:m.role==="COLEAD"?"demote":"promote"})}>{m.role==="COLEAD"?"Make member":"Make co-lead"}</button>}
      <button className="btn-word" disabled={busy} onClick={()=>{if(confirm("Remove "+m.name+" from this household?"))void send({id:m.id,kind:m.kind,action:"remove"});}}>Remove {m.name}</button></div>}
    </li>)}</ul>
    {canReview && <FormCard title="Add household entry"><form onSubmit={async e=>{e.preventDefault();const f=e.currentTarget;
      if(await send({...Object.fromEntries(new FormData(f)),action:"add"}))f.reset();}}>
      <label className="mz-field-like">Household entry<select className="wz-input" name="kind" aria-label="Household entry"><option value="OFFPLATFORM">Off-platform housemate</option><option value="PET">Pet</option></select></label>
      <label className="mz-field-like">Name<input className="wz-input" name="name" maxLength={60} required/></label>
      <button className="btn-word" disabled={busy}>Add household entry</button></form></FormCard>}
  </>;
}
