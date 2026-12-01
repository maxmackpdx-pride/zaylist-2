import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Nav, YouPage } from "../store";
import UserAvatar from "../components/UserAvatar";
import { InboxContent, type InboxState } from "../inbox/Inbox";
import { createContext, useContext } from "react";
import { getMe, getProfile, type YouProfile } from "../you/youApi";

/* This module now holds the shared sheet pieces the unified map dock
   (shell/Dock.tsx) and the Scenez/Glitz hub headers both use: the inbox
   disc, the glow-avatar You button, the You menu, the notifications
   list, and the notification row types. The sheet itself — lip, reveal,
   rail, app shelf — lives in Dock.tsx since the Map Dock integration
   (Nov 29, 2026) merged the drawer and the dock into one glass shell. */

/* A notification's typed target: the actual object the row concerns.
   App resolves the target into a navigation (pending-id deep link, the
   same pattern as event/business deep links) — no row is a dead end. */
export const InboxStatus = createContext<InboxState["state"]>("loading");
export type NotifKind = "mizzed" | "ride" | "house" | "gig" | "pass" | "afterz" | "zaydark" | "giftz" | "sellz" | "message";
export interface NotifTarget {
  kind: NotifKind;
  refId: string | number;
}

export interface NotifRow {
  id: string;
  title: string;
  unread?: boolean;
  sub: string;
  target: NotifTarget;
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

/* The You button: the glow avatar (standing design) — a 40px disc inside
   a 44px target, badge-free, shared by the drawer lip (top-right,
   mirroring the inbox disc at top-left) and the Scenez/Glitz hub
   headers. The glow is the member's flag ring from production's system
   (ported: shared/avatarRings + components/UserAvatar), driven by the
   stored profile — the drawer's avatar, the You menu header and Edit
   Profile all render the same data-ring mechanism. Face resolution
   follows production's order (uploaded photo → preset choice) with the
   sandbox's stand-in: the house photo (public/you/avatar.jpg) serves as
   the photo until the member picks a face of their own. */
function useYouProfile(): YouProfile | null {
  const [profile, setProfile] = useState<YouProfile | null>(null);
  useEffect(() => {
    let live = true;
    const load = () => {
      getProfile()
        .then((p) => { if (live) setProfile(p); })
        .catch(() => {});
    };
    load();
    window.addEventListener("you-profile-changed", load);
    return () => {
      live = false;
      window.removeEventListener("you-profile-changed", load);
    };
  }, []);
  return profile;
}

function profileFace(profile: YouProfile | null) {
  return {
    photoUrl: profile?.avatar ?? null,
    avatarChoice: profile?.avatarChoice ?? null,
    displayName: profile?.displayName ?? null,
    avatarRing: profile?.avatarRing ?? null,
  };
}

export function YouButton({ onClick, size = 40 }: { onClick: () => void; size?: number }) {
  const profile = useYouProfile();
  return (
    <button
      type="button"
      className="glow-avatar"
      onClick={onClick}
      aria-label="You — open your menu"
    >
      <UserAvatar {...profileFace(profile)} size={size} />
    </button>
  );
}

/* The avatar face on its own (no button) for the You menu's header row. */
function YouFace() {
  const profile = useYouProfile();
  return <UserAvatar {...profileFace(profile)} size={40} />;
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
    let sequence=0;
    const load = () => {
      const current=++sequence;
      getMe().then(({profile}) => {
        if (live && sequence===current) setMe({name: profile.displayName || "Guest", handle: profile.handle ? "@" + profile.handle.replace(/^@/, "") : null});
      }).catch(() => { if(live && sequence===current) setMe(null); });
    };
    load();
    window.addEventListener("you-profile-changed",load);
    return () => {live=false;window.removeEventListener("you-profile-changed",load);};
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
          <span className="you-profile-name">{me?.name ?? (import.meta.env.VITE_PREVIEW ? "Tucker" : "Guest")}</span>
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
  const status = useContext(InboxStatus);
  if (!import.meta.env.VITE_PREVIEW) return <InboxContent rows={notifications} state={status} />;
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

