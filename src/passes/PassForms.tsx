import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { request, reasonText } from "../community/client";
import { openAccount } from "../you/account";
export function ActionForm({
  path,
  button,
  build,
  children,
  done,
  confirm,
  success,
}: {
  path: string;
  button: string;
  build: (fields: FormData) => Record<string, unknown>;
  children?: ReactNode;
  done: () => void;
  confirm?: string;
  success?: string;
}) {
  const [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    [error, setError] = useState("");
  const requestId = useRef<string | null>(null);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy || (confirm && !window.confirm(confirm))) return;
    const fields = new FormData(e.currentTarget);
    requestId.current ??= crypto.randomUUID();
    setBusy(true);
    setMessage("");
    setError("");
    try {
      const result = await request<{ awarded?: number }>(path, "POST", {
        ...build(fields),
        requestId: requestId.current,
      });
      requestId.current = null;
      setMessage(result.awarded != null ? result.awarded + " spots awarded." : success || "Saved.");
      done();
    } catch (err) {
      setError(reasonText(err));
      if ((err as { status?: number }).status === 401) openAccount();
    } finally {
      setBusy(false);
    }
  };
  return (
    <form
      className="pass-form"
      onSubmit={submit}
      onChange={() => {
        requestId.current = null;
        setMessage("");
      }}
    >
      {children}
      <button className="btn-word" disabled={busy}>
        {busy ? "Saving…" : button}
      </button>
      {message && <p role="status">{message}</p>}
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
export function Fold({ name, children }: { name: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <details className="pass-fold" onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>{name}</summary>
      {open && children}
    </details>
  );
}
