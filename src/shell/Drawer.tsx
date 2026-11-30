import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { ReactNode } from "react";
import type { Detent, Nav, YouPage } from "../store";

export interface NotifRow {
  id: string;
  title: string;
  sub: string;
  onTap: () => void;
}

export type DrawerTabName = "world" | "notifications" | "you";

/* The inbox disc: one button, shared by the world drawers, the Home peek
   strip, and the Scenez/Glitz hub headers — same 34px disc in a 44px
   target, white tray glyph, cyan count badge, seated inside its surface. */
export function InboxButton({
  badge,
  onClick,
}: {
  badge: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className="drawer-inbox"
      onClick={onClick}
      aria-label={badge > 0 ? `Inbox, ${badge} notifications` : "Inbox"}
    >
      <span className="inbox-disc">
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 12h-6l-2 3h-4l-2-3H2" />
          <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
        </svg>
        {badge > 0 && <span className="inbox-badge mono">{badge}</span>}
      </span>
    </button>
  );
}

/* The You button: the glow avatar (standing design) — a 40px spectrum-
   ringed disc inside a 44px target, his photo with a person-glyph
   fallback where the image cannot load (the text-only preview payload
   purges binaries). One button, shared by the drawer lip (top-right,
   mirroring the inbox disc at top-left) and the Scenez/Glitz hub
   headers. Badge-free. */
export function YouButton({ onClick }: { onClick: () => void }) {
  const [avatarOk, setAvatarOk] = useState(true);
  return (
    <button
      type="button"
      className="glow-avatar"
      onClick={onClick}
      aria-label="You — open your menu"
    >
      <span className="glow-avatar-ring">
        <span className="glow-avatar-face">
          {avatarOk ? (
            <img
              src={`${import.meta.env.BASE_URL}you/avatar.jpg`}
              alt=""
              onError={() => setAvatarOk(false)}
            />
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21.5c.6-4.3 3.9-6.7 8-6.7s7.4 2.4 8 6.7" />
            </svg>
          )}
        </span>
      </span>
    </button>
  );
}

/* The avatar face on its own (no button) for the You menu's header row. */
function YouFace() {
  const [avatarOk, setAvatarOk] = useState(true);
  return (
    <span className="glow-avatar-ring" aria-hidden="true">
      <span className="glow-avatar-face">
        {avatarOk ? (
          <img
            src={`${import.meta.env.BASE_URL}you/avatar.jpg`}
            alt=""
            onError={() => setAvatarOk(false)}
          />
        ) : (
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21.5c.6-4.3 3.9-6.7 8-6.7s7.4 2.4 8 6.7" />
          </svg>
        )}
      </span>
    </span>
  );
}

interface YouMenuRow {
  label: string;
  glyph: ReactNode;
  onTap: () => void;
}

const rowGlyph = (paths: ReactNode, filled = false) => (
  <svg
    viewBox="0 0 24 24"
    width="21"
    height="21"
    fill={filled ? "currentColor" : "none"}
    stroke={filled ? "none" : "currentColor"}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {paths}
  </svg>
);

/* The You menu: the drawer's third view and the Scenez/Glitz hubs' You
   view — one shared list. A profile header (avatar + name + handle from
   GET /api/sandbox/me; until it lands the name reads "Tucker" and no
   handle is shown rather than an invented one), then the menu rows.
   Edit Profile / My Schedule / My Hearts / My Posts / Settings open the
   full-screen You pages via nav.openYou; My Passes opens the Hub;
   About opens the About overlay. Notifications is its own tab, never a
   row here. */
export function YouMenu({ nav }: { nav: Nav }) {
  const [me, setMe] = useState<{ name: string; handle: string | null } | null>(null);
  useEffect(() => {
    let live = true;
    fetch(`${import.meta.env.BASE_URL}api/sandbox/me`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!live || !d) return;
        const p = d.profile ?? d;
        const rawHandle = p.handle ?? p.username ?? null;
        setMe({
          name: p.displayName ?? p.name ?? "Tucker",
          handle: rawHandle ? `@${String(rawHandle).replace(/^@/, "")}` : null,
        });
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  const page = (p: YouPage) => () => nav.openYou(p);
  const rows: YouMenuRow[] = [
    {
      label: "Edit Profile",
      glyph: rowGlyph(<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />),
      onTap: page("edit-profile"),
    },
    {
      label: "My Schedule",
      glyph: rowGlyph(
        <>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18" />
          <path d="M8 3v4" />
          <path d="M16 3v4" />
        </>
      ),
      onTap: page("schedule"),
    },
    {
      label: "My Hearts",
      glyph: rowGlyph(
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />,
        true
      ),
      onTap: page("hearts"),
    },
    {
      label: "My Posts",
      glyph: rowGlyph(
        <>
          <path d="M7 3h7l4 4v14H7z" />
          <path d="M14 3v4h4" />
          <path d="M9.5 12.5h5" />
          <path d="M9.5 16h5" />
        </>
      ),
      onTap: page("posts"),
    },
    {
      label: "My Passes",
      glyph: rowGlyph(
        <>
          <path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6z" />
          <path d="M13.5 7v2" />
          <path d="M13.5 11v2" />
          <path d="M13.5 15v2" />
        </>
      ),
      onTap: () => nav.openHub("hub"),
    },
    {
      label: "Settings",
      glyph: rowGlyph(
        <>
          <circle cx="12" cy="12" r="3.2" />
          <path d="M12 2.8v2.7" />
          <path d="M12 18.5v2.7" />
          <path d="M2.8 12h2.7" />
          <path d="M18.5 12h2.7" />
          <path d="M5.2 5.2l1.9 1.9" />
          <path d="M16.9 16.9l1.9 1.9" />
          <path d="M18.8 5.2l-1.9 1.9" />
          <path d="M7.1 16.9l-1.9 1.9" />
        </>
      ),
      onTap: page("settings"),
    },
    {
      label: "About",
      glyph: rowGlyph(
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5.5" />
          <path d="M12 7.4h.01" />
        </>
      ),
      onTap: () => nav.openAbout(),
    },
  ];

  return (
    <div className="you-menu">
      <div className="you-profile">
        <YouFace />
        <span className="you-profile-main">
          <span className="you-profile-name">{me?.name ?? "Tucker"}</span>
          {me?.handle && <span className="you-profile-handle">{me.handle}</span>}
        </span>
      </div>
      {rows.map((r) => (
        <button key={r.label} type="button" className="you-row" onClick={r.onTap}>
          <span className="you-row-glyph">{r.glyph}</span>
          <span className="you-row-label">{r.label}</span>
          <span className="you-row-chev" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </button>
      ))}
    </div>
  );
}

/* The notifications rows, identical in the drawer tab and inside the hubs. */
export function NotificationList({
  notifications,
}: {
  notifications: NotifRow[];
}) {
  return (
    <>
      <p className="notif-note mono">Sandbox sample notifications</p>
      {notifications.map((n) => (
        <button key={n.id} type="button" className="notif-row" onClick={n.onTap}>
          <span className="notif-main">
            <span className="notif-title">{n.title}</span>
            <span className="notif-sub">{n.sub}</span>
          </span>
          <span className="notif-sample mono">Sample</span>
        </button>
      ))}
    </>
  );
}

export default function Drawer({
  worldName,
  accent,
  detent,
  onCycleDetent,
  tab,
  onTab,
  badge,
  onInbox,
  notifications,
  onYou,
  youMenu,
  homeMode = false,
  onStripTap,
  children,
}: {
  worldName: string;
  accent: string;
  detent: Detent;
  onCycleDetent: () => void;
  tab: DrawerTabName;
  onTab: (t: DrawerTabName) => void;
  badge: number;
  onInbox: () => void;
  notifications: NotifRow[];
  /* The avatar tap: raises the sheet to rest on its YOU view (the menu
     list). The avatar rides the lip's top-right in every sheet state,
     mirroring the inbox disc at top-left. */
  onYou: () => void;
  youMenu: ReactNode;
  /* Home renders the same sheet collapsed to its peek strip: inbox disc,
     the HOME label, and TAP TO ENTER in the lip; the strip tap enters the
     first world. Raised onto the Notifications tab it is the plain sheet. */
  homeMode?: boolean;
  onStripTap?: () => void;
  children: ReactNode;
}) {
  // The sheet's own scroller starts at the top whenever the sheet changes
  // mode — a card opening into the full sheet must never inherit an offset.
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [detent, tab, worldName]);
  const strip = homeMode && tab === "world";
  return (
    <section
      className={`drawer detent-${detent}${strip ? " drawer-strip" : ""}`}
      style={{ "--drawer-accent": accent } as CSSProperties}
      aria-label={`${worldName} drawer`}
    >
      <div className="drawer-rim" aria-hidden="true" />
      <div className="drawer-lip">
        <InboxButton badge={badge} onClick={onInbox} />
        {strip ? (
          <button
            type="button"
            className="drawer-strip-btn"
            onClick={onStripTap}
            aria-label="Tap to enter"
          >
            <span className="drawer-strip-label display">{worldName}</span>
            <span className="handle-bar" aria-hidden="true" />
            <span className="drawer-strip-hint">Tap to enter</span>
          </button>
        ) : (
          <button
            type="button"
            className="drawer-handle"
            onClick={onCycleDetent}
            aria-label="Resize drawer"
          >
            <span className="handle-bar" aria-hidden="true" />
          </button>
        )}
        <YouButton onClick={onYou} />
      </div>

      <div className="drawer-scroll" ref={scrollRef}>
        <div className="drawer-tabs" role="tablist" aria-label="Drawer sections">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "world"}
            className={`drawer-tab display${tab === "world" ? " on" : ""}`}
            onClick={() => onTab("world")}
          >
            {worldName}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "notifications"}
            className={`drawer-tab display${tab === "notifications" ? " on" : ""}`}
            onClick={() => onTab("notifications")}
          >
            Notifications
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "you"}
            className={`drawer-tab display${tab === "you" ? " on" : ""}`}
            onClick={() => onTab("you")}
          >
            YOU
          </button>
        </div>

        {tab === "world" ? (
          <div className="drawer-content">{children}</div>
        ) : tab === "notifications" ? (
          <div className="drawer-content">
            <NotificationList notifications={notifications} />
          </div>
        ) : (
          <div className="drawer-content">{youMenu}</div>
        )}
      </div>
    </section>
  );
}
