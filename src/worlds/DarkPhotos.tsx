import { useEffect, useState } from "react";
import { request } from "../community/client";
import FormCard from "../components/dropins/FormCard";
import { preview } from "./worldService";
import { demoState } from "./preview/demoState";
import { previewRows } from "../inbox/previewRooms";

type Photo = { id: string; slot: number | null };
type Match = { id: string; label: string; shared: boolean };
type State = { photos: Photo[]; matches: Match[]; uploadsEnabled: boolean };
const base = "/api/worlds/zaydark/media";
const sample = import.meta.env.BASE_URL + "avatars/biker.webp";
const local = demoState("dark.photos", { photos: [] as Photo[], shared: [] as string[] });
export function demoPrimaryPhoto() {
  return local.read().photos.some((p) => p.slot === 1);
}
function url(photo: Photo) {
  return preview ? sample : base + "/photo/" + encodeURIComponent(photo.id);
}
export function DarkPhotoGallery({ peer }: { peer: string }) {
  const [rows, setRows] = useState<Photo[]>([]),
    [details, setDetails] = useState<Record<string, string>>({}),
    [error, setError] = useState("");
  useEffect(() => {
    if (preview) return;
    let live = true;
    request<{ photos: Photo[]; details: Record<string, string> }>(
      base + "/member/" + encodeURIComponent(peer),
    )
      .then((r) => {
        if (live) {
          setRows(r.photos);
          setDetails(r.details);
        }
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [peer]);
  const [report, setReport] = useState<string | null>(null);
  return (
    <>
      {Object.values(details).filter(Boolean).length > 0 && (
        <p>{Object.values(details).filter(Boolean).join(" · ")}</p>
      )}
      <div className="dark-photo-grid">
        {rows.map((p) => (
          <figure key={p.id}>
            <img
              loading="lazy"
              src={url(p)}
              alt={p.slot ? "ZayDark profile photo " + p.slot : "Shared album photo"}
            />
            <button className="btn-word" onClick={() => setReport(p.id)}>
              Report photo
            </button>
          </figure>
        ))}
      </div>
      {report && (
        <FormCard title="Report photo" initiallyOpen onClose={() => setReport(null)}>
          <form
            className="community-form"
            onSubmit={async (e) => {
              e.preventDefault();
              const reason = String(new FormData(e.currentTarget).get("reason"));
              try {
                await request(base + "/photo/" + report + "/report", "POST", { reason });
                setReport(null);
                setError("Report received.");
              } catch (e) {
                setError((e as Error).message);
              }
            }}
          >
            <label>
              Reason
              <select name="reason">
                {["Privacy", "Harassment", "Under 18 or age games", "Non-consensual behavior", "Other"].map(
                  (v) => (
                    <option key={v}>{v}</option>
                  ),
                )}
              </select>
            </label>
            <button className="btn-word">Send report</button>
          </form>
        </FormCard>
      )}
      {error && <p role="status">{error}</p>}
    </>
  );
}
export default function DarkPhotos({ onChange }: { onChange?: () => void }) {
  const saved = local.useValue(),
    [server, setServer] = useState<State | null>(null),
    [revision, reload] = useState(0);
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [slot, setSlot] = useState<number | "album" | null>(null);
  useEffect(() => {
    if (preview) return;
    let live = true;
    request<State>(base)
      .then((v) => {
        if (live) setServer(v);
      })
      .catch((e) => {
        if (live) setError(e.message);
      });
    return () => {
      live = false;
    };
  }, [revision]);
  const data = preview
    ? {
        uploadsEnabled: false,
        photos: saved.photos,
        matches: previewRows()
          .filter((r) => r.kind === "match")
          .map((r) => ({ id: r.refId, label: r.title, shared: saved.shared.includes(r.refId) })),
      }
    : server;
  const changed = () => {
    reload((n) => n + 1);
    onChange?.();
  };
  async function remove(p: Photo) {
    try {
      if (preview) local.update((s) => ({ ...s, photos: s.photos.filter((x) => x.id !== p.id) }));
      else await request(base + "/photo/" + p.id, "DELETE");
      changed();
    } catch (e) {
      setError((e as Error).message);
    }
  }
  async function share(m: Match) {
    try {
      if (preview)
        local.update((s) => ({
          ...s,
          shared: m.shared ? s.shared.filter((k) => k !== m.id) : [...s.shared, m.id],
        }));
      else await request(base + "/share/" + m.id, "PUT", { share: !m.shared });
      changed();
    } catch (e) {
      setError((e as Error).message);
    }
  }
  async function upload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (slot === null || busy) return;
    const file = new FormData(e.currentTarget).get("photo");
    setBusy(true);
    setError("");
    try {
      if (preview) {
        const next = { id: crypto.randomUUID(), slot: slot === "album" ? null : slot };
        local.update((s) => ({
          ...s,
          photos: [...s.photos.filter((p) => slot === "album" || p.slot !== slot), next],
        }));
      } else {
        if (!(file instanceof File) || !file.size) throw Error("Choose a photo.");
        const response = await fetch(base + "/upload/" + slot, {
          method: "POST",
          body: file,
          headers: { "Content-Type": file.type },
        });
        if (!response.ok) throw Error((await response.json().catch(() => null))?.error || "Upload failed.");
      }
      setSlot(null);
      changed();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  if (!data) return <p role="status">{error || "Loading photos…"}</p>;
  return (
    <section className="dark-photos">
      <h3>Profile photos</h3>
      <div className="dark-photo-grid">
        {[1, 2, 3].map((i) => {
          const p = data.photos.find((v) => v.slot === i);
          return (
            <div key={i}>
              {p && <img src={url(p)} alt={"Your profile photo " + i} />}
              <button
                className="btn-word"
                onClick={() => {
                  setError("");
                  setSlot(i);
                }}
              >
                Photo {i}
                {i === 1 ? " · SFW" : ""}
              </button>
              {p && (
                <button className="btn-word" onClick={() => remove(p)}>
                  Remove photo {i}
                </button>
              )}
            </div>
          );
        })}
      </div>
      <details>
        <summary>Private album</summary>
        <div className="dark-photo-grid">
          {data.photos
            .filter((p) => !p.slot)
            .map((p, i) => (
              <figure key={p.id}>
                <img src={url(p)} alt={"Private photo " + (i + 1)} />
                <button className="btn-word" onClick={() => remove(p)}>
                  Remove
                </button>
              </figure>
            ))}
        </div>
        <button
          className="btn-word"
          onClick={() => {
            setError("");
            setSlot("album");
          }}
        >
          Add album photo
        </button>
        {data.photos.some((p) => !p.slot) && (
          <>
            <p>Choose which matches may open your album.</p>
            {data.matches.map((m) => (
              <button className="btn-word" aria-pressed={m.shared} key={m.id} onClick={() => share(m)}>
                {m.shared ? "Stop sharing with " : "Share with "}
                {m.label}
              </button>
            ))}
          </>
        )}
      </details>
      {slot !== null && (
        <FormCard
          title={slot === "album" ? "Add private photo" : "Profile photo " + slot}
          initiallyOpen
          onClose={() => setSlot(null)}
        >
          <form className="community-form" onSubmit={upload}>
            {preview ? (
              <>
                <img className="dark-sample-photo" src={sample} alt="Sample portrait" />
                <p>This demo uses a sample image on this device.</p>
              </>
            ) : data.uploadsEnabled ? (
              <label>
                Choose photo
                <input name="photo" type="file" required accept="image/jpeg,image/png,image/webp" />
              </label>
            ) : (
              <p role="status">Photo review is offline. You can save your profile as a draft.</p>
            )}
            {error && <p role="alert">{error}</p>}
            {(preview || data.uploadsEnabled) && (
              <button className="btn-word" disabled={busy}>
                {busy ? "Checking photo…" : preview ? "Use sample photo" : "Check and save photo"}
              </button>
            )}
          </form>
        </FormCard>
      )}
      {error && !slot && <p role="alert">{error}</p>}
    </section>
  );
}
