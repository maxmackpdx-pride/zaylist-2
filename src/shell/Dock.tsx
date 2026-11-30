import { useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import type { HubName, WorldKey } from "../store";

export interface WorldDef {
  key: WorldKey;
  name: string;
  accent: string; // CSS var string, e.g. "var(--orange)"
}

/* Destination glyphs — one per dock slot, white line glyphs per the approved
   artifact. The pills carry no fixed tints of their own: their borders and
   glow read the unit's live accent (--glass-edge), which follows the rail
   selection (or the open hub's destination, via App's accent prop).
   Scenez = the scenes (clubs & groups): two figures.
   Mizzed = a plain speech bubble.
   Hub = the wallet: a card glyph.
   Needz = a hand with the index finger raised ("need a hand").
   Glitz = a sparkle burst. */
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

export default function Dock({
  worlds,
  activeWorld,
  accent,
  activeHub,
  onWorld,
  onHub,
}: {
  worlds: WorldDef[];
  activeWorld: WorldKey | null;
  accent: string;
  activeHub: HubName | null;
  onWorld: (w: WorldKey) => void;
  onHub: (h: HubName) => void;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  /* Continuous slider progress while dragging (0..last, fractional). Null at
     rest. Under reduced motion the progress snaps to whole stops and the
     accent never blends — it jumps stop to stop. */
  const [dragP, setDragP] = useState<number | null>(null);
  const dragSnapRef = useRef(false);
  const activeIdx = Math.max(
    0,
    worlds.findIndex((w) => w.key === activeWorld)
  );
  const last = worlds.length - 1;
  const shownP = dragP ?? activeIdx;
  const nearest = Math.min(last, Math.max(0, Math.round(shownP)));

  /* The whole unit's accent: at rest it is the accent App hands down (active
     world token, hub token while a hub is open, white on home). While
     dragging it blends between the two neighbouring stop tokens by the same
     progress that moves the thumb, landing on the exact token at each stop. */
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

  return (
    <div className="dock-anchor">
      <div
        className="dock-unit glass"
        style={{ "--glass-edge": liveAccent } as CSSProperties}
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
              onWorld(worlds[Math.min(last, activeIdx + 1)].key);
            } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
              e.preventDefault();
              onWorld(worlds[Math.max(0, activeIdx - 1)].key);
            }
          }}
          onPointerDown={(e) => {
            (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
            dragSnapRef.current =
              typeof window !== "undefined" &&
              typeof window.matchMedia === "function" &&
              window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            setDragP(progressFromEvent(e));
          }}
          onPointerMove={(e) => {
            if (dragP !== null) setDragP(progressFromEvent(e));
          }}
          onPointerUp={(e) => {
            if (dragP !== null) {
              onWorld(worlds[Math.round(progressFromEvent(e))].key);
              setDragP(null);
            }
          }}
          onPointerCancel={() => setDragP(null)}
        >
          <div className="dock-rail" ref={railRef}>
            <div className="dock-track" />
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
              style={
                {
                  left: `${(shownP / last) * 100}%`,
                  "--thumb-edge": liveAccent,
                } as CSSProperties
              }
            >
              {/* Grip glyph: two short bars with a dot between them (|•|). */}
              <svg
                viewBox="0 0 24 24"
                width="26"
                height="26"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M7 8.5v7" />
                <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
                <path d="M17 8.5v7" />
              </svg>
            </div>
          </div>
        </div>
        <div className="dock-icons">
          {HUBS.map((h) => (
            <button
              key={h.hub}
              type="button"
              className={`dock-btn${activeHub === h.hub ? " on" : ""}`}
              onClick={() => onHub(h.hub)}
              aria-label={h.label}
              aria-pressed={activeHub === h.hub}
            >
              <svg
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {h.glyph}
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
