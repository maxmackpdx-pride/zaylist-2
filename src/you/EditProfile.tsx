import {MemberVisibility} from "./MemberProfileOverlay";
import PhotoCrop from "./PhotoCrop";
import type { PhotoKind, SourceCrop } from "./profileCrop";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  EMPTY_PROFILE, getProfile, putProfile, type YouProfile,
} from "./youApi";
import { AvatarFace, fmtDay } from "./shared";
import {
  AVATAR_CHOICE_OPTIONS, AVATAR_RING_OPTIONS,
} from "../shared/avatarRings";
import UserAvatar from "../components/UserAvatar";
import AvatarChoiceIcon from "../components/AvatarChoiceIcon";



const BIO_MAX = 160;
const LINKS_MAX = 5;

type SaveState = "idle" | "saving" | "saved" | "error";

export default function EditProfile({ onSaved }: { onSaved?: () => void }) {
  const root=useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<YouProfile>({ ...EMPTY_PROFILE });
  const [loaded, setLoaded] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [save, setSave] = useState<SaveState>("idle");
  const [error, setError] = useState("");
  useEffect(() => {
    let live = true;
    getProfile()
      .then((p) => {
        if (live) {
          setForm(p);
          setLoaded(true);
        }
      })
      .catch(() => { if (live) setError("Couldn’t load your profile. Reopen Edit Profile to retry."); });
    return () => { live = false; };
  }, []);

  const set = <K extends keyof YouProfile>(key: K, value: YouProfile[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setDirty(true);
    setSave("idle");
  };

  function changePhoto(kind:PhotoKind,photo:string|null,crop:SourceCrop|null) {
    setForm(previous=>({...previous,[kind]:photo,[kind+"Crop"]:crop}));
    setDirty(true);
    setSave("idle");
  }

  const setLink = (i: number, value: string) => {
    const links = [...form.links];
    links[i] = value;
    set("links", links);
  };
  const addLink = () => {
    if (form.links.length < LINKS_MAX) set("links", [...form.links, ""]);
  };
  const removeLink = (i: number) => {
    set("links", form.links.filter((_, j) => j !== i));
  };

  useEffect(()=>{if(dirty)root.current?.dispatchEvent(new Event("input",{bubbles:true}));},[dirty]);
  const onSave = async () => {
    setSave("saving");
    setError("");
    try {
      const clean: YouProfile = {
        ...form,
        displayName: form.displayName.trim(),
        handle: form.handle.trim().replace(/^@+/, "").replace(/\s+/g, ""),
        pronouns: form.pronouns.trim(),
        location: form.location.trim(),
        bio: form.bio.trim(),
        links: form.links.map((l) => l.trim()).filter(Boolean).slice(0, LINKS_MAX),
      };
      const saved = await putProfile(clean);
      setForm(saved);
      setDirty(false);
      root.current?.dispatchEvent(new Event("form-saved",{bubbles:true}));
      setSave("saved");
      onSaved?.();
    } catch(e) {
      setSave("error");
      setError((e as Error).message || "Couldn’t save your edits. Try again.");
    }
  };

  return (
    <div className="you-page" ref={root}>
      <section className="you-card you-card-photo glass" style={{ "--glass-edge": "var(--violet)" } as CSSProperties}>
        <div className="you-avatar-edit">
          <AvatarFace profile={form} size={96} />
          <PhotoCrop kind="avatar" photo={form.avatar} saved={form.avatarCrop} onChange={(photo,crop)=>changePhoto("avatar",photo,crop)} />
        </div>
        {form.memberSince && (
          <p className="you-member-since mono">MEMBER SINCE {fmtDay(form.memberSince).toUpperCase()}</p>
        )}
      </section>

      <section className="you-card glass" style={{"--glass-edge":"var(--line)"} as CSSProperties}>
        <h2 className="you-group-title eyebrow">Profile cover</h2>
        <PhotoCrop kind="cover" photo={form.cover} saved={form.coverCrop} onChange={(photo,crop)=>changePhoto("cover",photo,crop)} />
      </section>

      {/* Pride glow — production's AvatarEditor pattern: every ring in
          the registry as a swatch button (your own face wearing that
          ring) with its name; the current one is marked. The pick rides
          the same Save flow as the rest of the form. */}
      <section className="you-card glass" style={{ "--glass-edge": "var(--line)" } as CSSProperties}>
        <h2 className="you-group-title eyebrow">Pride glow · optional</h2>
        <div className="you-ring-grid">
          {AVATAR_RING_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`you-ring-btn${form.avatarRing === option.id ? " on" : ""}`}
              aria-pressed={form.avatarRing === option.id}
              title={option.label}
              onClick={() => set("avatarRing", option.id)}
            >
              <UserAvatar
                photoUrl={form.avatar}
                avatarChoice={form.avatarChoice}
                displayName={form.displayName}
                avatarRing={option.id}
                size={40}
              />
              <span className="you-ring-label">{option.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Preset faces — production's PrideGlowNudge pattern: image faces
          as picture swatches, icon faces as the glyph on its token
          background. Production's precedence holds: an uploaded photo
          (the avatar field) wins over a preset face. */}
      <section className="you-card glass" style={{ "--glass-edge": "var(--line)" } as CSSProperties}>
        <h2 className="you-group-title eyebrow">Avatar face</h2>
        <div className="you-face-grid">
          <button
            type="button"
            className={`you-face-swatch${form.avatarChoice == null ? " on" : ""}`}
            aria-pressed={form.avatarChoice == null}
            title="Initial"
            onClick={() => set("avatarChoice", null)}
          >
            <UserAvatar displayName={form.displayName} size={36} />
            <span className="you-face-label">Initial</span>
          </button>
          {AVATAR_CHOICE_OPTIONS.map((choice) => (
            <button
              key={choice.id}
              type="button"
              className={`you-face-swatch${form.avatarChoice === choice.id ? " on" : ""}`}
              aria-pressed={form.avatarChoice === choice.id}
              title={choice.label}
              onClick={() => set("avatarChoice", choice.id)}
            >
              {choice.img ? (
                <img
                  src={`${import.meta.env.BASE_URL}${choice.img.replace(/^\//, "")}`}
                  alt=""
                  className="you-face-img"
                />
              ) : (
                <span className="you-face-icon" style={{ background: choice.bg || "#00FFFF" }}>
                  <AvatarChoiceIcon id={choice.id} />
                </span>
              )}
              <span className="you-face-label">{choice.label}</span>
            </button>
          ))}
        </div>
        {form.avatar && (
          <p className="you-hint">Your uploaded photo shows first while one is set — remove it above and the preset face takes over.</p>
        )}
      </section>

      <section className="you-card glass" style={{ "--glass-edge": "var(--line)" } as CSSProperties}>
        <h2 className="you-group-title eyebrow">About you</h2>

        <label className="you-field">
          <span className="you-field-label eyebrow">Display name</span>
          <input
            className="you-input"
            type="text"
            value={form.displayName}
            maxLength={40}
            placeholder="The name people see"
            autoComplete="nickname"
            onChange={(e) => set("displayName", e.target.value)}
          />
        </label>

        <label className="you-field">
          <span className="you-field-label eyebrow">Handle</span>
          <span className="you-input-wrap">
            <span className="you-input-prefix mono">@</span>
            <input
              className="you-input you-input-prefixed"
              type="text"
              value={form.handle}
              maxLength={24}
              placeholder="yourname"
              autoComplete="username"
              onChange={(e) => set("handle", e.target.value.replace(/\s+/g, ""))}
            />
          </span>
        </label>

        <div className="you-field-row">
          <label className="you-field">
            <span className="you-field-label eyebrow">Pronouns</span>
            <input
              className="you-input"
              type="text"
              value={form.pronouns}
              maxLength={24}
              placeholder="they/them"
              onChange={(e) => set("pronouns", e.target.value)}
            />
          </label>
          <label className="you-field">
            <span className="you-field-label eyebrow">Location</span>
            <input
              className="you-input"
              type="text"
              value={form.location}
              maxLength={48}
              placeholder="Portland, OR"
              onChange={(e) => set("location", e.target.value)}
            />
          </label>
        </div>

        <label className="you-field">
          <span className="you-field-label eyebrow">
            Bio <span className="you-field-count mono">{form.bio.length}/{BIO_MAX}</span>
          </span>
          <textarea
            className="you-input you-textarea"
            value={form.bio}
            maxLength={BIO_MAX}
            rows={3}
            placeholder="A line or two about you"
            onChange={(e) => set("bio", e.target.value)}
          />
        </label>
      </section>

      <section className="you-card glass" style={{ "--glass-edge": "var(--line)" } as CSSProperties}>
        <h2 className="you-group-title eyebrow">Links · {form.links.length}/{LINKS_MAX}</h2>
        {form.links.map((link, i) => (
          <div className="you-link-row" key={i}>
            <input
              className="you-input"
              type="url"
              value={link}
              placeholder="https://…"
              aria-label={`Link ${i + 1}`}
              onChange={(e) => setLink(i, e.target.value)}
            />
            <button
              type="button"
              className="you-icon-btn"
              aria-label={`Remove link ${i + 1}`}
              onClick={() => removeLink(i)}
            >
              ✕
            </button>
          </div>
        ))}
        {form.links.length < LINKS_MAX && (
          <button type="button" className="you-text-btn" onClick={addLink}>
            + Add a link
          </button>
        )}
        {form.links.length === 0 && (
          <p className="you-hint">Instagram, a portfolio, wherever people can find more of you.</p>
        )}
      </section>

      {loaded && !import.meta.env.VITE_PREVIEW && <MemberVisibility handle={form.handle} dirty={dirty}/>}
      <div className="you-save-bar">
        <button
          type="button"
          className="btn-word you-save-btn"
          style={{ "--btn-edge": "var(--acid-green)" } as CSSProperties}
          disabled={!loaded || !dirty || save === "saving"}
          onClick={() => void onSave()}
        >
          {save === "saving" ? "Saving…" : save === "saved" && !dirty ? "Saved ✓" : "Save profile"}
        </button>
        {save === "saved" && !dirty && <p className="you-saved mono">SAVED TO YOUR SANDBOX PROFILE</p>}
        {save === "error" && <p className="you-error" role="alert">{error}</p>}
      </div>
    </div>
  );
}
