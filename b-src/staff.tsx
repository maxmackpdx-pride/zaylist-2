import { useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";

type Access = {
  kind: "permissions";
  researcher: boolean;
  scopes: string[];
  enabled: string[];
  save: (scopes: string[]) => void;
};

function Permissions({ researcher, scopes, enabled, save }: Access) {
  const [selected, setSelected] = useState(enabled);
  return (
    <>
      <p>{researcher ? "Allow the researcher to review this event." : "Choose which cases this keyholder can review and decide."}</p>
      <form onSubmit={event => {
        event.preventDefault();
        save(scopes.filter(scope => selected.includes(scope)));
      }}>
        <div className="staff-switches">
          {scopes.map((scope, index) => (
            <label key={scope}>
              {scope}
              <input
                name={"scope" + index}
                type="checkbox"
                role="switch"
                checked={selected.includes(scope)}
                onChange={event => {
                  const checked = event.target.checked;
                  setSelected(previous => checked
                    ? [...previous, scope]
                    : previous.filter(item => item !== scope));
                }}
              />
            </label>
          ))}
        </div>
        <button type="submit">Save permissions</button>
      </form>
    </>
  );
}

type Person = { id: string; name: string; role: string };
type DirectoryModel = {
  kind: "directory";
  tab: "Team" | "Promoters" | "Members";
  people: Person[];
  query: string;
  remember: (query: string) => void;
  add?: () => void;
  open?: (id: string) => void;
};

function Row({ label, hint, action }: { label: string; hint?: string; action: () => void }) {
  return (
    <button type="button" className="staff-row" onClick={action}>
      <strong>{label}</strong>
      {hint && <small>{hint}</small>}
    </button>
  );
}

function Directory({ tab, people, query, remember, add, open }: DirectoryModel) {
  const [search, setSearch] = useState(query);
  const term = search.trim().toLowerCase();
  const matches = people.filter(person =>
    [person.id, person.name, person.role].join(" ").toLowerCase().includes(term)
  );
  return (
    <>
      <div className="staff-search">
        <input
          aria-label={"Search " + tab}
          placeholder={"Search " + tab.toLowerCase()}
          type="search"
          name="q"
          value={search}
          onChange={event => {
            setSearch(event.target.value);
            remember(event.target.value);
          }}
        />
      </div>
      {add && <Row label={tab === "Team" ? "Add team member" : "Add promoter"} hint="Choose a member" action={add} />}
      {matches.map(({ id, name, role }) => {
        if (!open) return <p key={id}>{name} · {role}</p>;
        const description = id === "keyholder" ? "Review permissions"
          : id === "qsearch" ? "Event access"
          : role === "user" ? "Member"
          : role === "fullaccess" ? "Full access"
          : role[0].toUpperCase() + role.slice(1);
        return <Row key={id} label={name}
          hint={name.toLowerCase() === description.toLowerCase() ? undefined : description}
          action={() => open(id)} />;
      })}
      {!matches.length && <p role="status">No matching members.</p>}
    </>
  );
}

type MemberModel = {
  kind: "member";
  person: Person;
  roles: string[];
  next?: string;
  choose: (role: string) => void;
  confirm: () => void;
  back: () => void;
};

function MemberAccess({ person, roles, next, choose, confirm, back }: MemberModel) {
  return (
    <section className="mo-section">
      <h3>{person.name}</h3>
      <p>{person.id} · {person.role}</p>
      {!roles.length ? <p>This profile has dedicated permissions.</p> :
        next ? <>
          <p>Change site role to {next}? Event assignments stay separate.</p>
          <Row label="Confirm role change" action={confirm} />
        </> : roles.map(role => (
          <Row key={role}
            label={role === "user" ? "Remove site access" : role === "admin" ? "Make admin" : "Add promoter"}
            action={() => choose(role)} />
        ))}
      <Row label="Back to list" action={back} />
    </section>
  );
}

type Audience = { scope: string; count: number };
type BroadcastModel = {
  kind: "broadcast";
  groups: Audience[];
  scope: string;
  message: string;
  reviewing: boolean;
  preview: (scope: string, message: string) => void;
  edit: () => void;
  send: () => void;
  history: string[];
};

function countLabel(count: number) {
  return count + " demo recipient" + (count === 1 ? "" : "s");
}

function Broadcast(props: BroadcastModel) {
  const [scope, setScope] = useState(props.scope);
  const [message, setMessage] = useState(props.message);
  const audience = props.groups.find(group => group.scope === scope) ?? props.groups[0];
  const form = (
    <form onSubmit={event => {
      event.preventDefault();
      props.preview(audience.scope, message.trim());
    }}>
      {props.groups.length > 1 ? (
        <label className="staff-select">
          Audience
          <select name="audience" value={scope} onChange={event => setScope(event.target.value)}>
            {props.groups.map(group => (
              <option key={group.scope} value={group.scope}>{group.scope} · {countLabel(group.count)}</option>
            ))}
          </select>
        </label>
      ) : <p>{countLabel(audience.count)}</p>}
      <label>
        Message
        <textarea name="message" rows={3} maxLength={600} required value={message}
          onChange={event => setMessage(event.target.value)} />
      </label>
      <button type="submit">Preview</button>
    </form>
  );
  return (
    <>
      {props.reviewing ? (
        <section className="mo-section">
          <h3>{audience.scope} · {countLabel(audience.count)}</h3>
          <blockquote className="staff-message">{message}</blockquote>
          <p>Inbox delivery only. Wait one minute between sends.</p>
          <div className="staff-actions">
            <button type="button" onClick={props.edit}>Edit</button>
            <button type="button" onClick={props.send}>Send demo broadcast</button>
          </div>
        </section>
      ) : props.groups.length > 1 ? form :
        <section className="mo-section"><h3>{audience.scope} broadcast</h3>{form}</section>}
      {!!props.history.length && (
        <details className="staff-history">
          <summary>Recent broadcasts</summary>
          {props.history.map((entry, index) => <p key={index}>{entry}</p>)}
        </details>
      )}
    </>
  );
}

type StaffModel = Access | DirectoryModel | MemberModel | BroadcastModel;
function Staff(props: StaffModel) {
  switch (props.kind) {
    case "permissions": return <Permissions {...props} />;
    case "directory": return <Directory {...props} />;
    case "member": return <MemberAccess {...props} />;
    case "broadcast": return <Broadcast {...props} />;
  }
}

function mount(host: HTMLElement, model: StaffModel) {
  const root = createRoot(host);
  // The drawer restores keyboard focus immediately after a route change.
  flushSync(() => root.render(<Staff {...model} />));
  return () => root.unmount();
}

export function installStaff() {
  Object.assign(window, { ZLStaff: { mount } });
}
