#!/usr/bin/env node
// add-arrival — scaffold a new SelectorMorph arrival plug-in
// (Phase 4 helper, migration plan Dec 1, 2026).
//
// Generates src/wheel/arrivals/<key>Arrival.tsx in the Phase 3
// plug-in shape: the standard landing stamp (timing.ts landingStamp),
// the shared easing rates, a tether line riding the beam's live
// colour, and the reduced-motion snap — pre-wired, so a new world's
// signature starts in the family language by construction. Draw the
// world's actual shape inside the generated component (growth mode:
// physical shapes GROW from the fluid — the stamp is a grow, never a
// fade; see docs/wheel-spec.md, "Effect modes").
//
// The scaffold does NOT edit SelectorMorph.tsx. It prints the exact
// two lines to add there (import + PLUGINS entry) — registration
// stays a deliberate, reviewed step.
//
// Usage: node scripts/add-arrival.mjs <worldKey> [DisplayName]
//   e.g. node scripts/add-arrival.mjs party PlanetParty
//
// Made-by: Muse
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const key = process.argv[2];
const display = process.argv[3] || (key ? key[0].toUpperCase() + key.slice(1) : "");
if (!key || !/^[a-z][a-z0-9]*$/.test(key)) {
  console.error("usage: node scripts/add-arrival.mjs <worldKey> [DisplayName]");
  console.error("  worldKey: lowercase, starts with a letter (e.g. party)");
  process.exit(2);
}
const comp = `${display.replace(/[^A-Za-z0-9]/g, "")}Arrival`;
const out = join(ROOT, "src", "wheel", "arrivals", `${key}Arrival.tsx`);
if (existsSync(out)) {
  console.error(`REFUSING: ${out} already exists — edit it instead.`);
  process.exit(1);
}

const src = `// ${comp} — arrival signature plug-in for ${display}.
// Scaffolded by scripts/add-arrival.mjs with the standard landing
// stamp, easing rates, tether and reduced-motion snap pre-wired
// (docs/wheel-spec.md). TODO: draw ${display}'s actual shape where
// marked — physical shapes GROW from the fluid, never fade.
//
// Made-by: Muse

import { TIMING, landingStamp, clamp01 } from "../timing";
import type { PluginProps } from "../SelectorMorph";

export default function ${comp}({ world, p, age, reduced }: PluginProps) {
  // Landing stamp: the shared fluid grow (overshoot + jello settle).
  // Under reduced motion the shape snaps straight to its end state.
  const stamp = reduced ? 1 : landingStamp(age);
  const grow = clamp01(p * Math.max(0.35, stamp));
  const s = 0.45 + 0.55 * grow;
  return (
    <g opacity={grow}>
      {/* Tether: the shape stays part of the beam — a line in the
          beam's live colour, breathing with the morph progress. */}
      <line x1={-44} y1={0} x2={44} y2={0} stroke={world.wheel}
        strokeWidth={1} opacity={0.3 + 0.15 * Math.sin(age / 300)} />
      <g transform={\`scale(\${s.toFixed(3)})\`}>
        {/* TODO(${key}): ${display}'s signature shape, drawn around
            the centre dot. Keep strokes on world.wheel (the beam's
            live colour) unless the spec names a fixed colour token.
            Reference durations from TIMING (e.g. TIMING.jelloMs) —
            never hardcode a new one without adding it to the table. */}
        <circle r={20} fill="none" stroke={world.wheel} strokeWidth={3} />
      </g>
    </g>
  );
}
`;

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, src);
console.log(`wrote ${out}`);
console.log("");
console.log("Register it in src/wheel/SelectorMorph.tsx (two lines):");
console.log(`  import ${comp} from "./arrivals/${key}Arrival";`);
console.log(`  // in the PLUGINS record:`);
console.log(`  ${key}: ${comp},`);
console.log("");
console.log("Then: npm run typecheck && npm run build");
