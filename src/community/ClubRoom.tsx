import {useState, type FormEvent} from "react";
import ClubClaim from "./ClubClaim";
import ClubBoard from "./ClubBoard";
import {AccessMessage, ConversationView} from "./Controls";
import {request,reasonText,useResource} from "./client";

type Member = {name:string; title:string; memberId?:number; moderator?:boolean; protected?:boolean};
type Review = {memberId:number; name:string; status:string};
type History = {id:number;actorName:string;memberName?:string;action:string;detail?:string};
type Club = {canClaim:boolean;canTransfer:boolean;canFeature:boolean;featured:boolean;status:string|null;member:boolean;manage:boolean;owner:boolean;policy:string;roster:Member[];review?:Review[];history?:History[]};
const policyLabels:Record<string,string> = {open:"Open", request:"Approval required", invite:"Invite only"};
const actionLabels:Record<string,string> = {active:"joined or approved",pending:"requested membership",left:"left or withdrew",
  invited:"invited",removed:"removed",rejected:"declined request",policy:"changed membership policy",title:"updated board title",
  created:"created this club",transfer:"transferred ownership",featured:"featured club",unfeatured:"removed from Featured",post_removed:"removed post",promote:"appointed moderator",demote:"removed moderator role"};

export default function ClubRoom({clubId,onFeature}:{clubId:number|string;onFeature?:()=>void}) {
  const path="/api/community/clubs/"+clubId;
  const {data,error,refresh}=useResource<Club>(path,true);
  const [transfer,setTransfer]=useState<number|null>(null), [board,setBoard]=useState(false);
  const [busy,setBusy]=useState(false),[failure,setFailure]=useState(""),[feedback,setFeedback]=useState("");
  async function update(suffix:string, body:object, success?:string) {
    if(busy) return;
    setBusy(true);setFailure("");setFeedback("");
    try {
      await request(path+suffix,"PUT",body);
      if (success) setFeedback(success);
      if(suffix==="/featured") onFeature?.();
      if(suffix==="/transfer") setTransfer(null);
      refresh();
    } catch(e){setFailure(reasonText(e));}
    finally {setBusy(false);}
  }
  if(error || !data) return <AccessMessage error={error} retry={refresh}/>;
  const pending=data.status==="pending";
  const invited=data.status==="invited";
  const denied=data.status==="removed" || data.status==="rejected";
  const canJoin=data.member || pending || invited || (!denied && data.policy!=="invite");
  const label=data.member?"Leave club":pending?"Withdraw request":invited?"Accept invitation":data.policy==="request"?"Request to join":"Join club";
  const review=(memberId:number,action:string)=>update("/review",{memberId,action},"Membership updated.");
  function invite(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const handle=new FormData(e.currentTarget).get("handle");
    void update("/invite",{handle},"Invitation saved.");
  }
  return <section className="community-roster" aria-label="Club membership">
    <p>{pending?"Membership request pending.":invited?"You’ve been invited to this club.":denied?"Contact a club moderator about your membership.":policyLabels[data.policy]}</p>
    {canJoin && <button className="btn-word" disabled={busy} onClick={()=>update("/membership",{joined:!data.member && !pending})}>{label}</button>}
    {invited && <button className="btn-word" disabled={busy} onClick={()=>update("/membership",{joined:false})}>Decline invitation</button>}
    {(data.member||data.manage) && <div><h3>Members</h3>
      {data.roster.length===0 && <p>No members yet.</p>}
      {data.roster.map((m,i)=><div key={m.memberId??i}>
        <p>{m.name}{m.title && " · "+m.title}</p>
        {data.canClaim && !data.manage && <ClubClaim clubId={clubId}/>}
    {data.manage && <details><summary>Manage {m.name}</summary>
          <form className="community-form" onSubmit={e=>{e.preventDefault(); void update("/title",{memberId:m.memberId,title:new FormData(e.currentTarget).get("title")},"Board title saved.");}}>
            <label>Board title for {m.name}<input key={m.title} name="title" defaultValue={m.title} maxLength={60}/></label>
            <button className="btn-word" disabled={busy}>Save title</button>
          </form>
          {!m.protected && <div className="community-actions">
            {data.canTransfer && <button className="btn-word" disabled={busy} onClick={()=>setTransfer(m.memberId!)}>Transfer ownership</button>}
            {transfer===m.memberId && <button className="btn-word" disabled={busy} onClick={()=>update("/transfer",{memberId:m.memberId},"Ownership transferred.")}>Confirm transfer to {m.name}</button>}
            {data.owner && <button className="btn-word" disabled={busy} onClick={()=>review(m.memberId!,m.moderator?"demote":"promote")}>{m.moderator?"Remove moderator role":"Make moderator"}</button>}
            {(data.owner || !m.moderator) && <button className="btn-word" disabled={busy} onClick={()=>review(m.memberId!,"remove")}>Remove member</button>}
          </div>}
        </details>}
      </div>)}</div>}
    {data.canClaim && !data.manage && <ClubClaim clubId={clubId}/>}
    {data.manage && <details><summary>Manage club</summary>
      {data.canFeature && <button className="btn-word" aria-pressed={data.featured} disabled={busy}
        onClick={()=>update("/featured",{value:!data.featured},"Featured selection saved.")}>{data.featured?"Remove from Featured":"Feature this club"}</button>}
      <label className="community-form">Who can join<select value={data.policy} disabled={busy} onChange={e=>update("/policy",{policy:e.target.value},"Join policy saved.")}>
        {Object.entries(policyLabels).map(([value,title])=><option key={value} value={value}>{title}</option>)}
      </select></label>
      <form className="community-form" onSubmit={invite}>
        <label>Invite by handle<input name="handle" autoComplete="off" required maxLength={33}/></label>
        <button className="btn-word" disabled={busy}>Send invitation</button>
      </form>
      {data.review?.map(row=><div key={row.memberId}>
        <p>{row.name} · {row.status}</p>
        <div className="community-actions">
          {row.status==="pending" && <>
            <button className="btn-word" disabled={busy} onClick={()=>review(row.memberId,"approve")}>Approve {row.name}</button>
            <button className="btn-word" disabled={busy} onClick={()=>review(row.memberId,"reject")}>Decline {row.name}</button>
          </>}
          {row.status==="invited" && <button className="btn-word" disabled={busy} onClick={()=>review(row.memberId,"remove")}>Withdraw invitation</button>}
          {(row.status==="removed" || row.status==="rejected") && <button className="btn-word" disabled={busy} onClick={()=>review(row.memberId,"restore")}>Invite {row.name} back</button>}
        </div>
      </div>)}
      {!!data.history?.length && <details><summary>Membership history</summary><ol>
        {data.history.map(h=><li key={h.id}>{h.actorName} · {actionLabels[h.action] || h.action}{h.memberName && " · "+h.memberName}{h.detail && " · "+h.detail}</li>)}
      </ol></details>}
    </details>}
    {(data.member || data.manage) && <div>
      <button className="btn-word" aria-expanded={board} onClick={()=>setBoard(!board)}>Club board</button>
      {board && <ClubBoard path={path} canPost={data.member} manage={data.manage}/>}
    </div>}
    {data.member && <ConversationView key={clubId} path={"/api/community/rooms/club/"+clubId}/>}
    {feedback && <p role="status">{feedback}</p>}
    {failure && <p role="alert">{failure}</p>}
  </section>;
}
