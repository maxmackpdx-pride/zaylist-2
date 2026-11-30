import {useState} from "react";
import {AccessMessage, ConversationView} from "./Controls";
import {request,reasonText,useResource} from "./client";

type Member={name:string;title:string;memberId?:number};
export default function ClubRoom({clubId}:{clubId:number}) {
  const path="/api/community/clubs/"+clubId;
  const {data,error,refresh}=useResource<{member:boolean;manage:boolean;roster:Member[]}>(path,true);
  const [busy,setBusy]=useState(false),[failure,setFailure]=useState("");
  const update=async (suffix:string, body:object) => {
    setBusy(true);setFailure("");
    try { await request(path+suffix,"PUT",body);refresh(); } catch(e){setFailure(reasonText(e));} finally {setBusy(false);}
  };
  if(error || !data) return <AccessMessage error={error} retry={refresh}/>;
  return <section className="community-roster" aria-label="Club membership">
    <button className="btn-word" disabled={busy} onClick={()=>update("/membership",{joined:!data.member})}>{data.member?"Leave club":"Join club"}</button>
    {(data.member||data.manage) && <div><h3>Members</h3>{data.roster.length===0 && <p>No members yet.</p>}{data.roster.map((m,i)=><div key={m.memberId??i}>
      <p>{m.name}{m.title && " · "+m.title}</p>
      {data.manage && <form className="community-form" onSubmit={e=>{e.preventDefault(); void update("/title",{memberId:m.memberId,title:new FormData(e.currentTarget).get("title")});}}>
        <label>Board title for {m.name}<input name="title" defaultValue={m.title} maxLength={60}/></label>
        <button className="btn-word" disabled={busy}>Save title</button></form>}
    </div>)}</div>}
    {data.member && <ConversationView key={clubId} path={"/api/community/rooms/club/"+clubId}/>}
    {failure && <p role="alert">{failure}</p>}
  </section>;
}
