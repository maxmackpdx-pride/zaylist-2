import { openAccount } from "./you/account";
// API client for the sandbox server. Snapshot reads + sandbox writes.
async function j<T>(url: string, init?: RequestInit): Promise<T> {
  const r = await fetch(url, { headers: { "Content-Type": "application/json" }, ...init });
  if (!r.ok) {
    if (r.status===401) openAccount();
    const data=await r.json().catch(()=>({}));
    throw new Error(data.error || "The request could not be completed. Try again.");
  }
  return r.json() as Promise<T>;
}
const post = <T,>(url: string, body: unknown) => j<T>(url, { method: "POST", body: JSON.stringify(body) });

export interface EventRow {
  cardDetails?: {
    claimed?: boolean; titleLines?: string[]; asOf?: string; website?: string;
    venueMark?: string; venueLabel?: string; eventMark?: string;
    glance?: [string,string][]; feed?: [string,string][]; people?: [string,string][]; prices?: [string,string][]; nearby?: [string,string][];
  };
  poster_carries_title?: boolean;
  is_public?: number; is_house_party?: number; is_sex_positive?: number; nudity_ok?: number;
  id: number; title: string; description: string; venue_name: string; address: string | null;
  neighborhood: string | null; lat: number | null; lng: number | null;
  date_start: string; date_end: string; day_of_week: string | null;
  age_requirement: string; event_types: string; admission: string;
  ticket_url: string | null; poster_image_url: string | null; going: number;
}
export interface BusinessRow {
  venueHero?:string|null;
  id: number; name: string; type: string; description: string; address: string | null;
  neighborhood: string | null; website: string | null; instagram: string | null;
  image_url: string | null; lat: number | null; lng: number | null; hours: string | null;
  logoSvg: string | null;
}
export interface DestinationCard {
  id: string; name: string; kind: string; kindLabel: string; region: string; hook: string;
  note: string; lat: number; lng: number; officialUrl: string; sourceName: string;
  accent: string; glyph: string; photo: string | null; photoFull: string | null;
  overlay?:string|null; glow?:string|null; motif?:string|null;
  photoAlt: string; photoCredit: { author: string; license: string; sourceUrl: string } | null;
  directionsDisabled?:boolean; distMi: number|null; driveMin: number|null; goTime: string; featured: boolean;
}
export interface Waypoint { id: number; dest_id: string; lat: number; lng: number; tip: string; author: string; sample: number; created_at: string; }
export interface DestinationDetail extends DestinationCard {
  facts: { label: string; value: string; href?: string; source?: string }[];
  conditions: { weather: string | null; wind: string | null; access: string; officialUrl: string; sourceName: string };
  rating: { average: number | null; count: number; sample: boolean };
  counters: { checkins: number; buddies: number; events: number };
  waypoints: Waypoint[];
  hearted: boolean; checkedIn: boolean; buddyMarked: boolean;
}
export interface MizzedPost {
  author?:string;
  id: number | string; title: string; body: string; world: string; spotted: string;
  dayLabel: string; sample: boolean; expired: boolean; createdAt: string; replies: number;
  destId?: string | null; bizId: number | null;
}

const serverApi = {
  events: (limit = 80) => j<EventRow[]>(`/api/events?limit=${limit}`),
  event: (id: number) => j<EventRow>(`/api/event/${id}`),
  businesses: (type?: string) => j<BusinessRow[]>(`/api/businesses${type ? `?type=${type}` : ""}`),
  gigs: () => j<any[]>(`/api/gigs`),
  housing: () => j<any[]>(`/api/housing`),
  sellz: () => j<any[]>(`/api/sellz`),
  destinations: () => j<{ featured: DestinationCard[]; directory: DestinationCard[] }>(`/api/destinations`),
  destination: (id: string) => j<DestinationDetail>(`/api/destination/${id}`),
  search: (q: string) => j<{ events: any[]; businesses: any[]; destinations: DestinationCard[] }>(`/api/search?q=${encodeURIComponent(q)}`),
  mizzed: () => j<MizzedPost[]>(`/api/mizzed`),
  board: (world: string) => j<any[]>(`/api/board/${world}`),
  state: () => j<{ hearts: { kind: string; ref_id: string }[]; rsvps: number[] }>(`/api/sandbox/state`),
  heart: (kind: string, refId: string | number) => post<{ hearted: boolean }>(`/api/sandbox/heart`, { kind, refId: String(refId) }),
  rsvp: (eventId: number) => post<{ rsvped: boolean }>(`/api/sandbox/rsvp`, { eventId }),
  checkin: async (destId: string, anonymous=false) => {
    const point=await new Promise<GeolocationPosition>((resolve,reject)=>navigator.geolocation.getCurrentPosition(resolve,reject,{enableHighAccuracy:true,maximumAge:0,timeout:12000}));
    return post<{counters:DestinationDetail["counters"]}>("/api/sandbox/checkin",{destId,anonymous,lat:point.coords.latitude,lng:point.coords.longitude,accuracy:point.coords.accuracy});
  },
  buddy: (destId: string) => post<{ buddyMarked: boolean; counters: DestinationDetail["counters"] }>(`/api/sandbox/buddy`, { destId }),
  waypoint: (w: { destId: string; lat: number; lng: number; tip: string; author?: string }) => post<Waypoint>(`/api/sandbox/waypoint`, w),
  rating: (destId: string, stars: number) => post<{ rating: { average: number | null; count: number; sample: boolean } }>(`/api/sandbox/rating`, { destId, stars }),
  postMizzed: (body: string, spotted: string, world: string) => post<any>(`/api/sandbox/mizzed`, { body, spotted, world }),
  updateMizzed: (id:number|string,fields:{body?:string;renew?:boolean})=>j<{ok:boolean}>("/api/sandbox/mizzed/"+id,{method:"PUT",body:JSON.stringify(fields)}),
  replyMizzed: (id: number | string, body: string) => post<any>(`/api/sandbox/mizzed/${id}/reply`, { body }),
  editBoard: (id:number,body:string)=>j<{ok:boolean}>("/api/sandbox/board/"+id,{method:"PUT",body:JSON.stringify({body})}),
  postBoard: (world: string, kind: string, body: string) => post<any>(`/api/sandbox/board`, { world, kind, body }),
};

// Build-time swap: with VITE_PREVIEW=1 (scripts/build-preview.mjs) the app
// runs serverless on baked JSON + localStorage; otherwise the sandbox API.
import { previewApi } from "./previewApi";
export const api: typeof serverApi = import.meta.env.VITE_PREVIEW ? previewApi : serverApi;
