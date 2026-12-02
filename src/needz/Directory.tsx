import { useCallback, useEffect, useId, useState, type CSSProperties } from "react";
import type { Nav } from "../store";
import { useDropIns } from "../components/dropins/DropIns";
import { CRISIS_LINES, isCrisisQuery } from "./crisisSearch";
import {
  loadResources,
  matchResources,
  covers,
  starts,
  categoryRows,
  readableNumber,
  searchable,
  type Area,
  type Start,
  type Resource,
} from "./resources";
import marks from "./provider-marks.json";
import providerAtlas from "./providers.webp";
import "./needz.css";
export { loadResources, matchResources } from "./resources";

let landing = { query: "", id: "" };
export function focusResource(query = "", id = "") {
  landing = { query, id };
  window.dispatchEvent(new Event("needz-focus"));
}
const paths: Record<string, string> = {
  home: "M3 10.5 12 3l9 7.5 M5 9.5V21h5v-7h4v7h5V9.5",
  food: "m3 9 2 11h14l2-11H3Zm4 0 4-6m6 6-4-6M9 13v3m6-3v3",
  health: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
  work: "M3 8h18v12H3z M8 8V5h8v3 M3 12q9 4 18 0 M10 13h4",
  people:
    "M14.5 8a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM3 20v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2 M17 5a3.5 3.5 0 0 1 0 7m3 2a5 5 0 0 1 2 4",
  unsure: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-5-4-2.4 5.6L8 16l2.4-5.6z",
  search: "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM15 15l6 6",
  area: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  talk: "M3 5h18v12H9l-5 4v-4H3z M7 10h2l1-2 2 5 2-4 1 1h2",
  phone: "m7 3 3 4-2 3c1 3 3 5 6 6l3-2 4 3-1 4C12 23 1 12 3 4z",
};
function Icon({ type }: { type: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[type]} />
    </svg>
  );
}
function Mark({ r }: { r: Resource }) {
  const i = (marks as Record<string, number>)[r.id];
  return i !== undefined ? (
    <span
      aria-hidden="true"
      className="nz-mark"
      style={{
        backgroundImage: "url(" + providerAtlas + ")",
        backgroundPosition: ((i % 10) * 100) / 9 + "% " + (Math.floor(i / 10) * 100) / 9 + "%",
      }}
    />
  ) : (
    <span aria-hidden="true" className="nz-monogram">
      {r.mark || r.name.slice(0, 1)}
    </span>
  );
}
function Lookup({
  value,
  set,
  scope = "the directory",
}: {
  value: string;
  set: (v: string) => void;
  scope?: string;
}) {
  return (
    <div className="nz-search">
      <Icon type="search" />
      <input
        type="search"
        autoComplete="off"
        aria-label={"Search " + scope}
        placeholder="Search services, names or phone"
        value={value}
        onChange={(e) => set(e.target.value)}
      />
      {value && (
        <button type="button" onClick={() => set("")} aria-label="Clear search">
          ×
        </button>
      )}
    </div>
  );
}
const tel = (v: string) => (v.startsWith("tel:") ? v : "tel:" + v);
function Call({ value, label }: { value: string; label?: string }) {
  const number = readableNumber(value),
    text = label?.trim();
  const caption = text && text.replace(/\D/g, "").includes(number.replace(/\D/g, "")) ? text : number;
  return (
    <a className="nz-contact nz-call" href={tel(value)}>
      <Icon type="phone" />
      {caption}
    </a>
  );
}
function Talk({ urgent }: { urgent: boolean }) {
  const [expanded, setExpanded] = useState(urgent);
  useEffect(() => {
    if (urgent) setExpanded(true);
  }, [urgent]);
  const id = useId(),
    line = CRISIS_LINES[0];
  return (
    <section className={"nz-talk" + (expanded ? " is-open" : "")}>
      <button
        type="button"
        className="nz-talk-trigger"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded((v) => !v)}
      >
        <Icon type="talk" />
        <span>I need someone to talk to</span>
        <b aria-hidden="true">{expanded ? "−" : "+"}</b>
      </button>
      {expanded && (
        <div id={id} className="nz-talk-body">
          <h3>Someone to talk to, now</h3>
          <p>{line.name} · Free and confidential</p>
          <div className="nz-actions">
            <a className="nz-contact nz-call" href={"tel:" + line.tel}>
              Call {line.number}
            </a>
            <a className="nz-contact" href={line.text?.href}>
              Text {line.number}
            </a>
          </div>
          <details>
            <summary>More options</summary>
            {CRISIS_LINES.slice(1).map((l) => (
              <section className="nz-line" key={l.name}>
                <strong>{l.name}</strong>
                <p>{l.note}</p>
                <div className="nz-actions">
                  <Call value={l.tel} />
                  {l.text && (
                    <a className="nz-contact" href={l.text.href}>
                      {l.text.label}
                    </a>
                  )}
                  <a href={l.source} target="_blank" rel="noreferrer">
                    Service info ↗
                  </a>
                </div>
              </section>
            ))}
          </details>
          <p className="nz-emergency">
            In immediate danger? <a href="tel:911">Call 911</a>
          </p>
        </div>
      )}
    </section>
  );
}
function ResourceRows({ rows, show }: { rows: Resource[]; show: (r: Resource) => void }) {
  const [limit, setLimit] = useState(8);
  return (
    <section aria-label="Matching services" className="nz-results">
      <div className="nz-results-head">
        <h3>Services</h3>
        <small aria-live="polite">
          {rows.length} {rows.length === 1 ? "match" : "matches"}
        </small>
      </div>
      {!rows.length && <p>No matching services. Try another name or need.</p>}
      <div className="nz-organizations">
        {rows.slice(0, limit).map((r) => (
          <article className="nz-provider" key={r.id}>
            <button
              className="nz-provider-open"
              type="button"
              aria-label={"Open " + r.name}
              onClick={() => show(r)}
            >
              <span className="nz-id">
                <Mark r={r} />
                <span aria-hidden="true">↗</span>
              </span>
              <strong>{r.name}</strong>
              <small>{r.sub || r.serviceTags?.slice(0, 2).join(" · ") || r.scope}</small>
              {r.hours && <small className="nz-row-hours">{r.hours}</small>}
            </button>
            {r.phone && (
              <a
                href={tel(r.phone)}
                className="nz-quick-call"
                aria-label={"Call " + r.name + " at " + readableNumber(r.phone)}
              >
                <Icon type="phone" />
                {readableNumber(r.phone)}
              </a>
            )}
          </article>
        ))}
      </div>
      {rows.length > limit && (
        <button type="button" className="nz-more" onClick={() => setLimit((v) => v + 8)}>
          Show more services
        </button>
      )}
    </section>
  );
}
function ResourceDetails({ r }: { r: Resource }) {
  const info = r.howToStart || r.desc;
  return (
    <article className="nz-details">
      <header className="nz-provider-head">
        <Mark r={r} />
        <p>{r.sub || r.scope}</p>
      </header>
      {info && (
        <section className="nz-first-step">
          <h4>How to start</h4>
          <p>{info}</p>
        </section>
      )}
      <div className="nz-actions">
        {r.phone && <Call value={r.phone} label={r.phoneLabel} />}{" "}
        {r.url && (
          <a className="nz-contact" href={r.url} target="_blank" rel="noreferrer">
            {r.cta || "Website"} ↗
          </a>
        )}
        {r.email && (
          <a className="nz-contact" href={"mailto:" + r.email}>
            Email
          </a>
        )}
        {r.alt?.startsWith("tel:") && (!r.phone || readableNumber(r.alt) !== readableNumber(r.phone)) && (
          <Call value={r.alt} label={r.altLabel} />
        )}
        {r.alt?.startsWith("mailto:") && !r.email && (
          <a className="nz-contact" href={r.alt}>
            Email
          </a>
        )}
      </div>
      {r.hours && (
        <div className="nz-fact">
          <strong>Hours</strong>
          <span>{r.hours}</span>
        </div>
      )}
      {r.addr && (
        <div className="nz-fact">
          <strong>Location</strong>
          <a
            href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(r.addr)}
            target="_blank"
            rel="noreferrer"
          >
            {r.addr} ↗
          </a>
        </div>
      )}
      {r.sub && r.scope && (
        <div className="nz-fact">
          <strong>Coverage</strong>
          <span>{r.scope}</span>
        </div>
      )}
      {r.howToStart && r.desc !== info && <p>{r.desc}</p>}
      {!!r.programs?.length && (
        <details className="nz-fold">
          <summary>
            Programs <small>{r.programs.length}</small>
          </summary>
          {r.programs.map((p, i) => (
            <section key={p.name + i}>
              <h4>{p.name}</h4>
              <p>{p.desc}</p>
              {p.scope && <small>{p.scope}</small>}
              {p.addr && <p>{p.addr}</p>}
              <div className="nz-actions">
                {p.phone && <Call value={p.phone} label={p.phoneLabel} />}{" "}
                {p.url && (
                  <a href={p.url} target="_blank" rel="noreferrer">
                    {p.cta || "Program details"} ↗
                  </a>
                )}
              </div>
            </section>
          ))}
        </details>
      )}
      {!!r.locations?.length && (
        <details className="nz-fold">
          <summary>
            Locations <small>{r.locations.length}</small>
          </summary>
          {r.locations.map((l, i) => (
            <section key={l.name + i}>
              <h4>{l.name}</h4>
              <a
                href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(l.address)}
                target="_blank"
                rel="noreferrer"
              >
                {l.address} ↗
              </a>
              {l.hours && <p>{l.hours}</p>}
              {l.phone && <Call value={l.phone} />}
            </section>
          ))}
        </details>
      )}
      {r.sourceChecked && (
        <small className="nz-source">
          {r.sourceUrl ? (
            <a href={r.sourceUrl} target="_blank" rel="noreferrer">
              Source checked {r.sourceChecked} ↗
            </a>
          ) : (
            "Source checked " + r.sourceChecked
          )}
        </small>
      )}
    </article>
  );
}
function Category({
  start,
  records,
  nav,
  show,
}: {
  start: Start;
  records: Resource[];
  nav?: Nav;
  show: (r: Resource) => void;
}) {
  const [query, search] = useState(""),
    [filter, select] = useState("");
  const { depart } = useDropIns();
  const candidates = categoryRows(records, start);
  const rows = matchResources(
    candidates.filter((r) => !filter || searchable(r).includes(filter)),
    query,
  );
  return (
    <section className="nz-category">
      <section className="nz-first-step">
        <h4>How to start</h4>
        <p>{start.guide}</p>
      </section>
      <div className="nz-options">
        {start.filters
          .filter(([, q]) => candidates.some((r) => searchable(r).includes(q)))
          .map(([label, q]) => (
            <button
              type="button"
              key={q}
              aria-pressed={filter === q}
              onClick={() => select(filter === q ? "" : q)}
            >
              {label}
            </button>
          ))}
      </div>
      {start.id === "home" && nav && (
        <div className="nz-links">
          <button onClick={() => nav.goWorld("houz")}>Our Haüz listings ↗</button>
          <button onClick={() => depart(() => nav.setDetent("closed"))}>Services on the Placez map ↗</button>
        </div>
      )}
      {start.id === "unsure" && candidates.some((r) => r.id === "211info") && (
        <button className="nz-more" onClick={() => show(candidates.find((r) => r.id === "211info")!)}>
          Start with 211info ↗
        </button>
      )}
      <Lookup value={query} set={search} scope={start.title} />
      {isCrisisQuery(query) && <Talk urgent />}
      <div id="needz-start-results">
        <ResourceRows rows={rows} show={show} key={filter} />
      </div>
    </section>
  );
}
export default function NeedzDirectory({ nav }: { nav?: Nav }) {
  const [focus, setFocus] = useState(() => landing),
    [area, setArea] = useState<Area>(() => (landing.id || landing.query ? "ALL" : "OR")),
    [data, setData] = useState<Awaited<ReturnType<typeof loadResources>> | null>(null),
    [failed, setFailed] = useState(false),
    [attempt, retry] = useState(0);
  const { open } = useDropIns();
  const openResource = useCallback(
    (r: Resource) =>
      open({
        id: "needz:" + r.id,
        title: r.name,
        accent: "var(--w-needz)",
        content: <ResourceDetails r={r} />,
      }),
    [open],
  );
  useEffect(() => {
    nav?.setDetent("tall");
  }, [nav]);
  useEffect(() => {
    landing = { query: "", id: "" };
    const receive = () => {
      setFocus(landing);
      setArea("ALL");
      landing = { query: "", id: "" };
    };
    window.addEventListener("needz-focus", receive);
    return () => window.removeEventListener("needz-focus", receive);
  }, []);
  useEffect(() => {
    let active = true;
    setFailed(false);
    loadResources()
      .then((result) => {
        if (active) setData(result);
      })
      .catch(() => {
        if (active) setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [attempt]);
  useEffect(() => {
    if (!focus.id || !data) return;
    const r = data.resources.find((r) => r.id === focus.id);
    if (r) openResource(r);
    setFocus((f) => ({ ...f, id: "" }));
  }, [focus.id, data, openResource]);
  const records = data?.resources.filter((r) => covers(r, area)) || [],
    query = focus.query.trim(),
    urgent = isCrisisQuery(query);
  return (
    <section
      className="nz-directory"
      aria-label="Needz resource directory"
      style={{ "--glass-edge": "var(--w-needz)" } as CSSProperties}
    >
      <header className="nz-heading">
        <div className="nz-region">
          <Icon type="area" />
          <select value={area} aria-label="Service area" onChange={(e) => setArea(e.target.value as Area)}>
            <option value="OR">Oregon</option>
            <option value="WA">Washington</option>
            <option value="ALL">All areas</option>
          </select>
        </div>
        {data && <span>{records.length} organizations</span>}
      </header>
      <h2 className="display">What do you need?</h2>
      <Lookup value={focus.query} set={(q) => setFocus({ id: "", query: q })} />
      {!query && (
        <div className="nz-starts">
          {starts.map((s) => (
            <button
              type="button"
              key={s.id}
              onClick={() => {
                if (data)
                  open({
                    id: "needz:start:" + s.id,
                    title: s.title,
                    accent: "var(--w-needz)",
                    content: <Category start={s} records={records} nav={nav} show={openResource} />,
                  });
              }}
              disabled={!data}
            >
              <span className="nz-route-icon">
                <Icon type={s.id} />
              </span>
              <span>
                <strong>{s.title}</strong>
                <small>{s.hint}</small>
              </span>
            </button>
          ))}
        </div>
      )}
      <Talk urgent={urgent} />
      {failed ? (
        <p role="alert">
          Directory unavailable.{" "}
          <button type="button" className="nz-back" onClick={() => retry((n) => n + 1)}>
            Retry
          </button>
        </p>
      ) : !data ? (
        <p role="status">Loading services…</p>
      ) : query ? (
        <ResourceRows rows={matchResources(records, query)} show={openResource} />
      ) : null}
    </section>
  );
}
