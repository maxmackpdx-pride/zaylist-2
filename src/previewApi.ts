// PREVIEW data layer — used only when the app is built with VITE_PREVIEW=1
// (see scripts/build-preview.mjs). No server: reads are served from the
// static JSON baked by scripts/bake-preview.mjs into <base>/data/, and all
// sandbox writes persist in localStorage instead of server/sandbox.db.
// Shapes mirror server/index.js exactly, including its composition rules
// (rating sample flag, counters, toggle semantics).
import {checkinExpiresAt} from "./shared/pacificTime.js";
import {destinationRoomKind,setPreviewRoom} from "./inbox/previewRooms";
import {hasDemoMember,openAccount} from "./you/account";
import {previewCatalogue} from "./events/previewIntake";
import type {
  BusinessRow, DestinationCard, DestinationDetail, EventRow, MizzedPost, Waypoint,
} from "./api";

const BASE = import.meta.env.BASE_URL; // e.g. "/zaylist-2-preview/"
const LS_KEY = "zaylist-preview-store-v1";
const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

// ---- baked data (lazy, cached) ----
const cache = new Map<string, Promise<any>>();
function load<T>(name: string): Promise<T> {
  if (!cache.has(name)) {
    cache.set(name, fetch(`${BASE}data/${name}`).then((r) => {
      if (!r.ok) throw new Error(`data/${name} -> ${r.status}`);
      return r.json();
    }).then(fixAssets).catch(error=>{cache.delete(name);throw error;}));
  }
  return cache.get(name) as Promise<T>;
}

// Static destination photos are packaged with the demo. The optional full-size
// vector overlays and place motifs use the same pinned public artwork release.
const PROD = "https://www.zaylist.com";
const outdoorPath = PROD + "/outzide-map/assets/";
const outdoorArchive = "https://cdn.jsdelivr.net/gh/maxmackpdx-pride/pdx-pride-guide@810927c6348e512f64b2971441224b36389e3ac6/client/public/outzide-map/assets/";
function rewriteAsset(val: string): string {
  const dest = val.match(/^\/dest\/(.+)\.webp$/);
  if (dest) return `${PROD}/outzide-map/assets/photos/v3/${dest[1]}.webp`;
  if (val.startsWith("/event-posters/")) return PROD + val;
  return BASE.replace(/\/$/, "") + val;
}
const ASSET_KEYS = new Set(["photo", "photoFull", "logoSvg", "poster_image_url", "image_url"]);
function fixAssets(v: any): any {
  if (Array.isArray(v)) return v.map(fixAssets);
  if (v && typeof v === "object") {
    for (const k of Object.keys(v)) {
      const val = v[k];
      if (typeof val === "string" && val.startsWith(outdoorPath)) {
        const asset = val.slice(outdoorPath.length);
        const photo = /^photos\/v3\/([\w-]+?)(?:-640|-1280)?\.webp$/.exec(asset);
        v[k] = photo ? BASE + "outzide-art/catalog/" + photo[1] + "-640.webp" : outdoorArchive + asset;
      } else if (typeof val === "string" && ASSET_KEYS.has(k) && val.startsWith("/") && !val.startsWith("//")) {
        v[k] = rewriteAsset(val);
      } else {
        fixAssets(val);
      }
    }
  }
  return v;
}

// ---- localStorage store (the preview's sandbox.db) ----
interface LocalStore {
  hearts: { kind: string; ref_id: string }[] | null; // null = unseeded
  rsvps: number[] | null;
  checkins: Record<string, number>;        // destId -> preview check-in count
  buddyOverrides: Record<string, boolean>; // destId -> marked state (over baked)
  waypoints: Waypoint[];                   // preview-added waypoints
  ratings: Record<string, number[]>;       // destId -> preview star ratings
  mizzedPosts: MizzedPost[];               // preview posts, newest first
  mizzedReplyExtra: Record<string, number>;
  boardPosts: Record<string, any[]>;       // world -> preview rows, newest first
  seq: number;
}
const emptyStore = (): LocalStore => ({
  hearts: null, rsvps: null, checkins: {}, buddyOverrides: {}, waypoints: [],
  ratings: {}, mizzedPosts: [], mizzedReplyExtra: {}, boardPosts: {}, seq: 0,
});
let store: LocalStore = (() => {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return { ...emptyStore(), ...JSON.parse(raw) };
  } catch { /* fresh store */ }
  return emptyStore();
})();
function save() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(store)); } catch { /* private mode */ }
}
// Hearts/RSVPs seed once from the baked sandbox state, then localStorage
// is authoritative (toggles must be able to remove baked-in hearts too).
async function seeded() {
  if (store.hearts === null || store.rsvps === null) {
    const s = await load<{ hearts: { kind: string; ref_id: string }[]; rsvps: number[] }>("state.json");
    if (store.hearts === null) store.hearts = s.hearts;
    if (store.rsvps === null) store.rsvps = s.rsvps;
    save();
  }
  return store;
}
function requireDemoMember(action:string) {
  if(hasDemoMember())return;
  openAccount();throw Error("Sign in to "+action+".");
}
const now = () => new Date().toISOString();

// ---- destination detail composition (baked base + preview deltas) ----
async function composeDetail(id: string): Promise<DestinationDetail> {
  const details = await load<Record<string, DestinationDetail>>("destination-details.json");
  const base = details[id];
  if (!base) throw new Error(`/api/destination/${id} -> 404`);
  const s = await seeded();
  const member=hasDemoMember();
  const hearted = member && s.hearts!.some((h) => h.kind === "destination" && h.ref_id === id);
  const addedCheckins = Number((s.checkins[id]||0)>Date.now());
  const buddyMarked = s.buddyOverrides[id] ?? base.buddyMarked;
  const localStars = s.ratings[id] || [];
  const rCount = base.rating.count + localStars.length;
  const rSum = (base.rating.average || 0) * base.rating.count + localStars.reduce((a, b) => a + b, 0);
  return {
    ...base,
    hearted,
    checkedIn: member && addedCheckins > 0,
    buddyMarked: member && buddyMarked,
    counters: {
      checkins: member && addedCheckins ? base.counters.checkins + addedCheckins : 0,
      buddies: base.counters.buddies + (buddyMarked ? 1 : 0) - (base.buddyMarked ? 1 : 0),
      events: base.counters.events,
    },
    rating: {
      average: rCount ? Math.round((rSum / rCount) * 10) / 10 : null,
      count: rCount,
      // Server rule: sample while every rating is a seed rating.
      sample: rCount > 0 && base.rating.sample && localStars.length === 0,
    },
    waypoints: [...base.waypoints, ...s.waypoints.filter((w) => w.dest_id === id)],
  };
}

export const previewApi = {
  events: async (limit = 80) => previewCatalogue(await load<EventRow[]>("events.json")).slice(0,limit),
  event: async (id: number) => {
    if (id === -311) {
      const row = await load<EventRow>("yes-coach-reference.json");
      const poster = new URL(import.meta.env.BASE_URL + "board-posters/yes-coach-anniversary.webp", location.origin);
      return {...row, poster_image_url:poster.href};
    }
    const row = previewCatalogue(await load<EventRow[]>("events.json")).find((e) => e.id === id);
    if (!row) throw new Error(`/api/event/${id} -> 404`);
    return row;
  },
  businesses: async (type?: string) => {
    const rows = await load<BusinessRow[]>("businesses.json");
    return type ? rows.filter((b) => b.type === type) : rows;
  },
  gigs: () => load<any[]>("gigs.json"),
  housing: () => load<any[]>("housing.json"),
  sellz: () => load<any[]>("sellz.json"),
  destinations: () => load<{ featured: DestinationCard[]; directory: DestinationCard[] }>("destinations.json"),
  destination: (id: string) => composeDetail(id),
  search: async (qRaw: string) => {
    const q = qRaw.trim().toLowerCase();
    if (!q) return { events: [], businesses: [], destinations: [] };
    const [events, businesses, dests] = await Promise.all([
      load<EventRow[]>("events.json").then(previewCatalogue), load<BusinessRow[]>("businesses.json"),
      load<{ directory: DestinationCard[] }>("destinations.json"),
    ]);
    return {
      events: events
        .filter((e) => e.title.toLowerCase().includes(q) || (e.venue_name || "").toLowerCase().includes(q))
        .slice(0, 12)
        .map((e) => ({ id: e.id, title: e.title, venue_name: e.venue_name, date_start: e.date_start, poster_image_url: e.poster_image_url })),
      businesses: businesses
        .filter((b) => b.name.toLowerCase().includes(q))
        .slice(0, 12)
        .map((b) => ({ id: b.id, name: b.name, type: b.type, neighborhood: b.neighborhood, image_url: b.image_url, logoSvg: b.logoSvg })),
      destinations: dests.directory
        .filter((p) => p.name.toLowerCase().includes(q) || (p.region || "").toLowerCase().includes(q))
        .slice(0, 12),
    };
  },
  mizzed: async () => {
    const signedIn=hasDemoMember();
    const baked = await load<MizzedPost[]>("mizzed.json");
    const withReplies = (p: MizzedPost) => ({ ...p, replies: p.replies + (store.mizzedReplyExtra[String(p.id)] || 0) });
    return [...store.mizzedPosts.filter(p=>signedIn || Date.parse(p.createdAt)+30*86400000>Date.now()).map(p=>withReplies({...p,author:signedIn?"you":"anonymous",expired:Date.parse(p.createdAt)+30*86400000<=Date.now()})), ...baked.map(withReplies)];
  },
  board: async (world: string) => {
    const baked = await load<Record<string, any[]>>("board.json");
    return [...(hasDemoMember() ? store.boardPosts[world] || [] : []), ...(baked[world] || [])];
  },
  state: async () => {
    if(!hasDemoMember()) return {hearts:[],rsvps:[]};
    const s = await seeded();
    return { hearts: s.hearts!, rsvps: s.rsvps! };
  },
  heart: async (kind: string, refId: string | number) => {
    requireDemoMember("save a heart");
    const s = await seeded();
    const ref = String(refId);
    const i = s.hearts!.findIndex((h) => h.kind === kind && h.ref_id === ref);
    if (i >= 0) s.hearts!.splice(i, 1); else s.hearts!.push({ kind, ref_id: ref });
    save();
    return { hearted: i < 0 };
  },
  rsvp: async (eventId: number) => {
    requireDemoMember("RSVP");
    const s = await seeded();
    const i = s.rsvps!.indexOf(eventId);
    if (i >= 0) s.rsvps!.splice(i, 1); else s.rsvps!.push(eventId);
    save();
    return { rsvped: i < 0 };
  },
  checkin: async (destId: string,anonymous=false) => {
    requireDemoMember("check in");
    const detail=await composeDetail(destId),expires=checkinExpiresAt(Date.now());
    if(anonymous)delete store.checkins[destId];else store.checkins[destId]=expires;
    setPreviewRoom(destinationRoomKind(destId),destId,detail.name,!anonymous,{expires});
    save();
    return { counters: (await composeDetail(destId)).counters };
  },
  buddy: async (destId: string) => {
    requireDemoMember("mark a buddy trip");
    const before = await composeDetail(destId);
    store.buddyOverrides[destId] = !before.buddyMarked;
    save();
    const after = await composeDetail(destId);
    return { buddyMarked: after.buddyMarked, counters: after.counters };
  },
  waypoint: async (w: { destId: string; lat: number; lng: number; tip: string; author?: string }) => {
    requireDemoMember("drop a waypoint");
    if(!Number.isFinite(w.lat) || Math.abs(w.lat)>90 || !Number.isFinite(w.lng) || Math.abs(w.lng)>180 || !w.tip.trim() || w.tip.trim().length>280)throw Error("Choose a valid point and add a tip up to 280 characters.");
    await composeDetail(w.destId);
    const row: Waypoint = {
      id: -(++store.seq), dest_id: w.destId, lat: w.lat, lng: w.lng,
      tip: w.tip.trim(), author: "anonymous",
      sample: 0, created_at: now(),
    };
    store.waypoints.push(row);
    save();
    return row;
  },
  rating: async (destId: string, stars: number) => {
    requireDemoMember("rate this destination");
    if(!Number.isInteger(stars) || stars<1 || stars>5)throw Error("Choose a rating from one to five stars.");
    await composeDetail(destId);
    store.ratings[destId]=[stars];
    save();
    return { rating: (await composeDetail(destId)).rating };
  },
  postMizzed: async (body: string, spotted: string, world: string) => {
    requireDemoMember("post a Mizzed Connection");
    const post: MizzedPost & Record<string, any> = {
      id: `local-${++store.seq}`, title: "", body: String(body).slice(0, 400),
      world: String(world || "PLACEZ").slice(0, 16), spotted: String(spotted || "").slice(0, 60),
      dayLabel: DAYS[new Date().getDay()], sample: false, expired: false,
      createdAt: now(), replies: 0, destId: null, bizId: null,
    };
    // The composer in Mizzed.tsx also reads the server's raw-row key style.
    post.day_label = post.dayLabel; post.created_at = post.createdAt;
    store.mizzedPosts.unshift(post);
    save();
    return post;
  },
  updateMizzed: async (id:number|string,fields:{body?:string;renew?:boolean})=>{
    requireDemoMember("edit your post");
    const row=store.mizzedPosts.find(p=>p.id===id);
    if(!row)throw new Error("Post unavailable.");
    if(fields.renew){if(Date.parse(row.createdAt)+30*86400000<=Date.now()){row.createdAt=now();row.dayLabel=DAYS[new Date().getDay()];row.expired=false;}}
    else if(fields.body?.trim() && fields.body.trim().length<=400)row.body=fields.body.trim();
    else throw new Error("Write up to 400 characters.");
    save();return {ok:true};
  },
  replyMizzed: async (id: number | string, _body: string) => {
    const key = String(id);
    store.mizzedReplyExtra[key] = (store.mizzedReplyExtra[key] || 0) + 1;
    save();
    const all = await previewApi.mizzed();
    const post = all.find((p) => String(p.id) === key);
    return { ok: true, replies: post ? post.replies : store.mizzedReplyExtra[key] };
  },
  editBoard: async (id:number,body:string)=>{
    requireDemoMember("edit your post");
    const row=Object.values(store.boardPosts).flat().find(r=>r.id===id);
    if(!row || row.author!=="you")throw new Error("Post unavailable.");
    if(!body.trim() || body.length>280)throw new Error("Write up to 280 characters.");
    row.body=body.trim();save();return {ok:true};
  },
  postBoard: async (world: string, kind: string, body: string) => {
    requireDemoMember("post to a board");
    const row = {
      id: -(++store.seq), world: String(world || "placez"), kind: String(kind || "post"),
      body: String(body).slice(0, 280), author: "you", created_at: now(),
    };
    (store.boardPosts[row.world] = store.boardPosts[row.world] || []).unshift(row);
    save();
    return row;
  },
};
