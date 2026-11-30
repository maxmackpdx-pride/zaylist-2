// Presentation port from zaylist-maps, source 80a3886.
/** Poster aspect measurement (v1.0.26).
 *
 * The adaptive light-box needs each representative poster's aspect
 * ratio, and the data path carries none: the events API record has a
 * poster URL and no dimension fields (checked against the live
 * /api/events payload and the production adapter's field whitelist).
 * The existing source of poster aspect in this codebase is the image
 * itself — the legacy event modal has always read naturalWidth /
 * naturalHeight off the loaded <img>. This module is that measurement,
 * shared: a cache keyed by poster URL, filled either by pre-measuring
 * with an off-DOM Image (MapSurface, so the solver can size a slab
 * before its hologram ever renders — far-state venues never mount a
 * poster <img> at all) or by the hologram's own <img> onLoad.
 * Listeners are notified as aspects land so the layout re-solves with
 * the real proportions; until a poster is measured its hologram keeps
 * the Tower's default proportions. */
const cache=new Map<string,number>();
const inflight=new Set<string>();
const listeners=new Set<()=>void>();

export function posterAspect(url:string|undefined):number|undefined{
 return url?cache.get(url):undefined;
}

export function notePosterAspect(url:string|undefined,naturalWidth:number,naturalHeight:number){
 if(!url||!(naturalWidth>0)||!(naturalHeight>0))return;
 const aspect=naturalWidth/naturalHeight;
 if(cache.get(url)===aspect)return;
 cache.set(url,aspect);
 for(const fn of [...listeners])fn();
}

/** Start measuring a poster URL if its aspect is not already known.
 * Idempotent; safe to call on every solve. No-ops outside the browser
 * (unit tests exercise the solver with aspects supplied directly). */
export function ensurePosterAspect(url:string|undefined){
 if(!url||cache.has(url)||inflight.has(url))return;
 if(typeof Image==='undefined')return;
 inflight.add(url);
 const img=new Image();
 img.onload=()=>{inflight.delete(url);notePosterAspect(url,img.naturalWidth,img.naturalHeight);};
 img.onerror=()=>{inflight.delete(url);};
 img.src=url;
}

export function onPosterAspect(fn:()=>void):()=>void{
 listeners.add(fn);
 return ()=>{listeners.delete(fn);};
}
