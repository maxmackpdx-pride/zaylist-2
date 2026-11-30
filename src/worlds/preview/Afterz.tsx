import { useState, type CSSProperties } from "react";
import type { Nav } from "../../store";
import "../worlds.css";

interface Room {
  id: string; name: string; host: string; capacity: number | null; taken: number | null; sample: boolean;
}
type Ladder = "remind" | "want" | "in" | "waitlist";

const SAMPLE_ROOMS: Room[] = [
  { id: "az-1", name: "Rooftop Wind-Down", host: "Hosted by M.", capacity: 12, taken: 7, sample: true },
  { id: "az-2", name: "Basement Listening Room", host: "Hosted by J. + K.", capacity: 8, taken: 8, sample: true },
  { id: "az-3", name: "Kitchen Table Cards", host: "Hosted by R.", capacity: 10, taken: 3, sample: true },
];

export default function Afterz({ nav }: { nav: Nav; active: boolean }) {
  const [rooms, setRooms] = useState<Room[]>(SAMPLE_ROOMS);
  const [state, setState] = useState<Record<string, Ladder>>({});
  const [secondPlease, setSecondPlease] = useState<Record<string, boolean>>({});
  const [hosting, setHosting] = useState(false);
  const [hostName, setHostName] = useState("");

  const ladderFor = (r: Room): Ladder =>
    state[r.id] || (r.capacity !== null && r.taken !== null && r.taken >= r.capacity ? "waitlist" : "remind");

  const advance = (r: Room) => {
    const cur = ladderFor(r);
    if (cur === "remind") setState((s) => ({ ...s, [r.id]: "want" }));
    else if (cur === "want") {
      setState((s) => ({ ...s, [r.id]: "in" }));
      setRooms((rs) => rs.map((x) => x.id === r.id && x.taken !== null ? { ...x, taken: x.taken + 1 } : x));
    }
  };

  const addRoom = () => {
    if (!hostName.trim()) return;
    setRooms((rs) => [{ id: `az-local-${Date.now()}`, name: hostName.trim(), host: "Hosted by you", capacity: null, taken: null, sample: false }, ...rs]);
    setHostName("");
    setHosting(false);
  };

  return (
    <div className="wz az">
      <p className="az-window mono">DOORS 9 PM – 6 AM</p>
      <p className="stub-note">
        <b>Sample rooms</b>
        Sample rooms — Afterz has no public production feed.
      </p>

      {rooms.map((r) => {
        const ladder = ladderFor(r);
        const spotsLeft = r.capacity !== null && r.taken !== null ? Math.max(0, r.capacity - r.taken) : null;
        return (
          <article key={r.id} className="az-room glass" style={{ "--glass-edge": "var(--afterz-yellow)" } as CSSProperties}>
            <h3 className="display az-room-name">{r.name}</h3>
            <p className="wz-row-sub">{r.host}</p>
            <p className="az-spots mono">{spotsLeft === null ? "SPOTS —" : spotsLeft > 0 ? `${spotsLeft} SPOTS LEFT` : "FULL"}</p>

            {ladder === "remind" && (
              <button className="btn-word" style={{ "--btn-edge": "var(--afterz-yellow)" } as CSSProperties} onClick={() => advance(r)}>
                Remind Me
              </button>
            )}
            {ladder === "want" && (
              <button className="btn-word" style={{ "--btn-edge": "var(--afterz-yellow)" } as CSSProperties} onClick={() => advance(r)}>
                I Want To Come
              </button>
            )}
            {ladder === "in" && (
              <div className="az-in">
                <span className="chip az-in-chip" style={{ "--chip-edge": "var(--afterz-yellow)" } as CSSProperties}>You&apos;re In</span>
                <p className="az-meet">Meeting point revealed to accepted guests — check back at doors.</p>
              </div>
            )}
            {ladder === "waitlist" && (
              <div className="az-in">
                <span className="chip" style={{ "--chip-edge": "var(--afterz-yellow)" } as CSSProperties}>Waitlist</span>
                {secondPlease[r.id]
                  ? <p className="az-meet">Second noted — the host sees you asked twice, nicely.</p>
                  : <button className="btn-word" style={{ "--btn-edge": "var(--afterz-yellow)" } as CSSProperties}
                      onClick={() => setSecondPlease((s) => ({ ...s, [r.id]: true }))}>
                      Second Please
                    </button>}
              </div>
            )}
          </article>
        );
      })}

      {hosting ? (
        <div className="az-host-form glass" style={{ "--glass-edge": "var(--afterz-yellow)" } as CSSProperties}>
          <label className="mz-field-like">
            <span className="eyebrow">Room name</span>
            <input className="wz-input" value={hostName} onChange={(e) => setHostName(e.target.value)}
              maxLength={60} placeholder="Name your Afterz" />
          </label>
          <div className="wz-btn-row">
            <button className="btn-word" style={{ "--btn-edge": "var(--afterz-yellow)" } as CSSProperties}
              onClick={addRoom} disabled={!hostName.trim()}>
              Open the room
            </button>
            <button className="btn-word" onClick={() => setHosting(false)}>Cancel</button>
          </div>
        </div>
      ) : (
        <button className="btn-word az-host-btn" style={{ "--btn-edge": "var(--afterz-yellow)" } as CSSProperties}
          onClick={() => setHosting(true)}>
          Host an Afterz
        </button>
      )}
      <span className="wz-nav-sink" aria-hidden="true" data-nav={nav ? "ok" : ""} />
    </div>
  );
}
