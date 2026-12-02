import DevicePush from "./DevicePush";
import ProjectLinks from "../components/ProjectLinks";
import { accountRequest,openAccount,sessionChanged,setDemoMember,useAccount } from "./account";
import { useEffect, useState, type CSSProperties } from "react";
import {
  applyCalmMode, DEFAULT_SETTINGS, getSettings, putSettings, type YouSettings,
} from "./youApi";

interface RowDef {
  key: keyof YouSettings;
  label: string;
  sub: string;
}

const GROUPS: { title: string; edge: string; rows: RowDef[] }[] = [
  {
    title: "Notifications",
    edge: "var(--cyan)",
    rows: [
      { key: "notifyReplies", label: "Replies to my posts", sub: "Mizzed replies and board answers" },
      { key: "notifyRides", label: "Ride offers", sub: "Ride offers, replies and check-in alerts" },
      { key: "notifyEvents", label: "Event reminders", sub: "Guest passes and Afterz updates" },
    ],
  },
  {
    title: "Privacy",
    edge: "var(--magenta)",
    rows: [
      { key: "showPresence", label: "Show my presence", sub: "Appear on the ZayDark map while you're live" },
      { key: "shareLocation", label: "Share my location", sub: "Let ride matches see where to meet you" },
    ],
  },
  {
    title: "Display",
    edge: "var(--afterz-yellow)",
    rows: [
      { key: "calmMode", label: "Calm Mode", sub: "Less motion, softer glass, everywhere in the app" },
    ],
  },
];

function Switch({
  on, label, onToggle,
}: {
  on: boolean;
  label: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      className={`you-switch${on ? " on" : ""}`}
      onClick={onToggle}
    >
      <span className="you-switch-knob" />
    </button>
  );
}

export default function SettingsPage() {
  const account=useAccount();
  const [settings, setSettings] = useState<YouSettings>({ ...DEFAULT_SETTINGS });
  const [google,setGoogle]=useState(false);
  useEffect(()=>{
    if(!import.meta.env.VITE_PREVIEW) accountRequest<{google:boolean}>("/api/auth/options").then(row=>setGoogle(row.google)).catch(()=>{});
  },[]);
  const [saving,setSaving]=useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let live = true;
    getSettings()
      .then((s) => {
        if (live) {
          setSettings(s);
          setLoaded(true);
        }
      })
      .catch(() => { if (live) setError("Couldn’t load settings. Reopen Settings to retry."); });
    return () => { live = false; };
  }, []);

  const toggle = async (key: keyof YouSettings) => {
    if (saving) return;
    setSaving(true);
    const next = { ...settings, [key]: !settings[key] };
    setSettings(next);
    if (key === "calmMode") applyCalmMode(next.calmMode);
    setError("");
    try {
      const saved = await putSettings(next);
      setSettings(saved);
    } catch {
      // Honest rollback: the switch goes back to what the back end holds.
      setSettings(settings);
      if (key === "calmMode") applyCalmMode(settings.calmMode);
      setError("Couldn’t save this setting. Try again.");
    } finally { setSaving(false); }
  };

  return (
    <div className="you-page">
      {!import.meta.env.VITE_PREVIEW && <section className="you-card glass you-account"><h2 className="you-group-title eyebrow">Sign in &amp; devices</h2>{google && <a className="btn-word" href="/api/auth/google?link=1">Link Google</a>}<button className="btn-word" onClick={async()=>{try {await accountRequest("/api/auth/logout",{});sessionChanged();window.location.reload();} catch(e){setError((e as Error).message);}}}>Sign out</button></section>}
      {import.meta.env.VITE_PREVIEW && <section className="you-card glass"><h2 className="you-group-title eyebrow">Demo profile</h2><button className="btn-word" onClick={()=>account?setDemoMember(false):openAccount()}>{account?"Leave demo profile":"Enter demo profile"}</button></section>}
      {GROUPS.map((group) => (
        <section
          key={group.title}
          className="you-card glass"
          style={{ "--glass-edge": group.edge } as CSSProperties}
        >
          <h2 className="you-group-title eyebrow">{group.title}</h2>
          {group.rows.map((row) => (
            <div className="you-switch-row" key={row.key}>
              <span className="you-switch-text">
                <span className="you-switch-label">{row.label}</span>
                <span className="you-switch-sub">{row.sub}</span>
              </span>
              <Switch
                on={settings[row.key]}
                label={row.label}
                onToggle={() => { if (loaded) void toggle(row.key); }}
              />
            </div>
          ))}
          {group.title==="Notifications" && !import.meta.env.VITE_PREVIEW && <DevicePush />}
        </section>
      ))}
      {error && <p className="you-error" role="alert">{error}</p>}
      <ProjectLinks />
      <div className="stub-note">
        <b>SANDBOX</b>
        {import.meta.env.VITE_PREVIEW ? "This preview saves settings in this browser." : "Your account stores these preferences. Each device has its own alert switch."}
      </div>
    </div>
  );
}
