import GlitzMarket from "../market/GlitzMarket";
import type { MarketTarget } from "../market/data";
import NeedzHub from "../needz/Directory";
import SectionMark from "../components/SectionMark";
import type { CSSProperties } from "react";
import { useEffect, useState, type FormEvent } from "react";
import { api } from "../api";
import { useStore, type HubName, type Nav } from "../store";
import PassWallet from "../passes/PassWallet";
import CreateClub from "../community/CreateClub";
import {useResource,staticPreview} from "../community/client";
import ClubRoom from "../community/ClubRoom";
import { HeartBtn } from "../worlds/Placez";
import { InboxButton, NotificationList, YouButton, YouMenu, type NotifRow } from "./Drawer";

// Full-screen hubs: Scenez, The Hub, Needz, Glitz. (Mizzed is its own
// component, rendered by App.) Header is title + close only — except the
// Scenez and Glitz headers, which also carry the inbox disc in their
// top-left (Tucker, Nov 29, 2026: inbox on by default in the hubs) and
// the glow avatar at their right (the avatar sits on top of the drawer;
// in the hubs it mirrors the inbox disc in the header). The disc opens
// the Notifications view inside the hub and the avatar opens the You
// view — the same rows and tab presentation as the drawer's tabs.

const TITLES: Record<string, string> = {
  scenez: "Scenez",
  hub: "The Hub",
  needz: "Needz",
  glitz: "Glitz",
};

const ACCENTS: Record<string, string> = {
  scenez: "var(--red)",
  hub: "var(--cyan)",
  needz: "var(--acid-green)",
  glitz: "var(--acid-yellow)",
};

export default function HubOverlay({
  hub,
  nav,
  badge,
  notifications,
  onInboxSeen,
  pendingMarket,
  clearPendingMarket,
  pendingClubId,
  clearPendingClub,
  pendingPassId,
  clearPendingPass,
}: {
  hub: HubName;
  nav: Nav;
  badge: number;
  notifications: NotifRow[];
  onInboxSeen: () => void;
  pendingMarket?: MarketTarget|null;
  clearPendingMarket?: () => void;
  pendingClubId?: string|null;
  clearPendingClub?: () => void;
  pendingPassId?: string|null;
  clearPendingPass?: () => void;
}) {
  const [view, setView] = useState<"main" | "notifications" | "you">("main");
  useEffect(() => setView("main"), [hub,pendingMarket]);
  useEffect(() => { if (hub==="scenez" && pendingClubId!=null) setView("main"); }, [hub,pendingClubId]);
  if (hub === "mizzed") return null; // App renders ./mizzed/Mizzed instead.
  const withInbox = hub === "scenez" || hub === "glitz";
  const openNotifs = () => {
    setView("notifications");
    onInboxSeen();
  };
  const hubTabs = (
    <div
      className="drawer-tabs"
      role="tablist"
      aria-label="Hub sections"
      style={{ "--drawer-accent": ACCENTS[hub] } as CSSProperties}
    >
      <button
        type="button"
        role="tab"
        aria-selected={view === "main"}
        className={`drawer-tab display${view === "main" ? " on" : ""}`}
        onClick={() => setView("main")}
      >
        {TITLES[hub].toUpperCase()}
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={view === "notifications"}
        className={`drawer-tab display${view === "notifications" ? " on" : ""}`}
        onClick={openNotifs}
      >
        Notifications
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={view === "you"}
        className={`drawer-tab display${view === "you" ? " on" : ""}`}
        onClick={() => setView("you")}
      >
        YOU
      </button>
    </div>
  );
  return (
    <div className="overlay" role="dialog" aria-label={TITLES[hub]}>
      <header
        className="overlay-header"
        style={{ "--overlay-accent": ACCENTS[hub] } as CSSProperties}
      >
        <div className="overlay-header-left">
          {withInbox && <InboxButton badge={badge} onClick={openNotifs} />}
          <span className="overlay-title display"><SectionMark name={hub} label={TITLES[hub]} /></span>
        </div>
        <div className="overlay-header-right">
          {withInbox && <YouButton onClick={() => setView("you")} />}
          <button type="button" className="overlay-close" onClick={nav.closeHub} aria-label={`Close ${TITLES[hub]}`}>
            ✕
          </button>
        </div>
      </header>
      <div className="overlay-body">
        {withInbox && view === "notifications" ? (
          <div>
            {hubTabs}
            <div className="hub-notif-list">
              <NotificationList notifications={notifications} />
            </div>
          </div>
        ) : withInbox && view === "you" ? (
          <div>
            {hubTabs}
            <YouMenu nav={nav} />
          </div>
        ) : (
          <>
            {hub === "scenez" && <ScenezHub pendingClubId={pendingClubId} clearPendingClub={clearPendingClub} />}
            {hub === "hub" && <PassWallet pendingPassId={pendingPassId} clearPendingPass={clearPendingPass} />}
            {hub === "needz" && <NeedzHub />}
            {hub === "glitz" && <GlitzMarket pendingMarket={pendingMarket} clearPendingMarket={clearPendingMarket}/>}
          </>
        )}
      </div>
    </div>
  );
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

function ScenezHub({pendingClubId,clearPendingClub}:{pendingClubId?:string|null;clearPendingClub?:()=>void}) {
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

  const clubData=useResource<{clubs:{id:string;name:string;description:string}[];featured:string[]}>("/api/club-directory",true);
  const directory=[
    ...(businesses ?? []).filter(b=>b.type==="group"),
    ...(clubData.data?.clubs ?? []).map(club=>({...club,type:"group",logoSvg:null,neighborhood:null}))
  ].sort((a,b)=>a.name.localeCompare(b.name));
  const [createdClub,setCreatedClub]=useState<string|null>(null);
  const openId=pendingClubId ?? createdClub;
  const [selectedClub,setSelectedClub] = useState<string|null>(null);
  useEffect(() => {
    if (openId==null || !businesses || (!staticPreview && !clubData.data)) return;
    if (createdClub && !clubData.data?.clubs.some(g=>g.id===createdClub)) return;
    const button=document.getElementById("scenez-club-"+openId);
    if (button) {
      setSelectedClub(openId);
      button.focus({preventScroll:true});
      button.scrollIntoView({block:"center"});
    } else toast("This club is unavailable.");
    setCreatedClub(null);
    if(pendingClubId!=null) clearPendingClub?.();
  },[openId,createdClub,pendingClubId,businesses,clubData.data,clearPendingClub,toast]);
  const featured=directory.filter(group=>clubData.data?.featured.includes(String(group.id)));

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
      {businesses === null || (!staticPreview && !clubData.data && !clubData.error) ? (
        <p className="search-hint">Loading scenes…</p>
      ) : clubData.error ? (
        <p className="search-hint">Featured selections are unavailable.</p>
      ) : featured.length === 0 ? (
        <p className="search-hint">No featured clubs yet.</p>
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
            <button className="btn-word" onClick={()=>{
              setSelectedClub(String(b.id));
              const button=document.getElementById("scenez-club-"+b.id);
              button?.focus({preventScroll:true});button?.scrollIntoView({block:"center"});
            }}>Open club</button>
          </article>
        ))
      )}

      <h2 className="hub-section-title eyebrow">Directory</h2>
      <CreateClub onCreated={id=>{setCreatedClub(id);clubData.refresh();}}/>
      {clubData.error && <p role="alert">Club selections could not load. <button className="btn-word" onClick={clubData.refresh}>Try again</button></p>}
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
          {b.type === "group" && <button id={`scenez-club-${b.id}`} type="button" className="btn-word" aria-label={`Open ${b.name} membership`} aria-expanded={selectedClub===String(b.id)} onClick={()=>setSelectedClub(selectedClub===String(b.id) ? null : String(b.id))}>Club</button>}
          <HeartBtn kind={typeof b.id==="number"?"business":"club"} id={b.id} />
        </div>
        {b.type === "group" && selectedClub===String(b.id) && <ClubRoom key={b.id} clubId={b.id} onFeature={clubData.refresh}/>}</div>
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
