import { useEffect, useState, type FormEvent } from "react";
import type { BusinessRow } from "../api";
import { accountRequest, openAccount, useAccount } from "../you/account";
import "./place-claims.css";

const types = [
  "bar",
  "restaurant",
  "cafe",
  "venue",
  "service",
  "shop",
  "hotel",
  "nonprofit",
  "healthcare",
  "realestate",
  "group",
  "campground",
];
const inputs = {
  name: "Name",
  description: "Description",
  address: "Street address",
  neighborhood: "Neighborhood",
  hours: "Hours",
  phone: "Phone",
  website: "Website",
  instagram: "Instagram",
};
type Draft = Record<keyof typeof inputs | "type", string>;
type Match = { id: number; name: string; address: string | null; reasons: string[] };
type Item = {
  id: number;
  kind: "claim" | "add";
  placeId: number | null;
  status: string;
  reason?: string;
  record: Partial<Draft>;
};
type Status = {
  owned: boolean;
  mine: boolean;
  following: boolean;
  latest: Item | null;
};
type Review = Item & {
  name: string;
  handle: string;
  note: string;
  distinctNote: string;
  matches: Match[];
};
const base = "/api/place-actions";
const get = <T,>(path: string, body?: unknown) =>
  accountRequest<T>(base + path, body);
const changed = () => window.dispatchEvent(new Event("catalogue-changed"));
function draft(row?: BusinessRow): Draft {
  return Object.fromEntries(
    [...Object.keys(inputs), "type"].map((key) => [
      key,
      row?.[key as keyof BusinessRow] || (key === "type" ? "venue" : ""),
    ]),
  ) as Draft;
}
function Fields({ data, set, adding = false }: { data: Draft; set: (v: Draft) => void; adding?: boolean }) {
  return (
    <>
      <label>
        Category
        <select
          aria-label="Category"
          value={data.type}
          onChange={(e) => set({ ...data, type: e.target.value })}
        >
          {types.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      {Object.entries(inputs).map(([key, label]) => (
        <label key={key}>
          {label}
          {key === "description" ? (
            <textarea
              required={adding}
              maxLength={2400}
              value={data.description}
              onChange={(e) => set({ ...data, description: e.target.value })}
            />
          ) : (
            <input
              required={key === "name"}
              type={
                key === "website"
                  ? "url"
                  : key === "phone"
                    ? "tel"
                    : "text"
              }
              placeholder={key === "instagram" ? "@handle or profile URL" : undefined}
              value={data[key as keyof Draft]}
              onChange={(e) => set({ ...data, [key]: e.target.value })}
            />
          )}
        </label>
      ))}
    </>
  );
}
function matchesView(matches: Match[], onChoose: (id: number) => void) {
  return (
    <div>
      <p>A similar place is already listed.</p>
      {matches.map((m) => (
        <button
          className="btn-word"
          type="button"
          key={m.id}
          onClick={() => onChoose(m.id)}
        >
          {m.name}
          {m.address ? " · " + m.address : ""}
          <small>{m.reasons.join(" · ")}</small>
        </button>
      ))}
    </div>
  );
}
export function AddPlace({ onChoose }: { onChoose: (id: number) => void }) {
  const user = useAccount();
  const [open, setOpen] = useState(false),
    [data, setData] = useState<Draft>(draft),
    [relationship, setRelationship] = useState("adding");
  const [note, setNote] = useState(""),
    [distinct, setDistinct] = useState(""),
    [matches, setMatches] = useState<Match[]>([]);
  const [mine, setMine] = useState<Item[]>([]),
    [status, setStatus] = useState(""),
    [busy, setBusy] = useState(false);
  const [requestKey, setKey] = useState(() => crypto.randomUUID());
  const refresh = () =>
    get<Item[]>("/mine")
      .then(setMine)
      .catch((e) => setStatus(e.message));
  useEffect(() => {
    if (open && user) void refresh();
  }, [open, user?.id]);
  if (import.meta.env.VITE_PREVIEW) {
    return <section className="place-actions">
      <button className="btn-word" aria-expanded={open} onClick={() => setOpen(!open)}>Add a place</button>
      {open && <p role="status">Place submissions and owner review are available in the server-backed sandbox.</p>}
    </section>;
  }
  const change = (next: Draft) => {
    setData(next);
    setMatches([]);
    setDistinct("");
    setKey(crypto.randomUUID());
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setStatus("");
    try {
      const r = await get<{ matches?: Match[] }>("/add", {
        ...data,
        note,
        relationship,
        distinctNote: distinct,
        requestKey,
      });
      if (r.matches) {
        setMatches(r.matches);
        return;
      }
      setStatus("Submitted for sandbox review.");
      setData(draft());
      setNote("");
      setDistinct("");
      setMatches([]);
      setRelationship("adding");
      setKey(crypto.randomUUID());
      await refresh();
    } catch (e) {
      setStatus((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="place-actions">
      <button
        className="btn-word"
        aria-expanded={open}
        onClick={() => (user ? setOpen(!open) : openAccount())}
      >
        {open ? "Close place submission" : "Add a place"}
      </button>
      {open && user && (
        <>
          <form onSubmit={submit}>
            <Fields data={data} set={change} adding />
            <label>
              Your relationship
              <select
                aria-label="Your relationship"
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
              >
                <option value="adding">Adding a place</option>
                <option value="runs">I run this place</option>
              </select>
            </label>
            {relationship === "runs" && (
              <label>
                Connection to this place
                <textarea
                  minLength={10}
                  maxLength={500}
                  required
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </label>
            )}
            {matches.length > 0 && (
              <>
                {matchesView(matches, onChoose)}
                <label>
                  What makes this a different place?
                  <textarea
                    minLength={10}
                    maxLength={500}
                    required
                    value={distinct}
                    onChange={(e) => setDistinct(e.target.value)}
                  />
                </label>
              </>
            )}
            <button className="btn-word" disabled={busy}>
              Submit for review
            </button>
          </form>
          {mine.length > 0 && (
            <div>
              <h4>Your requests</h4>
              {mine.map((r) => (
                <p key={r.id}>
                  {r.record.name || "Venue claim"} · {r.status}
                  {r.reason ? " · " + r.reason : ""}{" "}
                  {r.status === "approved" && r.placeId && (
                    <button
                      className="btn-word"
                      onClick={() => onChoose(r.placeId!)}
                    >
                      Open place
                    </button>
                  )}
                </p>
              ))}
            </div>
          )}
        </>
      )}
      {status && <p role="status">{status}</p>}
    </section>
  );
}
export function PlaceClaimActions({ place }: { place: BusinessRow }) {
  const user = useAccount(),
    [rev, setRev] = useState(0),
    [data, setData] = useState<Status | null>(null),
    [mode, setMode] = useState<"edit" | "claim" | null>(null);
  const [fields, setFields] = useState<Draft>(() => draft(place)),
    [note, setNote] = useState(""),
    [msg, setMsg] = useState(""),
    [busy, setBusy] = useState(false);
  const [key, setKey] = useState(() => crypto.randomUUID());
  useEffect(() => {
    if (import.meta.env.VITE_PREVIEW) return;
    let alive = true;
    get<Status>("/" + place.id)
      .then((r) => {
        if (alive) setData(r);
      })
      .catch((e) => {
        if (alive) setMsg(e.message);
      });
    return () => {
      alive = false;
    };
  }, [place.id, rev, user?.id]);
  if (import.meta.env.VITE_PREVIEW) return null;
  async function perform(action: "follow" | "claim" | "edit", body: unknown) {
    if (!user) return openAccount();
    if (busy) return;
    setBusy(true);
    setMsg("");
    try {
      await get("/" + place.id + "/" + action, body);
      setRev((r) => r + 1);
      if (action === "edit") changed();
      setMode(null);
      setKey(crypto.randomUUID());
      setMsg(
        action === "claim"
          ? "Claim sent for sandbox review."
          : action === "edit"
            ? "Place updated."
            : "",
      );
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="place-actions">
      {data && (
        <div className="place-tools">
          <button
            className="btn-word"
            aria-pressed={data.following}
            disabled={busy}
            onClick={() => perform("follow", { follow: !data.following })}
          >
            {data.following ? "Following place" : "Follow place"}
          </button>
          {data.mine ? (
            <button
              className="btn-word"
              onClick={() => {
                setMode(mode === "edit" ? null : "edit");
                setFields(draft(place));
              }}
            >
              Edit venue info
            </button>
          ) : (
            !data.owned &&
            data.latest?.status !== "pending" && (
              <button
                className="btn-word"
                onClick={() =>
                  user
                    ? setMode(mode === "claim" ? null : "claim")
                    : openAccount()
                }
              >
                Claim this business
              </button>
            )
          )}
        </div>
      )}
      {data?.latest?.status === "pending" && <p>Ownership request pending</p>}
      {data?.latest?.status === "declined" && !data.mine && (
        <p>
          Ownership request declined
          {data.latest.reason ? " · " + data.latest.reason : ""}
        </p>
      )}
      {mode && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void perform(
              mode,
              mode === "edit" ? fields : { note, requestKey: key },
            );
          }}
        >
          {mode === "edit" ? (
            <Fields data={fields} set={setFields} />
          ) : (
            <label>
              Your connection to this business
              <textarea
                required
                minLength={10}
                maxLength={500}
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </label>
          )}
          <div className="place-tools">
            <button className="btn-word" disabled={busy}>
              {mode === "edit" ? "Save place" : "Submit claim"}
            </button>
            <button
              type="button"
              className="btn-word"
              onClick={() => setMode(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
      {msg && <p role="status">{msg}</p>}
    </section>
  );
}
export function PlaceReviewDesk() {
  const [rows, setRows] = useState<Review[]>([]),
    [open, setOpen] = useState(false),
    [reason, setReason] = useState(""),
    [active, setActive] = useState<number | null>(null),
    [msg, setMsg] = useState(""),
    [busy, setBusy] = useState(false);
  const refresh = () =>
    get<Review[]>("/review")
      .then(setRows)
      .catch((e) => setMsg(e.message));
  useEffect(() => {
    if (open) void refresh();
  }, [open]);
  if (import.meta.env.VITE_PREVIEW) return null;
  async function decide(row: Review, decision: string) {
    if (busy) return;
    setBusy(true);
    try {
      await get("/review/" + row.id, { decision, reason });
      changed();
      setActive(null);
      setReason("");
      setMsg("Review saved.");
      await refresh();
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="place-actions">
      <button
        className="btn-word"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        Venue requests
      </button>
      {open && (
        <>
          {rows.length === 0 && <p>No pending venue requests.</p>}
          {rows.map((row) => (
            <div key={row.id}>
              <button
                className="btn-word"
                aria-expanded={active === row.id}
                onClick={() => {
                  setActive(active === row.id ? null : row.id);
                  setReason("");
                  setMsg("");
                }}
              >
                {row.name} · {row.kind === "claim" ? "Ownership" : "New place"}
              </button>
              {active === row.id && (
                <>
                  <p>
                    @{row.handle}
                    {row.note ? " · " + row.note : ""}
                  </p>
                  {Object.entries(row.record)
                    .filter(([, v]) => v)
                    .map(([k, v]) => (
                      <p key={k}>
                        {k} · {v}
                      </p>
                    ))}
                  {row.matches.map((m) => (
                    <p key={m.id}>
                      Possible match · {m.name} {m.address} · {m.reasons.join(" · ")}
                    </p>
                  ))}
                  {row.distinctNote && <p>{row.distinctNote}</p>}
                  <label>
                    Review note
                    <textarea
                      value={reason}
                      maxLength={500}
                      onChange={(e) => setReason(e.target.value)}
                    />
                  </label>
                  <div className="place-tools">
                    {["approved", "declined"].map((action) => (
                      <button
                        key={action}
                        className="btn-word"
                        disabled={busy}
                        onClick={() => decide(row, action)}
                      >
                        {action === "approved" ? "Approve" : "Decline"}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </>
      )}
      {msg && <p role="status">{msg}</p>}
    </section>
  );
}
