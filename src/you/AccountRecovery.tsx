import { useState, type FormEvent } from "react";
import { accountRequest, sessionChanged } from "./account";
export type RecoveryView = "forgot" | "reset" | "googleHandle";

export default function AccountRecovery({
  view,
  onReturn,
}: {
  view: RecoveryView;
  onReturn: () => void;
}) {
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const email = view === "forgot",
    handle = view === "googleHandle";
  const label = email ? "Email" : handle ? "Public handle" : "New password";
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (email)
        await accountRequest("/api/auth/password/forgot", { email: value });
      else if (handle) {
        await accountRequest("/api/auth/google/complete", { handle: value });
        sessionChanged();
      } else {
        await accountRequest("/api/auth/password/reset", {
          token: location.hash.slice("#reset-password=".length),
          password: value,
        });
        sessionChanged();
      }
      if (!email)
        history.replaceState(null, "", location.pathname + location.search);
      setValue("");
      setDone(true);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      {done ? (
        <p role="status">
          {email
            ? "If this address has an account, check your email for a reset link."
            : handle
              ? "Your Google account is connected."
              : "Your password was reset. Sign in again on your devices."}
        </p>
      ) : (
        <form onSubmit={submit}>
          <label className="you-field">
            <span className="you-field-label">{label}</span>
            <input
              className="you-input"
              type={email ? "email" : handle ? "text" : "password"}
              autoComplete={
                email ? "email" : handle ? "username" : "new-password"
              }
              required
              minLength={email ? 1 : handle ? 3 : 8}
              maxLength={email ? 254 : handle ? 32 : 256}
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </label>
          <button className="btn-word" disabled={busy} type="submit">
            {email
              ? "Send reset link"
              : handle
                ? "Finish sign-up"
                : "Save password"}
          </button>
        </form>
      )}
      {error && (
        <p className="you-error" role="alert">
          {error}
        </p>
      )}
      <button className="btn-word" onClick={onReturn}>
        {handle && done ? "Done" : "Return to sign in"}
      </button>
    </>
  );
}
