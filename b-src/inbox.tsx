import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";

// Only the visible projection crosses this boundary. Eligibility, masking,
// read receipts and actions all belong to the G05 member flow.
type Preview = {
  id: string;
  world: string;
  color: string;
  label: string;
  text: string;
  unread: number;
};
type NativeRow = { node: HTMLElement; search: string };

function Conversation({ row }: { row: Preview }) {
  const { id, world, color, label, text, unread } = row;
  return (
    <button className="wi-row" type="button" data-mcmd="thread" data-key={id}
      style={{ "--wi": color } as CSSProperties}>
      <span className="wi-mark" aria-hidden="true">{world[0]}</span>
      <span className="wi-copy">
        <small>{world}</small>
        <strong>{label}</strong>
        <span>{text}</span>
      </span>
      {unread ? <b aria-label={unread + " unread"}>{unread}</b> : <i aria-hidden="true">›</i>}
    </button>
  );
}

function Conversations({ rows, native, recent, filterNative }: {
  rows: Preview[];
  native: NativeRow[];
  recent: boolean;
  filterNative: (term: string) => void;
}) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const matches = rows.filter(row =>
    [row.world, row.label, row.text].some(field => field.toLowerCase().includes(term))
  );
  // Activity rows have their own actions in the existing drawer.
  useLayoutEffect(() => {
    filterNative(term);
    return () => filterNative("");
  }, [term, filterNative]);
  return (
    <>
      {!recent && <input type="search" className="wi-find" aria-label="Search conversations"
        placeholder="Search conversations" value={query} onChange={e => setQuery(e.target.value)} />}
      {!matches.length && !native.some(row => row.search.includes(term)) &&
        <p role="status">No conversations found.</p>}
      {matches.map(row => <Conversation key={row.id} row={row} />)}
    </>
  );
}

function Attachment({ input, clear }: { input: HTMLInputElement; clear: () => void }) {
  const [name, setName] = useState("");
  useLayoutEffect(() => {
    const update = () => setName(input.files?.[0]?.name || "");
    input.addEventListener("change", update);
    return () => input.removeEventListener("change", update);
  }, [input]);
  return name ? (
    <button type="button" className="wi-attached" onClick={() => {
      clear();
      setName("");
      input.focus();
    }}>Remove photo · {name}</button>
  ) : null;
}

function IdentityWarning({ close }: { close: (go: boolean) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => { dialog.current?.showModal(); }, []);
  return (
    <dialog ref={dialog} className="wi-warning" aria-label="Shared profiles"
      onClose={e => close(e.currentTarget.returnValue === "go")}>
      <h2>They know your profile</h2>
      <p>You’ve chatted as profiles before. This opens that conversation with your identity visible.</p>
      <form method="dialog">
        <button value="cancel" autoFocus>Cancel</button>
        <button value="go">Continue in chat</button>
      </form>
    </dialog>
  );
}

function mount(host: HTMLElement, view: ReactNode) {
  const root = createRoot(host);
  flushSync(() => root.render(view));
  return () => root.unmount();
}

function warning(accept: () => void) {
  const host = document.createElement("div");
  document.body.append(host);
  const remove = mount(host, <IdentityWarning close={go => {
    remove();
    host.remove();
    if (go) accept();
  }} />);
}

// G05 renders a string into a fresh workspace and delegates button clicks.
// Consume its inert row slots as a single list in place, preserving delegation.
function conversations(target: HTMLElement, recent = false) {
  const slots = Array.from(target.querySelectorAll<HTMLElement>("[data-wi-row]"));
  const native: NativeRow[] = Array.from(target.querySelectorAll<HTMLElement>('[data-mcmd="native"]'), button => {
    const node = button.closest<HTMLElement>(".me-row") || button;
    return { node, search: (node.textContent || "").toLowerCase() };
  });
  const first = slots[0] || native[0]?.node;
  if (!first) return;
  const rows: Preview[] = slots.map(slot => JSON.parse(slot.dataset.wiRow!));
  const host = document.createElement("div");
  host.className = "wi-conversations";
  first.before(host);
  slots.forEach(slot => slot.remove());
  function filterNative(term: string) {
    for (const {node, search} of native) node.hidden = !search.includes(term);
  }
  return mount(host, <Conversations rows={rows} native={native} recent={recent} filterNative={filterNative} />);
}

function attachment(input: HTMLInputElement) {
  const host = document.createElement("div");
  host.className = "wi-attachment";
  input.form?.before(host);
  return mount(host, <Attachment input={input} clear={() => { input.value = ""; }} />);
}

function launcher(button: HTMLButtonElement, open: () => void) {
  button.onclick = open;
  mount(button, <><span className="t">All conversations</span><span className="tag">Search &amp; filter</span></>);
}

export function installInbox() {
  Object.assign(window, { ZLInbox: { conversations, warning, attachment, launcher } });
}
