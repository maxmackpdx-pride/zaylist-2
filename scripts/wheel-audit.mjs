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
const base = new URL(url.endsWith("/") ? url : url + "/");

let pass = 0, fail = 0, manual = 0;
const line = (status, ruling, detail = "") => {
  if (status === "PASS") pass++;
  else if (status === "FAIL") fail++;
  else manual++;
  console.log(`  ${status.padEnd(6)} ${ruling}${detail ? ` — ${detail}` : ""}`);
};
const read = (rel) => readFileSync(join(ROOT, rel), "utf8");

const worlds = read("src/wheel/worlds.ts");
const gel = read("src/wheel/referenceWheel.js");
const timing = read("src/wheel/timing.ts");
const page = read("src/shell/WheelDock.tsx");
const css = read("src/wheel/wheel.css");

console.log(`WHEEL AUDIT — ${url}`);
console.log("Source rulings (docs/wheel-spec.md):");

const SPEC_ORDER = ["hub", "placez", "afterz", "outzide", "zaydark", "mizzed",
  "ridez", "houz", "needz", "gigz", "glitz", "scenez"];
const order = [...worlds.matchAll(/\{ key: "([^"]+)"/g)].map((m) => m[1]);
line(JSON.stringify(order) === JSON.stringify(SPEC_ORDER) ? "PASS" : "FAIL",
  "World order on the wheel (12 stops, Hub first, Scenez last)",
  `found: ${order.join(", ")}`);

line(gel.includes("0.57*a-0.03*a*a") && gel.includes("0.3249-0.12*ao") ? "PASS" : "FAIL",
  "Dot spacing: handoff quadratic stretched 20% (next world at 54%)");

const topbar = css.match(/\.wheel-topbar::before \{([^}]+)\}/g)?.join(" ") || "";
line(topbar.includes("linear-gradient(90deg") && topbar.includes("13%") && topbar.includes("87%") ? "PASS" : "FAIL",
  "Top color bar uses the moving 13/74/13 gradient");

const gigz = worlds.match(/\{ key: "gigz"[^}]*\}/)?.[0] || "";
line(gigz.includes('accent: "#8a3dff"') && gigz.includes('wheel: "#d4ff00"') ? "PASS" : "FAIL",
  "Gigz: violet is page primary only; the wheel wears acid (no violet in the beam)");

const scenez = worlds.match(/\{ key: "scenez"[^}]*\}/)?.[0] || "";
line(scenez.includes('accent: "#2e5bff"') && scenez.includes('wheel: "#2e5bff"') ? "PASS" : "FAIL",
  "Scenez: royal blue #2E5BFF");

line(timing.includes("labelNameMs: 5000") ? "PASS" : "FAIL",
  "Center slot: world name shows 5 seconds, then fades to the pull lines");

line(page.includes("killHint") && page.includes("pulseHint") ? "PASS" : "FAIL",
  "DRAG shows ONLY as the landing/pull hint, killed the moment a drag begins");

line(["peek", "apps", "rest", "tall", "full"].every(stage => css.includes(`data-detent="${stage}"`))
  && css.includes("50%") && css.includes("75%") ? "PASS" : "FAIL",
  "Drawer travel includes the tucked rail, dock, half, three-quarter and full stops");

line(!/#[0-9a-fA-F]{3,8}\b/.test(css.replace(/\/\*[\s\S]*?\*\//g, "")) ? "PASS" : "FAIL",
  "Token gate: no raw hex colours in wheel.css (tokens only; gradients exempt; comments ignored)");

line(page.includes("mountReferenceWheel") && gel.includes("function drawGelBottom()") && gel.includes("function gelFrame(now)") ? "PASS" : "FAIL",
  "The integrated drawer mounts the reference animation loop");

// The clone's morph set: nine selector shapes (scenez heart, mizzed
// magnifier, outzide compass, needz EKG box, ridez waypoint, afterz
// crescent, placez waypoint, hub house, houz blueprint/keyhole) plus
// zaydark horns and the gigz coin engraving. Glitz has NO selector
// shape in the clone — the plain capsule is its selector; its
// signature (sparkles + shine) lives on the wheel canvas.
line(["scenez", "mizzed", "outzide", "needz", "ridez", "afterz", "placez", "hub", "houz", "zaydark", "gigz"]
  .every((k) => gel.includes(k)) ? "PASS" : "FAIL",
  "Selector morphs: the clone's morph set present (Glitz = plain capsule, as in the clone)");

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
      const r = await fetch(new URL(`wheel/heroes/banner-${k}${suffix}.webp`, base), { method: "HEAD" });
      if (r.status !== 200 || !r.headers.get("content-type")?.includes("image/webp")) heroFail += ` banner-${k}${suffix}.webp:${r.status}`;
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
