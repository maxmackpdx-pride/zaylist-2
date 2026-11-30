// You back end client — profile, settings, and the /me summary.
// Server mode talks to the sandbox server's /api/sandbox/* You endpoints.
// Preview builds (VITE_PREVIEW) have no server, so profile/settings persist
// in localStorage under dedicated keys and /me is composed from the same
// local sources the pages use. In server mode a failed GET falls back to
// the localStorage mirror (last good copy) so the pages never hard-crash
// while the back end is landing; a failed PUT throws so the pages can show
// an honest error instead of pretending a save happened.
import { api } from "../api";
import {
  normalizeAvatarChoice,
  normalizeAvatarRing,
  type AvatarRingId,
} from "../shared/avatarRings";

export interface YouProfile {
  displayName: string;
  handle: string;
  bio: string;
  pronouns: string;
  location: string;
  links: string[];
  avatar: string | null; // data URL, or null → preset choice / house avatar photo
  avatarRing: AvatarRingId; // production's flag-ring registry (shared/avatarRings)
  avatarChoice: number | null; // production preset face id 1–22, or null → house photo
  memberSince: string | null; // ISO date, server-owned
}

export interface YouSettings {
  notifyReplies: boolean;
  notifyRides: boolean;
  notifyEvents: boolean;
  calmMode: boolean;
  showPresence: boolean;
  shareLocation: boolean;
}

export interface YouCounts {
  hearts: number | null;
  rsvps: number | null;
  posts: number | null;
  passes: number | null;
}

export interface YouMe {
  profile: YouProfile;
  counts: YouCounts;
}

export const EMPTY_PROFILE: YouProfile = {
  displayName: "",
  handle: "",
  bio: "",
  pronouns: "",
  location: "",
  links: [],
  avatar: null,
  avatarRing: "none",
  avatarChoice: null,
  memberSince: null,
};

export const DEFAULT_SETTINGS: YouSettings = {
  notifyReplies: true,
  notifyRides: true,
  notifyEvents: true,
  calmMode: false,
  showPresence: true,
  shareLocation: false,
};

const PREVIEW = !!import.meta.env.VITE_PREVIEW;
const LS_PROFILE = "zaylist-you-profile-v1";
const LS_SETTINGS = "zaylist-you-settings-v1";

async function j<T>(url: string, init?: RequestInit): Promise<T> {
  const r = await fetch(url, { headers: { "Content-Type": "application/json" }, ...init });
  if (!r.ok) throw new Error(`${url} -> ${r.status}`);
  return r.json() as Promise<T>;
}

function lsRead<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
function lsWrite(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode — the in-memory copy still serves this session */
  }
}

function normProfile(p: Partial<YouProfile> | null | undefined): YouProfile {
  if (!p) return { ...EMPTY_PROFILE };
  return {
    displayName: String(p.displayName ?? ""),
    handle: String(p.handle ?? ""),
    bio: String(p.bio ?? ""),
    pronouns: String(p.pronouns ?? ""),
    location: String(p.location ?? ""),
    links: Array.isArray(p.links) ? p.links.map((l) => String(l)).slice(0, 5) : [],
    avatar: typeof p.avatar === "string" && p.avatar ? p.avatar : null,
    avatarRing: normalizeAvatarRing(p.avatarRing),
    avatarChoice: normalizeAvatarChoice(p.avatarChoice),
    memberSince: typeof p.memberSince === "string" && p.memberSince ? p.memberSince : null,
  };
}

function normSettings(s: Partial<YouSettings> | null | undefined): YouSettings {
  if (!s) return { ...DEFAULT_SETTINGS };
  const out = { ...DEFAULT_SETTINGS };
  (Object.keys(DEFAULT_SETTINGS) as (keyof YouSettings)[]).forEach((k) => {
    if (typeof s[k] === "boolean") out[k] = s[k] as boolean;
  });
  return out;
}

// Calm Mode is a real switch, not a stored wish: production's own stylesheets
// key off `html.calm-mode`, and you.css adds the app-wide glass/motion rules
// under the same class.
export function applyCalmMode(on: boolean) {
  try {
    document.documentElement.classList.toggle("calm-mode", on);
  } catch {
    /* non-DOM context */
  }
}

export async function getProfile(): Promise<YouProfile> {
  if (!PREVIEW) {
    try {
      const p = normProfile(await j<YouProfile>("/api/sandbox/profile"));
      lsWrite(LS_PROFILE, p);
      return p;
    } catch {
      /* fall through to the mirror */
    }
  }
  return normProfile(lsRead<YouProfile>(LS_PROFILE));
}

export async function putProfile(p: YouProfile): Promise<YouProfile> {
  const clean = normProfile(p);
  let saved: YouProfile;
  if (PREVIEW) {
    lsWrite(LS_PROFILE, clean);
    saved = clean;
  } else {
    saved = normProfile(
      await j<YouProfile>("/api/sandbox/profile", { method: "PUT", body: JSON.stringify(clean) })
    );
    lsWrite(LS_PROFILE, saved);
  }
  // Shell surfaces (the drawer's You button, the menu header face) hold
  // their own copy of the profile; tell them it changed so a ring or
  // face picked in Edit Profile shows there without a reload.
  try {
    window.dispatchEvent(new Event("you-profile-changed"));
  } catch {
    /* non-DOM context */
  }
  return saved;
}

export async function getSettings(): Promise<YouSettings> {
  let s: YouSettings;
  if (!PREVIEW) {
    try {
      s = normSettings(await j<YouSettings>("/api/sandbox/settings"));
      lsWrite(LS_SETTINGS, s);
      applyCalmMode(s.calmMode);
      return s;
    } catch {
      /* fall through to the mirror */
    }
  }
  s = normSettings(lsRead<YouSettings>(LS_SETTINGS));
  applyCalmMode(s.calmMode);
  return s;
}

export async function putSettings(s: YouSettings): Promise<YouSettings> {
  const clean = normSettings(s);
  if (PREVIEW) {
    lsWrite(LS_SETTINGS, clean);
    applyCalmMode(clean.calmMode);
    return clean;
  }
  const saved = normSettings(
    await j<YouSettings>("/api/sandbox/settings", { method: "PUT", body: JSON.stringify(clean) })
  );
  lsWrite(LS_SETTINGS, saved);
  applyCalmMode(saved.calmMode);
  return saved;
}

// Count of posts that are genuinely the user's: Mizzed posts authored by
// "you" (preview-local posts carry `local-` ids) plus board posts authored
// by "you" across the board worlds. Seeded samples never count.
const BOARD_WORLDS = ["placez", "afterz", "outzide", "ridez", "houz", "zaydark"];
export async function countMyPosts(): Promise<number> {
  let n = 0;
  try {
    const posts = await api.mizzed();
    n += posts.filter(
      (p) => (p as { author?: string }).author === "you" || String(p.id).startsWith("local-")
    ).length;
  } catch {
    /* count stays partial rather than invented */
  }
  const boards = await Promise.all(
    BOARD_WORLDS.map((w) => api.board(w).catch(() => [] as any[]))
  );
  for (const rows of boards) {
    n += (rows as any[]).filter((r) => r && r.author === "you").length;
  }
  return n;
}

export async function getMe(): Promise<YouMe> {
  if (!PREVIEW) {
    try {
      const me = await j<YouMe>("/api/sandbox/me");
      const profile = normProfile(me.profile);
      lsWrite(LS_PROFILE, profile);
      return { profile, counts: { ...me.counts } };
    } catch {
      /* compose from local sources below */
    }
  }
  const [profile, state, posts] = await Promise.all([
    getProfile(),
    api.state().catch(() => null),
    countMyPosts().catch(() => null),
  ]);
  return {
    profile,
    counts: {
      hearts: state ? state.hearts.length : null,
      rsvps: state ? state.rsvps.length : null,
      posts,
      passes: null, // no passes source in the sandbox store — dash, never invented
    },
  };
}
