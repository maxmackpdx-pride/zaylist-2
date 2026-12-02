import { useRef, useState } from "react";

export default function DarkBlock({ onBlock }: { onBlock: (scope: "dark" | "platform") => Promise<void> }) {
  const dialog = useRef<HTMLDialogElement>(null),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function apply(scope: "dark" | "platform") {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await onBlock(scope);
      dialog.current?.close();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <button
        className="btn-word"
        onClick={() => {
          setError("");
          dialog.current?.showModal();
        }}
      >
        Block member
      </button>
      <dialog className="account-dialog" aria-label="Block this member" ref={dialog}>
        <div className="account-panel">
          <h3>Block this member?</h3>
          <p>Choose where the block applies. The other person won’t be notified.</p>
          <button className="btn-word" disabled={busy} onClick={() => apply("dark")}>
            Just ZayDark
          </button>
          <button className="btn-word" disabled={busy} onClick={() => apply("platform")}>
            All of Zaylist
          </button>
          <button className="btn-word" onClick={() => dialog.current?.close()}>
            Cancel
          </button>
          {error && <p role="alert">{error}</p>}
        </div>
      </dialog>
    </>
  );
}
