import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import {
  center,
  compressed,
  decode,
  draw,
  fileSource,
  normalizedSource,
  frame,
  rectangle,
  type Crop,
  type PhotoKind,
  type SourceCrop,
} from "./profileCrop";

type Props = {
  kind: PhotoKind;
  photo: string | null;
  saved: SourceCrop | null;
  onChange: (photo: string | null, crop: SourceCrop | null) => void;
};
export default function PhotoCrop({ kind, photo, saved, onChange }: Props) {
  const [edit, setEdit] = useState<{
    image: HTMLImageElement;
    source: string;
  } | null>(null);
  const [crop, setCrop] = useState<Crop>(center);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const range = useRef<HTMLInputElement>(null),
    input = useRef<HTMLInputElement>(null),
    canvas = useRef<HTMLCanvasElement>(null),
    trigger = useRef<HTMLButtonElement>(null),
    adjust = useRef<HTMLButtonElement>(null);
  const editingExisting = useRef(false);
  const drag = useRef<{ id: number; x: number; y: number; crop: Crop } | null>(
    null,
  );
  const seq = useRef(0);
  const titleId = useId();
  const name = kind === "cover" ? "cover" : "photo";
  useEffect(
    () => () => {
      seq.current++;
    },
    [],
  );
  useEffect(() => {
    if (edit && canvas.current) draw(canvas.current, edit.image, kind, crop);
  }, [edit, kind, crop]);
  useEffect(() => {
    if (edit) range.current?.focus();
  }, [edit]);
  async function start(file?: File) {
    if (!file && !photo) return;
    const request = ++seq.current;
    editingExisting.current = !file;
    setBusy(true);
    setError("");
    try {
      const source = file
        ? await fileSource(file)
        : saved?.source || normalizedSource(await decode(photo!));
      const image = await decode(source);
      if (seq.current !== request) return;
      setCrop(file ? center : saved || center);
      setEdit({ source, image });
    } catch (e) {
      if (seq.current === request) setError((e as Error).message);
    } finally {
      if (seq.current === request) setBusy(false);
    }
  }
  function close() {
    drag.current = null;
    setEdit(null);
    requestAnimationFrame(() =>
      (editingExisting.current ? adjust.current : trigger.current)?.focus(),
    );
  }
  function apply() {
    if (!canvas.current || !edit) return;
    try {
      onChange(compressed(canvas.current), { ...crop, source: edit.source });
      close();
    } catch (e) {
      setError((e as Error).message);
    }
  }
  function move(e: PointerEvent<HTMLCanvasElement>) {
    const start = drag.current;
    if (!edit || !start || start.id !== e.pointerId) return;
    const rect = e.currentTarget.getBoundingClientRect(),
      [width, height] = frame[kind];
    const { w, h, x, y } = rectangle(edit.image, kind, start.crop);
    const clamp = (n: number) => Math.max(0, Math.min(1, n));
    setCrop({
      ...start.crop,
      offsetX: clamp(
        (width / 2 - x - ((e.clientX - start.x) * width) / rect.width) / w,
      ),
      offsetY: clamp(
        (height / 2 - y - ((e.clientY - start.y) * height) / rect.height) / h,
      ),
    });
  }
  return (
    <div className="you-photo-crop">
      {kind === "cover" && photo && !edit && (
        <img className="you-cover-photo" src={photo} alt="Profile cover" />
      )}
      {!edit && (
        <div className="you-photo-controls">
          <button
            ref={trigger}
            type="button"
            className="btn-word"
            disabled={busy}
            onClick={() => input.current?.click()}
          >
            {kind === "avatar"
              ? "Change photo"
              : photo
                ? "Change cover"
                : "Choose cover"}
          </button>
          {photo && (
            <>
              <button
                ref={adjust}
                type="button"
                className="btn-word"
                disabled={busy}
                onClick={() => void start()}
              >
                Adjust {name}
              </button>
              <button
                type="button"
                className="you-text-btn"
                disabled={busy}
                onClick={() => onChange(null, null)}
              >
                Remove {name}
              </button>
            </>
          )}
        </div>
      )}
      <input
        ref={input}
        type="file"
        className="you-file-input"
        accept="image/jpeg,image/png,image/gif,image/webp"
        aria-label={"Choose a profile " + name}
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) void start(file);
        }}
      />
      {busy && <p role="status">Opening {name}…</p>}
      {edit && (
        <section
          aria-labelledby={titleId}
          className="you-crop-controls"
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.preventDefault();
              e.stopPropagation();
              close();
            }
          }}
        >
          <h3 id={titleId} className="eyebrow">
            Adjust {name}
          </h3>
          <canvas
            ref={canvas}
            aria-label={"Crop preview for " + name}
            className={"you-crop-canvas " + kind}
            onPointerDown={(e) => {
              if (drag.current || e.button !== 0) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = {
                id: e.pointerId,
                x: e.clientX,
                y: e.clientY,
                crop,
              };
            }}
            onPointerMove={move}
            onLostPointerCapture={() => {
              drag.current = null;
            }}
          />
          {(["scale", "offsetX", "offsetY"] as const).map((key, i) => (
            <label key={key}>
              {["Zoom", "Horizontal position", "Vertical position"][i]}
              <input
                ref={i === 0 ? range : undefined}
                type="range"
                min={i === 0 ? 1 : 0}
                max={i === 0 ? (kind === "avatar" ? 4 : 3) : 1}
                step=".01"
                value={crop[key]}
                onChange={(e) =>
                  setCrop((c) => ({ ...c, [key]: Number(e.target.value) }))
                }
              />
            </label>
          ))}
          <div className="you-photo-controls">
            <button type="button" className="btn-word" onClick={apply}>
              Use crop
            </button>
            <button
              type="button"
              className="you-text-btn"
              onClick={() => setCrop(center)}
            >
              Reset
            </button>
            <button type="button" className="you-text-btn" onClick={close}>
              Cancel
            </button>
          </div>
        </section>
      )}
      {error && (
        <p className="you-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
