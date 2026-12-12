import { useRef, useState, type CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import { createPortal, flushSync } from "react-dom";

type Params = Record<string, string>;
type Action = [label: string, id: string, params?: Params, roles?: string];
type FlowApi = {
  role(): string;
  user(): string;
  allowed(id: string): boolean;
  assignmentRoles(): string[];
  open(id: string, params?: Params): void;
  inlineOk(id: string): boolean;
  inlineFormParams(id: string, params: Params): boolean;
  openInline(id: string, params: Params, host: HTMLElement, close: () => void): void;
  closeInline(host: HTMLElement): void;
};
type Tile = { title: string; caption: string; color: string; actions: Action[]; roles?: string };
type Group = { title: string; icon: string; actions: Action[] };

const workspaces: Tile[] = [];
function workspace(title: string, caption: string, color: string, actions: Action[], roles?: string) {
  workspaces.push({ title, caption, color, actions, roles });
}
const groups: Group[] = [];
function staffGroup(title: string, icon: string, actions: Action[]) {
  groups.push({ title, icon, actions });
}

workspace("Event team","Assignments, crews and guest lists","var(--tok-houz)",[
  ["Manage event","G11",{assigned:"manage"}],
  ["Team & talent","G11",{assigned:"team",tab:"Team"}],
  ["List an event","G10"],
  ["Guest lists","G12",{assigned:"door",view:"lists"}],
  ["Send update","G11",{assigned:"team",tab:"Updates"}],
  ["Event Mode","G12",{assigned:"door",view:"door"}],
]);
workspace("Venue desk","Eagle Portland · Door and bar redemptions","#ff64b7",[
  ["Venue team","G13",{id:"5"},"placezowner venueowner"],
  ["Venue details","G14",{id:"5"},"placezowner venueowner"],
],"placezowner venueowner");
workspace("Workspace","Your assignments and listings","#a5fb52",[
  ["Scene team","G15",{},"scenezadmin"],
  ["Research workspace","G35"],
  ["Talent assignments","G20",{view:"assignments"},"talent"],
  ["Managed listings","G21",{view:"manage"},"propmanager"],
]);
staffGroup("People","M15 20v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 4a3.5 3.5 0 0 1 0 6.5M17 14q5 0 5 6",[
  ["Team & permissions","G34",{tab:"Team"},"owner"],
  ["Promoters","G34",{tab:"Promoters"},"owner admin fullaccess"],
  ["Members","G34",{tab:"Members"},"owner"],
]);
staffGroup("Review","M8 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M8 3h8v4H8zM8 14l3 3 5-6",[
  ["Review queue","G32"],
  ["Event submissions & claims","G10",{mode:"queue"},"owner admin fullaccess"],
  ["Owner inbox","G33",{tab:"Owner inbox"}],
]);
staffGroup("Publishing","M3 10v5h4l13 5V4L7 10H3zM7 15l2 6h3l-1-4M7 10v5",[
  ["Broadcast","G33",{tab:"Broadcast"}],
  ["Eventz","G34",{tab:"Eventz"},"owner admin fullaccess"],
  ["Gigz","G34",{tab:"Gigz"},"owner admin fullaccess"],
  ["Place & scene links","G33",{tab:"Place/Scene links"}],
  ["Sponsors","G34",{tab:"Sponsors"},"owner"],
]);
staffGroup("Insights","M4 4v16h16M8 16v-5m5 5V5m5 11V8",[
  ["Activity","G34",{tab:"Activity"},"owner fullaccess"],
  ["Audit log","G33",{tab:"Review queue"}],
  ["Operations","G39"],
]);

type Navigation = {
  inbox(): void;
  hub(tab: "admin" | "work" | "night"): void;
};
const settings: Action[] = [
  ["Account and recovery", "G01"],
  ["Settings & notifications", "G31"],
  ["App and offline access", "G38"],
];
const hints: Record<string, string> = {
  "Team & permissions": "Team",
  "Review queue": "Cases",
  "Event submissions & claims": "Submissions",
  "Owner inbox": "Inbox",
};

function getAccess(api: FlowApi) {
  const role = api.role();
  const assignments = api.assignmentRoles();
  const has = (...kinds: string[]) => assignments.some(r => kinds.includes(r));
  const lead = has("Event owner", "Event admin", "Cohost");
  const door = has("Event owner", "Cohost", "Door staff", "Bar staff");
  const teamTitle = role === "promoter" ? "Promoter kit"
    : has("Door staff", "Bar staff") && !lead ? "Door & bar" : "Event team";
  const allowed = ([, id, , roles]: Action) => api.allowed(id) && (!roles || roles.split(" ").includes(role));
  const tiles = workspaces.map(tile => {
    let actions = tile.actions.filter(allowed);
    const team = tile.title === "Event team";
    if (team) {
      actions = actions.filter(([, id, params]) => {
        if (id === "G10") return role === "promoter";
        if (id === "G12") return door;
        return lead || (params?.assigned === "manage" && has("Editor"));
      });
      if (has("Bar staff") && !lead) {
        actions = actions.map(([name, id, params]) => [params?.view === "lists" ? "Drink list" : name, id, params]);
      }
    }
    return { ...tile, heading: team ? teamTitle : tile.title, actions };
  });
  const staff = groups.map(group => ({ ...group, actions: group.actions.filter(allowed) }));
  return {
    tiles, staff,
    canWork: tiles.some(tile => tile.actions.length > 0),
    canAdmin: api.allowed("G32"),
    identity: JSON.stringify([api.user(), role]),
  };
}

// The flow engine owns the contents of the inline host, including form state.
function Actions({ title, actions, api, rows = false }: {
  title: string; actions: Action[]; api: FlowApi; rows?: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  return <>
    <nav className="flow-entries" aria-label={title}>
      {actions.map(([label, id, params = {}, roles]) => {
        const inline = api.inlineOk(id) && !api.inlineFormParams(id, params);
        function select() {
          if (!inline || !host.current) return api.open(id, params);
          if (active === label && !host.current.hidden) return api.closeInline(host.current);
          setActive(label);
          api.openInline(id, params, host.current, () => setActive(null));
        }
        return <button type="button" key={label} data-flow-entry={id} data-flow-roles={roles}
          className={[(rows ? "dm-item" : ""), active === label ? "on" : ""].filter(Boolean).join(" ")}
          aria-expanded={inline ? active === label : undefined} onClick={select}>
          {rows ? <span className="dt">{label}</span> : label}
        </button>;
      })}
    </nav>
    <div className="flow-inline" hidden ref={host} />
  </>;
}

function StaffGroups({ staff, api, attachStats }: {
  staff: Group[]; api: FlowApi; attachStats: (node: HTMLDetailsElement | null) => void;
}) {
  const single = staff.filter(group => group.actions.length).length === 1;
  return <>{staff.map(({ title, actions, icon }) => {
    const labels = actions.map(([label]) => hints[label] || label);
    const insights = title === "Insights";
    if (insights) labels.unshift("Analytics");
    return <details key={title} name="staff-tools" data-staff-group={title}
      hidden={!actions.length} open={single && !!actions.length}>
      <summary>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d={icon} />
        </svg>
        <span>{title}<small>{labels.slice(0,3).join(" · ")}</small></span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </summary>
      <Actions title={title} actions={actions} api={api} />
      {insights && <details className="staff-analytics" ref={attachStats}><summary>Analytics</summary></details>}
    </details>;
  })}</>;
}

function AvatarMenu({ api, nav, canWork, canAdmin, about }: {
  api: FlowApi; nav: Navigation; canWork: boolean; canAdmin: boolean; about: () => void;
}) {
  return <>
    <button type="button" className="dm-item" id="youPasses" onClick={() => nav.hub("night")}>
      <span className="dt">Deck · Passes &amp; saves</span>
    </button>
    <button type="button" className="dm-item" id="youInbox" onClick={nav.inbox}><span className="dt">Inbox</span></button>
    <button type="button" className="dm-item" id="youWork" hidden={!canWork && !canAdmin}
      onClick={() => { if (canWork || canAdmin) nav.hub(canAdmin ? "admin" : "work"); }}>
      <span className="dt">{canAdmin ? "Hub admin" : "Work"}</span>
    </button>
    <button type="button" className="dm-item" id="youSchedule" onClick={() => api.open("G08", { view: "schedule" })}>
      <span className="dt">My Schedule</span>
    </button>
    <details name="you-menu" className="you-branch">
      <summary>Profile &amp; posts</summary>
      <button type="button" className="dm-item" data-flow-entry="G03" onClick={() => api.open("G03", {})}><span className="dt">View my profile</span></button>
      <button type="button" className="dm-item" data-dm-dismiss="inbox" onClick={() => api.open("G02", { view: "Saved" })}><span className="dt">Edit Profile</span></button>
      <button type="button" className="dm-item" data-dm-dismiss="inbox" onClick={() => api.open("G16", { view: "My posts" })}><span className="dt">My Posts</span></button>
    </details>
    <details name="you-menu" className="you-branch">
      <summary>Settings &amp; access</summary>
      <Actions title="Settings & access" actions={settings} api={api} rows />
    </details>
    <button type="button" className="dm-item" id="youAbout" onClick={about}><span className="dt">About</span></button>
  </>;
}

function mount(api: FlowApi, nav: Navigation) {
  const you = document.querySelector<HTMLElement>('[data-ib-pane="you"] .dm-items')!;
  const grid = document.querySelector<HTMLElement>('[data-hb-pane="work"] .hb-grid')!;
  const tools = document.getElementById("staffTools")!;
  const stats = document.getElementById("staffStats")!;
  // The shell owns the About transition and the analytics renderer owns this node.
  const originalAbout = document.getElementById("youAbout")!;
  const about = () => originalAbout.click();
  const attachStats = (node: HTMLDetailsElement | null) => { node?.append(stats); };
  const root = createRoot(you);
  let previous: string | undefined;
  return {
    refresh() {
      const { tiles, staff, canWork, canAdmin, identity } = getAccess(api);
      if (previous !== identity) {
        for (const parent of [grid, you]) {
          parent.querySelectorAll<HTMLElement>(".flow-inline:not([hidden])").forEach(api.closeInline);
        }
        previous = identity;
      }
      flushSync(() => root.render(<>
        <AvatarMenu key={identity} api={api} nav={nav} canWork={canWork} canAdmin={canAdmin} about={about} />
        {createPortal(tiles.map(tile =>
          <section key={tile.title} className="hb-work" data-workspace={tile.title} data-hub-roles={tile.roles}
            style={{ "--work": tile.color } as CSSProperties} hidden={!tile.actions.length}>
            <h3>{tile.heading}</h3>
            <p>{tile.caption}</p>
            <Actions title={tile.heading} actions={tile.actions} api={api} />
          </section>
        ), grid, "work:" + identity)}
        {createPortal(<StaffGroups staff={staff} api={api} attachStats={attachStats} />, tools, "staff:" + identity)}
      </>));
      return { canWork };
    },
  };
}

export function installAvatar() {
  Object.assign(window, { ZLAvatar: { mount } });
}
