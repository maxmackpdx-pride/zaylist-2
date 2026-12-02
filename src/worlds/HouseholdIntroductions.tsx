import { useEffect, useState, type ReactNode } from "react";
import { request, staticPreview } from "../community/client";
import { useAccount } from "../you/account";
import FormCard from "../components/dropins/FormCard";
import { useDropIns } from "../components/dropins/DropIns";
import { RoomChat } from "../inbox/RoomChat";
import { setPreviewRoom } from "../inbox/previewRooms";
import { housingDrafts } from "./preview/Housing";
import { demoState } from "./preview/demoState";

type Proposal = { type: "forming" | "managed"; title: string; capacity: number; property: number | null };
type Intro = {
  thread?: number | null;
  id: number;
  area: string;
  month: string;
  people: { name: string; budget: number; mine: boolean }[];
  total: number;
  manager: boolean;
  ready: boolean;
  interested: boolean;
  managed: { id: number; title: string; rent: number } | null;
  revision: number;
  proposal: Proposal | null;
  consented: boolean;
  consentCount: number;
  formed: number | null;
  asked: boolean;
  answer: string | null;
};
const path = "/api/housing/introductions",
  sampleId = -59;
const sample: Intro = {
  id: sampleId,
  area: "Southeast",
  month: "2027-01",
  people: [
    { name: "You", budget: 900, mine: true },
    { name: "Sam", budget: 850, mine: false },
    { name: "Priya", budget: 800, mine: false },
  ],
  total: 2550,
  manager: false,
  ready: false,
  interested: false,
  managed: { id: -5901, title: "Three bedrooms on SE Belmont", rent: 2450 },
  revision: 1,
  proposal: { type: "forming", title: "Southeast household", capacity: 3, property: null },
  consented: false,
  consentCount: 2,
  formed: null,
  asked: false,
  answer: null,
};
const demo = demoState("housing.introductions", {
  enabled: true,
  started: false,
  dismissed: false,
  row: sample,
});
const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: Number.isInteger(n) ? 0 : 2,
  }).format(n);
const changed = () => {
  window.dispatchEvent(new Event("room-changed"));
  window.dispatchEvent(new Event("housing-introductions"));
};
function useList() {
  const account = useAccount(),
    local = demo.useValue(),
    [rows, setRows] = useState<{ rows: Intro[]; enabled: boolean } | null>(null),
    [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    if (!account || staticPreview) return;
    const read = () =>
      request<{ rows: Intro[]; enabled: boolean }>(path)
        .then((result) => {
          if (active) {
            setRows(result);
            setError("");
          }
        })
        .catch((e) => {
          if (active) setError(e.message);
        });
    void read();
    const refresh = () => {
      if (!document.hidden) void read();
    };
    const timer = setInterval(refresh, 6500);
    window.addEventListener("housing-introductions", refresh);
    window.addEventListener("listing-changed", refresh);
    return () => {
      active = false;
      clearInterval(timer);
      window.removeEventListener("housing-introductions", refresh);
      window.removeEventListener("listing-changed", refresh);
    };
  }, [account?.id]);
  return {
    account,
    local,
    error,
    data: account
      ? staticPreview
        ? {
            enabled: local.enabled,
            rows: (local.enabled || local.row.ready) && local.started && !local.dismissed ? [local.row] : [],
          }
        : rows
      : null,
  };
}
export default function HouseholdIntroductions() {
  const { open } = useDropIns(),
    { account, data, local, error } = useList(),
    [failure, setFailure] = useState("");
  if (!account) return null;
  const show = (id: number) =>
    open({
      id: "housing:intro:" + id,
      title: "Roommate introduction",
      accent: "var(--w-houz)",
      content: <RoomChat kind="introduction" refId={id} title="Household chat" />,
    });
  return (
    <details className="wz-compact">
      <summary>Roommate introductions</summary>
      {data && (
        <div className="world-form-stack">
          <label className="world-check">
            <input
              type="checkbox"
              checked={data.enabled}
              onChange={async (e) => {
                const enabled = e.target.checked;
                try {
                  if (staticPreview) {
                    demo.update((v) => ({
                      ...v,
                      enabled,
                      dismissed: v.dismissed || (!enabled && v.started && !v.row.ready),
                    }));
                    setPreviewRoom(
                      "introduction",
                      sampleId,
                      "Roommate introduction · Southeast",
                      (enabled || local.row.ready) && local.started && !local.dismissed,
                      { writable: local.row.ready },
                    );
                  } else await request(path + "/prefs", "POST", { enabled });
                  changed();
                } catch (e) {
                  setFailure((e as Error).message);
                }
              }}
            />{" "}
            Allow private introductions from my Looking posts
          </label>
          {data.enabled && !data.rows.length && <p>No fits right now.</p>}
          {staticPreview && data.enabled && !local.started && !local.dismissed && (
            <button
              className="btn-word"
              onClick={() => {
                demo.update((v) => ({ ...v, started: true }));
                setPreviewRoom("introduction", sampleId, "Roommate introduction · Southeast", true, {
                  writable: false,
                });
                show(sampleId);
              }}
            >
              Try a three-person introduction
            </button>
          )}
          {data.rows.map((r) => (
            <button key={r.id} className="btn-word" onClick={() => show(r.id)}>
              {r.manager ? "Household request" : "Private introduction"} · {r.area} · {r.people.length} people
            </button>
          ))}
        </div>
      )}
      {(error || failure) && <p role="alert">{error || failure}</p>}
    </details>
  );
}
export function HouseholdIntroduction({ id, chat }: { id: number; chat: ReactNode }) {
  const { data, local, error } = useList(),
    r = data?.rows.find((x) => x.id === id),
    [busy, setBusy] = useState(false),
    [failure, setFailure] = useState("");
  if (!r)
    return (
      <p role="status">
        {error || (data ? "This introduction is closed." : "Opening your private introduction…")}
      </p>
    );
  async function act(action: string, fields: Record<string, unknown> = {}) {
    if (!r || busy) return false;
    setBusy(true);
    setFailure("");
    try {
      if (!staticPreview) await request(path + "/" + id, "POST", { action, revision: r.revision, ...fields });
      else if (action === "dismiss") {
        demo.update((v) => ({ ...v, dismissed: true }));
        setPreviewRoom("introduction", id, "", false);
      } else if (action === "accept") {
        demo.update((v) => ({ ...v, row: { ...v.row, interested: true, ready: true } }));
        setPreviewRoom("introduction", id, "Roommate introduction · Southeast", true, { writable: true });
      } else if (action === "withdraw") {
        demo.update((v) => ({ ...v, row: { ...v.row, proposal: null, consented: false, consentCount: 0 } }));
      } else if (action === "propose") {
        const proposal: Proposal = {
          title: String(fields.title),
          type: fields.type as Proposal["type"],
          capacity: Number(fields.capacity),
          property: fields.property ? Number(fields.property) : null,
        };
        demo.update((v) => ({
          ...v,
          row: { ...v.row, revision: v.row.revision + 1, proposal, consented: true, consentCount: 1 },
        }));
      } else if (
        action === "consent" &&
        !r.consented &&
        r.proposal &&
        local.row.consentCount === r.people.length - 1
      ) {
        if (r.proposal.type === "forming") {
          const listing = -Date.now(),
            proposal = r.proposal;
          housingDrafts.update((rows) => [
            {
              id: listing,
              type: "FORMING",
              headline: proposal.title,
              body: "A three-person demo household.",
              areas: r.area,
              rent: "",
              budget: String(r.total),
              move_in: r.month + "-01",
              seeking: proposal.capacity - r.people.length,
              photo_urls: "[]",
              created_at: new Date().toISOString(),
              mine: true,
            },
            ...rows,
          ]);
          demo.update((v) => ({
            ...v,
            row: { ...v.row, formed: listing, consented: true, consentCount: 3 },
          }));
        } else
          demo.update((v) => ({ ...v, row: { ...v.row, asked: true, consented: true, consentCount: 3 } }));
      }
      changed();
      return true;
    } catch (e) {
      setFailure((e as Error).message);
      return false;
    } finally {
      setBusy(false);
    }
  }
  return (
    <article className="world-form-stack">
      {staticPreview && <small className="eyebrow">Private sample · saved on this device</small>}
      <h3 className="display">
        {r.manager ? "One household is interested" : r.people.map((p) => p.name).join(", ")}
      </h3>
      <p>
        {r.area} ·{" "}
        {new Date(r.month + "-15T12:00:00").toLocaleDateString("en-US", { month: "long", year: "numeric" })}
      </p>
      <p>
        {r.people.map((p) => money(p.budget)).join(" + ")} = <strong>{money(r.total)} / month</strong>
      </p>
      {r.managed && (
        <p>
          {r.managed.title} · {money(r.managed.rent)} / month
        </p>
      )}
      {r.manager ? (
        <>
          {r.answer ? (
            <p>{r.answer}</p>
          ) : (
            <div className="world-action-rail">
              <button className="btn-word" disabled={busy} onClick={() => act("accept-request")}>
                Accept household request
              </button>
              <button className="btn-word" disabled={busy} onClick={() => act("decline-request")}>
                Decline request
              </button>
            </div>
          )}
        </>
      ) : !r.ready ? (
        <div className="world-action-rail">
          {r.interested ? (
            <p>Waiting for the other seekers.</p>
          ) : (
            <button className="btn-word" disabled={busy} onClick={() => act("accept")}>
              Say hello
            </button>
          )}
          <button className="btn-word" disabled={busy} onClick={() => act("dismiss")}>
            Not now
          </button>
        </div>
      ) : (
        <>
          {r.formed ? (
            <a href={"?open=our-hauz&listing=" + r.formed}>Open the Forming household</a>
          ) : r.asked ? (
            <p>One household request · {r.answer || "awaiting manager"}</p>
          ) : r.proposal ? (
            <section>
              <h4>{r.proposal.title}</h4>
              <p>
                {r.proposal.type === "forming"
                  ? r.people.length + " housemates · " + (r.proposal.capacity - r.people.length) + " openings"
                  : "One request to the manager"}{" "}
                · {r.consentCount} of {r.people.length} agreed
              </p>
              {staticPreview && r.revision === 1 && (
                <p>Sam and Priya have agreed to this sample Forming post.</p>
              )}
              {!r.consented && (
                <button className="btn-word" disabled={busy} onClick={() => act("consent")}>
                  {r.proposal.type === "forming" ? "Agree to form household" : "Agree to the joint request"}
                </button>
              )}
              <button className="btn-word" disabled={busy} onClick={() => act("withdraw")}>
                Withdraw proposal
              </button>
            </section>
          ) : (
            <FormCard title="Start a household" closeOnSave>
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const form = e.currentTarget,
                    d = new FormData(form);
                  if (
                    await act("propose", {
                      type: d.get("type"),
                      title: d.get("title"),
                      capacity: Number(d.get("capacity")),
                      property: r.managed?.id,
                    })
                  )
                    form.dispatchEvent(new Event("form-saved", { bubbles: true }));
                }}
              >
                <label>
                  Proposal
                  <select name="type">
                    <option value="forming">Forming post</option>
                    {r.managed && <option value="managed">Ask the manager together</option>}
                  </select>
                </label>
                <label>
                  Household name
                  <input name="title" required maxLength={120} />
                </label>
                <label>
                  Total household size
                  <input
                    name="capacity"
                    type="number"
                    min={r.people.length}
                    max={r.people.length + 12}
                    defaultValue={r.people.length}
                    required
                  />
                </label>
                <p>Each of the {r.people.length} seekers approves before a post or request is shared.</p>
                <button className="btn-word" disabled={busy}>
                  Propose to the group
                </button>
                {failure && <p role="alert">{failure}</p>}
              </form>
            </FormCard>
          )}
          {r.thread ? (
            <a className="btn-word" href={"?open=inbox&thread=" + r.thread}>
              Open private conversation
            </a>
          ) : (
            chat
          )}
        </>
      )}
      {failure && <p role="alert">{failure}</p>}
    </article>
  );
}
