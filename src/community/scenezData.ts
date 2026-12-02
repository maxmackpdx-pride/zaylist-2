import { request, staticPreview } from "./client";
import { getAccount } from "../you/account";
import { setPreviewRoom } from "../inbox/previewRooms";

export type ClubPost = { id: number; club: number; body: string; author: string; at: string; mine: boolean };
type Follow = { club: number; notify: boolean };
export type ClubRoster = {
  member: boolean;
  manage: boolean;
  roster: { name: string; title: string; memberId?: number }[];
};
type Demo = { follows: Follow[]; members: number[]; news: ClubPost[] };
const key = "zaylist-2:clubs:v1";
const read = (): Demo => JSON.parse(localStorage.getItem(key) || '{"follows":[],"members":[],"news":[]}');
function save(state: Demo) {
  localStorage.setItem(key, JSON.stringify(state));
}
function changed() {
  window.dispatchEvent(new Event("clubs-changed"));
}
export async function following(): Promise<{ follows: Follow[]; news: ClubPost[] }> {
  if (!staticPreview) return request("/api/scenez/following");
  if (!(await getAccount())) return { follows: [], news: [] };
  const d = read();
  return { follows: d.follows, news: d.news.filter((n) => d.follows.some((f) => f.club === n.club)) };
}
export async function clubNews(id: number): Promise<ClubPost[]> {
  if (!staticPreview) return request("/api/scenez/" + id + "/news");
  const signedIn = !!(await getAccount());
  return read()
    .news.filter((n) => n.club === id)
    .map((n) => ({ ...n, mine: signedIn && n.mine, author: signedIn ? n.author : "Demo member" }));
}
export async function roster(id: number): Promise<ClubRoster> {
  if (!staticPreview) return request("/api/community/clubs/" + id);
  const member = read().members.includes(id);
  return { member, manage: false, roster: member ? [{ name: "You", title: "Member" }] : [] };
}
export async function followClub(id: number, follow: boolean, notify = false) {
  if (staticPreview) {
    if (!(await getAccount())) throw new Error("Sign in to follow a club.");
    const d = read();
    d.follows = d.follows.filter((f) => f.club !== id);
    if (follow) d.follows.push({ club: id, notify });
    save(d);
  } else await request("/api/scenez/" + id + "/follow", "PUT", { follow, notify });
  changed();
}
export async function joinClub(id: number, name: string, joined: boolean, notify: boolean) {
  if (staticPreview) {
    if (!(await getAccount())) throw new Error("Sign in to join a club.");
    const d = read();
    d.members = d.members.filter((i) => i !== id);
    if (joined) {
      d.members.push(id);
      d.follows = d.follows.filter((f) => f.club !== id);
      d.follows.push({ club: id, notify });
    }
    save(d);
    setPreviewRoom("club", id, name, joined);
  } else await request("/api/community/clubs/" + id + "/membership", "PUT", { joined, notify });
  changed();
}
export async function writePost(club: number, body: string, requestId: string, post?: ClubPost) {
  if (staticPreview) {
    if (!(await getAccount())) throw new Error("Sign in to post.");
    const d = read();
    if (!d.members.includes(club)) throw new Error("Join this club to post.");
    if (post) d.news = d.news.map((row) => (row.id === post.id && row.mine ? { ...row, body } : row));
    else
      d.news.unshift({ club, id: Date.now(), body, author: "You", at: new Date().toISOString(), mine: true });
    save(d);
  } else
    await request("/api/scenez/" + club + "/news" + (post ? "/" + post.id : ""), post ? "PUT" : "POST", {
      body,
      requestId,
    });
  changed();
}
