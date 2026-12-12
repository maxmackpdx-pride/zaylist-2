import {useCallback,useEffect,useState,type FormEvent,type ReactNode} from "react";
import type {EventRow} from "../api";
import type {Nav} from "../store";
import {useAccount,openAccount} from "../you/account";
import {reasonText,request,staticPreview} from "../community/client";
import FormCard from "../components/dropins/FormCard";
import {readDemoIntake,reviewDemoIntake,submitDemoIntake,type Desk,type IntakeKind} from "./previewIntake";

const labels:Record<IntakeKind,string>={submit:"Submit an event",suggest:"Suggest an event",claim:"Claim this event",promoter:"Apply as a promoter",edit:"Edit event",talent:"Add talent",join:"Join lineup"};
const localDate=(s?:string|null)=>s?.replace(" ","T").slice(0,16) || "";

export default function EventSubmissions({event,nav,board,reviewOnly=false}:{event?:EventRow;nav?:Nav;reviewOnly?:boolean;board?:(post:(()=>void)|null)=>ReactNode}){
  const account=useAccount(),ref=event?.id??null, [desk,setDesk]=useState<Desk|null>(null);
  const [revision,refresh]=useState(0),[reviewer,setReviewer]=useState(false);
  const [kind,setKind]=useState<IntakeKind|null>(null),[busy,setBusy]=useState(false),[failure,setFailure]=useState(""),[notice,setNotice]=useState("");
  const [requestId,setRequestId]=useState("");
  useEffect(()=>{
    let live=true;
    setDesk(null);
    const load=staticPreview?Promise.resolve(account ? readDemoIntake(ref,reviewer) : {...readDemoIntake(ref,false),actions:[],mine:[],queue:[]}):request<Desk>("/api/event-intake"+(ref===null?"":"?event="+ref));
    load.then(result=>{if(live){setDesk(result);setFailure("");}}).catch(e=>{if(live)setFailure(reasonText(e));});
    return ()=>{live=false;};
  },[ref,account?.id,reviewer,revision]);
  const reload=useCallback(()=>refresh(n=>n+1),[]);
  useEffect(()=>{window.addEventListener("event-catalogue-changed",reload);return()=>window.removeEventListener("event-catalogue-changed",reload);},[reload]);
  function begin(k:IntakeKind){setRequestId(crypto.randomUUID());setNotice("");setFailure("");setKind(k);}
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();if(!kind || busy)return;
    const payload=Object.fromEntries([...new FormData(e.currentTarget)].map(([k,v])=>[k,String(v).trim()]));
    if(payload.date_end && payload.date_end<=payload.date_start){setFailure("End must follow the start.");return;}
    setBusy(true);setFailure("");
    try{
      if(staticPreview)submitDemoIntake(kind,ref,payload,reviewer);
      else await request("/api/event-intake","POST",{...payload,kind,event:ref,requestId});
      setKind(null);setNotice("Submitted for review.");reload();
    }catch(err){setFailure(reasonText(err));}
    setBusy(false);
  }
  async function decide(id:number,approve:boolean){
    if(busy)return;setBusy(true);setFailure("");
    const outcome=approve?"approve":"decline";
    const message=approve?"Approved.":"Declined.";
    try{
      if(staticPreview)reviewDemoIntake(id,approve,reviewer);
      else await request("/api/event-intake/"+id+"/review","POST",{outcome});
      window.dispatchEvent(new Event("event-catalogue-changed"));
      setNotice(message);
    }catch(err){setFailure(reasonText(err));}
    setBusy(false);
  }
  const post=account?desk?.actions.includes("submit")?()=>begin("submit"):null:openAccount;
  return <>{board?.(post)}<section className="event-intake">
    {desk?.lineup.length ? <section><h3>Lineup</h3>{desk.lineup.map(p=><p key={p.handle}>@{p.handle} · {p.role}</p>)}</section>:null}
    <details open={reviewOnly || undefined}><summary>{reviewOnly?"Review submissions":event?"Event submissions & lineup":"Host an event"}</summary>
      {reviewOnly && desk && !desk.queue.length && <p>No pending requests.</p>}
      {!reviewOnly && <>
      {staticPreview && account && <label>Preview role<select aria-label="Preview role" value={reviewer?"reviewer":"member"} onChange={e=>setReviewer(e.target.value==="reviewer")}><option value="member">Member</option><option value="reviewer">Review desk</option></select></label>}
      {!account && <button className="btn-word" onClick={openAccount}>Sign in to participate</button>}
      <div className="community-actions">{desk?.actions.map(k=><button className="btn-word" key={k} onClick={()=>begin(k)}>{labels[k]}</button>)}</div>
      {!!desk?.mine.length && <details><summary>Your submissions</summary>{desk.mine.map(t=><article key={t.id}><p>{t.payload.title||labels[t.kind]} · {t.state}</p>{t.decision && <p>{t.decision}</p>}
        {t.eventResult && t.state==="approved" && <button className="btn-word" onClick={()=>nav.openEvent(t.eventResult!)}>Open event</button>}</article>)}</details>}
      </>}
      {!!desk?.queue.length && <section><h3>Review requests</h3>{desk.queue.map(t=><article key={t.id}><h4>{labels[t.kind]}</h4>
        {Object.entries(t.payload).filter(([,v])=>v).map(([k,v])=><p key={k}>{k.replaceAll("_"," ")} · {v}</p>)}
        <div className="community-actions"><button className="btn-word" disabled={busy} onClick={()=>decide(t.id,true)}>Approve</button><button className="btn-word" disabled={busy} onClick={()=>decide(t.id,false)}>Decline</button></div>
      </article>)}</section>}
      {notice && <p role="status">{notice}</p>}{failure && !kind && <p role="alert">{failure} <button onClick={reload}>Retry</button></p>}
    </details>
    {kind && <FormCard initiallyOpen title={labels[kind]} onClose={()=>setKind(null)}><form className="community-form" onSubmit={submit}>
      {["submit","suggest","edit"].includes(kind)?<>
        <label>Event title<input required name="title" maxLength={150} defaultValue={kind==="edit"?event?.title:""}/></label>
        <label>Venue<input required name="venue_name" maxLength={160} defaultValue={kind==="edit"?event?.venue_name:""}/></label>
        <label>Public address<input name="address" maxLength={240} defaultValue={kind==="edit"?event?.address||"":""}/></label>
        <label>Starts · Portland time<input required name="date_start" type="datetime-local" defaultValue={kind==="edit"?localDate(event?.date_start):""}/></label>
        <label>Ends · Portland time<input name="date_end" type="datetime-local" defaultValue={kind==="edit"?localDate(event?.date_end):""}/></label>
        <label>Description<textarea required name="description" maxLength={2500} defaultValue={kind==="edit"?event?.description:""}/></label>
        <label>Admission<select name="admission" defaultValue={kind==="edit"?event?.admission||"":""}><option value="">Unspecified</option><option value="FREE">Free</option><option value="TICKETED">Ticketed</option><option value="DOOR_FEE">Door fee</option></select></label>
      </>:kind==="talent"||kind==="join"?<>
        {kind==="talent" && <label>Member handle<input required name="handle" maxLength={48}/></label>}
        <label>Lineup role<input required name="role" maxLength={80}/></label>
      </>:<><label>{kind==="claim"?"Your connection to this event":"Your promoting experience"}<textarea required name="reason" maxLength={1500}/></label>
        <label>Supporting link<input type="url" name="source" required maxLength={500}/></label></>}
      <button className="btn-word" disabled={busy}>Submit for review</button>{failure && <p role="alert">{failure}</p>}
    </form></FormCard>}
  </section></>;
}
