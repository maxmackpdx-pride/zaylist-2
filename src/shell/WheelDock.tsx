// WheelDock — the shell's drawer with the gel wheel integrated as its
// navigation (docs/wheel-spec.md), wired into the shell's own plumbing:
// the account-branched home (App's nav.goHome), the real inbox context
// (Drawer.tsx NotificationList + App's badge), the About overlay, the
// You view (Drawer.tsx YouButton/YouMenu), the key-lens optics
// (keyLens.ts, retargeted: thumb = the selector capsule anchor at the
// wheel's centre, rail = the wheel zone, so the glass track line sits
// on the beam), and the shell's detent ladder (peek/apps/rest/full —
// full keeps the 102px worldmark headroom clamp). The wheel components
// themselves live in src/wheel/ and are unchanged from the spec port.
//
// Detent geometry (JS RUNGS below must match wheel.css): the fixed
// chrome is topbar 3 + lip 44 + wheel zone 56 + dock row 54 = 157px.
// peek = 157 (chrome only), apps = 209 (+52, the old shelf step, now a
// reveal slice), rest = 495 (the old 318px reveal depth), full =
// phoneH − 102 (the shell's clamp, preserved verbatim).
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import type { Detent } from "../store";
import { NotificationList, YouButton, type NotifRow } from "./Drawer";
import { mountKeyLens, type KeyLensHandle } from "./keyLens";
import { WHEEL_WORLDS, NW, wrapIdx, circDelta, worldIndex } from "../wheel/worlds";
import { TIMING } from "../wheel/timing";
import { wheelInv, NO_LIGHTS, type LightsState } from "../wheel/gel";
import { newGelState, type GelStateRef } from "../wheel/gelState";
import GelWheel, { newWheelRuntime, type WheelRuntime } from "../wheel/GelWheel";
import TopColorBar from "../wheel/TopColorBar";
import SelectorMorph from "../wheel/SelectorMorph";
import OverlayLayer, { newOverlayRuntime, type OverlayRuntime } from "../wheel/OverlayLayer";
import HeroHeader from "../wheel/HeroHeader";
import "../wheel/wheel.css";

export type WheelDockTab = "world" | "notifications" | "you";

const LADDER: Detent[] = ["peek", "apps", "rest", "full"];
const RUNGS = [157, 209, 495];

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/* Vertical drag binding (from the shell's drawer gesture code): live
   height follows the finger 1:1 (clamped), flick velocity carries one
   rung past the release point, taps pass through untouched. */
function bindDrag(
  el: HTMLElement,
  opts: {
    onStart?: () => void;
    onMove: (dy: number) => void;
    onEnd: (dy: number, velocity: number) => void;
    onCancel?: () => void;
  },
) {
  let startY: number | null = null;
  let lastY = 0;
  let lastT = 0;
  let velocity = 0;
  let moved = false;
  const down = (e: PointerEvent) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    startY = e.clientY;
    lastY = e.clientY;
    lastT = performance.now();
    velocity = 0;
    moved = false;
    opts.onStart?.();
    el.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (startY === null) return;
    const now = performance.now();
    const dt = now - lastT;
    if (dt > 0) velocity = 0.7 * velocity + 0.3 * ((lastY - e.clientY) / dt);
    lastY = e.clientY;
    lastT = now;
    const dy = startY - e.clientY;
    if (Math.abs(dy) > 4) moved = true;
    if (moved) opts.onMove(dy);
  };
  const finish = (commit: boolean) => (e: PointerEvent) => {
    if (startY === null) return;
    const dy = startY - e.clientY;
    startY = null;
    try { el.releasePointerCapture(e.pointerId); } catch { /* already released */ }
    if (!moved) { opts.onCancel?.(); return; }
    if (commit) opts.onEnd(dy, velocity);
    else opts.onCancel?.();
  };
  const up = finish(true);
  const cancel = finish(false);
  el.addEventListener("pointerdown", down);
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerup", up);
  el.addEventListener("pointercancel", cancel);
  return () => {
    el.removeEventListener("pointerdown", down);
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerup", up);
    el.removeEventListener("pointercancel", cancel);
  };
}

const GLYPH = {
  home: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 11.2 12 4l8 7.2" /><path d="M6.2 9.6V20h11.6V9.6" /><path d="M10.2 20v-5.4h3.6V20" />
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" /><path d="m20 20-3.8-3.8" />
    </svg>
  ),
  bell: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 16v-5a6 6 0 1 1 12 0v5l1.2 2.4a.6.6 0 0 1-.54.9H5.34a.6.6 0 0 1-.54-.9L6 16Z" /><path d="M10 21a2.2 2.2 0 0 0 4 0" />
    </svg>
  ),
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="m4 7 8 6 8-6" />
    </svg>
  ),
  info: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" /><path d="M12 11v5.5" /><path d="M12 7.4h.01" />
    </svg>
  ),
};

export interface WheelDockProps {
  /** The wheel stop the shell is showing (App-owned; wheel landings and
      external navigation both flow through it). */
  stop: string;
  /** A wheel landing: App translates the stop into its navigation. */
  onLand: (key: string) => void;
  onHome: () => void;
  onSearch: () => void;
  onAbout: () => void;
  detent: Detent;
  onDetent: (d: Detent) => void;
  tab: WheelDockTab;
  badge: number;
  onInbox: () => void;
  notifications: NotifRow[];
  onYou: () => void;
  youMenu: ReactNode;
  lensImage: HTMLImageElement | null;
  lensHandleRef?: RefObject<KeyLensHandle | null>;
  /** A full-screen overlay/hub/You page covers the dock: pause FX. */
  overlayOpen: boolean;
  /** World screens carry the landed world's hero at the reveal's head;
      the home screen's reveal carries its note instead. */
  showHero: boolean;
  children: ReactNode;
}

export default function WheelDock({
  stop, onLand, onHome, onSearch, onAbout,
  detent, onDetent, tab, badge, onInbox, notifications,
  onYou, youMenu, lensImage, lensHandleRef, overlayOpen, showHero, children,
}: WheelDockProps) {
  const reduced = useReducedMotion();
  const startIdx = Math.max(0, worldIndex(stop));
  const [currentIdx, setCurrentIdx] = useState(startIdx);
  const [landedAt, setLandedAt] = useState(() => performance.now());
  const [labelPhase, setLabelPhase] = useState<"name" | "lines">("name");
  const labelPhaseRef = useRef<"name" | "lines">("name");
  const [dragName, setDragName] = useState<string | null>(null);
  const [wheelDragging, setWheelDragging] = useState(false);
  const [hint, setHint] = useState<{ dir: "up" | "down" | "both"; k: number } | null>(null);
  const [announce, setAnnounce] = useState("");
  const [opticsReady, setOpticsReady] = useState(false);

  const current = WHEEL_WORLDS[currentIdx];
  const progressRef = useRef(currentIdx);
  const runtimeRef = useRef<WheelRuntime>(undefined!);
  if (!runtimeRef.current) runtimeRef.current = newWheelRuntime();
  const overlayRtRef = useRef<OverlayRuntime>(undefined!);
  if (!overlayRtRef.current) overlayRtRef.current = newOverlayRuntime();
  const landedRef = useRef({ key: current.key, at: landedAt });
  /* The shared gelFrame state: GelWheel's frame publishes into it
     every frame (disp/vel, landAts, sels, lights-off, …); WheelDock,
     TopColorBar, SelectorMorph and OverlayLayer all read it. */
  const gelStateRef = useRef<GelStateRef["current"]>(undefined!);
  if (!gelStateRef.current) {
    const gs = newGelState();
    gs.disp = currentIdx; gs.target = currentIdx; gs.landedKey = current.key;
    gelStateRef.current = gs;
  }
  const gelState = gelStateRef as GelStateRef;
  const notifyRef = useRef(false);
  const onLandRef = useRef(onLand);
  onLandRef.current = onLand;
  const currentIdxRef = useRef(currentIdx);
  currentIdxRef.current = currentIdx;
  const detentRef = useRef(detent);
  detentRef.current = detent;
  const overlayOpenRef = useRef(overlayOpen);
  overlayOpenRef.current = overlayOpen;

  /* Lights-off state is GelWheel's now (folded into its gelFrame);
     this plain ref is the drawing's channel, written by GelWheel
     from GelState every frame. */
  const lightsRef = useRef<LightsState>({ ...NO_LIGHTS });

  const shellRef = useRef<HTMLElement>(null);
  const opticsRef = useRef<HTMLCanvasElement>(null);
  const handleRef = useRef<HTMLButtonElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const zoneRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<{ x: number; y: number } | null>(null);
  const edgeLeanTimer = useRef<number | null>(null);
  const hintTimer = useRef<number | null>(null);
  const labelTimer = useRef<number | null>(null);
  const labelFadeTimer = useRef<number | null>(null);
  const land = useCallback((idx: number, notify: boolean) => {
    const now = performance.now();
    const w = WHEEL_WORLDS[idx];
    landedRef.current = { key: w.key, at: now };
    /* Signature stamps (pulseAt / landAts) are GelState's — GelWheel's
       frame stamps them when the spring settles. land() only carries
       the shell-side landing: current world, label, hero, App nav. */
    setCurrentIdx(idx);
    setLandedAt(now);
    setAnnounce(w.slot);
    if (notify) onLandRef.current(w.key);
  }, []);

  /* Edge lean (clone holdEdgeLean/pulseEdgeLean): the top edge's
     bulge leans ±3px toward travel — held while a drag keeps moving
     (sign follows the target's travel: target rising → +3, falling
     → −3, per the clone's moveWheelDrag dp test), pulsed for 560ms
     on a discrete jump (clone setWorld fromSlider path). The lean
     rides the mdock section's --edge-lean property; wheel.css's
     topbar (and its core filament) transform from it. */
  const holdEdgeLean = useCallback((px: number) => {
    if (edgeLeanTimer.current) window.clearTimeout(edgeLeanTimer.current);
    shellRef.current?.style.setProperty("--edge-lean", `${px}px`);
  }, []);
  const pulseEdgeLean = useCallback((dir: number) => {
    holdEdgeLean(dir * 3);
    edgeLeanTimer.current = window.setTimeout(() => holdEdgeLean(0), 560);
  }, [holdEdgeLean]);

  /* Spring-only drive (clone): animateTo sets ONLY the target — the
     short way around from the current target — and GelWheel's
     135/10.8 spring is the only motion. The landing itself is
     announced by the follow watcher below when the spring settles
     (or, under reduced motion, when the snapped display arrives).
     Discrete jumps through here (keyboard, tap-jump, external nav)
     pulse the edge lean toward the jump; drag settles pass
     pulseLean=false — their lean was the drag's held lean, already
     cleared on release. */
  const animateTo = useCallback((target: number, notify = true, pulseLean = true) => {
    notifyRef.current = notify;
    const cur = progressRef.current;
    const delta = circDelta(target - cur);
    const next = cur + delta;
    progressRef.current = next;
    gelStateRef.current.target = next;
    if (pulseLean && delta !== 0) pulseEdgeLean(delta > 0 ? 1 : -1);
  }, [pulseEdgeLean]);

  /* Initial stop: adopt it without navigating (App owns the landing). */
  useEffect(() => { land(startIdx, false); /* once */ }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* External navigation (deep links, notification targets, the home
     rule) moves the wheel to match — without re-notifying App. */
  const stopIdx = worldIndex(stop);
  useEffect(() => {
    if (stopIdx >= 0 && stopIdx !== currentIdxRef.current) animateTo(stopIdx, false);
  }, [stopIdx, animateTo]);

  /* The DRAG hint (the clone's pulseDragHint): one 3s sequence — the
     word fades in/out twice while the lines make ONE excursion, only
     in the directions the drawer can still move from this detent
     (peek → up only, full → down only, otherwise both). Any drag —
     handle or wheel — kills it instantly. */
  const pulseHint = useCallback(() => {
    if (hintTimer.current) window.clearTimeout(hintTimer.current);
    const d = detentRef.current;
    /* Clone directions: full → down only; every other detent → both
       (the clone's up-only case is its `hidden` stage, which has no
       port equivalent here). */
    setHint({ dir: d === "full" ? "down" : "both", k: performance.now() });
    /* While the hint pulses, the top edge breathes (the other layer
       writes its CSS against .wheel-topbar; the class rides the
       mdock section, as in the clone where it rides the body). */
    shellRef.current?.classList.add("wheel-edge-breathing");
    hintTimer.current = window.setTimeout(() => {
      setHint(null);
      shellRef.current?.classList.remove("wheel-edge-breathing");
    }, 3050);
  }, []);
  const killHint = useCallback(() => {
    if (hintTimer.current) window.clearTimeout(hintTimer.current);
    setHint(null);
    shellRef.current?.classList.remove("wheel-edge-breathing");
  }, []);

  /* The clone's cancelLocationSequence: the name leaves the slot at
     once, the pull lines take it, and any hint in flight dies. */
  const cancelLocationSequence = useCallback(() => {
    if (labelTimer.current) window.clearTimeout(labelTimer.current);
    if (labelFadeTimer.current) window.clearTimeout(labelFadeTimer.current);
    labelTimer.current = null;
    labelFadeTimer.current = null;
    setLabelPhase("lines");
    labelPhaseRef.current = "lines";
    killHint();
  }, [killHint]);

  /* Landing label: world name for 5s, then the pull lines take the
     slot and the DRAG hint plays once (spec §center slot). */
  useEffect(() => {
    setLabelPhase("name");
    labelPhaseRef.current = "name";
    killHint();
    /* While a wheel drag is in progress the 5s/240ms timers are
       suspended: the slot stays in name phase (showing the passing
       world via dragName) and the count only starts once the drag
       ends and this effect re-runs. */
    if (wheelDragging) return;
    /* The name holds the full 5s — reduced motion included — then
       the lines fade in where the name was, and after the clone's
       240ms fade beat the DRAG hint runs (5240ms total). */
    labelTimer.current = window.setTimeout(() => {
      setLabelPhase("lines");
      labelPhaseRef.current = "lines";
      labelFadeTimer.current = window.setTimeout(() => pulseHint(), 240);
    }, TIMING.labelNameMs);
    return () => {
      if (labelTimer.current) window.clearTimeout(labelTimer.current);
      if (labelFadeTimer.current) window.clearTimeout(labelFadeTimer.current);
    };
  }, [landedAt, pulseHint, killHint, wheelDragging]);

  /* A detent snap landing pulses the hint IMMEDIATELY (the clone
     pulses on every stage change), cancelling the name sequence
     first. (GelState.sheetVel is NOT stepped here any more — the
     follow watcher derives it live from the sheet's rendered
     height every frame.) */
  const prevDetentRef = useRef(detent);
  useEffect(() => {
    const prev = prevDetentRef.current;
    prevDetentRef.current = detent;
    if (prev === detent) return;
    cancelLocationSequence();
    pulseHint();
  }, [detent, cancelLocationSequence, pulseHint]);

  /* Pause the canvases when the tab hides or an overlay covers the dock. */
  useEffect(() => {
    const apply = () => {
      const p = document.hidden || overlayOpenRef.current;
      runtimeRef.current.paused = p;
      overlayRtRef.current.paused = p;
    };
    apply();
    document.addEventListener("visibilitychange", apply);
    return () => document.removeEventListener("visibilitychange", apply);
  }, [overlayOpen]);

  /* The follow watcher (clone gelFrame's world follow + this loop's
     velocity bookkeeping), reading GelState every frame:
       (a) while dragging, the world SWAP follows the DISPLAY:
           when wrapIdx(round(GelState.disp)) changes → land(that,
           true). The centre slot's NAME follows the TARGET instead
           (dragName, no landing): the passing world from
           round(GelState.target), set as it changes during the
           drag and cleared on drag end by the zone handlers;
       (b) while not dragging, once the spring's display is within
           half a stop of the target, a new rounded target lands
           with the pending notify flag.
     This loop owns GelState.sheetVel as a LIVE derivative of the
     sheet's rendered height and mirrors the spring velocity into
     the wheel runtime. (GelState.wheelAcc is GelWheel's own —
     computed in its frame loop from its own vel/dt.)
     sheetVel sign: the clone's tVel = (sheetTop − lastTop)/dt,
     where sheetTop is the sheet's top edge. This sheet is
     bottom-anchored, so sheetTop = phoneH − height and its
     velocity is −(height velocity): sheetVel = −(h − lastH)/dt.
     It returns to ~0 on its own when the sheet settles. */
  useEffect(() => {
    let raf = 0;
    let lastH: number | null = null;
    let lastT = performance.now();
    let lastDragTargetIdx: number | null = null;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const now = performance.now();
      const dt = (now - lastT) / 1000;
      const gs = gelStateRef.current;
      if (dt > 0) {
        const h = shellRef.current?.getBoundingClientRect().height;
        if (h != null) {
          if (lastH != null) gs.sheetVel = -(h - lastH) / Math.max(dt, 0.008);
          lastH = h;
        }
        lastT = now;
        runtimeRef.current.velocity = gs.vel;
      }
      if (gs.dragging) {
        const w = wrapIdx(Math.round(gs.disp));
        if (w !== currentIdxRef.current) land(w, true);
        const tIdx = wrapIdx(Math.round(gs.target));
        if (tIdx !== lastDragTargetIdx) {
          lastDragTargetIdx = tIdx;
          setDragName(WHEEL_WORLDS[tIdx].slot);
        }
      } else {
        lastDragTargetIdx = null;
        if (Math.abs(circDelta(gs.target - gs.disp)) <= 0.5) {
          const w = wrapIdx(Math.round(gs.target));
          if (w !== currentIdxRef.current) land(w, notifyRef.current);
        }
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [land]);

  /* Overlay anchor: the wheel zone's centre in phone coordinates. */
  useEffect(() => {
    const measure = () => {
      const shell = shellRef.current;
      const zone = zoneRef.current;
      const phone = shell?.closest(".phone");
      if (!shell || !zone || !phone) return;
      const pr = phone.getBoundingClientRect();
      const zr = zone.getBoundingClientRect();
      /* Clone gelWheelMetrics: cy sits 3.2px above the zone's centre. */
      anchorRef.current = { x: zr.left - pr.left + zr.width / 2, y: zr.top - pr.top + zr.height / 2 - 3.2 };
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [detent, landedAt]);

  /* Key-lens optics: same mount as the old drawer, retargeted — the
     thumb is the selector-capsule anchor at the wheel's centre and the
     rail is the wheel zone, so the glass track line rides the beam. */
  useEffect(() => {
    const canvas = opticsRef.current;
    const shell = shellRef.current;
    const phone = shell?.closest(".phone");
    if (!canvas || !shell || !(phone instanceof HTMLElement)) return;
    const handle = mountKeyLens({
      canvas,
      root: phone,
      shell,
      thumb: () => shell.querySelector<HTMLElement>(".wdock-thumb-anchor"),
      rail: () => zoneRef.current,
      onReadyChange: setOpticsReady,
    });
    if (lensHandleRef) lensHandleRef.current = handle;
    return () => {
      handle.destroy();
      if (lensHandleRef) lensHandleRef.current = null;
    };
  }, [lensHandleRef]);

  useEffect(() => {
    if (lensImage) lensHandleRef?.current?.setImage(lensImage);
  }, [lensImage, lensHandleRef]);

  /* Handle drag: the shell's one-rung-per-pull ladder, unchanged —
     live height follows the finger, release snaps to the nearest rung
     (a flick carries one rung further), a plain tap toggles. */
  useEffect(() => {
    const handle = handleRef.current;
    const shell = shellRef.current;
    if (!handle || !shell) return;
    let startIdx = LADDER.indexOf(detentRef.current);
    let startH = 0;
    const rungHeights = () => {
      const phoneH = shell.parentElement?.clientHeight ?? window.innerHeight;
      const full = Math.max(RUNGS[1], phoneH - 102);
      const rest = Math.min(full, RUNGS[2], Math.max(RUNGS[1], (phoneH * RUNGS[2]) / 874));
      return [RUNGS[0], RUNGS[1], rest, full];
    };
    const applyDragHeight = (dy: number) => {
      const hs = rungHeights();
      const h = Math.max(hs[0] - 26, Math.min(hs[3] + 26, startH + dy));
      shell.style.height = `${h}px`;
      /* GelState.sheetVel is not fed from this dy stream — the
         follow watcher derives it from the rendered height. */
    };
    const clearDrag = () => {
      shell.style.height = "";
      shell.dataset.dragging = "false";
    };
    return bindDrag(handle, {
      onStart: () => {
        startIdx = LADDER.indexOf(detentRef.current);
        startH = rungHeights()[startIdx];
        shell.dataset.dragging = "true";
        /* Clone startDrag: a handle pull takes the centre slot back
           at once (cancelLocationSequence) and kills the hint. */
        cancelLocationSequence();
      },
      onMove: (dy) => applyDragHeight(dy),
      onEnd: (dy, velocity) => {
        clearDrag();
        const hs = rungHeights();
        const h = startH + dy;
        let nearest = 0;
        hs.forEach((rung, i) => { if (Math.abs(rung - h) < Math.abs(hs[nearest] - h)) nearest = i; });
        if (velocity > 0.45) nearest = Math.min(LADDER.length - 1, Math.max(nearest, startIdx + 1));
        if (velocity < -0.45) nearest = Math.max(0, Math.min(nearest, startIdx - 1));
        onDetent(LADDER[nearest]);
      },
      onCancel: () => {
        clearDrag();
        /* A tap (no drag movement): tuck to peek, or reopen to apps. */
        onDetent(detentRef.current === "peek" ? "apps" : "peek");
      },
    });
  }, [onDetent, cancelLocationSequence]);

  /* The reveal locks its scroll while tucked (peek/apps); the scroller
     resets when the view or world changes (the old drawer's rules). */
  const open = detent === "rest" || detent === "full";
  useEffect(() => {
    const reveal = revealRef.current;
    if (!reveal) return;
    if (open) reveal.removeAttribute("inert");
    else reveal.setAttribute("inert", "");
  }, [open, tab]);
  useEffect(() => {
    const sc = scrollRef.current;
    if (sc) sc.scrollTop = 0;
  }, [detent, tab, current.key]);

  /* Wheel drag (clone startWheelDrag/moveWheelDrag/endWheelDrag):
     the finger drags the fluid itself — the TARGET moves directly
     at the clone's sensitivity (one world-step at the centre spans
     wheelFrac's slope there: .475 of the half-width ≈ .2375 of the
     full bar), the gel spring follows, and the gel swells at the
     finger (thumbX). Release settles to the nearest stop; a tap
     (<7px total movement) on a side droplet sends the wheel to
     that world via wheelInv. */
  const dragRef = useRef<{ x: number; startTarget: number; moved: number; lastTarget: number } | null>(null);
  const zonePointer = {
    onPointerDown: (e: React.PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      killHint();
      dragRef.current = { x: e.clientX, startTarget: progressRef.current, moved: 0, lastTarget: progressRef.current };
      setWheelDragging(true);
      const rt = runtimeRef.current;
      rt.dragging = true;
      gelStateRef.current.dragging = true;
      rt.thumbX = e.clientX - (zoneRef.current?.getBoundingClientRect().left ?? 0);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: React.PointerEvent) => {
      const d = dragRef.current;
      if (!d) return;
      const w = zoneRef.current?.clientWidth || 390;
      const dx = e.clientX - d.x;
      if (Math.abs(dx) > d.moved) d.moved = Math.abs(dx);
      const dp = -dx / (w * 0.2375);
      progressRef.current = d.startTarget + dp;
      gelStateRef.current.target = progressRef.current;
      /* Travel lean (clone moveWheelDrag): the per-move target
         delta past 0.004 holds the edge at ±3px toward travel. */
      const travel = progressRef.current - d.lastTarget;
      if (travel > 0.004) holdEdgeLean(3);
      else if (travel < -0.004) holdEdgeLean(-3);
      d.lastTarget = progressRef.current;
      runtimeRef.current.thumbX = e.clientX - (zoneRef.current?.getBoundingClientRect().left ?? 0);
    },
    onPointerUp: (e: React.PointerEvent) => {
      const d = dragRef.current;
      dragRef.current = null;
      const rt = runtimeRef.current;
      rt.dragging = false;
      gelStateRef.current.dragging = false;
      rt.thumbX = null;
      setWheelDragging(false);
      setDragName(null);
      holdEdgeLean(0);
      if (!d) return;
      if (d.moved < 7) {
        /* Tap: if it landed on a side droplet, go to that world. */
        const rect = zoneRef.current?.getBoundingClientRect();
        const w = rect?.width || 390;
        const tapX = rect ? e.clientX - rect.left : w / 2;
        const dClick = wheelInv(tapX, w);
        if (Math.abs(dClick) >= 0.45) {
          animateTo(Math.round(d.startTarget) + Math.round(dClick), true);
        } else {
          /* Non-side tap settles to round(startTarget) exactly —
             the clone's endWheelDrag tap branch settles to
             round(startProg), not the live progress. */
          animateTo(Math.round(d.startTarget), true, false);
        }
      } else {
        animateTo(Math.round(progressRef.current), true, false);
      }
    },
    onPointerCancel: () => {
      dragRef.current = null;
      const rt = runtimeRef.current;
      rt.dragging = false;
      gelStateRef.current.dragging = false;
      rt.thumbX = null;
      setWheelDragging(false);
      setDragName(null);
      holdEdgeLean(0);
    },
  };

  const onWheelKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); animateTo(currentIdx + 1, true); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); animateTo(currentIdx - 1, true); }
    else if (e.key === "Home") { e.preventDefault(); animateTo(0, true); }
    else if (e.key === "End") { e.preventDefault(); animateTo(NW - 1, true); }
  };

  const live = `var(${current.token})`;
  const openState = open ? "true" : "false";

  return (
    <>
      <div className="mdock-optics-host" aria-hidden="true">
        <canvas ref={opticsRef} className="mdock-optics" />
      </div>
      <OverlayLayer gelState={gelState} anchorRef={anchorRef} runtime={overlayRtRef} reduced={reduced} />
      <section
        ref={shellRef}
        className="mdock drawer"
        data-detent={detent}
        data-open={openState}
        data-dragging="false"
        data-optics={opticsReady ? "ready" : "off"}
        aria-label={`${current.slot} dock`}
        style={{ "--glass-edge": live, "--mdock-live": live, "--drawer-accent": live, "--wheel-accent": live } as CSSProperties}
      >
        <TopColorBar gelState={gelState} />
        {/* Top-edge wheel-drag strip (clone #gelTop): transparent,
            rendered BEFORE the lip so the lip's handle/buttons keep
            their pointer events in their own boxes; it carries the
            same handlers as .wheel-zone. See .wheel-top-strip in
            wheel.css for the hit-testing (z-index + lip
            pointer-events) reasoning. */}
        <div className="wheel-top-strip" aria-hidden="true" {...zonePointer} />
        <div className="mdock-lip wdock-lip">
          <span className="wdock-lip-side" aria-hidden="true" />
          <button
            type="button"
            ref={handleRef}
            className="mdock-handle wdock-handle"
            aria-label={open ? "Drag to resize the dock, or tap to close it" : "Drag to resize the dock, or tap to open it"}
          >
            {labelPhase === "name" ? (
              <span className="wheel-world-name display">{dragName ?? current.slot}</span>
            ) : (
              <span key={hint?.k ?? 0} className={`wheel-pull-lines${hint ? ` wheel-hint-${hint.dir}` : ""}`} aria-hidden="true">
                <i /><i />
                {hint && <span className={`wheel-drag-word wheel-word-${hint.dir}`}>DRAG</span>}
              </span>
            )}
          </button>
          <span className="wdock-lip-side wdock-lip-right">
            <button type="button" className="mdock-lip-btn" aria-label="About Zaylist" onClick={onAbout}>
              {GLYPH.info}
            </button>
            <YouButton onClick={onYou} size={28} />
          </span>
        </div>

        <div className="mdock-reveal" ref={revealRef}>
          <div
            className="drawer-scroll"
            ref={scrollRef}
            onScroll={(e) => {
              /* Engaging the content at the apps slice raises the
                 drawer to rest (the demo's scroll-up raise, mapped to
                 the shell's ladder). */
              if (detentRef.current === "apps" && e.currentTarget.scrollTop > 6) onDetent("rest");
            }}
            onWheel={(e) => {
              /* Continued scroll past the content's top steps back down. */
              if (e.deltaY < 0 && e.currentTarget.scrollTop <= 0 && detentRef.current === "rest") onDetent("apps");
            }}
          >
            {tab === "world" && showHero && <HeroHeader worldKey={current.key} />}
            <div className="drawer-content">
              {tab === "world" ? children : tab === "notifications" ? (
                <NotificationList notifications={notifications} />
              ) : (
                youMenu
              )}
            </div>
          </div>
        </div>

        <div
          className="wheel-zone"
          ref={zoneRef}
          role="slider"
          aria-label="World wheel"
          aria-valuemin={0}
          aria-valuemax={NW - 1}
          aria-valuenow={currentIdx}
          aria-valuetext={current.slot}
          tabIndex={0}
          onKeyDown={onWheelKey}
          {...zonePointer}
        >
          <SelectorMorph gelState={gelState} reduced={reduced} layer="under" />
          <GelWheel
            progressRef={progressRef}
            runtime={runtimeRef}
            lightsRef={lightsRef}
            landedRef={landedRef}
            gelState={gelState}
            reduced={reduced}
          />
          <SelectorMorph gelState={gelState} reduced={reduced} layer="over" />
          <span className="wdock-thumb-anchor" aria-hidden="true" />
        </div>

        <nav className="wdock-dockrow" aria-label="Dock">
          <button type="button" className="wdock-btn" aria-label="Home" onClick={onHome}>{GLYPH.home}</button>
          <button type="button" className="wdock-btn" aria-label="Search" onClick={onSearch}>{GLYPH.search}</button>
          <button type="button" className="wdock-btn" aria-label={badge > 0 ? `Notifications, ${badge} unread` : "Notifications"} onClick={onInbox}>
            {GLYPH.bell}
            {badge > 0 && <span className="mdock-count">{badge > 99 ? "99+" : badge}</span>}
          </button>
          <button type="button" className="wdock-btn" aria-label={badge > 0 ? `Messages, ${badge} unread` : "Messages"} onClick={onInbox}>
            {GLYPH.mail}
            {badge > 0 && <span className="mdock-count">{badge > 99 ? "99+" : badge}</span>}
          </button>
        </nav>
      </section>
      <div className="wheel-live" aria-live="polite" role="status">{announce}</div>
    </>
  );
}
