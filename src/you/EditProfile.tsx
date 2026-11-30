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

const HOUSE_AVATAR = `${import.meta.env.BASE_URL}you/avatar.jpg`;

const BIO_MAX = 160;
const LINKS_MAX = 5;

// Downscale a picked photo to a ≤512px square-ish data URL so the profile
// stays small enough to live in the sandbox store / localStorage.
function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const scale = Math.min(1, 512 / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("canvas unavailable"));
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("That file could not be read as a photo."));
    };
    img.src = url;
  });
}

type SaveState = "idle" | "saving" | "saved" | "error";

export default function EditProfile({ onSaved }: { onSaved?: () => void }) {
  const [form, setForm] = useState<YouProfile>({ ...EMPTY_PROFILE });
  const [loaded, setLoaded] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [save, setSave] = useState<SaveState>("idle");
  const [error, setError] = useState("");
  const [photoError, setPhotoError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let live = true;
    getProfile()
      .then((p) => {
        if (live) {
          setForm(p);
          setLoaded(true);
        }
      })
      .catch(() => { if (live) setLoaded(true); });
    return () => { live = false; };
  }, []);

  const set = <K extends keyof YouProfile>(key: K, value: YouProfile[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setDirty(true);
    setSave("idle");
  };

  const onPickPhoto = async (file: File | undefined) => {
    if (!file) return;
    setPhotoError("");
    try {
      const dataUrl = await fileToDataUrl(file);
      set("avatar", dataUrl);
    } catch (e) {
      setPhotoError(e instanceof Error ? e.message : "That photo could not be used.");
    }
  };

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
      setSave("saved");
      onSaved?.();
    } catch {
      setSave("error");
      setError("Couldn't save — the sandbox back end didn't answer. Your edits are still here; try again.");
    }
  };

  return (
    <div className="you-page">
      <section className="you-card you-card-photo glass" style={{ "--glass-edge": "var(--violet)" } as CSSProperties}>
        <div className="you-avatar-edit">
          <AvatarFace profile={form} size={96} />
          <div className="you-avatar-actions">
            <button
              type="button"
              className="btn-word you-btn-sm"
              style={{ "--btn-edge": "var(--cyan)" } as CSSProperties}
              onClick={() => fileRef.current?.click()}
            >
              Change photo
            </button>
            {form.avatar && (
              <button type="button" className="you-text-btn" onClick={() => set("avatar", null)}>
                Remove photo
              </button>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="you-file-input"
              aria-label="Choose a profile photo"
              onChange={(e) => {
                void onPickPhoto(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </div>
        </div>
        {photoError && <p className="you-error" role="alert">{photoError}</p>}
        {form.memberSince && (
          <p className="you-member-since mono">MEMBER SINCE {fmtDay(form.memberSince).toUpperCase()}</p>
        )}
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
                photoUrl={form.avatar ?? (form.avatarChoice == null ? HOUSE_AVATAR : null)}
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
            title="House photo"
            onClick={() => set("avatarChoice", null)}
          >
            <img src={HOUSE_AVATAR} alt="" className="you-face-img" />
            <span className="you-face-label">House photo</span>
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
