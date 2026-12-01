import DrawerCollection from "../components/DrawerCollection";
import {useDropIns} from "../components/dropins/DropIns";
import { useEffect, useState, type CSSProperties } from "react";
import { api, type MizzedPost } from "../api";
import { useStore, type Nav } from "../store";
import MizzedReplies from "../community/MizzedReplies";
import { ReportButton } from "../community/Controls";
import BoardPushPin from "./BoardPushPin";
import "./push-pins.css";
import "./distortion.css";
import "./mizzed.css";

// Day colors live in tokens.css (--day-mon … --day-sun) — the token sheet is
// the single source; these are just the var references, used in inline styles.
const DAY_COLORS: Record<string, string> = {
  SUN: "var(--day-sun)", MON: "var(--day-mon)", TUE: "var(--day-tue)", WED: "var(--day-wed)",
  THU: "var(--day-thu)", FRI: "var(--day-fri)", SAT: "var(--day-sat)",
};
export function dayColor(label?: string | null): string {
  if (!label) return "var(--magenta)";
  return DAY_COLORS[label.slice(0, 3).toUpperCase()] || "var(--magenta)";
}

// Fields the API carries on a post beyond the base type (api.ts is the source
// of truth; kept local so this file compiles against either shape).
type PostLinks = { bizId?: number | null; destId?: string | null };

const WORLDS = ["PLACEZ", "AFTERZ", "OUTZIDE", "RIDEZ", "HOUZ", "SCENEZ", "ZAYDARK"] as const;

export default function Mizzed({ nav, pendingPostId, clearPendingPost }: {
  nav: Nav;
  /* Deep link (e.g. from an inbox row): open this post once the board has
     loaded. An id that resolves to nothing just opens the board. */
  pendingPostId?: number | string | null;
  clearPendingPost?: () => void;
}) {
  const { toast } = useStore();
  const [posts, setPosts] = useState<MizzedPost[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [composing, setComposing] = useState(false);
  const [body, setBody] = useState("");
  const [spotted, setSpotted] = useState("");
  const [world, setWorld] = useState<string>("PLACEZ");
  const {open,collapse}=useDropIns();
  const [filter,setFilter]=useState("ALL");
  const [attempt,retry]=useState(0);
  const [boardError, setBoardError] = useState(false);
  const [saving,setSaving] = useState(false);
  const [replyCounts, setReplyCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    let active=true;
    const reload=()=>api.mizzed().then(p=>{if(active){setPosts(p);setLoaded(true);setBoardError(false);}}).catch(()=>{if(active)setBoardError(true);});
    void reload(); window.addEventListener("community-moderated",reload);
    return ()=>{active=false;window.removeEventListener("community-moderated",reload);};
  }, [attempt]);

  // Pending deep link: once the board is loaded, open the target post's
  // flip view. Clear pending either way so a stale id can't reopen it.
  useEffect(() => {
    if (pendingPostId == null || !loaded) return;
    const found = posts.find((p) => String(p.id) === String(pendingPostId));
    if (found) {
      openNote(found);

    }
    clearPendingPost?.();
  }, [pendingPostId, loaded, posts, clearPendingPost]);

  function openNote(post:MizzedPost) {
    open({id:"mizzed:"+post.id,title:post.spotted || "Mizzed connection",accent:"var(--magenta)",
      content:<NoteDetails post={post} onOrigin={()=>{collapse(); stampTap(post);}}
        onReply={n=>setReplyCounts(previous=>({...previous,[String(post.id)]:n}))}/>});
  }
  const hasSample = posts.some((p) => p.sample);

  const stampTap = (p: MizzedPost) => {
    const up = (p.world || "").toUpperCase();
    const { bizId, destId } = p as MizzedPost & PostLinks;
    // Continuity: the stamp names the same record the rest of the app carries —
    // an Outzide stamp with a resolved destination opens that destination itself,
    // and a stamp resolved to a business opens that place record itself.
    if ((up === "OUTZIDE" || up === "OUTSIDE") && destId) nav.openDestination(destId);
    else if (bizId != null) nav.openPlace(bizId);
    else if (up === "OUTZIDE" || up === "OUTSIDE") nav.goWorld("outzide");
    else if (up === "SCENEZ") nav.openHub("scenez");
    else if (up === "ZAYDARK") nav.goWorld("zaydark");
    else if (["AFTERZ","RIDEZ","HOUZ"].includes(up)) nav.goWorld(up.toLowerCase() as "afterz"|"ridez"|"houz");
    else nav.goWorld("placez");
  };

  const submit = async () => {
    if (!body.trim() || saving) return;
    setSaving(true);
    try {
      const created: any = await api.postMizzed(body.trim(), spotted.trim() || "SOMEWHERE IN PORTLAND", world);
      if (created?.id == null) throw new Error("post not saved");
      setBody(""); setSpotted(""); setComposing(false);
      const pinned:MizzedPost={id:created.id,title:created.title||"",body:created.body,world:created.world,spotted:created.spotted,
        dayLabel:created.day_label||created.dayLabel,sample:false,expired:false,createdAt:created.created_at||created.createdAt,replies:0,
        destId:created.destId??null,bizId:created.bizId??null};
      setPosts(prev=>[pinned,...prev.filter(p=>p.id!==pinned.id)]);
      api.mizzed().then(rows=>setPosts(rows)).catch(()=>toast("Post saved. Reopen the board to refresh its place link."));
    } catch {
      // No fabricated local posts: the post exists in no store, so show the
      // failure and leave the composer open with the text intact for a retry.
      toast("Couldn't pin that post. Check your connection and try again.");
    } finally { setSaving(false); }
  };

  return (
    <div className="mz boardz-punk-scope fx">
      <div className="mz-top">
        <p className="eyebrow">Mizzed Connections</p>
        <button
          className="btn-word mz-post-btn"
          style={{ "--btn-edge": "var(--magenta)" } as CSSProperties}
          onClick={() => setComposing((c) => !c)}
        >
          Post a Mizzed Connection
        </button>
      </div>

      {composing && (
        <div className="mz-composer glass" style={{ "--glass-edge": "var(--magenta)" } as CSSProperties}>
          <label className="mz-field">
            <span className="eyebrow">Your post</span>
            <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={3} maxLength={400}
              placeholder="You: … Me: …" />
          </label>
          <label className="mz-field">
            <span className="eyebrow">Spotted at</span>
            <input value={spotted} onChange={(e) => setSpotted(e.target.value)} maxLength={60}
              placeholder="EAGLE PORTLAND" />
          </label>
          <label className="mz-field">
            <span className="eyebrow">World</span>
            <select value={world} onChange={(e) => setWorld(e.target.value)}>
              {WORLDS.map((w) => <option key={w} value={w}>{w}</option>)}
            </select>
          </label>
          <button className="btn-word" style={{ "--btn-edge": "var(--magenta)" } as CSSProperties}
            onClick={submit} disabled={!body.trim() || saving}>
            Pin it to the board
          </button>
        </div>
      )}

      {hasSample && (
        <p className="stub-note mz-sample-note">
          <b>Sample posts</b>
          Sample posts — the production snapshot carried no Mizzed posts.
        </p>
      )}

      {boardError && <p role="alert">The board could not be loaded. <button className="btn-word" onClick={()=>retry(n=>n+1)}>Retry</button></p>}
      {!loaded && !boardError && <p className="mz-empty">Loading the board…</p>}
      {loaded && posts.length === 0 && <p className="mz-empty">No posts yet. Yours could be the first.</p>}

      {posts.length>0 && <nav className="world-section-rail" aria-label="Originating world">
        {["ALL",...new Set(posts.map(p=>p.world).filter(Boolean))].map(w=><button key={w} className="chip" aria-pressed={filter===w} onClick={()=>setFilter(w)}>{w}</button>)}
      </nav>}
      <DrawerCollection title="Missed connections" key={filter} rows={posts.filter(p=>filter==="ALL" || p.world===filter)} render={p=>(
        <button className="mz-note-face" key={p.id} onClick={()=>openNote(p)}>
          <BoardPushPin postKey={`mz-${p.id}`}/>
          <img src={import.meta.env.BASE_URL+"brand/family/mizzed-connection.svg"} alt="" loading="lazy"/>
          <strong>{p.body}</strong>
          <span>{p.spotted} · {p.world}</span>
          <small>{p.dayLabel} · {replyCounts[String(p.id)] ?? p.replies} replies{p.expired?" · Expired":""}</small>
        </button>)}/>
    </div>
  );
}

function NoteDetails({post,onOrigin,onReply}:{post:MizzedPost;onOrigin:()=>void;onReply:(n:number)=>void}) {
  const [count,setCount]=useState(post.replies);
  return <article className="mz-expanded boardz-punk-scope">
    <img className="mz-note-mark" src={import.meta.env.BASE_URL+"brand/family/mizzed-connection.svg"} alt="Mizzed Connections"/>
    <p className="mz-letter">{post.body}</p>
    <p>{post.dayLabel} · {count} {count===1?"reply":"replies"}{post.expired?" · Expired":""}</p>
    <button className="btn-word" onClick={onOrigin}>{post.spotted} · {post.world}</button>
    <MizzedReplies post={post} onCount={n=>{setCount(n);onReply(n);}}/>
    <ReportButton kind="mizzed" id={Number(post.id)}/>
  </article>;
}
