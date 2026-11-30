import { useState, type CSSProperties } from "react";
import type { Nav } from "../../store";
import "../worlds.css";

const DURATIONS = ["30 MIN", "1 HR", "2 HRS", "UNTIL 6 AM"] as const;

interface ChatMsg { id: number; who: string; text: string; sample: boolean }
const SAMPLE_CHAT: ChatMsg[] = [
  { id: 1, who: "anon-fox", text: "River side is quiet tonight.", sample: true },
  { id: 2, who: "anon-owl", text: "Anyone near the bridges?", sample: true },
  { id: 3, who: "anon-fox", text: "City looks better from the water.", sample: true },
];

function nudgeTime(duration: string): string {
  const now = new Date();
  if (duration === "UNTIL 6 AM") {
    const t = new Date(now); t.setHours(6, 0, 0, 0);
    if (t.getTime() <= now.getTime()) t.setDate(t.getDate() + 1);
    return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(t);
  }
  const mins = duration === "30 MIN" ? 30 : duration === "2 HRS" ? 120 : 60;
  return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" })
    .format(new Date(now.getTime() + mins * 60000));
}

export default function ZayDark({ nav }: { nav: Nav; active: boolean }) {
  const [showMe, setShowMe] = useState(true);
  const [standOut, setStandOut] = useState(false);
  const [radius, setRadius] = useState(2);
  const [status, setStatus] = useState("LOOKING");
  const [duration, setDuration] = useState<string>("30 MIN");
  const [onMap, setOnMap] = useState<string | null>(null);
  const [checkinOpen, setCheckinOpen] = useState(false);
  const [checkinDur, setCheckinDur] = useState<string>(() => {
    try { return localStorage.getItem("zd-checkin") || "1 HR"; } catch { return "1 HR"; }
  });
  const [checkedIn, setCheckedIn] = useState<string | null>(null);
  const [chat, setChat] = useState<ChatMsg[]>(SAMPLE_CHAT);
  const [draft, setDraft] = useState("");

  const pickDuration = (d: string) => {
    setDuration(d);
    setCheckinDur(d);
    try { localStorage.setItem("zd-checkin", d); } catch { /* private mode */ }
  };

  const confirmCheckin = () => {
    try { localStorage.setItem("zd-checkin", checkinDur); } catch { /* private mode */ }
    setCheckedIn(`Checked in — we'll nudge you at ${nudgeTime(checkinDur)}`);
    setCheckinOpen(false);
  };

  const sendChat = () => {
    if (!draft.trim()) return;
    setChat((c) => [...c, { id: Date.now(), who: "you (anon)", text: draft.trim(), sample: false }]);
    setDraft("");
  };

  return (
    <div className="wz zd">
      <h3 className="display zd-word">ZayDark</h3>
      <p className="stub-note">
        <b>Sandbox simulation</b>
        Sandbox simulation — ZayDark presence and chat have no production endpoint yet.
      </p>

      <section className="zd-panel glass" style={{ "--glass-edge": "var(--red)" } as CSSProperties}>
        <div className="zd-toggle-row">
          <span className="zd-toggle-label">Presence</span>
          <button className={`chip wz-cat-chip${showMe ? " is-on" : ""}`} style={{ "--chip-edge": "var(--red)" } as CSSProperties}
            onClick={() => setShowMe(true)}>Show Me</button>
          <button className={`chip wz-cat-chip${!showMe ? " is-on" : ""}`} style={{ "--chip-edge": "var(--red)" } as CSSProperties}
            onClick={() => setShowMe(false)}>Hide Me</button>
        </div>
        <div className="zd-toggle-row">
          <span className="zd-toggle-label">Style</span>
          <button className={`chip wz-cat-chip${!standOut ? " is-on" : ""}`} style={{ "--chip-edge": "var(--red)" } as CSSProperties}
            onClick={() => setStandOut(false)}>Anonymous</button>
          <button className={`chip wz-cat-chip${standOut ? " is-on" : ""}`} style={{ "--chip-edge": "var(--red)" } as CSSProperties}
            onClick={() => setStandOut(true)}>Stand Out</button>
        </div>
        <label className="zd-slider-row">
          <span className="zd-toggle-label">Radius · {radius} mi</span>
          <input type="range" min={0.5} max={10} step={0.5} value={radius}
            onChange={(e) => setRadius(Number(e.target.value))} aria-label="Radius in miles" />
        </label>
        <label className="zd-slider-row">
          <span className="zd-toggle-label">Status</span>
          <select className="wz-input" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
            <option>LOOKING</option>
            <option>CHILL</option>
            <option>CHAT</option>
          </select>
        </label>

        <div className="zd-durations" role="group" aria-label="Presence duration">
          {DURATIONS.map((d) => (
            <button key={d} className={`chip wz-cat-chip${duration === d ? " is-on" : ""}`}
              style={{ "--chip-edge": "var(--red)" } as CSSProperties}
              onClick={() => pickDuration(d)}>
              {d}
            </button>
          ))}
        </div>

        <div className="wz-btn-row">
          <button className="btn-word" style={{ "--btn-edge": "var(--red)" } as CSSProperties}
            onClick={() => setOnMap(duration)}>
            Action
          </button>
          <button className="btn-word" style={{ "--btn-edge": "var(--red)" } as CSSProperties}
            onClick={() => setCheckinOpen((o) => !o)}>
            Check In
          </button>
          <button className="btn-word" style={{ "--btn-edge": "var(--acid-green)" } as CSSProperties}
            onClick={() => nav.openHub("needz")}>
            Needz
          </button>
        </div>

        {onMap && <p className="zd-status-line">You are on the map for {onMap}</p>}

        {checkinOpen && (
          <div className="zd-checkin">
            <p className="eyebrow">Safety check-in</p>
            <div className="zd-durations" role="group" aria-label="Check-in duration">
              {DURATIONS.map((d) => (
                <button key={d} className={`chip wz-cat-chip${checkinDur === d ? " is-on" : ""}`}
                  style={{ "--chip-edge": "var(--red)" } as CSSProperties}
                  onClick={() => setCheckinDur(d)}>
                  {d}
                </button>
              ))}
            </div>
            <button className="btn-word" style={{ "--btn-edge": "var(--red)" } as CSSProperties} onClick={confirmCheckin}>
              Confirm
            </button>
          </div>
        )}
        {checkedIn && <p className="zd-status-line">{checkedIn}</p>}
      </section>

      <section className="zd-chat glass" style={{ "--glass-edge": "var(--red)" } as CSSProperties}>
        <p className="eyebrow">City Chat</p>
        <div className="zd-chat-list">
          {chat.map((m) => (
            <p key={m.id} className="zd-chat-msg">
              <span className="mono zd-chat-who">{m.who}</span> {m.text}
              {m.sample && <span className="zd-sample-tag"> sandbox sample</span>}
            </p>
          ))}
        </div>
        <div className="zd-chat-input-row">
          <input className="wz-input" value={draft} onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") sendChat(); }}
            maxLength={240} placeholder="Say it anonymously…" aria-label="City chat message" />
          <button className="btn-word" style={{ "--btn-edge": "var(--red)" } as CSSProperties}
            onClick={sendChat} disabled={!draft.trim()}>
            Send
          </button>
        </div>
      </section>
    </div>
  );
}
