import { useRef, useState, type FormEvent } from "react";
import { request, reasonText } from "../community/client";
import PassNameEditor from "./PassNameEditor";

export type Invite = { id: number; recipient: string; delivery: string; name: string | null; canRename: boolean };
type Props = {
  path: string;
  enabled: { email: boolean; phone: boolean };
  invites: Invite[];
  canInvite: boolean;
  refresh: () => void;
  reportRename: (message:string) => void;
};

export function ClaimInvite({ claim, onClaim }: { claim: string; onClaim: (spot: number) => void }) {
  const [busy, setBusy] = useState(false),
    [failure, setFailure] = useState("");
  async function accept() {
    setBusy(true);
    setFailure("");
    try {
      const result = await request<{ spot: number }>("/api/passes/claim", "POST", { claim });
      onClaim(result.spot);
    } catch (error) {
      setFailure(reasonText(error));
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="pass-entry">
      <h3 className="display pass-card-title">Private guest invitation</h3>
      <p>Claim this invitation with the account you want to use at the door.</p>
      <button className="btn-word" onClick={accept} disabled={busy}>
        {busy ? "Claiming…" : "Claim invitation"}
      </button>
      {failure && <p role="alert">{failure}</p>}
    </section>
  );
}

const deliveryLabels: Record<string, string> = {
  manual: "Share link privately",
  queued: "Queued for delivery",
  sending: "Sending",
  sent: "Sent",
  uncertain: "Delivery unconfirmed",
  unavailable: "Delivery unavailable",
};

export function ContactInvites({ path, enabled, invites, canInvite, refresh, reportRename }: Props) {
  const [kind, setKind] = useState<"email" | "phone">("email"),
    [busy, setBusy] = useState(false);
  const [link, setLink] = useState(""),
    [notice, setNotice] = useState(""),
    [failure, setFailure] = useState("");
  const attempt = useRef<string | null>(null);
  function showLink(secret: string) {
    const url = new URL(import.meta.env.BASE_URL, location.origin);
    url.hash = "invite=" + secret;
    setLink(url.href);
  }
  async function create(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const fields = new FormData(e.currentTarget);
    setBusy(true);
    setFailure("");
    setNotice("");
    setLink("");
    attempt.current ??= crypto.randomUUID();
    try {
      const result = await request<{ claim?: string; status: string }>(path + "/contact", "POST", {
        kind,
        contact: fields.get("contact"),
        delivery: fields.get("delivery") || "manual",
        requestId: attempt.current,
      });
      attempt.current = null;
      if (result.claim) showLink(result.claim);
      setNotice(
        result.claim
          ? "Send this private link to your guest."
          : "Invitation queued. Its delivery status appears below.",
      );
      refresh();
    } catch (error) {
      setFailure(reasonText(error));
    } finally {
      setBusy(false);
    }
  }
  async function change(invite: Invite, action: "link" | "revoke") {
    const message =
      action === "link"
        ? "Replace the invitation link? Earlier links will stop working."
        : "Cancel this invitation and return the spot to the guest list?";
    if (busy || !window.confirm(message)) return;
    setBusy(true);
    setFailure("");
    setNotice("");
    setLink("");
    try {
      const result = await request<{ claim?: string }>(path + "/contact/" + invite.id, "POST", { action });
      if (result.claim) showLink(result.claim);
      setNotice(action === "link" ? "Send this replacement link privately." : "Invitation cancelled.");
      refresh();
    } catch (error) {
      setFailure(reasonText(error));
    } finally {
      setBusy(false);
    }
  }
  return (
    <section>
      {canInvite && (
        <form
          className="pass-form"
          onSubmit={create}
          onChange={() => {
            attempt.current = null;
          }}
        >
          <label>
            Invite by
            <select value={kind} onChange={(e) => setKind(e.target.value as "email" | "phone")}>
              <option value="email">Email</option>
              <option value="phone">Phone</option>
            </select>
          </label>
          <label>
            {kind === "email" ? "Guest email" : "Guest phone"}
            <input
              key={kind}
              type={kind === "email" ? "email" : "tel"}
              name="contact"
              required
              placeholder={kind === "phone" ? "+1…" : undefined}
              autoComplete="off"
              maxLength={254}
            />
          </label>
          {enabled[kind] && (
            <label>
              Delivery
              <select name="delivery">
                <option value="manual">Share a private link myself</option>
                <option value="provider">Send by {kind === "email" ? "email" : "text message"}</option>
              </select>
            </label>
          )}
          <button className="btn-word" disabled={busy}>
            Create invitation
          </button>
        </form>
      )}
      {notice && <p role="status">{notice}</p>}
      {link && (
        <label className="pass-invite-url">
          Private invitation link
          <input readOnly value={link} onFocus={(e) => e.currentTarget.select()} />
        </label>
      )}
      {failure && <p role="alert">{failure}</p>}
      {invites.map((inv) => (
        <div key={inv.id} className="pass-entry">
          {inv.name && <b>{inv.name}</b>}
          <p>
            {inv.recipient} · {deliveryLabels[inv.delivery] || "Pending"}
          </p>
          <PassNameEditor path={path + "/contact/" + inv.id} name={inv.name || ""}
            allowed={inv.canRename} refresh={refresh} report={reportRename}/>
          <div className="pass-actions">
            <button className="btn-word" disabled={busy} onClick={() => change(inv, "link")}>
              Replace link
            </button>
            <button className="btn-word" disabled={busy} onClick={() => change(inv, "revoke")}>
              Cancel invitation
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
