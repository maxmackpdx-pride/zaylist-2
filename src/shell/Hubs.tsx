import type { CSSProperties } from "react";
import { useEffect, useState, type FormEvent } from "react";
import { api } from "../api";
import { useStore, type HubName, type Nav } from "../store";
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
}: {
  hub: HubName;
  nav: Nav;
  badge: number;
  notifications: NotifRow[];
  onInboxSeen: () => void;
}) {
  const [view, setView] = useState<"main" | "notifications" | "you">("main");
  useEffect(() => setView("main"), [hub]);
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
          <span className="overlay-title display">{TITLES[hub]}</span>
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
            {hub === "scenez" && <ScenezHub />}
            {hub === "hub" && <TheHub />}
            {hub === "needz" && <NeedzHub />}
            {hub === "glitz" && <GlitzHub />}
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

  const directory = (businesses ?? []).filter(
    (b) => b.type === "group" || b.type === "bar" || b.type === "venue"
  );
  const groups = directory.filter((b) => b.type === "group");
  const featured = (groups.length >= 3 ? groups : directory).slice(0, 3);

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
        <div key={b.id} className="dir-row">
          {b.logoSvg && <img className="dir-row-logo" src={b.logoSvg} alt="" loading="lazy" />}
          <span className="dir-row-main">
            <span className="dir-row-name">{b.name}</span>
            <span className="dir-row-sub">
              {b.type}
              {b.neighborhood ? ` · ${b.neighborhood}` : ""}
            </span>
          </span>
          <HeartBtn kind="business" id={b.id} />
        </div>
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

function QrPlaceholder({ seed }: { seed: number }) {
  const cells = Array.from({ length: 49 }, (_, i) => (i * 7 + seed * 13 + ((i / 7) | 0) * 3) % 3 !== 0);
  return (
    <div className="qr" aria-hidden="true">
      {cells.map((on, i) => (
        <i key={i} className={on ? "on" : undefined} />
      ))}
    </div>
  );
}

function TheHub() {
  return (
    <div>
      <h2 className="hub-section-title eyebrow">Guest Passes</h2>
      {[1, 2].map((n) => (
        <article key={n} className="pass-card">
          <div className="pass-card-main">
            <p className="display pass-card-title">Guest Pass {n}</p>
            <p className="pass-card-sub">Sandbox pass — not a real ticket.</p>
          </div>
          <QrPlaceholder seed={n} />
        </article>
      ))}
      <div className="stub-note">
        <b>SIMULATED</b>
        Passes here are sandbox stubs. The full app issues real, scannable guest passes.
      </div>

      <h2 className="hub-section-title eyebrow">Owner Desk</h2>
      <div className="stub-note">
        <b>SIMULATED</b>
        The Owner Desk — listings, doors, and payouts for venue owners — is a stub in the
        sandbox. Nothing here is connected to a real account.
      </div>
    </div>
  );
}

/* ---------------- Needz: the director ---------------- */

const NEEDZ_TYPES = new Set(["nonprofit", "healthcare", "service"]);

const NEEDZ_CATS: { label: string; keys?: string[]; type?: string }[] = [
  { label: "Food", keys: ["food", "meal", "pantry", "grocer", "kitchen", "hunger"] },
  { label: "Housing Help", keys: ["housing", "shelter", "rent", "tenant", "eviction", "homeless"] },
  { label: "Health & Dental", keys: ["health", "dental", "clinic", "medical", "care"] },
  { label: "Pet Help", keys: ["pet", "animal", "dog", "vet"] },
  { label: "Legal Help", keys: ["legal", "law", "rights", "attorney"] },
  { label: "Community", keys: ["community", "center", "support", "lgbtq", "queer"] },
  { label: "Services", type: "service" },
];

function NeedzHub() {
  const businesses = useAsync(() => api.businesses());
  const [cat, setCat] = useState<string | null>(null);
  const [openId, setOpenId] = useState<number | null>(null);

  const base = (businesses ?? []).filter((b) => NEEDZ_TYPES.has(b.type));
  const active = NEEDZ_CATS.find((c) => c.label === cat);
  const rows = !active
    ? base
    : base.filter((b) => {
        if (active.type) return b.type === active.type;
        const hay = `${b.name} ${b.type} ${b.description ?? ""} ${b.neighborhood ?? ""}`.toLowerCase();
        return (active.keys ?? []).some((k) => hay.includes(k));
      });

  return (
    <div>
      <p className="needz-intro">
        Tell us what you need and we will point you at the right door — real Portland
        resources from the directory, no runaround.
      </p>

      <h2 className="hub-section-title eyebrow">What do you need?</h2>
      <div className="needz-cats">
        <button
          type="button"
          className={`needz-cat${cat === null ? " on" : ""}`}
          onClick={() => setCat(null)}
          aria-pressed={cat === null}
        >
          Everything
        </button>
        {NEEDZ_CATS.map((c) => (
          <button
            key={c.label}
            type="button"
            className={`needz-cat${cat === c.label ? " on" : ""}`}
            onClick={() => setCat(cat === c.label ? null : c.label)}
            aria-pressed={cat === c.label}
          >
            {c.label}
          </button>
        ))}
      </div>

      {businesses === null ? (
        <p className="search-hint">Loading resources…</p>
      ) : rows.length === 0 ? (
        <p className="search-hint">No matches in the sandbox directory for that need yet.</p>
      ) : (
        rows.map((b) => (
          <div key={b.id} className="needz-row-wrap">
            <button
              type="button"
              className="needz-row"
              onClick={() => setOpenId(openId === b.id ? null : b.id)}
              aria-expanded={openId === b.id}
            >
              <span className="dir-row-main">
                <span className="dir-row-name">{b.name}</span>
                <span className="dir-row-sub">
                  {b.type}
                  {b.neighborhood ? ` · ${b.neighborhood}` : ""}
                </span>
              </span>
              <span className="needz-row-caret" aria-hidden="true">
                {openId === b.id ? "−" : "+"}
              </span>
            </button>
            {openId === b.id && (
              <div className="needz-detail">
                {b.description && <p>{b.description}</p>}
                {b.address && <p className="needz-detail-addr">{b.address}</p>}
                {b.hours && <p className="needz-detail-addr">{b.hours}</p>}
                {b.website && (
                  <p>
                    <a href={b.website} target="_blank" rel="noreferrer">
                      Website
                    </a>
                  </p>
                )}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

/* ---------------- Glitz: Artitz / Gifts / Sellz ---------------- */

function GlitzHub() {
  const [tab, setTab] = useState<"artitz" | "gifts" | "sellz">("sellz");
  const sellz = useAsync(() => api.sellz());

  return (
    <div>
      <div className="glitz-tabs" role="tablist" aria-label="Glitz sections">
        {(
          [
            { key: "artitz", label: "Artitz" },
            { key: "gifts", label: "Gifts" },
            { key: "sellz", label: "Sellz" },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            className={`glitz-tab display${tab === t.key ? " on" : ""}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "artitz" && (
        <div className="stub-note">
          <b>GALLERY STUB</b>
          Artitz is a labeled placeholder in the sandbox — artist galleries land with the
          full app.
        </div>
      )}

      {tab === "gifts" && (
        <div className="stub-note">
          <b>NO GIFTS YET</b>
          There are no gifts in the sandbox snapshot. When someone sends you one in the full
          app, it lands here.
        </div>
      )}

      {tab === "sellz" && (
        <div>
          {sellz === null ? (
            <p className="search-hint">Loading listings…</p>
          ) : sellz.length === 0 ? (
            <p className="search-hint">No listings in the sandbox snapshot.</p>
          ) : (
            sellz.map((s: any) => (
              <article key={s.id} className="sellz-row">
                <span className="dir-row-main">
                  <span className="dir-row-name">{s.title || s.name || "Listing"}</span>
                  {(s.description || s.location) && (
                    <span className="dir-row-sub">{s.description || s.location}</span>
                  )}
                </span>
                {(s.price ?? s.compensation) != null && (
                  <span className="sellz-price mono">
                    {typeof (s.price ?? s.compensation) === "number"
                      ? `$${s.price ?? s.compensation}`
                      : s.price ?? s.compensation}
                  </span>
                )}
              </article>
            ))
          )}
        </div>
      )}

      <div className="stub-note glitz-map-note">
        <b>MAP DORMANT</b>
        Map wakes when a location is shared.
      </div>
    </div>
  );
}
