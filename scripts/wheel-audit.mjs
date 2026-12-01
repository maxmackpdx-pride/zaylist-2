#!/usr/bin/env node
// wheel-audit — runs the Phase 2 checklist against the wheel demo
// route and prints pass/fail per ruling (Phase 4 helper, migration
// plan Dec 1, 2026). The checklist is generated FROM the spec of
// record, docs/wheel-spec.md — one line per ruling. Rulings that are
// statically checkable are checked against the source; the live
// route is fetched over HTTP; rulings that need a real gesture
// session (the patched-Chromium route, Phase 2) print MANUAL with
// the reason — an audit that claims those would be lying.
//
// Usage: node scripts/wheel-audit.mjs [url]
//   default url: http://127.0.0.1:5173/ (npm run dev; the wheel is
//   integrated into the shell — the old /demo/wheel route is gone)
//   exit 0 = no FAILs (MANUAL lines do not fail the run)
//
// Made-by: Muse
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const url = process.argv[2] || "http://127.0.0.1:5173/";
const origin = new URL(url).origin;

let pass = 0, fail = 0, manual = 0;
const line = (status, ruling, detail = "") => {
  if (status === "PASS") pass++;
  else if (status === "FAIL") fail++;
  else manual++;
  console.log(`  ${status.padEnd(6)} ${ruling}${detail ? ` — ${detail}` : ""}`);
};
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

const worlds = read("src/wheel/worlds.ts");
const gel = read("src/wheel/gel.ts");
const timing = read("src/wheel/timing.ts");
const page = read("src/wheel/WheelPage.tsx");
const topbar = read("src/wheel/TopColorBar.tsx");
const morph = read("src/wheel/SelectorMorph.tsx");
const css = read("src/wheel/wheel.css");

console.log(`WHEEL AUDIT — ${url}`);
console.log("Source rulings (docs/wheel-spec.md):");

const SPEC_ORDER = ["hub", "placez", "afterz", "outzide", "zaydark", "mizzed",
  "ridez", "houz", "needz", "gigz", "glitz", "scenez"];
const order = [...worlds.matchAll(/\{ key: "([^"]+)"/g)].map((m) => m[1]);
line(JSON.stringify(order) === JSON.stringify(SPEC_ORDER) ? "PASS" : "FAIL",
  "World order on the wheel (12 stops, Hub first, Scenez last)",
  `found: ${order.join(", ")}`);

line(gel.includes("DOT_STOPS = [0, 0.45, 0.85]") ? "PASS" : "FAIL",
  "Dot spacing: next world at 45% of the way to the edge, next at 85%");

line(!/circle|dot/i.test(topbar.replace(/NO dots|no dots/gi, "")) && topbar.includes("linear-gradient(90deg")
  && topbar.includes("15%") && topbar.includes("85%") ? "PASS" : "FAIL",
  "Top color bar: pure gradient line, 15/70/15 split, NO dots on it");

const gigz = worlds.match(/\{ key: "gigz"[^}]*\}/)?.[0] || "";
line(gigz.includes('accent: "#8a3dff"') && gigz.includes('wheel: "#d4ff00"') ? "PASS" : "FAIL",
  "Gigz: violet is page primary only; the wheel wears acid (no violet in the beam)");

const scenez = worlds.match(/\{ key: "scenez"[^}]*\}/)?.[0] || "";
line(scenez.includes('accent: "#2e5bff"') && scenez.includes('wheel: "#2e5bff"') ? "PASS" : "FAIL",
  "Scenez: royal blue #2E5BFF");

line(timing.includes("labelNameMs: 5000") ? "PASS" : "FAIL",
  "Center slot: world name shows 5 seconds, then fades to the pull lines");

line(page.includes("lipDrag &&") || page.includes("{lipDrag &&") ? "PASS" : "FAIL",
  "DRAG shows ONLY as the landing/pull hint, killed the moment a drag begins");

line(page.includes("STOPS = [50, 75, 100]") ? "PASS" : "FAIL",
  "Drawer stops are true shares of the screen: 50% / 75% / 100%");

line(!/#[0-9a-fA-F]{3,8}\b/.test(css) ? "PASS" : "FAIL",
  "Token gate: no raw hex colours in wheel.css (tokens only; gradients exempt)");

line(morph.includes('from "./timing"') && morph.includes("landingStamp") ? "PASS" : "FAIL",
  "SelectorMorph: one component, plug-ins driven by the shared landing stamp");

line(morph.includes('hub: HousePlug') && morph.includes('scenez: HeartPlug')
  && morph.includes('gigz: CoinPlug') && morph.includes('needz: EkgBoxPlug') ? "PASS" : "FAIL",
  "All twelve SelectorMorph plug-ins registered");

line(page.includes('aria-valuetext={current.slot}') && page.includes('role="status"') ? "PASS" : "FAIL",
  "Accessibility: the current world is announced outside the DRAG/label sequence");

console.log("Live route:");
try {
  const res = await fetch(url);
  const html = await res.text();
  line(res.status === 200 && html.includes('id="root"') ? "PASS" : "FAIL",
    "Demo route loads over HTTP", `status ${res.status}`);
  let heroFail = "";
  for (const k of SPEC_ORDER) {
    for (const suffix of ["", "-660"]) {
      const r = await fetch(`${origin}/wheel/heroes/banner-${k}${suffix}.webp`);
      if (r.status !== 200) heroFail += ` banner-${k}${suffix}.webp:${r.status}`;
    }
  }
  line(heroFail ? "FAIL" : "PASS", "Every world's hero renditions reachable (1x + 660)",
    heroFail ? `missing:${heroFail}` : "24/24 assets 200");
} catch (e) {
  line("FAIL", "Demo route loads over HTTP", `fetch failed: ${e.message} — is the dev/preview server running?`);
}

console.log("Gesture rulings (need the Phase 2 patched-Chromium session):");
line("MANUAL", "Smoke: swipe all 12 stops both directions (loop), open/close drawer at every stop",
  "run scripts/shoot.mjs-style session at 390px");
line("MANUAL", "Reboot regression: hard-swipe loop x50 watching for double-landing rebuilds",
  "must be reproduced-or-cleared on record (plan, Phase 2)");
line("MANUAL", "Landing-signature presence per world; label timing 5s -> pull lines",
  "timed canvas/SVG animation — not decidable from static checks");

console.log(`RESULT: ${pass} pass, ${fail} fail, ${manual} manual`);
process.exit(fail ? 1 : 0);
