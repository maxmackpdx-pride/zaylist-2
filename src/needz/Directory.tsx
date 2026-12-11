import { type CSSProperties, useCallback, useEffect, useId, useRef, useState } from "react";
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
// The catalog logo atlas includes the white mark published on https://sunshinedivision.org/appointments/.
import marks from "./provider-marks.json";
import providerAtlas from "./providers.webp";
import "./needz.css";
import Food from "./Food";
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
  unsure: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.5 8a2.5 2.5 0 0 1 5 .5c0 2-2.5 2-2.5 4M12 17h.01",
  search: "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM15 15l6 6",
  area: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Zm-5 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  talk: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
  chevron: "m9 5 7 7-7 7",
  down: "m6 9 6 6 6-6",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-5v5l3 2",
  email: "M3 5h18v14H3z m0 1 9 7 9-7",
  phone: "m7 3 3 4-2 3c1 3 3 5 6 6l3-2 4 3-1 4C12 23 1 12 3 4z",
};
export function Icon({ type }: { type: string }) {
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
        placeholder="Search name, service or phone"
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
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    if (urgent) setExpanded(true);
  }, [urgent]);
  const id = useId(),
    line = CRISIS_LINES[0];
  return (
    <section ref={panel} className={"nz-talk" + (expanded ? " is-open" : "")}>
      <button
        type="button"
        className="nz-talk-trigger"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => {
          setExpanded(!expanded);
          if (!expanded)
            requestAnimationFrame(() => panel.current?.scrollIntoView({ block: "nearest" }));
        }}
      >
        <Icon type="talk" />
        <span>I need someone to talk to</span>
        <span className="nz-disclosure">
          <Icon type="down" />
        </span>
      </button>
      {expanded && (
        <div id={id} className="nz-talk-body">
          <button className="nz-back" onClick={()=>setExpanded(false)}>Back to all needs</button><h3>Someone to talk to, now</h3>
          <p>{line.name} · Free and confidential</p>
          <div className="nz-actions">
            <a className="nz-contact nz-call" href={"tel:" + line.tel}>
              Call {line.number}
            </a>
            <a className="nz-contact" href={line.text?.href}>
              Text {line.number}
            </a>
          </div>
          <section className="nz-line"><strong>{CRISIS_LINES[1].name}</strong><p>{CRISIS_LINES[1].note}</p><div className="nz-actions"><Call value={CRISIS_LINES[1].tel}/><a className="nz-contact" href={CRISIS_LINES[1].text?.href}>{CRISIS_LINES[1].text?.label}</a><a href={CRISIS_LINES[1].source} target="_blank" rel="noreferrer">Chat & service info ↗</a></div></section>
          <details>
            <summary>More options</summary>
            {CRISIS_LINES.slice(2).map((l) => (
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
export function resourceAccent(r: Resource) {
  const category = r.categories[0];
  return ({health:"var(--cyan)",safety:"var(--red)",food:"var(--orange)",money:"var(--acid-green)",community:"var(--acid-yellow)",family:"var(--magenta)",youth:"var(--blue)",legal:"var(--blue)",arts:"var(--violet)","mental-health":"var(--cyan)","harm-reduction":"var(--orange)"} as Record<string,string>)[category] || "var(--red)";
}
function Safety(){return <details className="nz-safety"><summary>Are you safe?</summary><p>If there’s immediate danger, call 911. If you can’t call, text 911 where available. Include your location and what is happening.</p><div className="nz-actions"><a className="nz-contact" href="tel:911">Call 911</a><a className="nz-contact" href="sms:911">Text 911</a></div><p>Text-to-911 is available in Portland and Clark County. Availability varies elsewhere.</p><a href="https://www.portland.gov/911/when-text-9-1-1" target="_blank" rel="noreferrer">Text-to-911 guidance ↗</a></details>;}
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
          <article className="nz-provider" key={r.id} style={{"--nz": resourceAccent(r)} as CSSProperties}>
            <button
              className="nz-provider-open"
              type="button"
              aria-label={"Open " + r.name}
              onClick={() => show(r)}
            >
              <span className="nz-id">
                <Mark r={r} />
                <span className="nz-profile-arrow">
                  <Icon type="chevron" />
                </span>
              </span>
              <span className="nz-provider-copy">
                <strong>{r.name}</strong>
                <small>{r.sub || r.serviceTags?.slice(0, 2).join(" · ") || r.scope}</small>
                {r.hours && (
                  <span className="nz-row-hours">
                    <Icon type="clock" />
                    <span>{r.hours}</span>
                  </span>
                )}
              </span>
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
function ResourceDetails({ r, category }: { r: Resource; category?: Start }) {
  const info = r.howToStart || r.desc;
  return (
    <article className="nz-details" data-category={category?.id}>
      <header className="nz-provider-head">
        <span className="nz-logo-field">
          <Mark r={r} />
        </span>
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
            <Icon type="email" /> Email
          </a>
        )}
        {r.alt?.startsWith("tel:") &&
          (!r.phone || readableNumber(r.alt) !== readableNumber(r.phone)) && (
            <Call value={r.alt} label={r.altLabel} />
          )}
        {r.alt?.startsWith("mailto:") && !r.email && (
          <a className="nz-contact" href={r.alt}>
            <Icon type="email" /> Email
          </a>
        )}
      </div>
      {(r.hours || r.addr || (r.sub && r.scope)) && (
        <dl className="nz-facts">
          {r.hours && (
            <div>
              <dt>Hours</dt>
              <dd>{r.hours}</dd>
            </div>
          )}
          {r.addr && (
            <div>
              <dt>Location</dt>
              <dd>
                <a
                  href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(r.addr)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {r.addr} ↗
                </a>
              </dd>
            </div>
          )}
          {r.sub && r.scope && (
            <div>
              <dt>Coverage</dt>
              <dd>{r.scope}</dd>
            </div>
          )}
        </dl>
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
    <section className="nz-category" data-category={start.id}>
      <section className="nz-first-step">
        <h4>How to start</h4>
        <p>{start.guide}</p>
      </section>
      <Lookup value={query} set={search} scope={start.title} />
      <div className="nz-options" role="group" aria-label="Filter services">
        <button type="button" aria-pressed={!filter} onClick={() => select("")}>
          All
        </button>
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
          <button onClick={() => depart(() => nav.setDetent("closed"))}>
            Services on the Placez map ↗
          </button>
        </div>
      )}
      {start.id === "unsure" && candidates.some((r) => r.id === "211info") && (
        <button className="nz-more" onClick={() => show(candidates.find((r) => r.id === "211info")!)}>
          Start with 211info ↗
        </button>
      )}
      {isCrisisQuery(query) && <Talk urgent />}
      <div id="needz-start-results">
        <ResourceRows rows={rows} show={show} key={filter} />
      </div>
    </section>
  );
}
export default function NeedzDirectory({ nav, embedded = false }: { nav?: Nav; embedded?: boolean }) {
  const [chosen, setChosen] = useState<Start | null>(null);
  const [selected, setSelected] = useState<Resource | null>(null);
  const [browse, setBrowse] = useState(false);
  const section = useRef<HTMLElement>(null);
  const [focus, setFocus] = useState(() => landing),
    [area, setArea] = useState<Area>(() => (landing.id || landing.query ? "ALL" : "OR")),
    [data, setData] = useState<Awaited<ReturnType<typeof loadResources>> | null>(null),
    [failed, setFailed] = useState(false),
    [attempt, retry] = useState(0);
  const { open } = useDropIns();
  useEffect(()=>{if(chosen || selected){section.current?.focus({preventScroll:true});section.current?.scrollIntoView({block:"start"});}},[chosen,selected]);
  const openResource = useCallback(
    (r: Resource, category?: Start) => embedded ? setSelected(r) :
      open({
        id: "needz:" + r.id,
        remember: true,
        title: r.name,
        accent: resourceAccent(r),
        content: <ResourceDetails r={r} category={category} />,
      }),
    [open, embedded],
  );
  useEffect(() => {
    const receive = () => {
      setFocus(landing);
      setArea("ALL");
      landing = { query: "", id: "" };
    };
    if (landing.query || landing.id) receive();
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
    <section className="nz-directory" aria-label="Needz resource directory">
      <header className="nz-heading">
        <div className="nz-region">
          <Icon type="area" />
          <select
            value={area}
            aria-label="Service area"
            onChange={(e) => setArea(e.target.value as Area)}
          >
            <option value="OR">Oregon + Vancouver</option>
            <option value="WA">Washington</option>
            <option value="ALL">All areas</option>
          </select>
          <Icon type="down" />
        </div>
        {data && (
          <span>
            <b>{records.length}</b> organizations
          </span>
        )}
      </header>
      <h2 className="display">
        What do you <em>need?</em>
      </h2>
      <p className="nz-intro">Choose a starting point.</p>
      <Lookup value={focus.query} set={(q) => setFocus({ id: "", query: q })} />
      {!query && (
        <div className="nz-starts">
          {starts.map((s) => (
            <button
              type="button"
              key={s.id}
              style={{ "--nz": s.accent } as CSSProperties}
              aria-expanded={chosen?.id === s.id}
              aria-controls="needz-selection"
              onClick={() => {setSelected(null);setBrowse(false);setChosen(chosen?.id === s.id ? null : s);}}
              disabled={!data && s.id !== "food"}
            >
              <span className="nz-route-icon">
                <Icon type={s.id} />
              </span>
              <span>
                <strong>{s.title}</strong>
                <small>{s.hint}</small>
              </span>
              <span className="nz-start-chevron"><Icon type="chevron"/></span>
            </button>
          ))}
        </div>
      )}
      {!chosen && <Talk urgent={urgent} />}
      {!query && <button type="button" className="nz-browse" onClick={()=>{setChosen(null);setSelected(null);setBrowse(true);}}>Browse all resources</button>}
      {(chosen || selected || browse) && <section id="needz-selection" tabIndex={-1} ref={section} className="nz-selection" style={{"--nz": chosen?.accent || "var(--red)"} as CSSProperties}>
        <button type="button" className="nz-back" onClick={()=>{setChosen(null);setSelected(null);setBrowse(false);}}>Back to all needs</button>
        {selected ? <><button className="nz-back" onClick={()=>setSelected(null)}>Back to results</button><h3>{selected.name}</h3><ResourceDetails r={selected} category={chosen || undefined}/></> : chosen?.id === "food" ? <Food/> : chosen ? <><h3>{chosen.title}</h3><Category key={chosen.id + area} start={chosen} records={records} nav={nav} show={r=>openResource(r,chosen)}/></> : <ResourceRows rows={records} show={openResource}/>}
        <Safety/>
      </section>}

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
        <><ResourceRows rows={matchResources(records, query)} show={openResource} /><Safety/></>
      ) : null}
    </section>
  );
}
