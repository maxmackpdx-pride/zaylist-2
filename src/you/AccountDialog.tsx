import AccountRecovery, { type RecoveryView } from "./AccountRecovery";
export { openAccount } from "./account";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import qrCode from "qrcode-generator";
import { accountRequest, sessionChanged, useAccount } from "./account";
import "./you.css";

type View = RecoveryView | "login" | "register" | "device" | "confirm" | "done";
type QrSession = {
  sessionId: string;
  payload: string;
  expiresInSeconds: number;
};
const confirmation = () =>
  /^#confirm-device=([A-Za-z0-9_-]{43})$/.exec(location.hash)?.[1] || "";

export default function AccountDialog() {
  const [challenge] = useState(confirmation);
  const [view, setView] = useState<View | null>(() => {
    if (confirmation()) return "confirm";
    if (location.hash.startsWith("#reset-password=")) return "reset";
    if (location.hash === "#account-google-handle") return "googleHandle";
    if (
      ["#account-google-link", "#account-google-error"].includes(location.hash)
    )
      return "login";
    return null;
  });
  const [options, setOptions] = useState({
    google: false,
    passwordRecovery: false,
  });
  useEffect(() => {
    if (import.meta.env.VITE_PREVIEW || !view) return;
    let active = true;
    accountRequest<typeof options>("/api/auth/options")
      .then((result) => {
        if (active) setOptions(result);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [view]);
  useEffect(() => {
    if (location.hash === "#account-google-done") {
      history.replaceState(null, "", location.pathname + location.search);
      sessionChanged();
    } else if (location.hash === "#account-google-link")
      setError("Sign in with your password, then link Google from Settings.");
    else if (location.hash === "#account-google-error")
      setError("Google sign-in could not be completed. Try again.");
  }, []);
  const [qr, setQr] = useState<QrSession | null>(null);
  const [qrState, setQrState] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [handle, setHandle] = useState("");
  const account = useAccount();
  const dialog = useRef<HTMLDialogElement>(null);
  const generation = useRef(0);
  const phoneConfirmation = useRef(!!challenge);
  const changeView = useCallback((v: View | null) => {
    generation.current += 1;
    setQr(null);
    setQrState("");
    setBusy(false);
    setError("");
    setPassword("");
    setView(v);
  }, []);
  const close = useCallback(() => {
    if (
      challenge ||
      /^#(?:account-google-|reset-password=)/.test(location.hash)
    )
      history.replaceState(null, "", location.pathname + location.search);
    phoneConfirmation.current = false;
    changeView(null);
  }, [challenge, changeView]);
  useEffect(() => {
    const open = () => changeView("login");
    window.addEventListener("open-account", open);
    return () => window.removeEventListener("open-account", open);
  }, [changeView]);
  useEffect(() => {
    if (view && !dialog.current?.open) dialog.current?.showModal();
    if (!view && dialog.current?.open) dialog.current.close();
  }, [view]);
  useEffect(() => {
    if (!challenge || import.meta.env.VITE_PREVIEW) return;
    let alive = true;
    accountRequest("/api/auth/qr/scan", { challenge }).catch((e) => {
      if (alive) setError(e.message);
    });
    return () => {
      alive = false;
    };
  }, [challenge]);
  useEffect(() => {
    if (!qr || view !== "device") return;
    let active = true,
      pending = false;
    const poll = async () => {
      if (pending || !active) return;
      pending = true;
      try {
        const result = await accountRequest<{ status: string }>(
          "/api/auth/qr/session/" + qr.sessionId + "/status",
        );
        if (!active) return;
        if (result.status === "confirmed") {
          sessionChanged();
          close();
        } else if (result.status === "expired") {
          setQr(null);
          setError("This code expired. Get a new code.");
        } else setQrState(result.status);
      } catch (e) {
        if (active) setError((e as Error).message);
      } finally {
        pending = false;
      }
    };
    const timer = setInterval(poll, 1800);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [qr, view, close]);
  const image = useMemo(() => {
    if (!qr) return "";
    const code = qrCode(0, "M");
    code.addData(qr.payload);
    code.make();
    return code.createDataURL(4, 16);
  }, [qr]);
  const action = async (run: () => Promise<void>) => {
    const version = generation.current;
    setBusy(true);
    setError("");
    try {
      await run();
    } catch (e) {
      if (generation.current === version) setError((e as Error).message);
    } finally {
      if (generation.current === version) setBusy(false);
    }
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    void action(async () => {
      await accountRequest("/api/auth/" + view, {
        email,
        password,
        username: handle,
      });
      sessionChanged();
      if (phoneConfirmation.current) changeView("confirm");
      else close();
    });
  };
  const createQr = () => {
    const current = generation.current;
    void action(async () => {
      const session = await accountRequest<QrSession>(
        "/api/auth/qr/session",
        {},
      );
      if (current === generation.current) {
        setQr(session);
        setQrState("waiting");
      }
    });
  };
  const title =
    view === "forgot"
      ? "Forgot password"
      : view === "reset"
        ? "Reset password"
        : view === "googleHandle"
          ? "Choose your handle"
          : view === "register"
            ? "Create account"
            : view === "device"
              ? "Sign in with your phone"
              : view === "confirm"
                ? "Confirm device"
                : view === "done"
                  ? "Device confirmed"
                  : "Sign in";
  return (
    <dialog
      className="account-dialog"
      ref={dialog}
      aria-labelledby="account-title"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
    >
      {view && (
        <>
          <header className="overlay-header">
            <h2 id="account-title" className="overlay-title display">
              {title}
            </h2>
            <button
              type="button"
              className="overlay-close"
              aria-label="Close sign-in"
              onClick={close}
            >
              ✕
            </button>
          </header>
          <hr className="seam you-seam" />
          <div className="account-panel">
            {import.meta.env.VITE_CONNECTED_REVIEW && (view === "register" || view === "login") && (
              <p className="stub-note">Zaylist 2.0 review. Use a separate sandbox account and password, not your production credentials.</p>
            )}
            {import.meta.env.VITE_PREVIEW ? (
              <p className="stub-note">
                Accounts are available in the server-backed sandbox. This
                preview stores demo activity on this device.
              </p>
            ) : view === "forgot" ||
              view === "reset" ||
              view === "googleHandle" ? (
              <AccountRecovery
                key={view}
                view={view}
                onReturn={() => {
                  if (view === "googleHandle") close();
                  else {
                    if (view === "reset")
                      history.replaceState(
                        null,
                        "",
                        location.pathname + location.search,
                      );
                    changeView("login");
                  }
                }}
              />
            ) : view === "confirm" ? (
              <>
                <p>
                  {account
                    ? "Confirm only if you started sign-in on the other device. It will be signed in as " +
                      account.email +
                      "."
                    : "Sign in on this phone, then confirm the other device."}
                </p>
                {account ? (
                  <button
                    className="btn-word"
                    disabled={busy}
                    onClick={() =>
                      void action(async () => {
                        await accountRequest("/api/auth/qr/confirm", {
                          challenge,
                        });
                        history.replaceState(
                          null,
                          "",
                          location.pathname + location.search,
                        );
                        changeView("done");
                      })
                    }
                  >
                    Confirm sign-in
                  </button>
                ) : (
                  <button
                    className="btn-word"
                    onClick={() => changeView("login")}
                  >
                    Sign in on this phone
                  </button>
                )}
              </>
            ) : view === "done" ? (
              <>
                <p>Return to the device that showed the QR code.</p>
                <button className="btn-word" onClick={close}>
                  Done
                </button>
              </>
            ) : view === "device" ? (
              <>
                {qr ? (
                  <>
                    <img
                      className="account-qr"
                      src={image}
                      alt="Device sign-in QR code"
                    />
                    <p role="status">
                      {qrState === "scanned"
                        ? "Scanned. Confirm sign-in on your phone."
                        : "Scan this code with your signed-in phone. It expires in three minutes."}
                    </p>
                  </>
                ) : (
                  <button
                    className="btn-word"
                    disabled={busy}
                    onClick={createQr}
                  >
                    Get sign-in code
                  </button>
                )}
                <button
                  className="btn-word"
                  onClick={() => changeView("login")}
                >
                  Use password
                </button>
              </>
            ) : (
              <>
                <form onSubmit={submit}>
                  <label className="you-field">
                    <span className="you-field-label">Email</span>
                    <input
                      autoComplete="email"
                      className="you-input"
                      required
                      type="email"
                      value={email}
                      maxLength={254}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </label>
                  {view === "register" && (
                    <label className="you-field">
                      <span className="you-field-label">Handle</span>
                      <input
                        className="you-input"
                        autoComplete="username"
                        required
                        minLength={3}
                        maxLength={32}
                        pattern="[A-Za-z0-9_]{3,32}"
                        value={handle}
                        onChange={(e) => setHandle(e.target.value)}
                        aria-describedby="handle-help"
                      />
                      <small id="handle-help">
                        3–32 letters, numbers or underscores
                      </small>
                    </label>
                  )}
                  <label className="you-field">
                    <span className="you-field-label">Password</span>
                    <input
                      className="you-input"
                      autoComplete={
                        view === "register"
                          ? "new-password"
                          : "current-password"
                      }
                      required
                      type="password"
                      minLength={view === "register" ? 8 : 1}
                      maxLength={256}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </label>
                  <button className="btn-word" disabled={busy} type="submit">
                    {busy ? "Working…" : title}
                  </button>
                </form>
                <button
                  className="btn-word"
                  onClick={() =>
                    changeView(view === "register" ? "login" : "register")
                  }
                >
                  {view === "register" ? "Back to sign in" : "Create account"}
                </button>
                {view === "login" &&
                  options.google &&
                  !phoneConfirmation.current && (
                    <a className="btn-word" href="/api/auth/google">
                      Continue with Google
                    </a>
                  )}
                {view === "login" && (
                  <button
                    className="you-text-btn"
                    onClick={() =>
                      options.passwordRecovery
                        ? changeView("forgot")
                        : setError(
                            "Password reset email is unavailable in this sandbox.",
                          )
                    }
                  >
                    Forgot password?
                  </button>
                )}
                {!phoneConfirmation.current && view === "login" && (
                  <button
                    className="btn-word"
                    onClick={() => changeView("device")}
                  >
                    Use phone QR
                  </button>
                )}
              </>
            )}
            {error && (
              <p className="you-error" role="alert">
                {error}
              </p>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
