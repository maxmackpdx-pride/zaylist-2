import GlitzMarket from "../market/GlitzMarket";
import type { MarketTarget } from "../market/data";
import NeedzHub from "../needz/Directory";
import type { CSSProperties } from "react";
import { useEffect, useState, type FormEvent } from "react";
import { api, type BusinessRow } from "../api";
import {staticPreview} from "../community/client";
import DrawerCollection from "../components/DrawerCollection";
import {useDropIns} from "../components/dropins/DropIns";
import { useStore, type HubName } from "../store";
import PassWallet from "../passes/PassWallet";
import ClubRoom from "../community/ClubRoom";
import { HeartBtn } from "../worlds/Placez";
// The shell supplies the common hero, wheel, inbox and profile controls.
export default function HubContent({hub, pendingMarket, clearPendingMarket, pendingPassId, clearPendingPass}: {
  hub: Exclude<HubName, "mizzed">;
  pendingMarket?: MarketTarget | null;
  clearPendingMarket?: () => void;
  pendingPassId?: string | null;
  clearPendingPass?: () => void;
}) {
  switch (hub) {
    case "scenez": return <ScenezHub />;
    case "hub": return <PassWallet pendingPassId={pendingPassId} clearPendingPass={clearPendingPass} />;
    case "needz": return <NeedzHub />;
    case "glitz": return <GlitzMarket pendingMarket={pendingMarket} clearPendingMarket={clearPendingMarket} />;
  }
}

function ClubDetails({club}:{club:BusinessRow}) {
  const site=club.website && /^https?:\/\//i.test(club.website) ? club.website : null;
  return <article className="club-details">
    {club.logoSvg && <img src={club.logoSvg} alt="" loading="lazy"/>}
    {club.description && <p>{club.description}</p>}
    <p>{[club.neighborhood,club.address].filter(Boolean).join(" · ")}</p>
    <div className="community-actions"><HeartBtn kind="business" id={club.id}/>
      {site && <a className="btn-word" href={site} target="_blank" rel="noreferrer">Visit club website</a>}
    </div>
    {staticPreview ? <p className="search-hint">Membership and club chat are available in the signed-in sandbox.</p> : <ClubRoom clubId={club.id}/>}
  </article>;
}

function ScenezHub() {
  const { toast } = useStore();
  const { open }=useDropIns();
  const [directory,setDirectory]=useState<BusinessRow[]|null>(null);
  const [posts,setPosts]=useState<any[]|null>(null);
  const [draft,setDraft]=useState("");
  const [attempt,retry]=useState(0);
  const [failures,setFailures]=useState<string[]>([]);
  useEffect(()=>{
    let live=true;
    setFailures([]);
    const failed=(part:string)=>{if(live)setFailures(prev=>[...prev,part]);};
    api.businesses("group").then(rows=>{if(live)setDirectory(rows);}).catch(()=>failed("Directory"));
    api.board("scenez").then(rows=>{if(live)setPosts(rows);}).catch(()=>failed("Board"));
    return ()=>{live=false;};
  },[attempt]);
  function openClub(club:BusinessRow) {
    open({id:"club:"+club.id,title:club.name,accent:"var(--w-scenez)",content:<ClubDetails club={club}/>});
  }
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const body = draft.trim();
    if (!body) return;
    try {
      const row = await api.postBoard("scenez", "note", body);
      setPosts((p) => [row, ...(p ?? [])]);
      setDraft("");
    } catch {
      // Fail visibly — never fabricate a local post with no server record.
      toast("Could not post — try again");
    }
  };

  return (
    <div>
      {failures.length>0 && <p role="alert">{failures.join(" and ")} unavailable. <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry</button></p>}
      {!directory && !failures.includes("Directory") && <p role="status">Loading clubs…</p>}
      {directory?.length===0 && <p>No clubs or groups listed yet.</p>}
      <DrawerCollection title="Clubs & groups" rows={directory || []} render={club=>(
        <button className="world-front club-front" key={club.id} onClick={()=>openClub(club)}>
          <img src={club.logoSvg || import.meta.env.BASE_URL+"brand/sections/scenez.svg"} alt="" loading="lazy"/>
          <strong>{club.name}</strong><small>{club.neighborhood || "Club directory"}</small>
        </button>)}/>
      <h2 className="hub-section-title eyebrow">Board</h2>
      <form className="board-form" onSubmit={submit}>
        <input
          className="board-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Post to the Scenez board…"
          aria-label="Post to the Scenez board"
        />
        <button
          type="submit"
          className="btn-word"
          style={{ "--btn-edge": "var(--w-scenez)" } as CSSProperties}
        >
          Post
        </button>
      </form>
      <DrawerCollection title="Recent posts" rows={posts || []} layout="list" size={8} render={p=>(
        <button className="world-front" onClick={()=>open({id:"scenez-board:"+p.id,title:p.author || "Scenez post",accent:"var(--w-scenez)",content:<article><p>{p.body}</p><small>{p.author}</small></article>})} key={p.id}>
          <p className="board-post-body">{p.body}</p>
          <p className="board-post-meta mono">
            {p.author || "someone"}
            {p.kind ? ` · ${p.kind}` : ""}
          </p>
        </button>
      )}/>
      {posts !== null && posts.length === 0 && (
        <p className="search-hint">No board posts yet — start one.</p>
      )}
    </div>
  );
}

/* ---------------- The Hub: wallet-like passes + Owner Desk ---------------- */
