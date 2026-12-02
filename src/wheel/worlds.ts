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
  hero: string;
  hero660: string;
}

const H = (k: string) => ({
  hero: `${import.meta.env.BASE_URL}wheel/heroes/banner-${k}.webp`,
  hero660: `${import.meta.env.BASE_URL}wheel/heroes/banner-${k}-660.webp`,
});

export const WHEEL_WORLDS: WheelWorld[] = [
  { key: "hub", slot: "Hub", accent: "#ffffff", wheel: "#ffffff", token: "--w-hub",
    ...H("hub") },
  { key: "placez", slot: "Placez", accent: "#ffffff", wheel: "#ffffff", token: "--w-placez",
    ...H("placez") },
  { key: "afterz", slot: "Afterz", accent: "#ffdd00", wheel: "#ffdd00", token: "--w-afterz",
    ...H("afterz") },
  { key: "outzide", slot: "Outzide", accent: "#ff7b00", wheel: "#ff7b00", token: "--w-outzide",
    ...H("outzide") },
  { key: "zaydark", slot: "ZayDark", accent: "#ff0000", wheel: "#ff0000", token: "--w-zaydark",
    ...H("zaydark") },
  { key: "mizzed", slot: "Mizzed", accent: "#ff1fa0", wheel: "#ff1fa0", token: "--w-mizzed",
    ...H("mizzed") },
  { key: "ridez", slot: "Ridez", accent: "#ff7b00", wheel: "#ff7b00", token: "--w-ridez",
    ...H("ridez") },
  { key: "houz", slot: "Our Haüz", accent: "#00ffff", wheel: "#00ffff", token: "--w-houz",
    ...H("houz") },
  { key: "needz", slot: "Needz", accent: "#2bff00", wheel: "#2bff00", token: "--w-needz",
    ...H("needz") },
  { key: "gigz", slot: "Gigz", accent: "#7b00ff", wheel: "#d4ff00", token: "--w-gigz",
    ...H("gigz") },
  { key: "glitz", slot: "Glitz", accent: "#d4af37", wheel: "#d4af37", token: "--w-glitz",
    ...H("glitz") },
  { key: "scenez", slot: "Scenez", accent: "#2e5bff", wheel: "#2e5bff", token: "--w-scenez",
    ...H("scenez") },
];

export const NW = WHEEL_WORLDS.length;
export const worldIndex = (key: string) => WHEEL_WORLDS.findIndex((w) => w.key === key);
export const wrapProg = (p: number) => { const w = p % NW; return w < 0 ? w + NW : w; };
export const wrapIdx = (i: number) => { const w = i % NW; return w < 0 ? w + NW : w; };
/** The short way around the wheel: result in (-NW/2, NW/2]. */
export const circDelta = (d: number) => { const w = wrapProg(d); return w > NW / 2 ? w - NW : w; };
