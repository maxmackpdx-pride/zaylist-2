import {useRef,useState,type FormEvent} from "react";
import {request,reasonText,useResource} from "./client";

export default function ClubClaim({clubId}:{clubId:string|number}) {
  const path="/api/place-actions/"+clubId;
  const status=useResource<{owned:boolean; latest?:{status:string}}>(path,true);
  const [open,setOpen]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState("");
  const key=useRef("");
  if (!status.data || status.data.owned) return null;
  if (status.data.latest?.status==="pending") return <p role="status">Your request to manage this club is pending.</p>;
  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();if(busy) return;
    const note=new FormData(e.currentTarget).get("note");key.current ||= crypto.randomUUID();
    setBusy(true);setError("");
    try {
      await request(path+"/claim","POST",{note,requestKey:key.current});
      status.refresh();setOpen(false);key.current="";
    } catch(e){setError(reasonText(e));} finally {setBusy(false);}
  }
  return <div>
    <button className="btn-word" aria-expanded={open} onClick={()=>setOpen(!open)}>Request to manage this club</button>
    {open && <form className="community-form" onSubmit={submit}>
      <label>Your connection to the club<textarea name="note" minLength={10} maxLength={500} required onChange={()=>{key.current="";}}/></label>
      <button className="btn-word" disabled={busy}>Submit for review</button>
    </form>}
    {error && <p role="alert">{error}</p>}
  </div>;
}
