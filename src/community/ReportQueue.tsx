import {useState} from "react";
import {AccessMessage} from "./Controls";
import {request,reasonText,useResource} from "./client";
type Report={owner:boolean;mine:boolean;escalated:boolean;assigned:boolean;id:number;kind:string;text:string;reason:string;itemId:number};
export default function ReportQueue({escalations=false}:{escalations?:boolean}){
  const path="/api/community/moderation", {data:rows,error,refresh}=useResource<Report[]>(path,true);
  const data=rows?.filter(r=>!escalations||r.escalated);
  const [busy,setBusy]=useState(false),[failure,setFailure]=useState("");
  const decide=async(id:number,outcome:string)=>{
    setBusy(true);setFailure("");
    try {await request(path+"/"+id,"POST",{outcome}); refresh();window.dispatchEvent(new Event("community-moderated"));}
    catch(e){setFailure(reasonText(e));refresh();} finally {setBusy(false);}
  };
  if(error?.status===403 || error?.status===401) return null;
  return <section className="community-reports"><h3>Reported content</h3>
    {error || !data ? <AccessMessage error={error} retry={refresh}/> : !data.length ? <p>No open reports.</p> : data.map(r=><article key={r.id}>
      <h4>{r.kind==="mizzed"?"Mizzed post":r.kind==="reply"?"Private reply":r.kind==="board"?"Board post":"Trail tip"} · {r.reason}</h4><p>{r.text}</p>
      <small>{r.escalated?"Escalated":r.mine?"Assigned to you":r.assigned?"Assigned":"Unassigned"}</small>
      <div className="community-actions">
        {!r.assigned && !r.escalated && <button className="btn-word" disabled={busy} onClick={()=>decide(r.id,"claim")}>Claim</button>}
        {(r.mine || r.owner && (r.assigned || r.escalated)) && <button className="btn-word" disabled={busy} onClick={()=>decide(r.id,"release")}>Release</button>}
        {r.mine && !r.owner && <button className="btn-word" disabled={busy} onClick={()=>decide(r.id,"escalate")}>Escalate to owner</button>}
        {(r.mine || r.owner) && <><button className="btn-word" disabled={busy} onClick={()=>decide(r.id,"remove")}>Remove content</button>
        <button className="btn-word" disabled={busy} onClick={()=>decide(r.id,"dismiss")}>Dismiss report</button></>}</div>
    </article>)}{failure && <p role="alert">{failure}</p>}</section>;
}
