import FormCard from "../components/dropins/FormCard";
import {useEffect,useState} from "react";
import {AccessMessage} from "./Controls";
import {request,reasonText,useResource} from "./client";

type Plan={day:string;note:string};
export default function DayPlan({id}:{id:string}) {
  const path="/api/community/destinations/"+encodeURIComponent(id)+"/plan";
  const {data,error,refresh}=useResource<Plan|null>(path);
  const [day,setDay]=useState(""),[note,setNote]=useState(""),[busy,setBusy]=useState(false),[status,setStatus]=useState("");
  useEffect(()=>{if(data!==undefined){setDay(data?.day || "");setNote(data?.note || "");}},[data]);
  async function save(remove=false){
    setBusy(true);setStatus("");
    try {await request(path,remove?"DELETE":"PUT",remove?undefined:{day,note});setStatus(remove?"Plan removed.":"Day plan saved.");refresh();}
    catch(e){setStatus(reasonText(e));} finally {setBusy(false);}
  }
  if(error || data===undefined) return <AccessMessage error={error} retry={refresh}/>;
  return <FormCard title={data?"Edit day plan":"Plan a day"}><form className="community-form" onSubmit={e=>{e.preventDefault();void save();}}>
    <label>Trip date<input type="date" required value={day} onChange={e=>setDay(e.target.value)}/></label>
    <label>Private trip notes<textarea maxLength={280} rows={2} value={note} onChange={e=>setNote(e.target.value)}/></label>
    <div className="community-actions"><button className="btn-word" disabled={busy}>Save day plan</button>
      {data && <button type="button" className="btn-word" disabled={busy} onClick={()=>save(true)}>Remove plan</button>}</div>
    {status && <p role="status">{status}</p>}
  </form></FormCard>;
}
