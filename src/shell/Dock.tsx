import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import type { Detent, HubName, WorldKey } from "../store";
import { NotificationList, YouButton, type NotifRow } from "./Drawer";
import { mountKeyLens, type KeyLensHandle } from "./keyLens";

export interface WorldDef {
  key: WorldKey;
  name: string;
  accent: string; // CSS var string, e.g. "var(--orange)"
}

/* The unified map dock (Map Dock package, Nov 29, 2026 — START-HERE.md is
   the brief): ONE glass shell holding, top to bottom, the lip (top
   shortcuts + the double-line handle), the drawer reveal (tab bar + world
   content / Notifications / You), the six-stop world rail, and the
   five-app shelf. It replaces the old separate Drawer sheet + Dock unit.

   Positions (the brief's three, at the build's 402x874 frame; the brief
   measures 90 / 140 / ~444 at 390x844):
   - peek  = apps tucked   (90px:  lip + rail)
   - apps  = apps visible  (142px: lip + rail + app shelf) — the start state
   - rest  = drawer open   (460px: + the reveal at the brief's depth)
   - full  = drawer open, tall (the build's card-open detent layered on
     the open position: calc(100dvh - 102px) — the 102px headroom is
     load-bearing: it keeps the sheet's handle clear of the pinned
     worldmark button (z 40, top center) and the sandbox chip, which
     sit exactly over the lip's center and right side at the top)
   The handle moves ONE position per pull (drag, tap, or ArrowUp/Down).

   Nov 30, 2026 — the Muse's Solve drawer prototype's settled chrome
   was ported into this shell: lip/dock icons wear the live page colour,
   the top colour bar is the accent edge itself under the shared
   --lens-mask with its near-white core, chrome black is 95% solid, the
   chrome-to-scroll transitions are gradient fades (no divider lines),
   the tucked rung strips the lip to the count disc's 15.5px size, the
   lip avatar runs at the 27.7px unit, and the DRAG hint pulses
   direction-aware on landings. The rail, the key-lens glass, the
   ≥44px targets and the production flag-ring avatar are the build's
   own and stay.

   Glyphs stay the build's icon pack (Tucker's ruling, Nov 29, 2026): the
   five app glyphs and the thumb grip are the existing set. Two lip glyphs
   do not exist in the pack — the house (Home) and the bell — so those two
   paths are the brief's own, drawn at the pack's stroke weight. The
   brief's prime-Z Hub mark is NOT used: the pack has a Hub glyph (the
   wallet card) and it stays. Press feedback follows the brief per app
   (see shell.css .mdock-app[data-app-name=...] blooms). */

/* Destination glyphs — one per app slot, the build's icon pack (white line
   glyphs). Scenez = two figures (clubs & groups). Mizzed = a plain speech
   bubble. Hub = the wallet card. Needz = a hand with the index raised.
   Glitz = an eight-spoke sparkle. */
const HUBS: { hub: HubName; label: string; glyph: ReactNode }[] = [
  {
    hub: "scenez",
    label: "Scenez",
    glyph: (
      <>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3.5 19.5c.6-3 2.7-4.5 5.5-4.5s4.9 1.5 5.5 4.5" />
        <path d="M15.5 5.4a3.2 3.2 0 1 1 .9 6.2" />
        <path d="M17.6 15.3c1.6.6 2.6 1.9 3 4.2" />
      </>
    ),
  },
  {
    hub: "mizzed",
    label: "Mizzed",
    glyph: (
      <>
        <path d="M20.5 11.2a8.3 8.3 0 0 1-12 7.4L3.5 20l1.5-4.9a8.3 8.3 0 1 1 15.5-3.9z" />
      </>
    ),
  },
  {
    hub: "hub",
    label: "Hub",
    glyph: (
      <>
        <rect x="3" y="6" width="18" height="13" rx="3" />
        <path d="M3 10h18" />
        <path d="M6.5 15h4" />
      </>
    ),
  },
  {
    hub: "needz",
    label: "Needz",
    glyph: (
      <>
        <path d="M10 12.5V6a1.8 1.8 0 0 1 3.6 0v5" />
        <path d="M13.6 11.5c2 .4 3.4 2 3.4 4.2 0 2.9-2 4.8-4.7 4.8-1.9 0-3.3-.8-4.5-2.4L5.6 15c-.5-.7-.3-1.6.4-2 .6-.4 1.4-.2 1.9.4l1.1 1.4" />
      </>
    ),
  },
  {
    hub: "glitz",
    label: "Glitz",
    glyph: (
      <>
        <path d="M12 4v16" />
        <path d="M4 12h16" />
        <path d="M6.3 6.3l11.4 11.4" />
        <path d="M17.7 6.3L6.3 17.7" />
      </>
    ),
  },
];

/* The brief's house and bell — no equivalent exists in the build's icon
   pack, so these two paths are the package's (prototype/index.html
   symbols #i-house / #i-bell), restated at the pack's 1.8 stroke. */
const houseGlyph = (
  <path d="m2.5 11 9.5-8 9.5 8M5 10v10h14V10M10 20v-6h4v6" />
);
const bellGlyph = (
  <path d="M4.5 17.7c1.7-2.5 2-4.2 2-7.3a5.5 5.5 0 1 1 11 0c0 3.1.3 4.8 2 7.3H4.5Zm5.1 2.7a2.7 2.7 0 0 0 4.8 0" />
);
/* The tray glyph is the pack's own (the shared InboxButton's path). */
const trayGlyph = (
  <>
    <path d="M22 12h-6l-2 3h-4l-2-3H2" />
    <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
  </>
);
const searchGlyph = (
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="M21 21l-4.3-4.3" />
  </>
);

const LADDER: Detent[] = ["peek", "apps", "rest", "full"];
/* Rung heights at the 402x874 frame — must match shell.css .mdock
   [data-detent] heights: lip 44 + rail 44 + 2px borders = 90 tucked;
   + 52 app shelf = 142; + 318 reveal = 460 open; full is the phone
   height minus 102 (computed at drag start). */
const RUNGS = [90, 142, 460];

interface DragHandlers {
  start?: (e: PointerEvent) => void;
  move: (delta: number, e: PointerEvent) => void;
  end?: (delta: number, e: PointerEvent) => void;
  cancel?: () => void;
}

/* The package's bindDrag (prototype/dock.js): capture on the original
   button so taps still produce a native click; swallow only the
   browser-generated click that follows a drag. */
function bindDrag(surface: HTMLElement, axis: "x" | "y", { move, end = move, start, cancel }: DragHandlers) {
  let pointer: number | null = null;
  let origin = 0;
  let dragged = false;
  let suppressClick = false;
  const coordinate = (event: PointerEvent) => (axis === "x" ? event.clientX : event.clientY);

  const onDown = (event: PointerEvent) => {
    if (!event.isPrimary || event.button !== 0) return;
    pointer = event.pointerId;
    origin = coordinate(event);
    dragged = false;
    suppressClick = false;
    const captureTarget = (event.target as HTMLElement).closest("button") || surface;
    try { captureTarget.setPointerCapture(pointer); } catch { /* noop */ }
    if (start) start(event);
  };
  const onMove = (event: PointerEvent) => {
    if (event.pointerId !== pointer) return;
    const delta = coordinate(event) - origin;
    if (!dragged && Math.abs(delta) < 7) return;
    dragged = true;
    move(delta, event);
  };
  const onUp = (event: PointerEvent) => {
    if (event.pointerId !== pointer) return;
    const delta = coordinate(event) - origin;
    if (dragged || Math.abs(delta) >= 7) {
      suppressClick = true;
      end(delta, event);
    }
    pointer = null;
  };
  const onCancel = (event: PointerEvent) => {
    if (event.pointerId !== pointer) return;
    if (dragged && cancel) cancel();
    pointer = null;
  };
  const onClick = (event: MouseEvent) => {
    if (suppressClick && event.detail) {
      event.stopImmediatePropagation();
      event.preventDefault();
      suppressClick = false;
    }
  };
  surface.addEventListener("pointerdown", onDown);
  surface.addEventListener("pointermove", onMove);
  surface.addEventListener("pointerup", onUp);
  surface.addEventListener("pointercancel", onCancel);
  surface.addEventListener("lostpointercapture", onCancel);
  surface.addEventListener("click", onClick, true);
  return () => {
    surface.removeEventListener("pointerdown", onDown);
    surface.removeEventListener("pointermove", onMove);
    surface.removeEventListener("pointerup", onUp);
    surface.removeEventListener("pointercancel", onCancel);
    surface.removeEventListener("lostpointercapture", onCancel);
    surface.removeEventListener("click", onClick, true);
  };
}

export type DockTabName = "world" | "notifications" | "you";

export default function Dock({
  worlds,
  activeWorld,
  accent,
  activeHub,
  onWorld,
  onHub,
  onHome,
  onSearch,
  worldName,
  detent,
  onDetent,
  tab,
  onTab,
  badge,
  onInbox,
  notifications,
  onYou,
  youMenu,
  lensImage,
  children,
}: {
  worlds: WorldDef[];
  activeWorld: WorldKey | null;
  accent: string;
  activeHub: HubName | null;
  onWorld: (w: WorldKey) => void;
  onHub: (h: HubName) => void;
  onHome: () => void;
  onSearch: () => void;
  worldName: string;
  detent: Detent;
  onDetent: (d: Detent) => void;
  tab: DockTabName;
  onTab: (t: DockTabName) => void;
  badge: number;
  onInbox: () => void;
  notifications: NotifRow[];
  onYou: () => void;
  youMenu: ReactNode;
  /* Live snapshot of the MapLibre canvas (App's feed) for the key-lens
     glass; null on Home / before the first capture. */
  lensImage: HTMLImageElement | null;
  children: ReactNode;
}) {
  const shellRef = useRef<HTMLElement>(null);
  const opticsHost = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLButtonElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const shelfRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<KeyLensHandle | null>(null);
  const [opticsReady, setOpticsReady] = useState(false);

  /* ---- rail slider (the build's continuous drag, kept) ---- */
  const [dragP, setDragP] = useState<number | null>(null);
  const dragSnapRef = useRef(false);
  const railPointer = useRef<number | null>(null);
  const activeIdx = Math.max(0, worlds.findIndex((w) => w.key === activeWorld));
  const last = worlds.length - 1;
  const shownP = dragP ?? activeIdx;
  const nearest = Math.min(last, Math.max(0, Math.round(shownP)));

  let liveAccent = accent;
  if (dragP !== null) {
    const i = Math.min(last, Math.floor(shownP));
    const f = shownP - i;
    if (f <= 0 || i >= last) {
      liveAccent = worlds[i].accent;
    } else {
      const bPct = Math.round(f * 1000) / 10;
      liveAccent = `color-mix(in srgb, ${worlds[i].accent} ${100 - bPct}%, ${worlds[i + 1].accent} ${bPct}%)`;
    }
  }

  const progressFromEvent = (e: ReactPointerEvent) => {
    const el = railRef.current;
    if (!el) return activeIdx;
    const r = el.getBoundingClientRect();
    const t = (e.clientX - r.left) / r.width;
    const p = Math.min(last, Math.max(0, t * last));
    return dragSnapRef.current ? Math.round(p) : p;
  };

  /* ---- world-name announcement (the brief's brief name on selection) ---- */
  const [label, setLabel] = useState<{ text: string; on: boolean }>({ text: "", on: false });
  const labelTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (labelTimer.current) clearTimeout(labelTimer.current);
  }, []);
  const cancelRail = (e: ReactPointerEvent) => {
    if (railPointer.current !== e.pointerId) return;
    railPointer.current = null;
    setDragP(null);
    setLabel({ text: "", on: false });
  };
  const announce = (name: string, hold = false) => {
    if (labelTimer.current) clearTimeout(labelTimer.current);
    setLabel({ text: name, on: true });
    if (!hold) labelTimer.current = setTimeout(() => setLabel((l) => ({ ...l, on: false })), 650);
  };
  const selectWorld = (w: WorldKey, name: string) => {
    onWorld(w);
    announce(name);
  };

  /* ---- app press flashes (Hub RGB sweep / Glitz glints, the brief's) ---- */
  const [flash, setFlash] = useState<{ hub: HubName; k: number } | null>(null);
  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 500);
    return () => clearTimeout(t);
  }, [flash]);
  const flashKey = (hub: HubName) => {
    if (hub !== "hub" && hub !== "glitz") return;
    setFlash({ hub, k: Date.now() });
  };

  /* ---- handle: one position per pull (the package's gesture model) ---- */
  const detentRef = useRef(detent);
  detentRef.current = detent;
  const onDetentRef = useRef(onDetent);
  onDetentRef.current = onDetent;
  useEffect(() => {
    const handle = handleRef.current;
    const shell = shellRef.current;
    const shelf = shelfRef.current;
    if (!handle || !shell || !shelf) return;
    let gesture: { heights: number[]; from: number; startHeight: number; time: number } | null = null;

    const rungHeights = () => {
      const phoneH = shell.parentElement?.clientHeight ?? window.innerHeight;
      const full = Math.max(RUNGS[1], phoneH - 102);
      const rest = Math.min(full, RUNGS[2], Math.max(RUNGS[1], phoneH * 460 / 874));
      return [RUNGS[0], RUNGS[1], rest, full];
    };
    const applyDragHeight = (total: number) => {
      shell.style.height = `${total}px`;
      shelf.style.height = `${Math.max(0, Math.min(52, total - RUNGS[0]))}px`;
    };
    const clearDrag = () => {
      delete shell.dataset.dragging;
      shell.style.removeProperty("height");
      shelf.style.removeProperty("height");
    };
    const moveHandle = (delta: number) => {
      if (!gesture) return;
      const { heights, from, startHeight } = gesture;
      const min = heights[Math.max(0, from - 1)];
      const max = heights[Math.min(LADDER.length - 1, from + 1)];
      const height = Math.max(min, Math.min(max, startHeight - delta));
      shell.dataset.dragging = "true";
      applyDragHeight(height);
    };
    const unbind = bindDrag(handle, "y", {
      start() {
        gesture = {
          heights: rungHeights(),
          from: LADDER.indexOf(detentRef.current),
          startHeight: shell.getBoundingClientRect().height,
          time: performance.now(),
        };
      },
      move: moveHandle,
      end(delta, event) {
        if (!gesture) return;
        moveHandle(delta);
        const { heights, from, time } = gesture;
        const target = Math.max(0, Math.min(LADDER.length - 1, from - Math.sign(delta)));
        const threshold = Math.min(64, Math.abs(heights[target] - heights[from]) / 2);
        const speed = Math.abs(delta) / Math.max(1, event.timeStamp - time);
        const flick = Math.abs(delta) >= 25 && speed > 0.35;
        const next = flick || Math.abs(delta) >= threshold ? target : from;
        // Commit the finger-tracked height before the CSS transition
        // animates the shell to the settled rung.
        shell.getBoundingClientRect();
        clearDrag();
        gesture = null;
        if (LADDER[next] !== detentRef.current) onDetentRef.current(LADDER[next]);
      },
      cancel() {
        clearDrag();
        gesture = null;
      },
    });
    return unbind;
  }, []);

  /* ---- DRAG hint (prototype port, Nov 30, 2026): a transient pulse on
     every landing, never a standing label. Direction follows the rung:
     up only from the tucked rung, down only from full, both between. */
  const [hint, setHint] = useState<{ dir: "up" | "down" | "both"; k: number } | null>(null);
  useEffect(() => {
    const idx = LADDER.indexOf(detent);
    const dir = idx === 0 ? "up" : idx === LADDER.length - 1 ? "down" : "both";
    setHint({ dir, k: Date.now() });
    const tm = setTimeout(() => setHint(null), 3000);
    return () => clearTimeout(tm);
  }, [detent]);

  const handleClick = () => {
    const idx = LADDER.indexOf(detent);
    const next = idx >= 2 ? idx - 1 : idx + 1;
    onDetent(LADDER[next]);
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    const idx = LADDER.indexOf(detent);
    const next = Math.max(0, Math.min(LADDER.length - 1, idx + (e.key === "ArrowUp" ? 1 : -1)));
    onDetent(LADDER[next]);
  };
  const handleLabel =
    detent === "peek" ? "Show apps" : detent === "apps" ? "Open drawer" : detent === "full" ? "Shrink drawer" : "Close drawer";

  /* ---- reveal/shelf inertness follows the position ---- */
  const open = detent === "rest" || detent === "full";
  useEffect(() => {
    const reveal = revealRef.current as (HTMLDivElement & { inert?: boolean }) | null;
    const shelf = shelfRef.current as (HTMLDivElement & { inert?: boolean }) | null;
    if (reveal) {
      reveal.inert = !open;
      reveal.setAttribute("aria-hidden", String(!open));
    }
    if (shelf) {
      shelf.inert = detent === "peek";
      shelf.setAttribute("aria-hidden", String(detent === "peek"));
    }
  }, [detent, open]);

  /* The sheet's scroller starts at the top whenever the sheet changes
     mode — an opened card must never inherit an offset. */
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [detent, tab, worldName]);

  /* ---- key-lens glass ---- */
  useEffect(() => {
    const host = opticsHost.current;
    const shell = shellRef.current;
    if (!host || !shell) return;
    const root = shell.closest(".phone") as HTMLElement | null;
    if (!root) return;
    const canvas = document.createElement("canvas");
    canvas.className = "mdock-optics";
    host.append(canvas);
    const lens = mountKeyLens({
      canvas,
      root,
      shell,
      thumb: () => shell.querySelector(".dock-thumb"),
      rail: () => railRef.current,
      onReadyChange: setOpticsReady,
    });
    lensRef.current = lens;
    return () => {
      lens.destroy();
      host.replaceChildren();
      lensRef.current = null;
    };
  }, []);
  useEffect(() => {
    lensRef.current?.setImage(lensImage);
  }, [lensImage]);

  const lipBtn = (
    label: string,
    glyph: ReactNode,
    onClick: () => void,
    extra?: ReactNode
  ) => (
    <button type="button" className="mdock-lip-btn" onClick={onClick} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {glyph}
      </svg>
      {extra}
    </button>
  );

  return (
    <>
      <div ref={opticsHost} className="mdock-optics-host" aria-hidden="true" />
      <section
        ref={shellRef}
        className="mdock drawer"
        data-detent={detent}
        data-open={String(open)}
        data-optics={opticsReady ? "ready" : undefined}
        style={
          {
            "--glass-edge": liveAccent,
            "--mdock-live": liveAccent,
            "--drawer-accent": accent,
          } as CSSProperties
        }
        aria-label={`${worldName} dock`}
      >
        <span className="mdock-seam" aria-hidden="true" />
        <div className="mdock-lip">
          <nav className="mdock-lip-side mdock-lip-left" aria-label="Explore">
            {lipBtn("Home", houseGlyph, onHome)}
            {lipBtn("Search", searchGlyph, onSearch)}
          </nav>
          <button
            ref={handleRef}
            type="button"
            className={`mdock-handle${hint ? ` hinting hint-${hint.dir}` : ""}`}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            aria-label={handleLabel}
            aria-expanded={open}
            aria-keyshortcuts="ArrowUp ArrowDown"
            aria-description="Pull the handle or use the up and down arrows to move the dock one position."
            title={`${handleLabel} · Pull or press ↑ / ↓`}
          >
            <span className="mdock-grip" aria-hidden="true" />
            <span key={hint?.k ?? 0} className="mdock-drag-word" aria-hidden="true">
              DRAG
            </span>
          </button>
          <nav className="mdock-lip-side mdock-lip-right" aria-label="Account shortcuts">
            {lipBtn(
              badge > 0 ? `Notifications, ${badge} unread` : "Notifications",
              bellGlyph,
              onInbox,
              badge > 0 ? <span className="mdock-count">{badge}</span> : undefined
            )}
            {lipBtn("Inbox", trayGlyph, onInbox)}
            <YouButton onClick={onYou} size={28} />
          </nav>
        </div>

        <div className="mdock-reveal" ref={revealRef}>
          <div className="drawer-scroll" ref={scrollRef}>
            <div className="drawer-tabs" role="tablist" aria-label="Drawer sections">
              <button
                type="button"
                role="tab"
                aria-selected={tab === "world"}
                className={`drawer-tab display${tab === "world" ? " on" : ""}`}
                onClick={() => onTab("world")}
              >
                {worldName}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "notifications"}
                className={`drawer-tab display${tab === "notifications" ? " on" : ""}`}
                onClick={() => onTab("notifications")}
              >
                Notifications
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "you"}
                className={`drawer-tab display${tab === "you" ? " on" : ""}`}
                onClick={() => onTab("you")}
              >
                YOU
              </button>
            </div>

            {tab === "world" ? (
              <div className="drawer-content">{children}</div>
            ) : tab === "notifications" ? (
              <div className="drawer-content">
                <NotificationList notifications={notifications} />
              </div>
            ) : (
              <div className="drawer-content">{youMenu}</div>
            )}
          </div>
        </div>

        <div
          className="mdock-railwrap"
          style={{ "--thumb-frac": shownP / last } as CSSProperties}
        >
          <div
            className={`dock-slider${dragP !== null ? " dragging" : ""}`}
            role="slider"
            aria-label="Choose a world"
            aria-valuemin={0}
            aria-valuemax={last}
            aria-valuenow={nearest}
            aria-valuetext={worlds[nearest]?.name}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowUp") {
                e.preventDefault();
                const w = worlds[Math.min(last, activeIdx + 1)];
                selectWorld(w.key, w.name);
              } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
                e.preventDefault();
                const w = worlds[Math.max(0, activeIdx - 1)];
                selectWorld(w.key, w.name);
              } else if (e.key === "Home" || e.key === "End") {
                e.preventDefault();
                const w = worlds[e.key === "Home" ? 0 : last];
                selectWorld(w.key, w.name);
              }
            }}
            onPointerDown={(e) => {
              if (!e.isPrimary || e.button !== 0 || railPointer.current !== null) return;
              railPointer.current = e.pointerId;
              e.currentTarget.setPointerCapture(e.pointerId);
              dragSnapRef.current =
                typeof window !== "undefined" &&
                typeof window.matchMedia === "function" &&
                window.matchMedia("(prefers-reduced-motion: reduce)").matches;
              setDragP(progressFromEvent(e));
            }}
            onPointerMove={(e) => {
              if (railPointer.current === e.pointerId) {
                const p = progressFromEvent(e);
                setDragP(p);
                const w = worlds[Math.round(p)];
                if (w) announce(w.name, true);
              }
            }}
            onPointerUp={(e) => {
              if (railPointer.current === e.pointerId) {
                const w = worlds[Math.round(progressFromEvent(e))];
                railPointer.current = null;
                selectWorld(w.key, w.name);
                setDragP(null);
              }
            }}
            onPointerCancel={cancelRail}
            onLostPointerCapture={cancelRail}
          >
            <div className="dock-rail" ref={railRef} data-swiping={dragP !== null || undefined}>
              <div className="dock-track" />
              <div className="dock-fill" style={{ width: `${(shownP / last) * 100}%` }} aria-hidden="true" />
              {worlds.map((w, i) => (
                <span
                  key={w.key}
                  className={`dock-dot${i === nearest ? " on" : ""}`}
                  style={{ left: `${(i / last) * 100}%` }}
                  aria-hidden="true"
                />
              ))}
              <div
                className="dock-thumb"
                style={{ left: `${(shownP / last) * 100}%`, "--thumb-edge": liveAccent } as CSSProperties}
              >
                {/* Grip glyph: two short bars with a dot between them (|•|). */}
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M7 8.5v7" />
                  <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
                  <path d="M17 8.5v7" />
                </svg>
              </div>
            </div>
          </div>
          <span className="mdock-world-label" role="status" aria-atomic="true" data-visible={label.on || undefined}>
            {label.text}
          </span>
        </div>

        <div className="mdock-shelf" ref={shelfRef}>
          <nav
            className="mdock-apps"
            aria-label="Zaylist apps"
            onPointerDown={(e) => {
              const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-app-name]");
              if (btn?.dataset.appName) flashKey(btn.dataset.appName as HubName);
            }}
          >
            {HUBS.map((h) => (
              <button
                key={h.hub}
                type="button"
                data-app-name={h.hub}
                className={`mdock-app${activeHub === h.hub ? " on" : ""}${flash?.hub === h.hub ? " press-light" : ""}`}
                onClick={(e) => {
                  if (!e.detail) flashKey(h.hub);
                  onHub(h.hub);
                }}
                aria-label={h.label}
                aria-pressed={activeHub === h.hub}
              >
                <span className="mdock-app-aura" aria-hidden="true">
                  <span className="mdock-press-bloom" />
                </span>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {h.glyph}
                </svg>
              </button>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}
