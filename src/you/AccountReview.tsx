import { useEffect, useState, type FormEvent } from "react";
import { accountRequest, openAccount, sessionChanged } from "./account";
type Restriction = {
  reason: string;
  untilAt: number | null;
  appeal: { id: number; decision: string | null } | null;
};
export function AccountAccess({ page }: { page: string }) {
  const [restriction, setRestriction] = useState<Restriction | null>(null);
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const load = () =>
    accountRequest<{ restriction: Restriction | null }>("/api/auth/restriction")
      .then((r) => setRestriction(r.restriction))
      .catch((e) => setError(e.message));
  useEffect(() => {
    void load();
    window.addEventListener("account-changed", load);
    return () => window.removeEventListener("account-changed", load);
  }, []);
  const appeal = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await accountRequest("/api/auth/suspension-appeal", { body });
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="you-card glass you-account">
      {restriction ? (
        <>
          <h2 className="you-group-title eyebrow">Account suspended</h2>
          <p>{restriction.reason}</p>
          {restriction.untilAt && (
            <p>Until {new Date(restriction.untilAt).toLocaleString()}</p>
          )}
          {restriction.appeal ? (
            <p role="status">
              {restriction.appeal.decision === "uphold"
                ? "Your appeal was reviewed. The suspension remains in effect."
                : "Your appeal is waiting for review."}
            </p>
          ) : (
            <form onSubmit={appeal}>
              <label className="you-field">
                <span className="you-field-label">Request a review</span>
                <textarea
                  className="you-input"
                  minLength={20}
                  maxLength={1500}
                  required
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                />
              </label>
              <button className="btn-word" disabled={busy}>
                Submit appeal
              </button>
            </form>
          )}
          <button
            className="btn-word"
            onClick={async () => {
              try {
                await accountRequest("/api/auth/logout", {});
                sessionChanged();
                location.reload();
              } catch (e) {
                setError((e as Error).message);
              }
            }}
          >
            Sign out
          </button>
        </>
      ) : (
        <>
          <p>Sign in to open {page}.</p>
          <button className="btn-word" onClick={openAccount}>
            Sign in
          </button>
        </>
      )}
      {error && (
        <p role="alert" className="you-error">
          {error}
        </p>
      )}
    </section>
  );
}
type Appeal = { id: number; handle: string; body: string; reason: string };
export function AccountReviewDesk() {
  const [rows, setRows] = useState<Appeal[]>([]);
  const [handle, setHandle] = useState("");
  const [reason, setReason] = useState("");
  const [until, setUntil] = useState("");
  const [action, setAction] = useState("suspend");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const base = "/api/sandbox/admin/accounts";
  const load = () =>
    accountRequest<Appeal[]>(base + "/appeals")
      .then(setRows)
      .catch((e) => setError(e.message));
  useEffect(() => {
    void load();
  }, []);
  const send = async (route: string, params: object) => {
    if (busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await accountRequest(base + route, params);
      await load();
      setNotice("Decision saved.");
      setHandle("");
      setReason("");
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <details className="you-card glass">
      <summary className="you-text-btn">Account reviews</summary>
      {rows.map((row) => (
        <article key={row.id}>
          <p>
            @{row.handle} · {row.reason}
          </p>
          <p>{row.body}</p>
          {["restore", "uphold"].map((decision) => (
            <button
              className="btn-word"
              key={decision}
              disabled={busy}
              onClick={() => {
                if (confirm("Apply this appeal decision?"))
                  void send("/appeals/" + row.id, { decision });
              }}
            >
              {decision === "restore" ? "Restore access" : "Uphold suspension"}
            </button>
          ))}
        </article>
      ))}
      {!rows.length && !error && <p>No appeals awaiting review.</p>}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (
            confirm(
              (action === "suspend" ? "Suspend @" : "Restore @") + handle + "?",
            )
          )
            void send("/" + action, {
              handle,
              reason,
              until: until ? new Date(until).toISOString() : null,
            });
        }}
      >
        <label className="you-field">
          <span className="you-field-label">Action</span>
          <select
            className="you-input"
            value={action}
            onChange={(e) => setAction(e.target.value)}
          >
            <option value="suspend">Suspend account</option>
            <option value="restore">Restore access</option>
          </select>
        </label>
        <label className="you-field">
          <span className="you-field-label">Account handle</span>
          <input
            required
            className="you-input"
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
          />
        </label>
        {action === "suspend" && (
          <>
            <label className="you-field">
              <span className="you-field-label">Reason shown to member</span>
              <input
                required
                maxLength={240}
                className="you-input"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </label>
            <label className="you-field">
              <span className="you-field-label">Ends at (optional)</span>
              <input
                type="datetime-local"
                className="you-input"
                value={until}
                onChange={(e) => setUntil(e.target.value)}
              />
            </label>
          </>
        )}
        <button className="btn-word" disabled={busy}>
          Apply decision
        </button>
      </form>
      {notice && <p role="status">{notice}</p>}
      {error && (
        <p role="alert" className="you-error">
          {error}
        </p>
      )}
    </details>
  );
}
