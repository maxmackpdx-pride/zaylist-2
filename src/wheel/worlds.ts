// The twelve wheel worlds — spec of record: docs/wheel-spec.md.
// Order and colours are Tucker's rulings (Dec 1, 2026), measured from the
// demo's WORLDS table (the reference implementation). `wheel` is the colour
// the wheel itself wears; it differs from the page accent only for Gigz,
// whose wheel colour is its acid — violet is Gigz page-primary ONLY and
// never enters the beam (the beam at Gigz runs Needz green → acid → Glitz
// gold). The matching CSS tokens live in src/tokens.css (--w-*).

export interface WheelWorld {
  key: string;
  /** Single-word selector label — "Placez", never "Placez + Events". */
  slot: string;
  /** Page accent (hex mirror of the --w-* token, for canvas use). */
  accent: string;
  /** Colour the wheel beam/droplets wear at this stop. */
  wheel: string;
  /** Token var name for CSS use. */
  token: string;
  part: string;
  sub: string;
  hero: string;
  hero660: string;
}

const H = (k: string) => ({
  hero: `${import.meta.env.BASE_URL}wheel/heroes/banner-${k}.webp`,
  hero660: `${import.meta.env.BASE_URL}wheel/heroes/banner-${k}-660.webp`,
});

export const WHEEL_WORLDS: WheelWorld[] = [
  { key: "hub", part: "The Hub · Part of Zaylist", slot: "Hub", accent: "#ffffff", wheel: "#ffffff", token: "--w-hub",
    sub: "The Hub — your passes, scanning, redemption. The logged-in home.", ...H("hub") },
  { key: "placez", part: "Placez + Events · Part of Zaylist", slot: "Placez", accent: "#ffffff", wheel: "#ffffff", token: "--w-placez",
    sub: "Places and the nights that happen in them — directory, events, rides, board.", ...H("placez") },
  { key: "afterz", part: "Afterz · Part of Zaylist", slot: "Afterz", accent: "#ffdd00", wheel: "#ffdd00", token: "--w-afterz",
    sub: "Afterz — the room after the night. Hosted, host-admitted, waitlist + Second please.", ...H("afterz") },
  { key: "outzide", part: "Outzide · Part of Zaylist", slot: "Outzide", accent: "#ff7b00", wheel: "#ff7b00", token: "--w-outzide",
    sub: "Destinations, people, rides, the board.", ...H("outzide") },
  { key: "zaydark", part: "ZayDark · Part of Zaylist", slot: "ZayDark", accent: "#ff0000", wheel: "#ff0000", token: "--w-zaydark",
    sub: "A free Sniffies, with a lot more — anonymous presence, chat rooms, no addresses.", ...H("zaydark") },
  { key: "mizzed", part: "Mizzed · Part of Zaylist", slot: "Mizzed", accent: "#ff00ff", wheel: "#ff00ff", token: "--w-mizzed",
    sub: "Missed connections — every post from every world, one continuous board.", ...H("mizzed") },
  { key: "ridez", part: "Ridez · Part of Zaylist", slot: "Ridez", accent: "#8a3dff", wheel: "#8a3dff", token: "--w-ridez",
    sub: "Rides that work like Uber — request, match, route. Plus Ride Home.", ...H("ridez") },
  { key: "houz", part: "Our Hoüz · Part of Zaylist", slot: "Hoüz", accent: "#00ffff", wheel: "#00ffff", token: "--w-houz",
    sub: "Our Hoüz — houses and rooms, location first. Join, looking, building, managed.", ...H("houz") },
  { key: "needz", part: "Needz · Part of Zaylist", slot: "Needz", accent: "#a6ff3e", wheel: "#a6ff3e", token: "--w-needz",
    sub: "Help, sorted with you — food, a place to stay, health care, care & support.", ...H("needz") },
  { key: "gigz", part: "Gigz · Part of Zaylist", slot: "Gigz", accent: "#8a3dff", wheel: "#d4ff00", token: "--w-gigz",
    sub: "Gigz — shifts and crew calls for the night: door, setup, coat check, barback. Post a shift, pick it up, get confirmed.", ...H("gigz") },
  { key: "glitz", part: "Glitz Market · Part of Zaylist", slot: "Glitz", accent: "#ffce3d", wheel: "#ffce3d", token: "--w-glitz",
    sub: "Glitz Market — Artitz, Gifts, Sellz. Map wakes when a location is shared.", ...H("glitz") },
  { key: "scenez", part: "Scenez · Part of Zaylist", slot: "Scenez", accent: "#2e5bff", wheel: "#2e5bff", token: "--w-scenez",
    sub: "Clubs and groups — the scenes themselves. Featured, directory, board.", ...H("scenez") },
];

export const NW = WHEEL_WORLDS.length;
export const worldIndex = (key: string) => WHEEL_WORLDS.findIndex((w) => w.key === key);
export const wrapProg = (p: number) => { const w = p % NW; return w < 0 ? w + NW : w; };
export const wrapIdx = (i: number) => { const w = i % NW; return w < 0 ? w + NW : w; };
/** The short way around the wheel: result in (-NW/2, NW/2]. */
export const circDelta = (d: number) => { const w = wrapProg(d); return w > NW / 2 ? w - NW : w; };
