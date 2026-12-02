import { useEffect, useRef, useState, type FormEvent } from "react";
import { request, reasonText } from "../community/client";
import FormCard from "../components/dropins/FormCard";

type Audience = {
  targets: string[];
  audience: string;
  count: number;
  tier: string;
  remaining: number | null;
};
const names: Record<string, string> = { list: "Guest list", followers: "Event followers", rsvps: "RSVPs" };

export default function EventUpdate({ id }: { id: number }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="btn-word" onClick={() => setOpen(true)}>
        Send event update
      </button>
      {open && (
        <FormCard title="Event update" initiallyOpen onClose={() => setOpen(false)}>
          <Composer id={id} />
        </FormCard>
      )}
    </>
  );
}
function Composer({ id }: { id: number }) {
  const path = "/api/passes/team/" + id + "/push";
  const [audience, setAudience] = useState("list"),
    [info, setInfo] = useState<Audience>(),
    [error, setError] = useState("");
  const [title, setTitle] = useState(""),
    [body, setBody] = useState(""),
    [review, setReview] = useState(false),
    [busy, setBusy] = useState(false);
  const [receipt, setReceipt] = useState<number | null>(null),
    [version, setVersion] = useState(0);
  const key = useRef(""),
    form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    let active = true;
    setInfo(undefined);
    request<Audience>(path + "?audience=" + audience)
      .then((data) => {
        if (active) setInfo(data);
      })
      .catch((e) => {
        if (active) setError(reasonText(e));
      });
    return () => {
      active = false;
    };
  }, [path, audience, version]);
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!info || busy) return;
    if (!review) {
      setReview(true);
      return;
    }
    setBusy(true);
    setError("");
    try {
      key.current ||= crypto.randomUUID();
      const saved = await request<{ reached: number }>(path, "POST", {
        title,
        body,
        audience,
        reviewedCount: info.count,
        requestId: key.current,
      });
      form.current?.dispatchEvent(new Event("form-saved", { bubbles: true }));
      setReceipt(saved.reached);
    } catch (e) {
      setError(reasonText(e));
      setReview(false);
      setVersion((n) => n + 1);
    } finally {
      setBusy(false);
    }
  }
  if (receipt !== null)
    return (
      <p role="status">
        Added to {receipt} member {receipt === 1 ? "inbox" : "inboxes"}. Device alerts follow each member’s
        settings.
      </p>
    );
  return (
    <form className="pass-form" onSubmit={submit} ref={form}>
      {review ? (
        <>
          <h3>{title}</h3>
          <p>{body}</p>
          <p>
            {names[audience]} · {info?.count} recipients
          </p>
          <button type="button" className="btn-word" onClick={() => setReview(false)}>
            Edit update
          </button>
        </>
      ) : (
        <>
          <label>
            Title
            <input
              required
              maxLength={80}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                key.current = "";
              }}
            />
          </label>
          <label>
            Message
            <textarea
              required
              maxLength={500}
              value={body}
              onChange={(e) => {
                setBody(e.target.value);
                key.current = "";
              }}
            />
          </label>
          <label>
            Audience
            <select
              value={audience}
              onChange={(e) => {
                setAudience(e.target.value);
                key.current = "";
              }}
            >
              {(info?.targets || [audience]).map((t) => (
                <option value={t} key={t}>
                  {names[t]}
                </option>
              ))}
            </select>
          </label>
          {info && (
            <p>
              {info.count} opted in ·{" "}
              {info.tier === "owner"
                ? "Owner access"
                : info.remaining + " updates left " + (info.tier === "paid" ? "today" : "this week")}
            </p>
          )}
        </>
      )}
      {error && <p role="alert">{error}</p>}
      <button className="btn-word" disabled={busy || !info?.count || info.remaining === 0}>
        {review ? "Send update" : "Review update"}
      </button>
    </form>
  );
}
