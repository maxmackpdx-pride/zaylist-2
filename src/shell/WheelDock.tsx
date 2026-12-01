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
// chrome is topbar 3 + lip 44 + wheel zone 76 + dock row 54 = 177px.
// peek = 177 (chrome only), apps = 229 (+52, the old shelf step, now a
// reveal slice), rest = 495 (the old 318px reveal depth), full =
// phoneH − 102 (the shell's clamp, preserved verbatim).
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import type { Detent } from "../store";
import { NotificationList, YouButton, type NotifRow } from "./Drawer";
import { mountKeyLens, type KeyLensHandle } from "./keyLens";
import { WHEEL_WORLDS, NW, wrapIdx, circDelta, worldIndex } from "../wheel/worlds";
import { TIMING } from "../wheel/timing";
import GelWheel, { newWheelRuntime, type WheelRuntime } from "../wheel/GelWheel";
import TopColorBar from "../wheel/TopColorBar";
import SelectorMorph from "../wheel/SelectorMorph";
import OverlayLayer, { newOverlayRuntime, type OverlayRuntime } from "../wheel/OverlayLayer";
import HeroHeader from "../wheel/HeroHeader";
import { useLightsOff } from "../wheel/useLightsOff";
import "../wheel/wheel.css";

export type WheelDockTab = "world" | "notifications" | "you";

const LADDER: Detent[] = ["peek", "apps", "rest", "full"];
const RUNGS = [177, 229, 495];
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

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
  const animRef = useRef<number | null>(null);
  const notifyRef = useRef(false);
  const onLandRef = useRef(onLand);
  onLandRef.current = onLand;
  const currentIdxRef = useRef(currentIdx);
  currentIdxRef.current = currentIdx;
  const detentRef = useRef(detent);
  detentRef.current = detent;
  const overlayOpenRef = useRef(overlayOpen);
  overlayOpenRef.current = overlayOpen;

  const lightsRef = useLightsOff(current.key, landedAt, reduced);

  const shellRef = useRef<HTMLElement>(null);
  const opticsRef = useRef<HTMLCanvasElement>(null);
  const handleRef = useRef<HTMLButtonElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const zoneRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<{ x: number; y: number } | null>(null);
  const hintTimer = useRef<number | null>(null);

  const land = useCallback((idx: number, notify: boolean) => {
    const now = performance.now();
    const w = WHEEL_WORLDS[idx];
    landedRef.current = { key: w.key, at: now };
    runtimeRef.current.pulseAt = now;
    overlayRtRef.current.impulse += 1;
    setCurrentIdx(idx);
    setLandedAt(now);
    setAnnounce(w.slot);
    if (notify) onLandRef.current(w.key);
  }, []);

  const animateTo = useCallback((target: number, notify = true) => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
    notifyRef.current = notify;
    const from = progressRef.current;
    const d = circDelta(target - from);
    if (Math.abs(d) < 0.001 || reduced) {
      progressRef.current = wrapIdx(target);
      land(wrapIdx(target), notify);
      return;
    }
    const dur = TIMING.navBaseMs + TIMING.navPerWorldMs * Math.abs(d);
    const t0 = performance.now();
    const stepFn = (t: number) => {
      const k = clamp01((t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      progressRef.current = from + d * e;
      if (k < 1) {
        animRef.current = requestAnimationFrame(stepFn);
      } else {
        animRef.current = null;
        progressRef.current = wrapIdx(target);
        land(wrapIdx(target), notifyRef.current);
      }
    };
    animRef.current = requestAnimationFrame(stepFn);
  }, [land, reduced]);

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
    setHint({ dir: d === "peek" ? "up" : d === "full" ? "down" : "both", k: performance.now() });
    hintTimer.current = window.setTimeout(() => setHint(null), 3050);
  }, []);
  const killHint = useCallback(() => {
    if (hintTimer.current) window.clearTimeout(hintTimer.current);
    setHint(null);
  }, []);

  /* Landing label: world name for 5s, then the pull lines take the
     slot and the DRAG hint plays once (spec §center slot). */
  useEffect(() => {
    setLabelPhase("name");
    labelPhaseRef.current = "name";
    killHint();
    if (reduced) { setLabelPhase("lines"); labelPhaseRef.current = "lines"; return; }
    const t1 = window.setTimeout(() => {
      setLabelPhase("lines");
      labelPhaseRef.current = "lines";
      pulseHint();
    }, TIMING.labelNameMs);
    return () => window.clearTimeout(t1);
  }, [landedAt, reduced, pulseHint, killHint]);

  /* A detent snap landing replays the hint (the clone pulses on every
     stage change), once the label is in its lines phase. */
  useEffect(() => {
    if (labelPhaseRef.current === "lines") pulseHint();
  }, [detent, pulseHint]);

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

  /* Wheel velocity (world-units/sec, signed) for the gel tails and
     wake ripples: tracked from the progress ref every frame. */
  useEffect(() => {
    let raf = 0;
    let last = progressRef.current;
    let lastT = performance.now();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const now = performance.now();
      const dt = (now - lastT) / 1000;
      if (dt > 0) {
        const v = circDelta(progressRef.current - last) / dt;
        const rt = runtimeRef.current;
        rt.velocity = rt.velocity * 0.6 + v * 0.4;
        last = progressRef.current;
        lastT = now;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* Drawer movement kicks the Hoüz key pendulum (its runtime impulse). */
  useEffect(() => {
    overlayRtRef.current.impulse += 1;
  }, [detent]);

  /* Overlay anchor: the wheel zone's centre in phone coordinates. */
  useEffect(() => {
    const measure = () => {
      const shell = shellRef.current;
      const zone = zoneRef.current;
      const phone = shell?.closest(".phone");
      if (!shell || !zone || !phone) return;
      const pr = phone.getBoundingClientRect();
      const zr = zone.getBoundingClientRect();
      anchorRef.current = { x: zr.left - pr.left + zr.width / 2, y: zr.top - pr.top + zr.height / 2 };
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
        killHint();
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
  }, [onDetent]);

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

  /* Wheel drag: pull the beam; the gel swells at the finger (thumbX)
     and the dots follow; release lands the nearest stop. */
  const dragRef = useRef<{ x: number; startP: number; moved: boolean; downAt: number } | null>(null);
  const zonePointer = {
    onPointerDown: (e: React.PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      killHint();
      if (animRef.current) { cancelAnimationFrame(animRef.current); animRef.current = null; }
      dragRef.current = { x: e.clientX, startP: progressRef.current, moved: false, downAt: performance.now() };
      const rt = runtimeRef.current;
      rt.dragging = true;
      rt.thumbX = e.clientX - (zoneRef.current?.getBoundingClientRect().left ?? 0);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: React.PointerEvent) => {
      const d = dragRef.current;
      if (!d) return;
      const w = zoneRef.current?.clientWidth || 390;
      const dp = ((e.clientX - d.x) / w) * (NW / 2.2);
      if (Math.abs(e.clientX - d.x) > 3) d.moved = true;
      progressRef.current = d.startP - dp;
      runtimeRef.current.thumbX = e.clientX - (zoneRef.current?.getBoundingClientRect().left ?? 0);
    },
    onPointerUp: () => {
      const d = dragRef.current;
      dragRef.current = null;
      const rt = runtimeRef.current;
      rt.dragging = false;
      rt.thumbX = null;
      if (!d) return;
      const target = Math.round(progressRef.current);
      animateTo(target, true);
    },
    onPointerCancel: () => {
      dragRef.current = null;
      const rt = runtimeRef.current;
      rt.dragging = false;
      rt.thumbX = null;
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
      <OverlayLayer worldKey={current.key} landedAt={landedAt} anchorRef={anchorRef} runtime={overlayRtRef} reduced={reduced} />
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
        <TopColorBar progressRef={progressRef} />
        <div className="mdock-lip wdock-lip">
          <span className="wdock-lip-side" aria-hidden="true" />
          <button
            type="button"
            ref={handleRef}
            className="mdock-handle wdock-handle"
            aria-label={open ? "Drag to resize the dock, or tap to close it" : "Drag to resize the dock, or tap to open it"}
          >
            {labelPhase === "name" ? (
              <span className="wheel-world-name display">{current.slot}</span>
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
          <GelWheel
            progressRef={progressRef}
            runtime={runtimeRef}
            lightsRef={lightsRef}
            landedRef={landedRef}
            reduced={reduced}
          />
          <SelectorMorph world={current} active landedAt={landedAt} reduced={reduced} />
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
