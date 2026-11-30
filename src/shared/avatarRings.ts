// Avatar rings + preset avatar choices — PORTED from production:
// site-live/shared/avatarRings.ts is the single source of truth there
// (ring registry, labels, the 22 preset faces), and this file is that
// registry carried over verbatim: same 18 ring IDs, same labels, same
// choice ids/backgrounds/image paths. The ring gradients themselves live
// in src/components/user-avatar.css (ported from production's index.css
// [data-ring] rules); the renderer is src/components/UserAvatar.tsx
// (ported from production's UserAvatar.tsx).
//
// ONE DELIBERATE SANDBOX DEVIATION: production's normalizeAvatarRing
// falls back to "progress" for any unset/unknown stored value, even
// though production's DB default is "none". The sandbox instead uses
// the stored value or "none": a stored value is a choice the user
// actually made, and inventing a glow for a profile that never picked
// one would misreport the data. The seeded sample profile stores
// "progress" explicitly (server seed + the one-time column migration),
// mirroring exactly what production's fallback renders for this user —
// so the drawer avatar keeps its glow from a real stored value, not
// from a silent fallback.

export type AvatarRingId =
  | "none"
  | "rainbow"
  | "progress"
  | "lesbian"
  | "gay-men"
  | "bisexual"
  | "transgender"
  | "nonbinary"
  | "pansexual"
  | "genderfluid"
  | "genderqueer"
  | "intersex"
  | "asexual"
  | "aromantic"
  | "agender"
  | "leather"
  | "bear"
  | "chain";

export interface AvatarRingOption {
  id: AvatarRingId;
  label: string;
}

export const AVATAR_RING_OPTIONS: AvatarRingOption[] = [
  { id: "none", label: "No Glow" },
  { id: "rainbow", label: "Rainbow Pride" },
  { id: "progress", label: "Progress Pride" },
  { id: "lesbian", label: "Lesbian" },
  { id: "gay-men", label: "Gay Men" },
  { id: "bisexual", label: "Bisexual" },
  { id: "transgender", label: "Transgender" },
  { id: "nonbinary", label: "Nonbinary" },
  { id: "pansexual", label: "Pansexual" },
  { id: "genderfluid", label: "Genderfluid" },
  { id: "genderqueer", label: "Genderqueer" },
  { id: "intersex", label: "Intersex" },
  { id: "asexual", label: "Asexual" },
  { id: "aromantic", label: "Aromantic" },
  { id: "agender", label: "Agender" },
  { id: "leather", label: "Leather Pride" },
  { id: "bear", label: "Bear" },
  { id: "chain", label: "Chain & Padlock" },
];

export interface AvatarChoiceOption {
  id: number;
  /** Background color for the icon faces (ids 1–6). */
  bg?: string;
  /** Static image (served from /avatars/*.webp) for the illustrated faces (ids 7–22). */
  img?: string;
  label: string;
}

// Production names this AVATAR_EMOJI_OPTIONS (the emoji field is legacy);
// ids, backgrounds, image paths and labels are production's, verbatim.
// The illustrated files are production's own, copied to public/avatars/.
export const AVATAR_CHOICE_OPTIONS: AvatarChoiceOption[] = [
  { id: 1, bg: "#00FFFF", label: "Cyan Cat" },
  { id: 2, bg: "#FF1FA0", label: "Magenta Butterfly" },
  { id: 3, bg: "#D4FF00", label: "Neon Snake" },
  { id: 4, bg: "#7B00FF", label: "Violet Moon" },
  { id: 5, bg: "#FF7B00", label: "Orange Flame" },
  { id: 6, bg: "#fff", label: "White Lightning" },
  // Illustrated Portland / Pride avatars.
  { id: 7, img: "/avatars/rose.webp", label: "Portland Rose" },
  { id: 8, img: "/avatars/bridge.webp", label: "St. Johns Bridge" },
  { id: 9, img: "/avatars/coffee.webp", label: "Coffee" },
  { id: 10, img: "/avatars/beaver.webp", label: "Oregon Beaver" },
  { id: 11, img: "/avatars/mthood.webp", label: "Mt. Hood" },
  { id: 12, img: "/avatars/bigfoot.webp", label: "Pride Bigfoot" },
  { id: 13, img: "/avatars/sasquatch.webp", label: "Sasquatch" },
  { id: 14, img: "/avatars/yeti.webp", label: "Leather Yeti" },
  { id: 15, img: "/avatars/biker.webp", label: "Biker Bigfoot" },
  { id: 16, img: "/avatars/witch.webp", label: "Witch Hat" },
  { id: 17, img: "/avatars/cat.webp", label: "Cat & Broom" },
  { id: 18, img: "/avatars/pentacle.webp", label: "Pentacle" },
  { id: 19, img: "/avatars/skate.webp", label: "Roller Skate" },
  { id: 20, img: "/avatars/derby.webp", label: "Roller Derby" },
  { id: 21, img: "/avatars/rugby.webp", label: "Rugby Player" },
  { id: 22, img: "/avatars/rugbyball.webp", label: "Rugby Ball" },
];

export function normalizeAvatarRing(value?: string | null): AvatarRingId {
  const found = AVATAR_RING_OPTIONS.find((r) => r.id === value);
  return found ? found.id : "none";
}

/** A stored choice is valid only as one of production's ids 1–22. */
export function normalizeAvatarChoice(value?: number | null): number | null {
  if (typeof value !== "number" || !Number.isInteger(value)) return null;
  return AVATAR_CHOICE_OPTIONS.some((c) => c.id === value) ? value : null;
}

export function avatarChoice(id?: number | null): AvatarChoiceOption {
  return AVATAR_CHOICE_OPTIONS.find((c) => c.id === id) || AVATAR_CHOICE_OPTIONS[0];
}

// Icon glyphs for the six classic faces + the chain ring's padlock.
// Path data extracted verbatim from production's lucide-react 0.453.0
// icon nodes (site-live/node_modules/lucide-react/dist/esm/icons/);
// lucide is ISC-licensed. Production renders these through
// AvatarChoiceIcon.tsx (Cat, Bug, Worm, Moon, Flame, Zap) and
// UserAvatar's chain badge (LockKeyhole); the sandbox has no lucide
// dependency, so the same vector data is inlined here and drawn by
// src/components/AvatarChoiceIcon.tsx.
export interface IconNode {
  el: "path" | "circle" | "rect";
  attrs: Record<string, string | number>;
}

export const AVATAR_ICON_NODES: Record<string, IconNode[]> = {
  cat: [
    { el: "path", attrs: { d: "M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z" } },
    { el: "path", attrs: { d: "M8 14v.5" } },
    { el: "path", attrs: { d: "M16 14v.5" } },
    { el: "path", attrs: { d: "M11.25 16.25h1.5L12 17l-.75-.75Z" } },
  ],
  bug: [
    { el: "path", attrs: { d: "m8 2 1.88 1.88" } },
    { el: "path", attrs: { d: "M14.12 3.88 16 2" } },
    { el: "path", attrs: { d: "M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" } },
    { el: "path", attrs: { d: "M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6" } },
    { el: "path", attrs: { d: "M12 20v-9" } },
    { el: "path", attrs: { d: "M6.53 9C4.6 8.8 3 7.1 3 5" } },
    { el: "path", attrs: { d: "M6 13H2" } },
    { el: "path", attrs: { d: "M3 21c0-2.1 1.7-3.9 3.8-4" } },
    { el: "path", attrs: { d: "M20.97 5c0 2.1-1.6 3.8-3.5 4" } },
    { el: "path", attrs: { d: "M22 13h-4" } },
    { el: "path", attrs: { d: "M17.2 17c2.1.1 3.8 1.9 3.8 4" } },
  ],
  worm: [
    { el: "path", attrs: { d: "m19 12-1.5 3" } },
    { el: "path", attrs: { d: "M19.63 18.81 22 20" } },
    { el: "path", attrs: { d: "M6.47 8.23a1.68 1.68 0 0 1 2.44 1.93l-.64 2.08a6.76 6.76 0 0 0 10.16 7.67l.42-.27a1 1 0 1 0-2.73-4.21l-.42.27a1.76 1.76 0 0 1-2.63-1.99l.64-2.08A6.66 6.66 0 0 0 3.94 3.9l-.7.4a1 1 0 1 0 2.55 4.34z" } },
  ],
  moon: [
    { el: "path", attrs: { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" } },
  ],
  flame: [
    { el: "path", attrs: { d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" } },
  ],
  zap: [
    { el: "path", attrs: { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" } },
  ],
  "lock-keyhole": [
    { el: "circle", attrs: { cx: "12", cy: "16", r: "1" } },
    { el: "rect", attrs: { x: "3", y: "10", width: "18", height: "12", rx: "2" } },
    { el: "path", attrs: { d: "M7 10V7a5 5 0 0 1 10 0v3" } },
  ],
};

/** Choice id (1–6) → production's lucide glyph name, in registry order. */
export const AVATAR_CHOICE_ICONS: Record<number, string> = {
  1: "cat",
  2: "bug",
  3: "worm",
  4: "moon",
  5: "flame",
  6: "zap",
};
