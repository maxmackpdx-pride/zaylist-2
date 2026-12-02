import { useEffect, useRef, useState } from "react";
import FormCard from "../components/dropins/FormCard";
import { request, staticPreview, useResource } from "./client";
import { openAccount, useAccount } from "../you/account";
import { setPreviewRoom, previewSystemMessage } from "../inbox/previewRooms";
type Family =
  "Feedback" | "Report a problem" | "Contact" | "Sponsor pitch" | "ZayDark idea" | "Report account" | "ZayDark appeal";
type Ticket = {
  id: number;
  kind: Family;
  evidence?:string;
  rule?:string;
  subject: string;
  body: string;
  created: number;
  reply?: string;
  status: string;
};
const key = "zaylist-2:preview:member-intake:v1";
function localTickets(): Ticket[] {
  try {
    return JSON.parse(localStorage.getItem(key) || "[]");
  } catch {
    return [];
  }
}
export function IntakeForm({
  kind = "Feedback",
  subject: initial = "",
}: {
  kind?: Family;
  subject?: string;
}) {
  const user = useAccount(),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [done, setDone] = useState(false),
    id = useRef("");
  if (!user)
    return (
      <button className="btn-word" onClick={openAccount}>
        {staticPreview ? "Enter demo profile" : "Sign in"} for {kind.toLowerCase()}
      </button>
    );
  return (
    <FormCard title={kind}>
      <form
        className="community-form"
        onChange={() => {
          id.current = "";
          setDone(false);
        }}
        onSubmit={async (e) => {
          e.preventDefault();
          if (busy || done) return;
          const form = e.currentTarget,
            d = new FormData(form);
          const subject = String(d.get("subject")).trim(),
            body = String(d.get("body")).trim();
          setBusy(true);
          setError("");
          try {
            id.current ||= crypto.randomUUID();
            if (staticPreview) {
              const rows = localTickets(),
                record = { id: Date.now(), kind, subject, body, created: Date.now(), status: "saved" };
              localStorage.setItem(key, JSON.stringify([record, ...rows]));
              setPreviewRoom("system", record.id, subject, true, { writable: false });
              previewSystemMessage(record.id, "Your " + kind.toLowerCase() + " was saved on this device.");
            } else await request("/api/feedback", "POST", { subject, body, kind, requestId: id.current });
            id.current = "";
            setDone(true);
            form.reset();
            form.dispatchEvent(new Event("form-saved", { bubbles: true }));
            window.dispatchEvent(new Event("intake-changed"));
          } catch (err) {
            setError((err as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        <label>
          Subject
          <input name="subject" required maxLength={120} defaultValue={initial} />
        </label>
        <label>
          {kind === "Sponsor pitch" ? "Your proposal" : "Message"}
          <textarea name="body" required maxLength={2500} rows={4} />
        </label>
        {staticPreview && <p>Your demo submission stays on this device.</p>}
        <button className="btn-word" disabled={busy || done}>
          {staticPreview ? "Save submission" : "Send"}
        </button>
        {done && (
          <p role="status">
            {staticPreview ? "Saved on this device." : "Received. Your response will appear in your inbox."}
          </p>
        )}
        {error && <p role="alert">{error}</p>}
      </form>
    </FormCard>
  );
}
export function IntakeHistory({ ticket }: { ticket?: string | number }) {
  const account = useAccount(),
    { data, refresh } = useResource<Ticket[]>(account ? "/api/feedback" : null),
    [local, setLocal] = useState<Ticket[]>(localTickets);
  useEffect(() => {
    function load() {
      if (staticPreview) setLocal(localTickets());
      else refresh();
    }
    window.addEventListener("intake-changed", load);
    return () => window.removeEventListener("intake-changed", load);
  }, [refresh]);
  const rows = (staticPreview ? local : data || []).filter(
    (row) => ticket === undefined || String(ticket) === String(row.id),
  );
  if (!account || !rows.length) return null;
  return (
    <section className="inbox-content" aria-label="Your submissions">
      <h3>Your submissions</h3>
      {rows.map((r) => (
        <details key={r.id} open={ticket !== undefined}>
          <summary>
            {r.subject} · {r.status}
          </summary>
          <p>{r.body}</p>
          {r.reply && (
            <p>
              <strong>Zaylist</strong> {r.reply}
            </p>
          )}
        </details>
      ))}
    </section>
  );
}
export function IntakeDesk() {
  const { data, refresh } = useResource<{
    submissions: Ticket[];
    reports: { id: number; kind: string; reason: string; urgent?:number; excerpt: string }[];
  }>("/api/feedback/desk", true);
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  if (!data) return null;
  function tools(id: number, report: boolean, appeal=false) {
    return (
      <form
        className="community-form"
        onSubmit={async (e) => {
          e.preventDefault();
          if (busy) return;
          const form = e.currentTarget,
            reply = new FormData(form).get("reply"),
            action = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement)?.value || "reply";
          setBusy(true);
          setError("");
          try {
            await request("/api/feedback/desk/" + id, "POST", { reply, action });
            refresh();
          } catch (e) {
            setError((e as Error).message);
          } finally {
            setBusy(false);
          }
        }}
      >
        <label>
          Response to member
          <textarea name="reply" required maxLength={2000} />
        </label>
        {appeal ? <div className="community-actions"><button className="btn-word" value="restore" disabled={busy}>Restore content</button><button className="btn-word" value="uphold" disabled={busy}>Uphold decision</button></div> : report ? (
          <div className="community-actions">
            <button className="btn-word" value="remove" disabled={busy}>
              Remove reported content
            </button>
            <button className="btn-word" value="dismiss" disabled={busy}>
              Dismiss report
            </button>
          </div>
        ) : (
          <button className="btn-word" disabled={busy}>
            Send response
          </button>
        )}
      </form>
    );
  }
  return (
    <section className="community-reports">
      <h3>Feedback and contact</h3>
      {data.submissions.map((t) => (
        <article key={t.id}>
          <small>{t.kind}</small>
          <h4>{t.subject}</h4>
          <p>{t.body}</p>{t.evidence&&<><p>{t.rule}</p><blockquote>{t.evidence}</blockquote></>}
          {tools(t.id, false,t.kind==="ZayDark appeal")}
        </article>
      ))}
      {!data.submissions.length && <p>No open submissions.</p>}
      {data.reports.map((r) => (
        <article key={r.id}>
          <h4>
            {r.urgent ? "Urgent · " : ""}{r.kind === "dark-photo" ? "Reported photo" : r.kind === "dark-profile"
              ? "Reported profile"
              : r.kind === "dark-party"
                ? "Reported party"
                : "Reported message"}
          </h4>
          <p>{r.reason}</p>
          <blockquote>{r.excerpt}</blockquote>
          {r.kind==="dark-photo" && <a className="btn-word" target="_blank" rel="noreferrer" href={"/api/worlds/zaydark/media/evidence/"+r.id}>View reported photo</a>}
          {tools(r.id, true)}
        </article>
      ))}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
