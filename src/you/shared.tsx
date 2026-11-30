import { eventDate } from "../shared/pacific";
import { useEffect, useState } from "react";
import { getMe, type YouCounts, type YouMe, type YouProfile } from "./youApi";
import UserAvatar from "../components/UserAvatar";
import type { YouPage } from "./YouOverlay";

export const TZ = "America/Los_Angeles";

export function fmtDayTime(iso: string): string {
  const d = eventDate(iso);
  if (isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    timeZone: TZ, weekday: "short", month: "short", day: "numeric",
    hour: "numeric", minute: "2-digit",
  }).format(d);
}

export function fmtDay(iso: string): string {
  // A bare year (e.g. memberSince "2026") stays a year — never a fake date.
  if (/^\d{4}$/.test(iso.trim())) return iso.trim();
  const d = eventDate(iso);
  if (isNaN(d.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    timeZone: TZ, month: "short", day: "numeric", year: "numeric",
  }).format(d);
}

export function useMe(): { me: YouMe | null; refresh: () => void } {
  const [me, setMe] = useState<YouMe | null>(null);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const changed = () => setTick(t => t+1);
    window.addEventListener("you-profile-changed",changed);
    return () => window.removeEventListener("you-profile-changed",changed);
  },[]);
  useEffect(() => {
    let live = true;
    getMe()
      .then((m) => { if (live) setMe(m); })
      .catch(() => { if (live) setMe(null); });
    return () => { live = false; };
  }, [tick]);
  return { me, refresh: () => setTick((t) => t + 1) };
}

// The face, on production's renderer (components/UserAvatar): the flag
// ring is the profile's stored choice, rendered through the same
// data-ring mechanism production uses. Face resolution follows
// production's order — the member's uploaded photo first, then their
// preset choice — with the sandbox's one stand-in layer: when the
// profile has neither a photo nor a preset choice, the house avatar
// photo that ships with the build stands in as the photo (it may not
// load in the text-only preview payload; UserAvatar's own fallback disc
// covers that). ring={false} renders the face with no glow.
export function AvatarFace({
  profile, size = 44, ring = true,
}: {
  profile: YouProfile | null;
  size?: number;
  ring?: boolean;
}) {
  const photoUrl = profile?.avatar ?? null;
  return (
    <UserAvatar
      photoUrl={photoUrl}
      avatarChoice={profile?.avatarChoice ?? null}
      displayName={profile?.displayName ?? null}
      avatarRing={ring ? profile?.avatarRing ?? null : "none"}
      size={size}
    />
  );
}

const NAV_ITEMS: { page: YouPage; label: string; countKey?: keyof YouCounts }[] = [
  { page: "edit-profile", label: "Profile" },
  { page: "schedule", label: "Schedule", countKey: "rsvps" },
  { page: "hearts", label: "Hearts", countKey: "hearts" },
  { page: "posts", label: "Posts", countKey: "posts" },
  { page: "settings", label: "Settings" },
];

// The You menu strip: every page reachable from every page, counts riding
// along from /me. A null count renders a dash — never an invented number.
export function YouNav({
  page, counts, onNavigate,
}: {
  page: YouPage;
  counts: YouCounts | null;
  onNavigate: (page: YouPage) => void;
}) {
  return (
    <nav className="you-nav" aria-label="You">
      {NAV_ITEMS.map((item) => {
        const active = item.page === page;
        const count = item.countKey ? counts?.[item.countKey] : undefined;
        return (
          <button
            key={item.page}
            type="button"
            className={`you-nav-item${active ? " on" : ""}`}
            aria-current={active ? "page" : undefined}
            onClick={() => { if (!active) onNavigate(item.page); }}
          >
            <span className="you-nav-label">{item.label}</span>
            {item.countKey && (
              <span className="you-nav-count mono">{count == null ? "—" : count}</span>
            )}
          </button>
        );
      })}
    </nav>
  );
}

// Identity block used at the top of the list pages: face, name, handle,
// and the member-since line when the back end has one.
export function YouIdentity({ profile }: { profile: YouProfile | null }) {
  const name = profile?.displayName?.trim() || "You";
  const handle = profile?.handle?.trim();
  return (
    <div className="you-identity">
      <AvatarFace profile={profile} size={52} />
      <div className="you-identity-text">
        <span className="you-identity-name display">{name}</span>
        <span className="you-identity-sub mono">
          {handle ? `@${handle.replace(/^@/, "")}` : "No handle yet"}
          {profile?.memberSince ? ` · member since ${fmtDay(profile.memberSince)}` : ""}
        </span>
      </div>
    </div>
  );
}
