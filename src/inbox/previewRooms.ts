import { hasDemoMember } from "../you/account";
// The published demo stores mock conversations on this device. No preview message is delivered to a member.
export type RoomKind =
  | "introduction"
  | "buddy"
  | "place"
  | "club"
  | "destination"
  | "beach"
  | "event"
  | "staff"
  | "ride"
  | "afterz"
  | "dark"
  | "party"
  | "match"
  | "dm"
  | "mizzed"
  | "system"
  | "housing";
export type RoomRow = {
  kind: RoomKind;
  refId: string;
  title: string;
  unread?: number;
  writable?: boolean;
  closes?: number;
  joinedAt?: number;
  expires?: number;
  mode?: string;
  exposed?: boolean;
  canPin?: boolean;
};
export type RoomMessage = {
  id: number;
  name: string;
  mine: boolean;
  body: string;
  sentAt: string;
  quote?: string;
  quoteId?: number;
  reaction?: number;
  reacted?: boolean;
  edited?: boolean;
  authorKey?: string;
};
type PreviewRoom = RoomRow & { joined: boolean; messages: RoomMessage[] };
type Forum = {
  id: string;
  name: string;
  owner: boolean;
  joined: boolean;
  members: number;
  created: number;
  restricted?: boolean;
  pending?: boolean;
  autoDelete?: number;
  slow?: number;
  hold?: number;
};
type Data = {
  rooms: PreviewRoom[];
  forums: Forum[];
  pairs: Record<string, boolean>;
  mode: "Anonymous" | "Profile";
  modeUntil: number;
};
const key = "zaylist-2:preview:conversations:v1";
const seeds = ["Bator Bros", "Dungeon Masters", "Locker Room Talk"];
function initial(): Data {
  return {
    rooms: [],
    forums: seeds.map((name, i) => ({
      id: "forum-" + i,
      name,
      owner: false,
      joined: false,
      members: 0,
      created: 0,
      restricted: i === 1,
    })),
    pairs: {},
    mode: "Anonymous",
    modeUntil: 0,
  };
}
function read(): Data {
  try {
    return JSON.parse(localStorage.getItem(key) || "null") || initial();
  } catch {
    return initial();
  }
}
function save(data: Data) {
  localStorage.setItem(key, JSON.stringify(data));
  window.dispatchEvent(new Event("room-changed"));
}
export const roomLabels: Record<RoomKind, string> = {
  introduction:"Our Haüz",
  buddy: "Outzide buddies",
  place: "Placez",
  club: "Scenez",
  destination: "Outzide",
  beach: "River Brats",
  event: "Event chat",
  staff: "Event staff",
  ride: "Ridez",
  afterz: "Afterz",
  dark: "ZayDark",
  party: "Private party",
  match: "ZayDark match",
  dm: "Direct message",
  mizzed: "Mizzed",
  system: "System",
  housing: "Our Haüz",
};
export function demoReported(kind:string,id:string|number){return !!localStorage.getItem("zaylist-2:demo-report:"+kind+":"+id);}
export function demoDarkBlocked(kind: string, id: string | number) {
  try {
    const saved = JSON.parse(localStorage.getItem("zaylist-2:demo-report:" + kind + ":" + id) || "null");
    return saved?.scope === "dark" || saved?.scope === "platform";
  } catch {
    return false;
  }
}
function visible(r: PreviewRoom) {
  return (
    hasDemoMember() &&
    r.joined &&
    (r.kind !== "match" || !demoDarkBlocked("profile", r.refId)) &&
    (r.kind !== "party" || !demoDarkBlocked("party", r.refId)) &&
    (!r.expires || r.expires > Date.now()) &&
    (!r.closes || r.closes + 7 * 86400000 > Date.now())
  );
}
function lookup(d: Data, kind: RoomKind, id: string | number) {
  return d.rooms.find((r) => r.kind === kind && r.refId === String(id));
}
export function setPreviewRoom(
  kind: RoomKind,
  refId: string | number,
  title: string,
  joined: boolean,
  options: { closes?: number; expires?: number; writable?: boolean } = {},
) {
  if (!hasDemoMember()) return;
  const d = read(),
    old = lookup(d, kind, refId);
  if (old) {
    if (
      old.joined === joined &&
      old.title === title &&
      Object.entries(options).every(([k, v]) => old[k as keyof PreviewRoom] === v)
    )
      return;
    if (!old.joined && joined) old.joinedAt = Date.now();
    Object.assign(old, { joined, title, ...options });
  } else {
    if (!joined) return;
    d.rooms.push({
      kind,
      refId: String(refId),
      title,
      joined,
      messages: [],
      joinedAt: Date.now(),
      ...options,
    });
  }
  save(d);
}
export function previewRows() {
  return read()
    .rooms.filter(visible)
    .map(({ joined, messages, ...r }) => r);
}
export function previewPage(kind: RoomKind, id: string | number) {
  const d = read(),
    r = lookup(d, kind, id);
  if (!r || !visible(r)) throw Error("This conversation is unavailable.");

  const mod = kind === "dark" ? modData(id) : null;
  const messages = r.messages.filter(
    (m) => (!["dark","party","match"].includes(kind)||!demoReported(kind,id+":"+m.id)) && (!mod?.autoDelete || Date.now() - Date.parse(m.sentAt) < mod.autoDelete * 3600000),
  );
  const writable = r.writable !== false && (!r.closes || r.closes > Date.now());
  return {
    messages,
    writable,
    readOnlyReason: undefined as string | undefined,
    room: kind === "match" ? { ...r, exposed: !!d.pairs[String(id)], mode: nightMode() } : r,
    moderate: !!mod?.chair,
    governance: kind === "dark" ? previewGovernance(id) : undefined,
    settings: mod || undefined,
    pinned: mod?.pinned,
  };
}
export function changePreviewMessage(
  kind: RoomKind,
  id: string | number,
  action: "send" | "edit" | "delete" | "react",
  body: string,
  msgId?: number,
  quote?: string,
) {
  const page = previewPage(kind, id);
  if (!page.writable) throw Error("This conversation is closed.");
  const d = read(),
    r = lookup(d, kind, id)!,
    m = r.messages.find((x) => x.id === msgId);
  if (action === "send") {
    const forum = kind === "dark" ? modData(id) : null;
    const last = r.messages.filter((m) => m.mine).at(-1);
    if (forum?.slow && last && Date.now() - Date.parse(last.sentAt) < forum.slow * 1000)
      throw Error("Slow mode is on. Try again shortly.");
    if (forum?.hold && !forum.chair && Date.now() - (r.joinedAt || 0) < forum.hold * 60000)
      throw Error("New members can read during the posting hold.");
    if (kind === "match" && nightMode() === "Profile") {
      d.pairs[String(id)] = true;
      r.title = String(id);
    }
    r.messages.push({
      id: Math.max(0, ...r.messages.map((m) => m.id)) + 1,
      body: body.trim(),
      name: kind === "dark" && nightMode() === "Anonymous" ? "Anonymous" : "You",
      mine: true,
      sentAt: new Date().toISOString(),
      quote,
    });
  } else if (m && action === "react") {
    m.reacted = !m.reacted;
    m.reaction = (m.reaction || 0) + (m.reacted ? 1 : -1);
  } else if (m && action === "edit" && m.mine) {
    m.body = body.trim();
    m.edited = true;
  } else if (m && action === "delete" && (m.mine || page.moderate))
    r.messages = r.messages.filter((row) => row.id !== m.id);
  else throw Error("Message unavailable.");
  save(d);
}
export function previewForums() {
  return hasDemoMember() ? read().forums : [];
}
export function previewForumAction(
  action: "create" | "join" | "leave" | "settings" | "close",
  id: string,
  name = "",
  settings: { restricted?: boolean; autoDelete?: number; slow?: number; hold?: number } = {},
) {
  if (!hasDemoMember()) throw Error("Enter the demo profile to participate.");
  const d = read();
  let f = d.forums.find((x) => x.id === id);
  if (action === "create") {
    const created = d.forums.filter((f) => f.owner && f.created > Date.now() - 365 * 86400000);
    if (created.length >= 3 || created.some((f) => f.created > Date.now() - 30 * 86400000))
      throw Error("You can create one forum per month and three per year.");
    if (!name.trim() || name.length > 64) throw Error("Choose a name of up to 64 characters.");
    f = {
      id: crypto.randomUUID(),
      name: name.trim(),
      owner: true,
      joined: true,
      members: 1,
      created: Date.now(),
      ...settings,
    };
    d.forums.push(f);
  } else if (!f) throw Error("Forum unavailable.");
  else if (action === "join") {
    if (f.restricted && !f.owner) {
      if (!name.trim()) throw Error("Write a one-line join request.");
      f.pending = true;
    } else if (!f.joined) {
      f.joined = true;
      f.members++;
    }
  } else if (action === "settings" && f.owner) Object.assign(f, settings);
  else if (action === "close" && f.owner) {
    f.joined = false;
    f.owner = false;
    if (f.members <= 15) d.forums = d.forums.filter((x) => x !== f);
  } else if (action === "leave") {
    if (f.joined) {
      f.members--;
      f.joined = false;
    }
    f.pending = false;
  }
  save(d);
  setPreviewRoom("dark", f.id, f.name, f.joined);
  return f.id;
}
export function nightMode() {
  const d = read();
  return d.modeUntil > Date.now() ? d.mode : "Anonymous";
}
export function setPreviewNightMode(mode: Data["mode"], until = Date.now() + 12 * 3600000) {
  const d = read();
  d.mode = mode;
  d.modeUntil = until;
  for (const r of d.rooms)
    if (r.kind === "match") r.title = d.pairs[r.refId] || mode === "Profile" ? r.refId : "Anonymous match";
  save(d);
}
export function previewMatch(peer: string, mode: "Anonymous" | "Profile", confirmed = false) {
  if (!hasDemoMember()) throw Error("Enter the demo profile to participate.");
  const d = read();
  if (mode === "Anonymous" && d.pairs[peer] && !confirmed) return { warning: true };
  const isProfile = mode === "Profile" || d.pairs[peer];
  save(d);
  setPreviewRoom("match", peer, isProfile ? peer : "Anonymous match", true);
  return { warning: false };
}
export function previewDirect(handle: string, body: string) {
  if (!hasDemoMember()) throw Error("Enter the demo profile to send messages.");
  const peer = handle.trim().replace(/^@/, "").toLowerCase();
  if (!/^[a-z0-9_]{3,32}$/.test(peer))
    throw Error("Enter a member handle of 3–32 letters, numbers or underscores.");
  if (!body.trim()) throw Error("Write a message.");
  setPreviewRoom("dm", peer, "@" + peer, true);
  changePreviewMessage("dm", peer, "send", body);
  return peer;
}
export function removePreviewCopy(kind: RoomKind, id: string) {
  const d = read(),
    r = lookup(d, kind, id);
  if (r) {
    r.joined = false;
    r.messages = [];
    save(d);
  }
}
export function previewSystemMessage(id: number, body: string) {
  const d = read(),
    r = lookup(d, "system", id);
  if (!r) return;
  r.messages.push({
    id: r.messages.length + 1,
    name: "Zaylist demo",
    mine: false,
    body,
    sentAt: new Date().toISOString(),
  });
  save(d);
}
export type Governance = {
  seats: { seat: number; occupied: boolean; mine: boolean; voted: boolean }[];
  cooldown: number;
};
type LocalGovernance = {
  chair: number | null;
  active: number;
  cooldown: number;
  slow: number;
  hold: number;
  autoDelete: number;
  pinned?: string;
};
function modKey(id: string | number) {
  return key + ":mod:" + id;
}
function modData(id: string | number): LocalGovernance {
  let m: LocalGovernance;
  try {
    m = JSON.parse(localStorage.getItem(modKey(id)) || "null");
  } catch {
    m = null!;
  }
  m ||= { chair: null, active: 0, cooldown: 0, slow: 0, hold: 0, autoDelete: 0 };
  if (m.chair !== null && m.active + 30 * 86400000 <= Date.now()) {
    m.cooldown = m.active + 60 * 86400000;
    m.chair = null;
    localStorage.setItem(modKey(id), JSON.stringify(m));
  }
  return m;
}
export function previewGovernance(id: string | number): Governance {
  const m = modData(id);
  return {
    seats: Array.from({ length: String(id) === "city" ? 4 : 2 }, (_, i) => ({
      seat: i + 1,
      occupied: m.chair === i + 1,
      mine: m.chair === i + 1,
      voted: false,
    })),
    cooldown: m.cooldown,
  };
}
export function previewGovern(
  id: string | number,
  action: string,
  seat?: number,
  settings?: { slow: number; hold: number; autoDelete: number },
) {
  const d = read(),
    r = lookup(d, "dark", id);
  if (!r || !visible(r)) throw Error("Conversation unavailable.");
  const m = modData(id);
  if (
    action === "claim" &&
    m.chair === null &&
    m.cooldown <= Date.now() &&
    Number(seat) >= 1 &&
    Number(seat) <= (id === "city" ? 4 : 2)
  )
    m.chair = Number(seat);
  else if (action === "resign" && m.chair === seat) {
    m.chair = null;
    m.cooldown = Date.now() + 30 * 86400000;
  } else if (action === "settings" && m.chair !== null && settings) {
    Object.assign(m, settings);
  } else throw Error("This chair action is unavailable.");
  m.active = Date.now();
  localStorage.setItem(modKey(id), JSON.stringify(m));
  save(d);
}
export function previewPin(kind: RoomKind, id: string | number, m: RoomMessage) {
  if (kind !== "dark" || modData(id).chair === null) throw Error("Moderator access is required.");
  const meta = modData(id);
  meta.pinned = m.body;
  localStorage.setItem(modKey(id), JSON.stringify(meta));
}
export const destinationRoomKind = (id: string): RoomKind =>
  ["rooster-rock", "sauvie-island", "collins-beach"].includes(id) ? "beach" : "destination";
