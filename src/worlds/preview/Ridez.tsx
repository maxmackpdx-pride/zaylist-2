import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Nav } from "../../store";
import "../worlds.css";

type Phase = "idle" | "finding" | "found";
type OfferState = "open" | "accepted" | "declined";

/* The standing incoming offer. Ridez matching is simulated in the sandbox
   (no production endpoint — see the stub note below), so the offer lives
   in local state like the request flow does. The inbox's ride-offer row
   targets this offer by id and lands here. */
const OFFER = {
  id: "offer-alex",
  driver: "Alex",
  eta: "4 min away",
  route: "Going · Home",
};

export default function Ridez({ nav, active, pendingOfferId, clearPendingOffer }: {
  nav: Nav;
  active: boolean;
  /* Deep link from the inbox: highlight + reveal this offer on landing. */
  pendingOfferId?: string | null;
  clearPendingOffer?: () => void;
}) {
  const [mode, setMode] = useState<"going" | "departing">("going");
  const [dest, setDest] = useState("Home");
  const [phase, setPhase] = useState<Phase>("idle");
  const [offerState, setOfferState] = useState<OfferState>("open");
  const [offerHi, setOfferHi] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const offerRef = useRef<HTMLElement>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  // Pending deep link: reveal the offer card and ring it briefly.
  useEffect(() => {
    if (!active || pendingOfferId == null) return;
    if (pendingOfferId === OFFER.id) {
      setOfferHi(true);
      requestAnimationFrame(() => {
        offerRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
      });
      const t = setTimeout(() => setOfferHi(false), 2600);
      clearPendingOffer?.();
      return () => clearTimeout(t);
    }
    clearPendingOffer?.();
  }, [active, pendingOfferId, clearPendingOffer]);

  const request = () => {
    setPhase("finding");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setPhase("found"), 2500);
  };

  const acceptOffer = () => {
    setOfferState("accepted");
    // The accepted offer is the match the request card reports.
    setPhase("found");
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

      <section aria-label="Incoming offers">
        <p className="eyebrow">Incoming Offers</p>
        <article
          ref={offerRef}
          className="rz-card glass"
          data-offer-id={OFFER.id}
          style={{
            "--glass-edge": "var(--orange)",
            ...(offerHi ? { boxShadow: "0 0 0 2px var(--orange)" } : {}),
          } as CSSProperties}
        >
          <p className="eyebrow">Ride offer · Sample</p>
          <p className="rz-status">{OFFER.driver} offered you a ride</p>
          <p className="wz-row-sub">{OFFER.route} — {OFFER.eta}</p>
          {offerState === "open" && (
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn-word" style={{ "--btn-edge": "var(--orange)" } as CSSProperties}
                onClick={acceptOffer}>
                Accept
              </button>
              <button className="btn-word" style={{ "--btn-edge": "var(--orange)" } as CSSProperties}
                onClick={() => setOfferState("declined")}>
                Decline
              </button>
            </div>
          )}
          {offerState === "accepted" && (
            <p className="rz-status">Accepted — {OFFER.driver} is on the way (simulated)</p>
          )}
          {offerState === "declined" && (
            <p className="wz-row-sub">Declined — the offer was dismissed.</p>
          )}
        </article>
      </section>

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
