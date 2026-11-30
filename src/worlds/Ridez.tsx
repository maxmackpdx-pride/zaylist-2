import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Nav } from "../store";
import "./worlds.css";

type Phase = "idle" | "finding" | "found";

export default function Ridez({ nav }: { nav: Nav; active: boolean }) {
  const [mode, setMode] = useState<"going" | "departing">("going");
  const [dest, setDest] = useState("Home");
  const [phase, setPhase] = useState<Phase>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const request = () => {
    setPhase("finding");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setPhase("found"), 2500);
  };

  return (
    <div className="wz rz">
      <div className="rz-mode" role="tablist" aria-label="Ride direction">
        <button role="tab" aria-selected={mode === "going"}
          className={`chip wz-cat-chip${mode === "going" ? " is-on" : ""}`}
          style={{ "--chip-edge": "var(--orange)" } as CSSProperties}
          onClick={() => setMode("going")}>
          Going
        </button>
        <button role="tab" aria-selected={mode === "departing"}
          className={`chip wz-cat-chip${mode === "departing" ? " is-on" : ""}`}
          style={{ "--chip-edge": "var(--orange)" } as CSSProperties}
          onClick={() => setMode("departing")}>
          Departing
        </button>
      </div>

      <section className="rz-card glass" style={{ "--glass-edge": "var(--orange)" } as CSSProperties}>
        <p className="eyebrow">{mode === "going" ? "Going" : "Departing"}</p>
        <label className="mz-field-like">
          <span className="eyebrow">Destination</span>
          <input className="wz-input" value={dest} onChange={(e) => setDest(e.target.value)}
            aria-label="Destination" />
        </label>
        <p className="wz-row-sub">HOME — placeholder, no saved address in the sandbox</p>
        <button className="btn-word" style={{ "--btn-edge": "var(--orange)" } as CSSProperties}
          onClick={request} disabled={phase === "finding"}>
          Request Ride
        </button>
        {phase === "finding" && <p className="rz-status">Finding your driver…</p>}
        {phase === "found" && <p className="rz-status">Simulated match — Alex, 4 min away</p>}
      </section>

      <p className="stub-note">
        <b>Simulated</b>
        Simulated — Ridez matching has no production endpoint. No driver is actually dispatched.
      </p>

      <section>
        <p className="eyebrow">Request History</p>
        <p className="wz-empty">No past requests.</p>
      </section>
      <span className="wz-nav-sink" aria-hidden="true" data-nav={nav ? "ok" : ""} />
    </div>
  );
}
