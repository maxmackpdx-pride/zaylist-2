import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import "./admin.css";

// The Owner Desk — the sandbox's admin surface, mounted as the Hub's
// Owner Desk tab content. The sandbox has a single user, the owner, so
// this desk is owner-only by construction: in the permissions tree a
// surface a role cannot see is ABSENT, not locked, and here there is
// simply no one else. Every number comes from the sandbox server's
// admin endpoints (snapshot counts + sandbox store activity); a value
// with no real source renders as a dash, never a faked zero.

type Overview = {
  events: { total: number; next7Days: number };
  places: number;
  destinations: { total: number; featured: number };
  gigs: number;
  housing: number;
  sellz: number;
  activity: {
    hearts: number;
    rsvps: number;
    checkins: number;
    buddyMarks: number;
    ratings: number;
    waypoints: number;
    mizzedPosts: number;
    mizzedReplies: number;
    boardPosts: number;
    youPosts: number;
  };
  you: { profilePresent: boolean; profileSample: boolean; settingsPresent: boolean };
  signups90Days: number | null;
};

type QueueItem = {
  kind: "mizzed" | "board" | "waypoint";
  id: number;
  author: string;
  text: string;
  context: string;
  sample: boolean;
  createdAt: string;
};

type WorldContent = { world: string; label: string; stats: Record<string, number> };

async function getJson<T>(url: string): Promise<T> {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return (await r.json()) as T;
}

function useAdmin<T>(url: string): { data: T | null; error: boolean } {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let live = true;
    getJson<T>(url)
      .then((d) => {
        if (live) setData(d);
      })
      .catch(() => {
        if (live) setError(true);
      });
    return () => {
      live = false;
    };
  }, [url]);
  return { data, error };
}

const dash = (v: number | null | undefined) => (v == null ? "—" : String(v));

function Stat({
  value,
  label,
  color,
  small,
}: {
  value: number | null;
  label: string;
  color: string;
  small?: boolean;
}) {
  return (
    <div className={`admin-stat${small ? " admin-stat-small" : ""}`}>
      <span className="admin-stat-num" style={{ "--stat-color": color } as CSSProperties}>
        {dash(value)}
      </span>
      <span className="admin-stat-label" style={{ "--stat-color": color } as CSSProperties}>
        {label}
      </span>
    </div>
  );
}

const KIND_LABEL: Record<QueueItem["kind"], string> = {
  mizzed: "Mizzed",
  board: "Board",
  waypoint: "Trail tip",
};
const KIND_COLOR: Record<QueueItem["kind"], string> = {
  mizzed: "var(--magenta)",
  board: "var(--cyan)",
  waypoint: "var(--orange)",
};
const STAT_LABEL: Record<string, string> = {
  places: "Places",
  eventsLive: "Events live",
  gigs: "Gigs",
  scenes: "Scenes",
  destinations: "Destinations",
  waypoints: "Waypoints",
  checkins: "Check-ins",
  housingPosts: "Housing posts",
  mizzedPosts: "Mizzed posts",
  boardPosts: "Board posts",
};

export default function AdminDesk() {
  const overview = useAdmin<Overview>("/api/sandbox/admin/overview");
  const content = useAdmin<{ worlds: WorldContent[] }>("/api/sandbox/admin/content");
  const [queue, setQueue] = useState<QueueItem[] | null>(null);
  const [queueError, setQueueError] = useState(false);
  const [removing, setRemoving] = useState<string | null>(null);
  const [removeError, setRemoveError] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    getJson<{ queue: QueueItem[] }>("/api/sandbox/admin/moderation")
      .then((d) => {
        if (live) setQueue(d.queue);
      })
      .catch(() => {
        if (live) setQueueError(true);
      });
    return () => {
      live = false;
    };
  }, []);

  const remove = async (item: QueueItem) => {
    const key = `${item.kind}:${item.id}`;
    setRemoving(key);
    setRemoveError(null);
    try {
      const r = await fetch("/api/sandbox/admin/moderation/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: item.kind, id: item.id }),
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const d = (await r.json()) as { removed: number; queue: QueueItem[] };
      setQueue(d.queue);
    } catch {
      // Fail visibly — the row stays in the queue; nothing is hidden.
      setRemoveError("Could not remove that item — it is still in the queue. Try again.");
    } finally {
      setRemoving(null);
    }
  };

  const o = overview.data;
  const a = o?.activity;

  return (
    <div className="admin-desk">
      <div className="stub-note">
        <b>OWNER VIEW</b>
        This is the sandbox owner view. The sandbox has one user — the owner — so this
        desk is owner-only by construction: a surface a role cannot see is absent, not
        locked. Counts are real, from the snapshot and the sandbox store; moderation
        removes sandbox rows only — the snapshot is read-only and untouchable.
      </div>

      <h3 className="admin-subhead eyebrow">Overview</h3>
      {overview.error ? (
        <p className="search-hint">Owner data unavailable — the admin endpoints did not answer.</p>
      ) : o === null ? (
        <p className="search-hint">Loading the desk…</p>
      ) : (
        <>
          <div className="admin-stats">
            <Stat value={o.events.total} label="Eventz · Live" color="var(--cyan)" />
            <Stat value={o.events.next7Days} label="Eventz · Next 7 days" color="var(--cyan)" />
            <Stat value={o.places} label="Placez to back" color="var(--acid-green)" />
            <Stat value={o.destinations.total} label="Destinations" color="var(--orange)" />
            <Stat value={o.destinations.featured} label="Featured destinations" color="var(--orange)" />
            <Stat value={o.gigs} label="Gigz" color="var(--violet)" />
            <Stat value={o.housing} label="Housing posts" color="var(--afterz-yellow)" />
            <Stat value={o.sellz} label="Sellz posts" color="var(--magenta)" />
            <Stat value={o.signups90Days} label="Sign-ups · Rolling 90 days" color="var(--magenta)" />
          </div>
          <p className="admin-footnote">
            Sign-ups show a dash on purpose: there is no sign-up source in the sandbox —
            sign-up measurement is Astra's build, and the desk will not invent the number.
          </p>

          <h4 className="admin-subhead eyebrow">Sandbox activity</h4>
          <div className="admin-stats">
            <Stat small value={a!.hearts} label="Hearts" color="var(--ink)" />
            <Stat small value={a!.rsvps} label="RSVPs" color="var(--ink)" />
            <Stat small value={a!.checkins} label="Check-ins" color="var(--ink)" />
            <Stat small value={a!.buddyMarks} label="Buddy marks" color="var(--ink)" />
            <Stat small value={a!.ratings} label="Ratings" color="var(--ink)" />
            <Stat small value={a!.waypoints} label="Trail tips" color="var(--ink)" />
            <Stat small value={a!.mizzedPosts} label="Mizzed posts" color="var(--ink)" />
            <Stat small value={a!.mizzedReplies} label="Mizzed replies" color="var(--ink)" />
            <Stat small value={a!.boardPosts} label="Board posts" color="var(--ink)" />
            <Stat small value={a!.youPosts} label="Your posts" color="var(--ink)" />
          </div>
          <p className="admin-you-line mono">
            You system: profile {o.you.profilePresent ? "present" : "absent"}
            {o.you.profilePresent && o.you.profileSample ? " (seeded sample)" : ""} ·
            settings {o.you.settingsPresent ? "present" : "absent"}
          </p>
        </>
      )}

      <h3 className="admin-subhead eyebrow">Moderation</h3>
      {queueError ? (
        <p className="search-hint">Moderation queue unavailable — the admin endpoints did not answer.</p>
      ) : queue === null ? (
        <p className="search-hint">Loading the queue…</p>
      ) : queue.length === 0 ? (
        <p className="search-hint">Queue is empty — nothing sandbox-owned to review.</p>
      ) : (
        <>
          {removeError && <p className="admin-error">{removeError}</p>}
          {queue.map((item) => {
            const key = `${item.kind}:${item.id}`;
            return (
              <article key={key} className="admin-mod-row">
                <div className="admin-mod-main">
                  <p className="admin-mod-meta">
                    <span
                      className="admin-kind-chip"
                      style={{ "--chip-color": KIND_COLOR[item.kind] } as CSSProperties}
                    >
                      {KIND_LABEL[item.kind]}
                    </span>
                    {item.sample && <span className="admin-sample-chip">Sample</span>}
                    <span className="admin-mod-author">
                      {item.author}
                      {item.context ? ` · ${item.context}` : ""}
                    </span>
                  </p>
                  <p className="admin-mod-text">{item.text}</p>
                </div>
                <button
                  type="button"
                  className="btn-word admin-remove"
                  style={{ "--btn-edge": "var(--red)" } as CSSProperties}
                  disabled={removing === key}
                  onClick={() => remove(item)}
                >
                  {removing === key ? "Removing…" : "Remove"}
                </button>
              </article>
            );
          })}
          <p className="admin-footnote">
            Removing deletes the row from the sandbox store for good — there is no
            restore. Snapshot content never appears here; it cannot be removed.
          </p>
        </>
      )}

      <h3 className="admin-subhead eyebrow">Content by world</h3>
      {content.error ? (
        <p className="search-hint">Content summary unavailable — the admin endpoints did not answer.</p>
      ) : content.data === null ? (
        <p className="search-hint">Loading content…</p>
      ) : (
        content.data.worlds.map((w) => (
          <div key={w.world} className="admin-world-row">
            <span className="admin-world-name display">{w.label}</span>
            <span className="admin-world-stats">
              {Object.entries(w.stats).map(([k, v]) => (
                <span key={k} className="admin-world-stat">
                  <b>{dash(v)}</b> {STAT_LABEL[k] ?? k}
                </span>
              ))}
            </span>
          </div>
        ))
      )}
    </div>
  );
}
