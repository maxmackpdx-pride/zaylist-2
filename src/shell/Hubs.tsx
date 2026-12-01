import GlitzMarket from "../market/GlitzMarket";
import type { MarketTarget } from "../market/data";
import NeedzHub from "../needz/Directory";
import type { CSSProperties } from "react";
import { useEffect, useState, type FormEvent } from "react";
import { api } from "../api";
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

function useAsync<T>(fn: () => Promise<T>): T | null {
  const [data, setData] = useState<T | null>(null);
  useEffect(() => {
    let live = true;
    fn()
      .then((d) => {
        if (live) setData(d);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return data;
}

/* ---------------- Scenez: clubs & groups only, never events ---------------- */

function ScenezHub() {
  const { toast } = useStore();
  const businesses = useAsync(() => api.businesses());
  const [posts, setPosts] = useState<any[] | null>(null);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    let live = true;
    api
      .board("scenez")
      .then((p) => {
        if (live) setPosts(p);
      })
      .catch(() => {
        if (live) setPosts([]);
      });
    return () => {
      live = false;
    };
  }, []);

  const directory = (businesses ?? []).filter(b => b.type === "group");
  const [selectedClub,setSelectedClub] = useState<number|null>(null);
  const featured = directory.slice(0, 3);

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
      <h2 className="hub-section-title eyebrow">Featured</h2>
      <div className="stub-note">
        <b>Sample picks</b>
        The snapshot has no featured flag for scenes, so these are sample picks.
      </div>
      {businesses === null ? (
        <p className="search-hint">Loading scenes…</p>
      ) : featured.length === 0 ? (
        <p className="search-hint">No scenes in the snapshot yet.</p>
      ) : (
        featured.map((b) => (
          <article key={b.id} className="scenez-featured-card">
            {b.logoSvg && <img className="scenez-featured-logo" src={b.logoSvg} alt="" loading="lazy" />}
            <h3 className="display">{b.name}</h3>
            <p className="scenez-featured-sub">
              {b.type}
              {b.neighborhood ? ` · ${b.neighborhood}` : ""}
            </p>
            {b.description && <p className="scenez-featured-desc">{b.description}</p>}
          </article>
        ))
      )}

      <h2 className="hub-section-title eyebrow">Directory</h2>
      {directory.length === 0 && businesses !== null && (
        <p className="search-hint">No clubs or groups in the snapshot yet.</p>
      )}
      {directory.map((b) => (
        <div key={b.id}><div className="dir-row">
          {b.logoSvg && <img className="dir-row-logo" src={b.logoSvg} alt="" loading="lazy" />}
          <span className="dir-row-main">
            <span className="dir-row-name">{b.name}</span>
            <span className="dir-row-sub">
              {b.type}
              {b.neighborhood ? ` · ${b.neighborhood}` : ""}
            </span>
          </span>
          {b.type === "group" && <button type="button" className="btn-word" aria-label={`Open ${b.name} membership`} aria-expanded={selectedClub===b.id} onClick={()=>setSelectedClub(selectedClub===b.id ? null : b.id)}>Club</button>}
          <HeartBtn kind="business" id={b.id} />
        </div>
        {b.type === "group" && selectedClub===b.id && <ClubRoom key={b.id} clubId={b.id}/>}</div>
      ))}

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
          style={{ "--btn-edge": "var(--red)" } as CSSProperties}
        >
          Post
        </button>
      </form>
      {(posts ?? []).map((p) => (
        <article key={p.id} className="board-post">
          <p className="board-post-body">{p.body}</p>
          <p className="board-post-meta mono">
            {p.author || "someone"}
            {p.kind ? ` · ${p.kind}` : ""}
          </p>
        </article>
      ))}
      {posts !== null && posts.length === 0 && (
        <p className="search-hint">No board posts yet — start one.</p>
      )}
    </div>
  );
}

/* ---------------- The Hub: wallet-like passes + Owner Desk ---------------- */
