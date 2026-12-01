// WheelPage — the Phase 3 port assembled: gel wheel + drawer at
// /demo/wheel (unlinked, no flag). Spec of record: docs/wheel-spec.md.
// The old drawer (src/shell/Dock.tsx) is untouched and stays the shell's
// drawer — this route is the rollback-safe landing for the new one.
//
// Layout: map behind everything (the repo's MapView, port-first), the
// map-control set on the map surface (Phase 3 addendum: the bottom apps
// become map controls), the drawer sheet with the lip on top (grip
// centred, ⓘ + avatar top right, top left empty), world content inside
// the sheet under its HeroHeader, and the dock unit at the bottom:
// TopColorBar, the GelWheel with its SelectorMorph, and the dock row
// (home, search, bell, envelope). HOME follows Tucker's rule: the
// globe page when not signed in, the Hub when signed in.

import { useCallback, useEffect, useRef, useState, type MutableRefObject } from "react";
import type { Map as LibreMap } from "maplibre-gl";
import MapView from "../components/MapView";
import UserAvatar from "../components/UserAvatar";
import { PortlandMetroGlobe } from "../components/PortlandMetroGlobe";
import { useAccount } from "../you/account";
import { WHEEL_WORLDS, NW, wrapIdx, circDelta, worldIndex } from "./worlds";
import { TIMING } from "./timing";
import GelWheel, { newWheelRuntime, type WheelRuntime } from "./GelWheel";
import TopColorBar from "./TopColorBar";
import SelectorMorph from "./SelectorMorph";
import OverlayLayer, { newOverlayRuntime } from "./OverlayLayer";
import HeroHeader from "./HeroHeader";
import DropDownCard from "./DropDownCard";
import { useLightsOff } from "./useLightsOff";
import { NO_LIGHTS, type LightsState } from "./gel";
import "./wheel.css";

const STOPS = [50, 75, 100];

function useReducedMotion(): boolean {
  const [rm, setRm] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fn = () => setRm(mq.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);
  return rm;
}

export default function WheelPage() {
  const reduced = useReducedMotion();
  const startIdx = worldIndex("placez"); // the demo opens on Placez
  const [currentIdx, setCurrentIdx] = useState(startIdx);
  const [landedAt, setLandedAt] = useState(0);
  const [announce, setAnnounce] = useState("");
  const [labelPhase, setLabelPhase] = useState<"name" | "lines">("lines");
  const [lipDrag, setLipDrag] = useState<null | { dir: "up" | "down" | "both" }>(null);
  const [sheetPct, setSheetPct] = useState(50);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [openCard, setOpenCard] = useState<string | null>(null);
  // HOME rule (Tucker): home is the globe page when NOT signed in, the
  // Hub when signed in — no exceptions. Sign-in comes from the build's
  // real account where one exists; the globe layer's own Log in is this
  // route's sign-in (the reference demo's behaviour), landing on the Hub.
  const account = useAccount();
  const [demoLogin, setDemoLogin] = useState(false);
  const signedIn = Boolean(account) || demoLogin;
  const [globeOpen, setGlobeOpen] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);
  const wheelZoneRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(startIdx);
  const runtime = useRef<WheelRuntime>(newWheelRuntime());
  const overlayRt = useRef(newOverlayRuntime());
  const landedRef = useRef({ key: "placez", at: 0 });
  const anchorRef = useRef<{ x: number; y: number } | null>(null);
  const mapRef = useRef<LibreMap | null>(null);

  const current = WHEEL_WORLDS[currentIdx];
  const lightsRef = useLightsOff(current.key, landedAt, reduced);
  const lights: MutableRefObject<LightsState> = lightsRef;

  /* ------------------------------ landing ------------------------------ */
  const land = useCallback((idx: number) => {
    const i = wrapIdx(idx);
    const now = performance.now();
    setCurrentIdx(i);
    setLandedAt(now);
    landedRef.current = { key: WHEEL_WORLDS[i].key, at: now };
    runtime.current.pulseAt = now;
    overlayRt.current.impulse++;
    setLabelPhase("name");
    setAnnounce(WHEEL_WORLDS[i].slot);
  }, []);

  useEffect(() => { land(startIdx); }, [land, startIdx]);
  useEffect(() => {
    if (labelPhase !== "name") return;
    const t = window.setTimeout(() => setLabelPhase("lines"), TIMING.labelNameMs);
    return () => window.clearTimeout(t);
  }, [labelPhase, landedAt]);

  /* ------------------------- progress animation ------------------------- */
  const animRef = useRef(0);
  const animateTo = useCallback((target: number) => {
    cancelAnimationFrame(animRef.current);
    const from = progressRef.current;
    const delta = circDelta(target - from);
    const dest = from + delta;
    const dur = reduced ? 0 : TIMING.navBaseMs + TIMING.navPerWorldMs * Math.abs(delta);
    const t0 = performance.now();
    let last = from, lastT = t0;
    const step = () => {
      const now = performance.now();
      const t = dur === 0 ? 1 : Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - t, 3);
      const p = from + (dest - from) * e;
      const dt = Math.max(1, now - lastT);
      runtime.current.velocity = runtime.current.velocity * 0.6 + ((p - last) / dt) * 1000 * 0.4;
      last = p; lastT = now;
      progressRef.current = p;
      if (t < 1) { animRef.current = requestAnimationFrame(step); return; }
      progressRef.current = dest;
      runtime.current.velocity = 0;
      land(Math.round(dest));
    };
    animRef.current = requestAnimationFrame(step);
  }, [land, reduced]);

  const jumpTo = useCallback((idx: number) => animateTo(idx), [animateTo]);

  const goHome = useCallback(() => {
    if (signedIn) jumpTo(worldIndex("hub"));
    else setGlobeOpen(true);
  }, [signedIn, jumpTo]);

  /* --------------------------- wheel dragging --------------------------- */
  const dragRef = useRef<{ x: number; prog: number; lastX: number; lastT: number } | null>(null);
  const onWheelDown = (e: React.PointerEvent) => {
    cancelAnimationFrame(animRef.current);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    const rect = wheelZoneRef.current!.getBoundingClientRect();
    dragRef.current = { x: e.clientX, prog: progressRef.current, lastX: e.clientX, lastT: performance.now() };
    runtime.current.dragging = true;
    runtime.current.thumbX = e.clientX - rect.left;
  };
  const onWheelMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    const rect = wheelZoneRef.current!.getBoundingClientRect();
    const pxPerWorld = rect.width * 0.225; // one world per 45% of the half-width
    progressRef.current = d.prog + (d.x - e.clientX) / pxPerWorld;
    const now = performance.now();
    const dt = Math.max(1, now - d.lastT);
    runtime.current.velocity = ((d.lastX - e.clientX) / pxPerWorld / dt) * 1000;
    d.lastX = e.clientX; d.lastT = now;
    runtime.current.thumbX = e.clientX - rect.left;
  };
  const onWheelUp = () => {
    if (!dragRef.current) return;
    dragRef.current = null;
    runtime.current.dragging = false;
    runtime.current.thumbX = null;
    animateTo(Math.round(progressRef.current));
  };
  const onWheelKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); animateTo(Math.round(progressRef.current) + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); animateTo(Math.round(progressRef.current) - 1); }
  };

  /* --------------------------- drawer travel --------------------------- */
  const spring = useRef({ x: 50, v: 0, target: 50 });
  const lipDragRef = useRef<{ y: number; pct: number } | null>(null);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const s = spring.current;
      if (lipDragRef.current) return;
      // Underdamped spring = the bellows bounce between stops.
      s.v += (s.target - s.x) * (reduced ? 0.6 : 0.085);
      s.v *= reduced ? 0.5 : 0.78;
      s.x += s.v;
      if (Math.abs(s.v) < 0.01 && Math.abs(s.target - s.x) < 0.05) s.x = s.target;
      setSheetPct((prev) => (Math.abs(prev - s.x) > 0.05 ? s.x : prev));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  const setStop = useCallback((pct: number) => {
    spring.current.target = pct;
    overlayRt.current.impulse++;
  }, []);
  const onLipDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    lipDragRef.current = { y: e.clientY, pct: spring.current.x };
    const pct = spring.current.target;
    setLipDrag({ dir: pct <= 50 ? "up" : pct >= 100 ? "down" : "both" });
  };
  const onLipMove = (e: React.PointerEvent) => {
    const d = lipDragRef.current;
    if (!d || !pageRef.current) return;
    const h = pageRef.current.getBoundingClientRect().height;
    const pct = Math.max(38, Math.min(100, d.pct + ((d.y - e.clientY) / h) * 100));
    spring.current.x = pct;
    setSheetPct(pct);
  };
  const onLipUp = () => {
    if (!lipDragRef.current) return;
    lipDragRef.current = null;
    setLipDrag(null);
    const x = spring.current.x;
    const nearest = STOPS.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a), 50);
    setStop(nearest);
  };
  // Scroll behaviours: at 50%, starting to scroll up raises to 75% on its
  // own; back at the top it holds — only CONTINUED scroll past the top
  // closes it back to 50%.
  const onContentScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (spring.current.target === 50 && el.scrollTop > 6) setStop(75);
  };
  const onContentWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (el.scrollTop <= 0 && e.deltaY < 0 && spring.current.target !== 50) setStop(50);
  };

  /* ------------------------------ anchor ------------------------------ */
  useEffect(() => {
    const measure = () => {
      const page = pageRef.current, zone = wheelZoneRef.current;
      if (!page || !zone) return;
      const pr = page.getBoundingClientRect(), zr = zone.getBoundingClientRect();
      anchorRef.current = { x: zr.left - pr.left + zr.width / 2, y: zr.top - pr.top + zr.height / 2 };
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [sheetPct]);

  /* ------------------------- pause when hidden ------------------------- */
  useEffect(() => {
    const fn = () => {
      const paused = document.hidden;
      runtime.current.paused = paused;
      overlayRt.current.paused = paused;
    };
    document.addEventListener("visibilitychange", fn);
    fn();
    return () => document.removeEventListener("visibilitychange", fn);
  }, []);

  const full = sheetPct > 97;
  const morphActive = Math.abs(circDelta(progressRef.current - currentIdx)) < 0.4 && !dragRef.current;

  return (
    <div ref={pageRef} className="wheel-page" style={{ "--wheel-accent": `var(${current.token})` } as React.CSSProperties}>
      <div className="wheel-map">
        <MapView onReady={(map) => { mapRef.current = map; }} attribution="bottom-right" />
      </div>

      {/* Phase 3 addendum: the map surface's controls are MAP CONTROLS. */}
      <div className="wheel-map-controls glass" role="group" aria-label="Map controls">
        <button type="button" aria-label="Zoom in" onClick={() => mapRef.current?.zoomIn()}>+</button>
        <button type="button" aria-label="Zoom out" onClick={() => mapRef.current?.zoomOut()}>−</button>
        <button type="button" aria-label="Reset north" onClick={() => mapRef.current?.resetNorthPitch()}>N</button>
        <button type="button" aria-label="Centre on my location" onClick={() => {
          navigator.geolocation?.getCurrentPosition((pos) => {
            mapRef.current?.flyTo({ center: [pos.coords.longitude, pos.coords.latitude], zoom: 13 });
          });
        }}>◎</button>
      </div>

      {/* ------------------------------ drawer ------------------------------ */}
      <section
        className={`wheel-sheet glass${full ? " wheel-sheet-full" : ""}`}
        style={{ height: `${sheetPct}%` }}
        aria-label={`${current.slot} drawer`}
      >
        <TopColorBar progressRef={progressRef} />
        <div
          className="wheel-lip"
          onPointerDown={onLipDown} onPointerMove={onLipMove} onPointerUp={onLipUp} onPointerCancel={onLipUp}
          role="button" aria-label="Drag drawer" tabIndex={0}
          onKeyDown={(e) => {
            const i = STOPS.indexOf(spring.current.target);
            if (e.key === "ArrowUp") setStop(STOPS[Math.min(2, i + 1)] ?? 100);
            if (e.key === "ArrowDown") setStop(STOPS[Math.max(0, i - 1)] ?? 50);
          }}
        >
          <span className="wheel-lip-left" aria-hidden="true" />
          <span className="wheel-grip-slot">
            {labelPhase === "name" && !lipDrag ? (
              <span className="wheel-world-name display">{current.slot}</span>
            ) : (
              <span className={`wheel-pull-lines${lipDrag ? " wheel-pull-anim" : ""}`} aria-hidden="true">
                <i /><i />
                {lipDrag && <span className="wheel-drag-word">DRAG {lipDrag.dir === "up" ? "↑" : lipDrag.dir === "down" ? "↓" : "↕"}</span>}
              </span>
            )}
          </span>
          <span className="wheel-lip-right">
            <button type="button" className="wheel-lip-btn" aria-label="About this world"
              onPointerDown={(e) => e.stopPropagation()}>i</button>
            <button type="button" className="wheel-avatar" aria-label="You"
              onPointerDown={(e) => e.stopPropagation()}>
              <UserAvatar displayName="Tucker" size={30} />
            </button>
          </span>
        </div>

        <div className="wheel-sheet-scroll" onScroll={onContentScroll} onWheel={onContentWheel}>
          <HeroHeader worldKey={current.key} />
          <div className="wheel-sheet-body">
            <p className="wheel-world-sub">{current.sub}</p>
            <div className="stub-note">
              <b>Wheel + drawer port</b>
              This route ports the gel wheel, drawer, heroes and arrival
              signatures from the demo (spec: docs/wheel-spec.md). The
              world&apos;s own content pages join at the drawer-swap step;
              the old drawer still serves the main shell until then.
            </div>
            {/* Phase 4: drop-down cards — one continuous grow, open
                fills the drawer, closing shrinks back to the exact
                slot. One card open at a time. */}
            <div className="wheel-world-list">
              {WHEEL_WORLDS.map((w) => (
                <DropDownCard
                  key={w.key}
                  world={w}
                  open={openCard === w.key}
                  onToggle={(key) => setOpenCard((cur) => (cur === key ? null : key))}
                  onGo={(key) => jumpTo(worldIndex(key))}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------ dock unit ------------------------------ */}
      <div className="wheel-dockunit glass">
        <div
          ref={wheelZoneRef}
          className="wheel-zone"
          role="slider"
          tabIndex={0}
          aria-label="World wheel"
          aria-valuemin={0}
          aria-valuemax={NW - 1}
          aria-valuenow={currentIdx}
          aria-valuetext={current.slot}
          aria-orientation="horizontal"
          onPointerDown={onWheelDown} onPointerMove={onWheelMove}
          onPointerUp={onWheelUp} onPointerCancel={onWheelUp}
          onKeyDown={onWheelKey}
        >
          <GelWheel progressRef={progressRef} runtime={runtime} lightsRef={lights}
            landedRef={landedRef} reduced={reduced} className="wheel-canvas" />
          <SelectorMorph world={current} active={morphActive} landedAt={landedAt} reduced={reduced} />
        </div>
        <nav className="wheel-dock" aria-label="Dock">
          <button type="button" aria-label={signedIn ? "Home — the Hub" : "Home — the Zaylist homepage globe, logged out"} onClick={goHome}>⌂</button>
          <button type="button" aria-label="Search" aria-expanded={searchOpen}
            onClick={() => setSearchOpen((s) => !s)}>⌕</button>
          <button type="button" aria-label="Notifications">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
              <path d="M6 9.5a6 6 0 1 1 12 0c0 4 1.2 5.4 2 6.5H4c.8-1.1 2-2.5 2-6.5Z" /><path d="M10 20a2.2 2.2 0 0 0 4 0" />
            </svg>
          </button>
          <button type="button" aria-label="Inbox">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
              <rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="m4 7.5 8 6 8-6" />
            </svg>
          </button>
        </nav>
        {searchOpen && (
          <div className="wheel-search">
            <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Search worlds" aria-label="Search worlds" />
            <div className="wheel-search-results">
              {WHEEL_WORLDS.filter((w) => w.slot.toLowerCase().includes(query.toLowerCase())).map((w) => (
                <button key={w.key} type="button" onClick={() => { setSearchOpen(false); jumpTo(worldIndex(w.key)); }}>
                  {w.slot}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <OverlayLayer worldKey={current.key} landedAt={landedAt} anchorRef={anchorRef}
        runtime={overlayRt} reduced={reduced} />

      {/* HOME, logged out: the Zaylist homepage globe (the repo's real
          PortlandMetroGlobe, port-first). Log in lands on the Hub, the
          logged-in home. Signed in, the home button goes straight to
          the Hub and this layer never opens. */}
      {globeOpen && (
        <div className="wheel-globe-layer" role="dialog" aria-modal="true" aria-label="Home — the Zaylist homepage globe">
          <button type="button" className="wheel-globe-x" aria-label="Close home"
            onClick={() => setGlobeOpen(false)}>✕</button>
          <div className="wheel-globe-wrap">
            <PortlandMetroGlobe active={globeOpen} still={reduced} />
          </div>
          <button type="button" className="wheel-globe-login"
            onClick={() => { setDemoLogin(true); setGlobeOpen(false); jumpTo(worldIndex("hub")); }}>
            Log in
          </button>
          <p className="wheel-globe-note">You&rsquo;re logged out — this globe is home. Log in, and home is the Hub.</p>
        </div>
      )}

      <div className="wheel-live" role="status" aria-live="polite">{announce}</div>
    </div>
  );
}
