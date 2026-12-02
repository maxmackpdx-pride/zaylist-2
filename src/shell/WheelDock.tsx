import { Activity, useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Detent } from "../store";
import { YouButton } from "./Drawer";
import { WHEEL_WORLDS, NW, wrapIdx, circDelta, worldIndex } from "../wheel/worlds";
import { TIMING } from "../wheel/timing";
import { wheelInv } from "../wheel/gel";
import { mountReferenceWheel } from "../wheel/referenceWheel";
import { unlock as unlockWheelFeel, tick as tickWheelFeel, land as landWheelFeel, stop as stopWheelFeel } from "../wheel/feel";
import HeroHeader from "../wheel/HeroHeader";
import "../wheel/wheel.css";

export type WheelDockTab = "world" | "you";

const LADDER: Detent[] = ["closed", "rest", "tall", "full"];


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
    onTap: () => void;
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
    if (!moved && commit) { opts.onTap(); return; }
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

function shadeHero(hero:HTMLElement,top:number) {
  const progress=hero.offsetHeight?Math.max(0,Math.min(1,(top/hero.offsetHeight-.25)/.75)):0;
  hero.style.filter=progress?`blur(${progress*9}px) brightness(${1-progress*.45})`:"";
}

export interface WheelDockProps {
  /** The wheel stop the shell is showing (App-owned; wheel landings and
      external navigation both flow through it). */
  stop: string;
  /** A wheel landing: App translates the stop into its navigation. */
  onLand: (key: string) => void;
  onHome: () => void;
  onSearch: () => void;
  search: ReactNode;
  onAbout: () => void;
  detent: Detent;
  onDetent: (d: Detent) => void;
  tab: WheelDockTab;
  badge: number;
  mailBadge: number;
  onNotifications: () => void;
  onMail: () => void;
  onYou: () => void;
  youMenu: ReactNode;


  /** A full-screen overlay/hub/You page covers the dock: pause FX. */
  overlayOpen: boolean;
  scrollResize: boolean;
  scrollView: string;
  scrollMemory: Map<string,number>;
  /** World screens carry the landed world's hero at the reveal's head;
      the home screen's reveal carries its note instead. */
  showHero: boolean;
  children: ReactNode;
}

export default function WheelDock({
  stop, onLand, onHome, onSearch, search, onAbout,
  detent, onDetent, tab, badge, mailBadge, onNotifications, onMail,
  onYou, youMenu, overlayOpen, scrollResize, scrollView, scrollMemory, showHero, children,
}: WheelDockProps) {
  const reduced = useReducedMotion();
  const startIdx = Math.max(0, worldIndex(stop));
  const [currentIdx, setCurrentIdx] = useState(startIdx);
  const [landedAt, setLandedAt] = useState(() => performance.now());
  const [labelPhase, setLabelPhase] = useState<"name" | "lines">("name");
  const [dragName, setDragName] = useState<string | null>(null);
  const [wheelDragging, setWheelDragging] = useState(false);
  const [hint, setHint] = useState<{ dir: "up" | "down" | "both"; k: number } | null>(null);
  const [announce, setAnnounce] = useState("");


  const current = WHEEL_WORLDS[currentIdx];
  const feelRef = useRef({ sound: !reduced, haptics: !reduced });
  feelRef.current = { sound: !reduced, haptics: !reduced };
  const interactiveLandingRef = useRef<number | null>(null);
  const engineRef = useRef<ReturnType<typeof mountReferenceWheel> | null>(null);
  const beamRef = useRef<HTMLCanvasElement>(null);
  const steamRef = useRef<HTMLCanvasElement>(null);
  const keyRef = useRef<HTMLCanvasElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const onLandRef = useRef(onLand);
  onLandRef.current = onLand;
  const currentIdxRef = useRef(currentIdx);
  currentIdxRef.current = currentIdx;
  const detentRef = useRef(detent);
  detentRef.current = detent;
  const shellRef = useRef<HTMLElement>(null);

  const handleRef = useRef<HTMLButtonElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const overpull = useRef(0);
  const lastWheelAt = useRef(0);
  const touchY = useRef<number | null>(null);
  function scrollPastTop(scroll: HTMLDivElement, delta: number) {
    if (!scrollResize || scroll.scrollTop > 1 || detentRef.current !== "tall" || delta >= 0) {
      overpull.current = 0;
      return;
    }
    overpull.current -= delta;
    if (overpull.current >= 48) {
      overpull.current = 0;
      onDetent("rest");
    }
  }


  const edgeLeanTimer = useRef<number | null>(null);
  const hintTimer = useRef<number | null>(null);
  const labelTimer = useRef<number | null>(null);
  const labelFadeTimer = useRef<number | null>(null);
  useEffect(() => {
    const shell = shellRef.current!;
    const engine = mountReferenceWheel({
      root: shell, appEl: shell.closest(".phone"), initialIndex: currentIdxRef.current,
      gelCanvas: beamRef.current, zdSteamCanvas: steamRef.current,
      houzKeyCanvas: keyRef.current, fxCanvas: fxRef.current,
      onWorld(index: number, notify: boolean) {
        currentIdxRef.current = index;
        setCurrentIdx(index);
        setAnnounce(WHEEL_WORLDS[index].slot);
        if (notify) onLandRef.current(WHEEL_WORLDS[index].key);
      },
      onPass(index: number) {
        if (interactiveLandingRef.current !== null) tickWheelFeel(index, feelRef.current);
      },
      onSettle() {
        setLandedAt(performance.now());
        const from = interactiveLandingRef.current;
        interactiveLandingRef.current = null;
        if (from !== null && from !== currentIdxRef.current) {
          landWheelFeel(WHEEL_WORLDS[currentIdxRef.current].key, feelRef.current);
        }
      },
    });
    engineRef.current = engine;
    return () => {
      engine.destroy();
      engineRef.current = null;
      if (edgeLeanTimer.current) window.clearTimeout(edgeLeanTimer.current);
      if (hintTimer.current) window.clearTimeout(hintTimer.current);
    };
  }, []);
  useEffect(() => { engineRef.current?.pause(overlayOpen); }, [overlayOpen]);
  useEffect(() => { engineRef.current?.reduce(reduced); }, [reduced]);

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
    const engine = engineRef.current;
    if (!engine) return;
    const delta = circDelta(target - engine.target);
    if (!notify) interactiveLandingRef.current = null;
    engine.go(target, notify);
    if (pulseLean && delta !== 0) pulseEdgeLean(delta > 0 ? 1 : -1);
  }, [pulseEdgeLean]);

  /* External navigation (deep links, notification targets, the home
     rule) moves the wheel to match — without re-notifying App. */
  const stopIdx = worldIndex(stop);
  useEffect(() => {
    const engine = engineRef.current;
    if (engine && stopIdx >= 0 && stopIdx !== currentIdxRef.current) animateTo(stopIdx, false);
  }, [stopIdx, animateTo]);

  /* The DRAG hint (the clone's pulseDragHint): one 3s sequence — the
     word fades in/out twice while the lines make ONE excursion, only
     in the directions the drawer can still move from this detent
     (peek → up only, full → down only, otherwise both). Any drag —
     handle or wheel — kills it instantly. */
  const pulseHint = useCallback(() => {
    if (hintTimer.current) window.clearTimeout(hintTimer.current);
    const d = detentRef.current;
    setHint({ dir: d === "full" ? "down" : d === "closed" ? "up" : "both", k: performance.now() });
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

    killHint();
  }, [killHint]);

  /* Landing label: world name for 5s, then the pull lines take the
     slot and the DRAG hint plays once (spec §center slot). */
  useEffect(() => {
    setLabelPhase("name");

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
    if (!dragRef.current) pulseHint();
  }, [detent, cancelLocationSequence, pulseHint]);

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
      const lip = handle.closest(".wdock-lip")!.getBoundingClientRect().height;
      const row = shell.querySelector(".wdock-dockrow")!.getBoundingClientRect().height;
      const wheel = shell.querySelector<HTMLElement>(".wheel-zone")!;
      const closed = lip + row + wheel.offsetHeight + parseFloat(getComputedStyle(wheel).marginTop);
      return [closed, Math.max(closed, phoneH * .5), Math.max(closed, phoneH * .75), phoneH];
    };
    const applyDragHeight = (dy: number) => {
      const hs = rungHeights();
      const h = Math.max(hs[0] - 26, Math.min(hs[hs.length - 1] + 26, startH + dy));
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
        const next = Math.max(startIdx - 1, Math.min(startIdx + 1, nearest));
        if (next !== startIdx) stopWheelFeel(feelRef.current);
        onDetent(LADDER[next]);
      },
      onCancel: clearDrag,
      onTap: () => {
        clearDrag();
        /* A tap (no drag movement): tuck to peek, or reopen to apps. */
        onDetent(detentRef.current === "closed" ? "rest" : "closed");
      },
    });
  }, [onDetent, cancelLocationSequence]);

  const open = detent !== "closed";
  useEffect(() => {
    const reveal = revealRef.current;
    if (!reveal) return;
    if (open) reveal.removeAttribute("inert");
    else reveal.setAttribute("inert", "");
  }, [open, tab]);
  const restoreObserver=useRef<ResizeObserver|null>(null);
  function releaseScroll(){
    restoreObserver.current?.disconnect();
    restoreObserver.current=null;
  }
  useLayoutEffect(() => {
    const scroller=scrollRef.current;
    if(!scroller)return;
    const target=scrollMemory.get(scrollView)??0;
    function restore(){
      if(!scroller)return;
      scroller.scrollTop=target;
      const hero=scroller.querySelector<HTMLElement>(".wheel-hero-header");
      if(hero)shadeHero(hero,scroller.scrollTop);
    }
    restore();
    // The sheet and its content can finish resizing after the navigation
    // commit. Restoring only on the first layout loses offsets on shorter
    // intermediate frames (a closed lip, or a list refreshing its rows).
    const observer=new ResizeObserver(restore);
    restoreObserver.current=observer;
    observer.observe(scroller);
    if(scroller.lastElementChild)observer.observe(scroller.lastElementChild);
    const hero=scroller.querySelector(".wheel-hero-header");
    if(hero)observer.observe(hero);
    return ()=>observer.disconnect();
  },[scrollView,scrollMemory]);

  /* Wheel drag (clone startWheelDrag/moveWheelDrag/endWheelDrag):
     the finger drags the fluid itself — the TARGET moves directly
     at the clone's sensitivity (one world-step at the centre spans
     wheelFrac's slope there: .475 of the half-width ≈ .2375 of the
     full bar), the gel spring follows, and the gel swells at the
     finger (thumbX). Release settles to the nearest stop; a tap
     (<7px total movement) on a side droplet sends the wheel to
     that world via wheelInv. */
  const dragRef = useRef<{ pointer: number; x: number; start: number; moved: number } | null>(null);
  const fraction = (e: React.PointerEvent) => {
    const box = e.currentTarget.getBoundingClientRect();
    return Math.max(0, Math.min(1, (e.clientX - box.left) / box.width));
  };
  function finishWheel(e: React.PointerEvent, cancelled: boolean) {
    const drag = dragRef.current;
    const engine = engineRef.current;
    if (!engine || !drag || drag.pointer !== e.pointerId) return;
    let target = Math.round(engine.target);
    if (!cancelled && drag.moved < 7) {
      const offset = wheelInv(fraction(e), 1);
      target = Math.round(drag.start) + Math.round(offset);
      if (wrapIdx(target) === currentIdxRef.current) onLandRef.current(current.key);
    }
    if (cancelled) interactiveLandingRef.current = null;
    engine.release(target);
    dragRef.current = null;
    setDragName(null);
    setWheelDragging(false);
    holdEdgeLean(0);
  }
  const zonePointer = {
    onPointerDown(e: React.PointerEvent) {
      const engine = engineRef.current;
      if (!engine || dragRef.current || !e.isPrimary || e.button !== 0) return;
      if (feelRef.current.sound) unlockWheelFeel();
      interactiveLandingRef.current = currentIdxRef.current;
      dragRef.current = { pointer: e.pointerId, x: e.clientX, start: engine.target, moved: 0 };
      killHint();
      engine.press(fraction(e));
      setWheelDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
      if (detent === "closed") onDetent("rest");
    },
    onPointerMove(e: React.PointerEvent) {
      const drag = dragRef.current;
      const engine = engineRef.current;
      if (!drag || !engine || drag.pointer !== e.pointerId) return;
      const dx = e.clientX - drag.x;
      drag.moved = Math.max(drag.moved, Math.abs(dx));
      const target = drag.start - dx / (e.currentTarget.clientWidth * .2375);
      const delta = target - engine.target;
      if (Math.abs(delta) > .004) holdEdgeLean(Math.sign(delta) * 3);
      engine.drag(target, fraction(e));
      setDragName(WHEEL_WORLDS[wrapIdx(Math.round(target))].slot);
    },
    onPointerUp: (e: React.PointerEvent) => finishWheel(e, false),
    onPointerCancel: (e: React.PointerEvent) => finishWheel(e, true),
  };

  const onWheelKey = (e: React.KeyboardEvent) => {
    if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
      if (feelRef.current.sound) unlockWheelFeel();
      interactiveLandingRef.current ??= currentIdxRef.current;
    }
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onLand(current.key); }
    else if (e.key === "ArrowRight") { e.preventDefault(); animateTo(currentIdx + 1, true); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); animateTo(currentIdx - 1, true); }
    else if (e.key === "Home") { e.preventDefault(); animateTo(0, true); }
    else if (e.key === "End") { e.preventDefault(); animateTo(NW - 1, true); }
  };

  const live = `var(${current.token})`;
  const openState = open ? "true" : "false";

  return (
    <>
      <canvas ref={steamRef} className="wheel-overlay wheel-steam" aria-hidden="true" />
      <canvas ref={fxRef} className="wheel-overlay wheel-fx" aria-hidden="true" />
      <canvas ref={keyRef} className="wheel-overlay wheel-key" aria-hidden="true" />
      <section
        ref={shellRef}
        className="mdock drawer"
        data-detent={detent}
        data-searching={!!search}
        data-open={openState}
        data-dragging="false"

        aria-label={`${current.slot} dock`}
        style={{ "--glass-edge": live, "--mdock-live": live, "--drawer-accent": live, "--wheel-accent": live } as CSSProperties}
      >
        <div className="wheel-topbar" aria-hidden="true" />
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
            onClick={e => {
              if (e.detail === 0) onDetent(open ? "closed" : "rest");
            }}
            onKeyDown={e => {
              const step = e.key === "ArrowUp" ? 1 : e.key === "ArrowDown" ? -1 : 0;
              if (!step) return;
              e.preventDefault();
              onDetent(LADDER[Math.max(0, Math.min(LADDER.length - 1, LADDER.indexOf(detent) + step))]);
            }}
            aria-expanded={open}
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
            <YouButton onClick={onYou} size={22} />
          </span>
        </div>

        <div className="mdock-reveal" ref={revealRef}>
          <div
            className="drawer-scroll"
            style={{overflowAnchor:"none"}}
            data-scroll-view={scrollView}
            ref={scrollRef}
            onPointerDownCapture={releaseScroll}
            onKeyDownCapture={releaseScroll}
            onScroll={(e) => {
              /* Engaging the content at the apps slice raises the
                 drawer to rest (the demo's scroll-up raise, mapped to
                 the shell's ladder). */
              const scroll = e.currentTarget;
              const hero = scroll.querySelector<HTMLElement>(".wheel-hero-header");
              if(hero)shadeHero(hero,scroll.scrollTop);
              // Layout and browser anchoring can emit scroll events while a
              // detached drawer reconnects. Only a real scrolling gesture
              // can replace the remembered position or raise the sheet.
              if(restoreObserver.current)return;
              scrollMemory.set(scrollView,scroll.scrollTop);
              if (scrollResize && scroll.getClientRects().length && detentRef.current === "rest" && scroll.scrollTop > 6) onDetent("tall");
            }}
            onWheel={(e) => {
              releaseScroll();
              if (performance.now() - lastWheelAt.current > 200) overpull.current = 0;
              lastWheelAt.current = performance.now();
              scrollPastTop(e.currentTarget, e.deltaY);
            }}
            onTouchStart={e => {
              releaseScroll();
              touchY.current = e.touches.length === 1 ? e.touches[0].clientY : null;
              overpull.current = 0;
            }}
            onTouchMove={e => {
              if (touchY.current === null || e.touches.length !== 1) return;
              const y = e.touches[0].clientY;
              scrollPastTop(e.currentTarget, touchY.current - y);
              touchY.current = y;
            }}
            onTouchEnd={() => { touchY.current = null; }}
          >
            {tab === "world" && showHero && (
              <header className="wheel-hero-header">
                <HeroHeader worldKey={current.key} />
              </header>
            )}
            <div className="drawer-content">
              <Activity mode={tab==="world"?"visible":"hidden"}>{children}</Activity>
              {tab==="you" && youMenu}
            </div>
          </div>
        </div>

        <div
          className="wheel-zone"
          style={search ? {visibility: "hidden"} : undefined}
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
          <canvas ref={beamRef} className="wheel-canvas" aria-hidden="true" />
        </div>

        {search}
        <nav className="wdock-dockrow" aria-label="Dock">
          <button type="button" className="wdock-btn" aria-label="Home" onClick={onHome}>{GLYPH.home}</button>
          <button type="button" className="wdock-btn" aria-label="Search" onClick={onSearch}>{GLYPH.search}</button>
          <button type="button" className="wdock-btn" aria-label={badge > 0 ? `Notifications, ${badge} unread` : "Notifications"} onClick={onNotifications}>
            {GLYPH.bell}
            {badge > 0 && <span className="mdock-count">{badge > 99 ? "99+" : badge}</span>}
          </button>
          <button type="button" className="wdock-btn" aria-label={mailBadge > 0 ? `Mail, ${mailBadge} unread` : "Mail"} onClick={onMail}>
            {GLYPH.mail}
            {mailBadge > 0 && <span className="mdock-count">{mailBadge > 99 ? "99+" : mailBadge}</span>}
          </button>
        </nav>
      </section>
      <div className="wheel-live" aria-live="polite" role="status">{announce}</div>
    </>
  );
}
