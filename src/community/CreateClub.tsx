import {useRef,useState,type FormEvent} from "react";
import {openAccount,useAccount} from "../you/account";
import {request,reasonText,staticPreview} from "./client";

export default function CreateClub({onCreated}:{onCreated:(id:string)=>void}) {
  const account=useAccount(),key=useRef("");
  const [open,setOpen]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState("");
  if(staticPreview) return null;
  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if(busy) return;
    const data=new FormData(e.currentTarget);
    setBusy(true);setError("");key.current ||= crypto.randomUUID();
    try {
      const {id}=await request<{id:string}>("/api/community/clubs","POST",{
        name:data.get("name"),description:data.get("description"),policy:data.get("policy"),requestId:key.current
      });
      setOpen(false);key.current="";onCreated(id);
    } catch(e){setError(reasonText(e));} finally {setBusy(false);}
  }
  return <div>
    <button type="button" className="btn-word" aria-expanded={open} onClick={()=>account ? setOpen(!open) : openAccount()}>Create a club</button>
    {open && <form className="community-form" onSubmit={submit} onChange={()=>{key.current="";}}>
      <label>Club name<input name="name" required minLength={3} maxLength={100}/></label>
      <label>Public description<textarea name="description" required minLength={10} maxLength={1200}/></label>
      <label>Who can join<select name="policy"><option value="open">Open</option><option value="request">Approval required</option><option value="invite">Invite only</option></select></label>
      <button className="btn-word" disabled={busy}>Create public club</button>
    </form>}
    {error && <p role="alert">{error}</p>}
  </div>;
}
