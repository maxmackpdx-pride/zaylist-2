import type {StyleSpecification} from "maplibre-gl";
import type {Entity} from "./types";

// Coverage and precision ported from zaylist-maps at 363fb5f.
export const HOUSING_BOUNDS: [number, number, number, number] = [-123.25, 44.83, -121.10, 46.06];

export function housingStyle(style: StyleSpecification, accent: string): StyleSpecification {
  const [west, south, east, north] = HOUSING_BOUNDS;
  const sources = Object.fromEntries(Object.entries(style.sources).map(([id, source]) => [
    id, source.type === "vector" || source.type === "raster" || source.type === "raster-dem"
      ? {...source, bounds: HOUSING_BOUNDS}
      : source,
  ]));
  return {
    ...style,
    sources: {...sources, "houz-coverage": {
      type: "geojson",
      data: {type: "Feature", properties: {}, geometry: {type: "Polygon", coordinates: [
        [[-180,-85.05],[180,-85.05],[180,85.05],[-180,85.05],[-180,-85.05]],
        [[west,south],[west,north],[east,north],[east,south],[west,south]],
      ]}},
    }},
    layers: [...style.layers.filter(layer => layer.type !== "fill-extrusion").map(layer => {
      const source = "source-layer" in layer ? layer["source-layer"] ?? "" : "";
      if (layer.type === "background") return {...layer, paint:{...layer.paint, "background-color":"#010a0c"}};
      if (layer.type === "line" && /road|transportation|boundary|waterway/i.test(source)) {
        return {...layer, paint:{...layer.paint, "line-color":accent, "line-opacity":.36}};
      }
      if (layer.type === "fill" && /water/i.test(source)) {
        return {...layer, paint:{...layer.paint, "fill-color":"#063b43"}};
      }
      if (layer.type === "symbol" && layer.layout?.["text-field"]) {
        return {...layer, paint:{...layer.paint, "text-color":"#a8eeef", "text-halo-color":"#011012"}};
      }
      return layer;
    }), {
      id: "houz-coverage-mask", type: "fill", source: "houz-coverage",
      paint: {"fill-color": "#000000", "fill-antialias": false},
    }],
  };
}

export interface HousingPlacement {
  board: string; postId: number | string; lat: number; lng: number; expiresAt: string;
}

interface SeekerPost {
  id: number;
  type: string;
  status?: string;
  hidden?: boolean | number;
  name?: string;
  title?: string;
  headline?: string;
  body?: string;
  description?: string;
  author?: {photoUrl?: string};
  photo_urls?: string[] | string;
  photos?: string[];
}

function publicPhoto(value: unknown, base: string) {
  if (typeof value !== "string") return;
  if (value.startsWith("/hausing/demo/")) return base + value.slice(1);
  if (/^https:\/\//i.test(value) || /^\/(?!\/)/.test(value)) return value;
}

function postPhoto(post: SeekerPost, base: string) {
  let photos = post.photos ?? post.photo_urls;
  if (typeof photos === "string") {
    try { photos = JSON.parse(photos); } catch { photos = []; }
  }
  return publicPhoto(post.author?.photoUrl, base) || publicPhoto(Array.isArray(photos) ? photos[0] : undefined, base);
}

export function housingSeekers(posts: SeekerPost[], placements: HousingPlacement[], now: number, base: string): Entity[] {
  const [west,south,east,north] = HOUSING_BOUNDS;
  const looking = new Map(posts.filter(post => post.type === "LOOKING" && !post.hidden &&
    (!post.status || ["ACTIVE","LIVE","PUBLISHED"].includes(post.status))).map(post => [String(post.id),post]));
  const entities = new Map<string,Entity>();
  for (const placement of placements) {
    const post = looking.get(String(placement.postId));
    const {lng,lat} = placement;
    if (!post || placement.board !== "houz" || !(Date.parse(placement.expiresAt) > now) ||
      !Number.isFinite(lng) || !Number.isFinite(lat) || lng < west || lng > east || lat < south || lat > north) continue;
    const id = "houz-" + post.id;
    entities.set(id, {
      id, name: post.headline || post.title || post.name || "Looking for housing",
      mode: "houz", category: "houz", coordinates: [Math.round(lng*100)/100,Math.round(lat*100)/100],
      waypoint: "hauz", accent: "var(--w-houz)", events: [],
      seeker: {photo: postPhoto(post,base), blurb: (post.body || post.description || "").trim()},
      target: {kind: "house", id: post.id},
    });
  }
  return [...entities.values()];
}
