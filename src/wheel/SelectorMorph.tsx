// SelectorMorph — ONE component, twelve shape plug-ins.
// The selector (landing capsule) fluid-shapes into each world's signature
// shape on arrival and morphs back on scroll away. Every plug-in is driven
// by the same landing stamp + easing helper (timing.ts landingStamp) and
// the same grow/settle state machine below — twelve shapes, one pattern,
// never twelve copies. Shapes stay part of the beam: strokes ride the
// wheel's live colour unless the spec names a fixed colour (Scenez heart
// red, Ridez violet pin, Outzide compass letters).
//
// Growth vs appearance (spec): physical shapes GROW from the fluid — the
// morph progress below is a grow with the jello settle, not a fade.

import { useEffect, useRef, useState, type ReactElement } from "react";
import { TIMING, landingStamp, clamp01 } from "./timing";
import type { WheelWorld } from "./worlds";

/** Plug-in shape — exported so the add-arrival scaffold
    (scripts/add-arrival.mjs) generates new plug-ins against it. */
export interface PluginProps {
  world: WheelWorld;
  /** Morph progress 0..1 (landingStamp-eased, jello settled). */
  p: number;
  /** ms since landing. */
  age: number;
  reduced: boolean;
}

const CAPSULE_W = 92;
const CAPSULE_H = 15.2; // reduced 60% from 38px (spec)

/** The base landing capsule every shape grows out of. Outline 30% thinner
    than the standard stroke; its bloom is the GelWheel's job. */
function Capsule({ world, p }: { world: WheelWorld; p: number }) {
  return (
    <rect x={-CAPSULE_W / 2} y={-CAPSULE_H / 2} width={CAPSULE_W} height={CAPSULE_H}
      rx={CAPSULE_H / 2} fill="none" stroke={world.wheel} strokeWidth={1.4}
      opacity={1 - p} transform={`scale(${1 - 0.1 * p} 1)`} />
  );
}

function HousePlug({ p }: PluginProps) {
  // Hub: house outline around the dot, the dot as its door. The outline
  // sucks up the spectrum and turns RGB rainbow (gradient — exempt from
  // the token gate), thin bloomed line in its centre.
  const s = 0.4 + 0.6 * p;
  return (
    <g transform={`scale(${s})`} opacity={p}>
      <defs>
        <linearGradient id="hub-rainbow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff0000" /><stop offset="0.2" stopColor="#ff7b00" />
          <stop offset="0.4" stopColor="#ffdd00" /><stop offset="0.6" stopColor="#2bff00" />
          <stop offset="0.8" stopColor="#0066ff" /><stop offset="1" stopColor="#7b00ff" />
        </linearGradient>
      </defs>
      <path d="M-36 20 L-36 -6 L0 -34 L36 -6 L36 20 L14 20 L14 2 L-14 2 L-14 20 Z"
        fill="none" stroke="url(#hub-rainbow)" strokeWidth={3.2} strokeLinejoin="round" />
      <line x1={-30} y1={-8} x2={30} y2={-8} stroke="url(#hub-rainbow)" strokeWidth={1.1} opacity={0.75} />
    </g>
  );
}

const PLACEZ_GLYPHS = [
  "M0-9 L2.6-2.8 9-2.8 4.2 1.4 6.6 8 0 4.4-6.6 8-4.2 1.4-9-2.8-2.6-2.8Z", // star
  "M0 8 C-9 1-7-8 0-4.6 7-8 9 1 0 8Z",                                     // heart
  "M-7-8 h4v6h3v-6h4v16h-4v-6h-3v6h-4Z",                                     // fork-ish block glyph
  "M0-9 a5 5 0 1 1-0.01 0 M0-2 v11 M-4 6 h8",                               // pin
];
function WaypointPlug({ world, p, age }: PluginProps) {
  // Placez: box shapes into a waypoint; icons morph inside it (fluid
  // squash cycle, never a dissolve), settling on a BLACK DOT.
  const settled = age > TIMING.placezSettleMs;
  const gi = Math.min(PLACEZ_GLYPHS.length - 1, Math.floor(age / TIMING.placezMorphCycleMs));
  const cyc = (age % TIMING.placezMorphCycleMs) / TIMING.placezMorphCycleMs;
  const squash = settled ? 1 : 0.72 + 0.28 * Math.sin(cyc * Math.PI);
  return (
    <g opacity={p}>
      <path d="M0 26 C-15 12-19 4-19-4 a19 19 0 1 1 38 0 C19 4 15 12 0 26Z"
        fill="none" stroke={world.wheel} strokeWidth={3} transform={`scale(${0.5 + 0.5 * p})`} />
      {settled
        ? <circle r={5.5} cy={-4} fill="var(--z-oled)" stroke={world.wheel} strokeWidth={1.4} />
        : <path d={PLACEZ_GLYPHS[gi]} transform={`translate(0 -4) scale(1 ${squash.toFixed(3)})`} fill={world.wheel} opacity={0.95} />}
    </g>
  );
}

function CrescentPlug({ p }: PluginProps) {
  // Afterz: crescent moon centred upright, wrapped around the dot; a
  // BLACK HOUSE ICON sits in the centre of the dot (fill-the-moon dropped).
  return (
    <g opacity={p} transform={`scale(${0.55 + 0.45 * p})`}>
      <path fillRule="evenodd" fill="var(--w-afterz)"
        d="M0-27 a27 27 0 1 0 0 54 a27 27 0 1 0 0-54 M9-21 a22 22 0 1 0 0 42 a22 22 0 1 0 0-42" />
      <path d="M-6.5 5.5 v-7 L0-7 l6.5 5.5 v7 h-4.4 v-4 h-4.2 v4 Z" fill="var(--z-oled)" />
    </g>
  );
}

function CompassPlug({ age, p, reduced }: PluginProps) {
  // Outzide: double-ring bezel, twelve ticks, N/S orange, E/W black, and a
  // needle formed from the fluid — swings with jello decay, lands NORTH.
  const t = reduced ? 99 : age / 1000;
  const ang = -150 * Math.exp(-t * 1.5) * Math.cos(t * 7.5);
  const fat = 2.2 + 1.6 * Math.min(1, t / 2.4); // fattens as it settles
  const ticks = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);
  return (
    <g opacity={p} transform={`scale(${0.5 + 0.5 * p})`}>
      <circle r={27} fill="none" stroke="var(--w-outzide)" strokeWidth={2.4} />
      <circle r={21.5} fill="none" stroke="var(--w-outzide)" strokeWidth={1.1} opacity={0.8} />
      {ticks.map((a, i) => (
        <line key={i} x1={Math.sin(a) * 21.5} y1={-Math.cos(a) * 21.5} x2={Math.sin(a) * 26.5} y2={-Math.cos(a) * 26.5}
          stroke="var(--w-outzide)" strokeWidth={i % 3 === 0 ? 2 : 1.1} />
      ))}
      <path d="M0-30 l4.5 6 h-9Z" fill="var(--w-outzide)" />
      <text y={-13.5} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="var(--w-outzide)">N</text>
      <text y={19.5} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="var(--w-outzide)">S</text>
      <text x={16.5} y={3} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="var(--z-oled)">E</text>
      <text x={-16.5} y={3} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="var(--z-oled)">W</text>
      <g transform={`rotate(${ang.toFixed(2)})`}>
        <path d={`M0 ${14} L${fat} 0 L0 -19 L${-fat} 0Z`} fill="var(--w-outzide)" />
      </g>
      <circle r={2.6} fill="var(--w-outzide)" />
    </g>
  );
}

function HornsPlug({ p }: PluginProps) {
  // ZayDark: devil horns GROW from the fluid of the red centre dot —
  // liquid necks at the base, jello overshoot carried by landingStamp.
  const g = `scale(1 ${Math.max(0.05, p).toFixed(3)})`;
  return (
    <g opacity={clamp01(p * 1.6)}>
      <g transform={g}>
        <path d="M-15-6 C-23-20-17-31-6-37 C-11-25-10-15-4-8 Z" fill="var(--w-zaydark)" />
        <path d="M15-6 C23-20 17-31 6-37 C11-25 10-15 4-8Z" fill="var(--w-zaydark)" />
        <ellipse cx={-9} cy={-5} rx={7} ry={3.4} fill="var(--w-zaydark)" />
        <ellipse cx={9} cy={-5} rx={7} ry={3.4} fill="var(--w-zaydark)" />
      </g>
    </g>
  );
}

function MagnifierPlug({ world, p }: PluginProps) {
  // Mizzed: ring + handle around the dot — NO lens, just the shape,
  // part of the beam like Scenez's heart.
  return (
    <g opacity={p} transform={`scale(${0.45 + 0.55 * p})`}>
      <circle r={20} fill="none" stroke={world.wheel} strokeWidth={5} />
      <line x1={14} y1={14} x2={31} y2={31} stroke={world.wheel} strokeWidth={6.5} strokeLinecap="round" />
    </g>
  );
}

function TirePlug({ world, p, age, reduced }: PluginProps) {
  // Ridez: box reshapes into a WAYPOINT (violet) whose circle wraps the
  // dot; the dot becomes a TIRE — cyan/white alternating tread ticks,
  // white hub — spinning on arrival, braking into a jello stop.
  const t = reduced ? 99 : age / 1000;
  const spinDur = TIMING.tireSpinMs / 1000;
  const tt = Math.min(1, t / spinDur);
  const ang = 720 * (1 - Math.pow(1 - tt, 3)); // ease-out spin, ~2 turns
  const brake = tt >= 1 ? 1 + 0.05 * Math.sin((t - spinDur) * 22) * Math.exp(-(t - spinDur) * 6) : 1;
  const ticks = Array.from({ length: 12 }, (_, i) => (i * Math.PI) / 6);
  return (
    <g opacity={p}>
      <path d="M0 30 C-16 15-21 6-21-5 a21 21 0 1 1 42 0 C21 6 16 15 0 30Z"
        fill="none" stroke={world.accent} strokeWidth={3} transform={`scale(${0.5 + 0.5 * p})`} />
      <g transform={`rotate(${ang.toFixed(1)}) scale(${brake.toFixed(3)})`}>
        {ticks.map((a, i) => (
          <line key={i} x1={Math.sin(a) * 10.5} y1={-Math.cos(a) * 10.5} x2={Math.sin(a) * 15.5} y2={-Math.cos(a) * 15.5}
            stroke={i % 2 ? "var(--w-tire-white)" : "var(--w-tire-cyan)"} strokeWidth={3.1} strokeLinecap="round" />
        ))}
        <circle r={4.2} fill="var(--w-tire-white)" />
      </g>
    </g>
  );
}

function KeyholePlug({ p }: PluginProps) {
  // Hoüz: the box stays the box; a keyhole opens in the centre of the dot.
  // The key itself grows from the box's liquid and hangs on its ring —
  // it lives on the OverlayLayer (top layer, above the chrome).
  return (
    <g opacity={p}>
      <circle cy={-2.5} r={4.6} fill="var(--z-oled)" />
      <path d="M-3.4 0 L3.4 0 L5 9 L-5 9Z" fill="var(--z-oled)" />
    </g>
  );
}

function EkgBoxPlug({ world, p }: PluginProps) {
  // Needz: after the beats, the BOX keeps its heartbeat-spike shape at 1×.
  return (
    <path d="M-46 9 L-46-6 L-14-6 L-9-6 L-5-21 L1 5 L4-6 L46-6 L46 9"
      fill="none" stroke={world.wheel} strokeWidth={1.6} strokeLinejoin="round" opacity={p} />
  );
}

const COIN_FACES = ["dot", "record", "mic", "heel", "lips", "peach", "notes", "camera", "dot"] as const;
function CoinGlyph({ face }: { face: (typeof COIN_FACES)[number] }) {
  const ink = "#232b00";
  switch (face) {
    case "dot": return <circle r={5} fill={ink} />;
    case "record": return (<g fill="none" stroke={ink} strokeWidth={1.8}><circle r={9.5} /><circle r={4.5} /><circle r={1.2} fill={ink} /></g>);
    case "mic": return (<g transform="rotate(22)" stroke={ink} strokeWidth={2} fill="none"><rect x={-3.4} y={-10} width={6.8} height={12} rx={3.4} /><path d="M-7-2 a7 7 0 0 0 14 0 M0 5 v6" /></g>);
    case "heel": return <path d="M-10 8 L-6-8 a6 5 0 0 1 11-1 l3 9 -6 0 -1-6 -3 0 -2 8Z" fill={ink} />;
    case "lips": return <path d="M0 6 C-11 4-10-5 0-2.4 10-5 11 4 0 6Z M-9 0.6 h18" fill={ink} />;
    case "peach": return (<g fill="none" stroke={ink} strokeWidth={1.9}><circle r={8.5} /><path d="M0-8.5 C3-4 3 3 0 8.5 M0-8.5 C1-11 4-12 6-11.6" /></g>);
    case "notes": return (<g fill={ink}><ellipse cx={-5} cy={6} rx={3.6} ry={2.7} /><ellipse cx={6} cy={4} rx={3.6} ry={2.7} /><path d="M-1.6 6 V-8 L9.4-10 V4 h-2.4 V-7.4 L0.8-6 V6Z" /></g>);
    case "camera": return (<g fill="none" stroke={ink} strokeWidth={1.9}><rect x={-10} y={-6} width={20} height={13} rx={2.5} /><circle r={4.4} /><path d="M-4-6 l2-3 h5 l2 3" /></g>);
  }
}
function CoinPlug({ age, p, reduced }: PluginProps) {
  // Gigz: the centre dot flips like a coin WITHIN the box — fluid,
  // edge-on thin, seated on the beam, no hop. ~6.5s, four turns, a slight
  // slowdown at each face; faces engraved dark on the acid coin.
  const dur = TIMING.coinFlipMs;
  const t = reduced ? dur : Math.min(age, dur);
  const turns = TIMING.coinTurns;
  // Ease with dwell: phase advances in four turns, lingering at faces.
  const raw = (t / dur) * turns;
  const dwell = raw + 0.16 * Math.sin(raw * Math.PI * 2) * (t >= dur ? 0 : 1);
  const phase = dwell * Math.PI; // half-turns show faces
  const sx = Math.abs(Math.cos(phase));
  // Each half-turn presents the next face: 8 faces across the four turns.
  const face = COIN_FACES[Math.min(COIN_FACES.length - 1, Math.floor(dwell * 2))] ?? "dot";
  return (
    <g opacity={p}>
      <g transform={`scale(${Math.max(0.08, sx).toFixed(3)} 1)`}>
        <circle r={17.5} fill="var(--w-gigz-acid)" stroke="#aacc00" strokeWidth={1.2} />
        <CoinGlyph face={t >= dur ? "dot" : face} />
      </g>
    </g>
  );
}

function HeartPlug({ p, age }: PluginProps) {
  // Scenez: the white selector box morphs into the same red tilted heart
  // as its ripples — token red, tilted left, fluid and part of the beam.
  const s = 0.35 + 0.85 * p;
  return (
    <g opacity={p} transform={`rotate(-12) scale(${s.toFixed(3)})`}>
      <path d="M0 15 C-20 2-14-15 0-6.4 14-15 20 2 0 15Z"
        fill="none" stroke="var(--w-heart)" strokeWidth={3.4} strokeLinejoin="round" />
      <line x1={-44} y1={0} x2={44} y2={0} stroke="var(--w-heart)" strokeWidth={1} opacity={0.35 + 0.1 * Math.sin(age / 300)} />
    </g>
  );
}

function GlitzPlug({ world, p }: PluginProps) {
  // Glitz: the capsule itself, dressed — its shine lives in the GelWheel
  // dot and its glitter on the OverlayLayer.
  return (
    <rect x={-CAPSULE_W / 2} y={-CAPSULE_H / 2} width={CAPSULE_W} height={CAPSULE_H}
      rx={CAPSULE_H / 2} fill="none" stroke={world.wheel} strokeWidth={1.4} opacity={p} />
  );
}

const PLUGINS: Record<string, (props: PluginProps) => ReactElement> = {
  hub: HousePlug,
  placez: WaypointPlug,
  afterz: CrescentPlug,
  outzide: CompassPlug,
  zaydark: HornsPlug,
  mizzed: MagnifierPlug,
  ridez: TirePlug,
  houz: KeyholePlug,
  needz: EkgBoxPlug,
  gigz: CoinPlug,
  glitz: GlitzPlug,
  scenez: HeartPlug,
};

interface Props {
  world: WheelWorld;
  /** True while this world is the landed/centred one. */
  active: boolean;
  landedAt: number;
  reduced: boolean;
}

export default function SelectorMorph({ world, active, landedAt, reduced }: Props) {
  const [prog, setProg] = useState(0);
  const progRef = useRef(0);
  const [, setFrame] = useState(0);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const target = active ? 1 : 0;
      const cur = progRef.current;
      const next = cur + (target - cur) * (reduced ? 1 : 0.09);
      const settled = Math.abs(next - target) < 0.002 ? target : next;
      if (settled !== cur) { progRef.current = settled; setProg(settled); }
      setFrame((f) => (f + 1) % 1_000_000); // plug-ins animate on age — keep ticking while visible
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced]);

  const age = landedAt ? performance.now() - landedAt : 0;
  const stamp = landingStamp(age);
  const p = clamp01(prog * (reduced ? 1 : Math.max(0.35, stamp)));
  const Plug = PLUGINS[world.key];
  if (prog <= 0.01 && !active) return null;
  // Worlds whose shape replaces the capsule entirely still grow out of it.
  const capsuleWorlds = new Set(["houz", "gigz", "glitz"]);
  return (
    <svg className="wheel-morph" viewBox="-60 -60 120 120" aria-hidden="true"
      style={{ color: `var(${world.token})` }}>
      {!capsuleWorlds.has(world.key) && <Capsule world={world} p={p} />}
      {capsuleWorlds.has(world.key) && world.key !== "gigz" && world.key !== "glitz" && <Capsule world={world} p={0} />}
      {Plug && <Plug world={world} p={p} age={age} reduced={reduced} />}
    </svg>
  );
}
