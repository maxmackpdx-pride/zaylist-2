import { useEffect, useState, type CSSProperties } from "react";
import { api, type MizzedPost } from "../api";
import { useStore, type Nav } from "../store";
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

const WORLDS = ["PLACEZ", "OUTZIDE", "SCENEZ", "ZAYDARK"] as const;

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
  const [openId, setOpenId] = useState<number | string | null>(null);
  const [replyBody, setReplyBody] = useState("");
  const [replyCounts, setReplyCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    api.mizzed().then((p) => { setPosts(p); setLoaded(true); }).catch(() => setLoaded(true));
  }, []);

  // Pending deep link: once the board is loaded, open the target post's
  // flip view. Clear pending either way so a stale id can't reopen it.
  useEffect(() => {
    if (pendingPostId == null || !loaded) return;
    const found = posts.find((p) => String(p.id) === String(pendingPostId));
    if (found) {
      setOpenId(found.id);
      setReplyBody("");
    }
    clearPendingPost?.();
  }, [pendingPostId, loaded, posts, clearPendingPost]);

  const openPost = posts.find((p) => p.id === openId) || null;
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
    else nav.goWorld("placez");
  };

  const submit = async () => {
    if (!body.trim()) return;
    try {
      const created: any = await api.postMizzed(body.trim(), spotted.trim() || "SOMEWHERE IN PORTLAND", world);
      if (created?.id == null) throw new Error("post not saved");
      const post: MizzedPost = {
        id: created.id, bizId: null,
        title: "", body: body.trim(), world,
        spotted: (spotted.trim() || "SOMEWHERE IN PORTLAND").toUpperCase(),
        dayLabel: created?.day_label || created?.dayLabel || "TODAY",
        sample: false, expired: false,
        createdAt: created?.created_at || new Date().toISOString(), replies: 0,
      };
      setPosts((prev) => [post, ...prev]);
      setBody(""); setSpotted(""); setComposing(false);
    } catch {
      // No fabricated local posts: the post exists in no store, so show the
      // failure and leave the composer open with the text intact for a retry.
      toast("Couldn't pin that post — check your connection and try again.");
    }
  };

  const sendReply = async () => {
    if (!openPost || !replyBody.trim()) return;
    const key = String(openPost.id);
    try {
      const r: any = await api.replyMizzed(openPost.id, replyBody.trim());
      setReplyCounts((prev) => ({ ...prev, [key]: typeof r?.replies === "number" ? r.replies : (prev[key] ?? openPost.replies) + 1 }));
    } catch {
      setReplyCounts((prev) => ({ ...prev, [key]: (prev[key] ?? openPost.replies) + 1 }));
    }
    setReplyBody("");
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
            onClick={submit} disabled={!body.trim()}>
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

      {!loaded && <p className="mz-empty">Loading the board…</p>}
      {loaded && posts.length === 0 && <p className="mz-empty">No posts yet. Yours could be the first.</p>}

      <div className="mz-board">
        {posts.map((p, i) => (
          <div
            key={p.id}
            className={`mz-post-wrap${p.expired ? " is-expired" : ""}`}
            style={{ "--c": dayColor(p.dayLabel), transform: `rotate(${((i % 5) - 2) * 0.9}deg)` } as CSSProperties}
          >
            <BoardPushPin postKey={`mz-${p.id}`} />
            <button className="mz-post" onClick={() => { setOpenId(p.id); setReplyBody(""); }}>
              <span className="mz-post-body">{p.body}</span>
              <span
                className="mz-stamp"
                role="button"
                tabIndex={0}
                onClick={(e) => { e.stopPropagation(); stampTap(p); }}
                onKeyDown={(e) => { if (e.key === "Enter") { e.stopPropagation(); stampTap(p); } }}
              >
                {p.spotted} · {p.world}
              </span>
              <span className="mz-post-foot">
                <span className="chip mz-day-chip" style={{ "--chip-edge": dayColor(p.dayLabel) } as CSSProperties}>{p.dayLabel}</span>
                <span className="mz-replies">{replyCounts[String(p.id)] ?? p.replies} replies</span>
                {p.expired && <span className="mz-expired-tag">Expired</span>}
              </span>
            </button>
          </div>
        ))}
      </div>

      {openPost && (
        <div className="mz-flip" role="dialog" aria-label="Mizzed post" onClick={() => setOpenId(null)}>
          <div className="mz-flip-paper" onClick={(e) => e.stopPropagation()}>
            <span
              className="mz-flip-pin"
              style={{ "--c": dayColor(openPost.dayLabel), "--day-thu": dayColor(openPost.dayLabel) } as CSSProperties}
              aria-hidden="true"
            >
              <BoardPushPin postKey={`mz-${openPost.id}`} />
            </span>
            <p className="mz-flip-body">{openPost.body}</p>
            <button className="mz-stamp mz-stamp-big" onClick={() => stampTap(openPost)}>
              {openPost.spotted} · {openPost.world}
            </button>
            <p className="mz-flip-when mono">WHEN: {openPost.dayLabel}</p>
            <p className="mz-flip-replies">{replyCounts[String(openPost.id)] ?? openPost.replies} replies so far</p>
            <div className="mz-reply-box">
              <textarea value={replyBody} onChange={(e) => setReplyBody(e.target.value)} rows={3} maxLength={400}
                placeholder="Write back — anonymously." aria-label="Your reply" />
              <button className="btn-word" style={{ "--btn-edge": "var(--magenta)" } as CSSProperties}
                onClick={sendReply} disabled={!replyBody.trim()}>
                Reply
              </button>
            </div>
            <p className="mz-promise">They never see your name until you both say yes.</p>
          </div>
        </div>
      )}
    </div>
  );
}
