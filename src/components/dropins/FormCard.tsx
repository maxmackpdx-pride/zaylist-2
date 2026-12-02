import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import "./form-card.css";

/** A standalone submission in a modal layer. Inline reply fields stay in their conversation. */
export function FormCard({
  title,
  children,
  initiallyOpen = false,
  closeOnSave = false,
  onClose,
}: {
  title: string;
  children: ReactNode;
  initiallyOpen?: boolean;
  closeOnSave?: boolean;
  onClose?: () => void;
}) {
  const [open, setOpen] = useState(initiallyOpen);
  const titleId = useId(),
    dialog = useRef<HTMLDialogElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  const dirty = useRef(false),
    start = useRef<{ x: number; y: number; t: number } | null>(null);
  function close() {
    if (dirty.current && !window.confirm("Discard your unsaved changes?")) return;
    dirty.current = false;
    setOpen(false);
    onClose?.();
  }
  useLayoutEffect(() => {
    if (!open) return;
    const node = dialog.current!;
    const prior = document.activeElement;
    node.showModal();
    return () => {
      node.close();
      if (prior instanceof HTMLElement && prior.isConnected) prior.focus({ preventScroll: true });
    };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty.current) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    const clean = () => {
      dirty.current = false;
      if (closeOnSave) {
        setOpen(false);
        onClose?.();
      }
    };
    const node = dialog.current!;
    node.addEventListener("form-saved", clean);
    window.addEventListener("beforeunload", warn);
    return () => {
      node.removeEventListener("form-saved", clean);
      window.removeEventListener("beforeunload", warn);
    };
  }, [open, closeOnSave, onClose]);
  return (
    <>
      {!initiallyOpen && (
        <button type="button" ref={trigger} className="btn-word" onClick={() => setOpen(true)}>
          {title}
        </button>
      )}
      {open && (
        <dialog
          ref={dialog}
          aria-labelledby={titleId}
          className="form-card"
          onInputCapture={() => {
            dirty.current = true;
          }}
          onCancel={(e) => {
            e.preventDefault();
            close();
          }}
          onTouchStart={(e) => {
            if (
              e.touches.length !== 1 ||
              (e.target instanceof Element &&
                e.target.closest("input,textarea,select,button,[contenteditable]"))
            ) {
              start.current = null;
              return;
            }
            const p = e.touches[0];
            start.current = { x: p.clientX, y: p.clientY, t: performance.now() };
          }}
          onTouchCancel={() => {
            start.current = null;
          }}
          onTouchEnd={(e) => {
            const p = e.changedTouches[0],
              s = start.current;
            start.current = null;
            if (!s || !p) return;
            const dx = s.x - p.clientX,
              dy = Math.abs(s.y - p.clientY),
              dt = Math.max(1, performance.now() - s.t);
            if (
              dx > dy * 1.7 &&
              (dx > Math.max(88, e.currentTarget.offsetWidth * 0.32) || (dx > 60 && dx / dt > 0.7))
            )
              close();
          }}
        >
          <header>
            <h2 id={titleId}>{title}</h2>
            <button type="button" aria-label={"Close " + title} onClick={close}>
              ×
            </button>
          </header>
          <div className="form-card-fields">{children}</div>
        </dialog>
      )}
    </>
  );
}
export default FormCard;
