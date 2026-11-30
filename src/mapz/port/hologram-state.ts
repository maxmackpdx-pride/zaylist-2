// Presentation port from zaylist-maps, source 80a3886.
import type {MapEvent,Entity} from '../types';
import {eventNight} from './eventNight';
export function representativeEvent(events:MapEvent[],demoTime:string):MapEvent|undefined {
 const now=Date.parse(demoTime);if(!Number.isFinite(now))return;
 const night=eventNight(demoTime);
 const tonight=events.filter(e=>Number.isFinite(Date.parse(e.startAt))&&eventNight(e.startAt)===night).sort((a,b)=>Date.parse(a.startAt)-Date.parse(b.startAt));
 return tonight.find(e=>Date.parse(e.startAt)>=now)||tonight.at(-1);
}
export function hologramCountdown(event:MapEvent,clock:string){
 const diff=Date.parse(event.startAt)-Date.parse(clock);
 if(!Number.isFinite(diff))return {text:'TIME UNAVAILABLE',live:false};
 if(diff<=0)return {text:'LIVE / STARTED',live:true};
 const minutes=Math.floor(diff/60000),hours=Math.floor(minutes/60);
 return {text:`IN ${String(hours).padStart(2,'0')}H ${String(minutes%60).padStart(2,'0')}M`,live:false};
}
export function hologramSeed(id:string){let s=7;for(let i=0;i<id.length;i++)s=s*31+id.charCodeAt(i)|0;return Math.abs(s);}
const startTimeFormat=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',hour:'numeric',minute:'2-digit'});
export function startTimeLabel(event:MapEvent){
 const t=Date.parse(event.startAt);
 if(!Number.isFinite(t))return event.timeLabel;
 return startTimeFormat.format(new Date(t)).replace(':00','');
}

/** Lightbox hologram height (v1.0.25): the poster slab's height plus the
 * furniture block under it. The furniture is exactly four lines — event
 * name (Barlow Condensed 30px, up to two wrapped lines), venue, start
 * time, countdown — and nothing else: the pre-v1.0.24 ALSO TONIGHT
 * allowance is gone, because the furniture law admits no fifth line.
 * v1.0.25 ships ONE hologram form — scene 03 · The Tower (Tucker's
 * ruling, Nov 18: "#3 only") — so the Vault/Wide Screen heights are
 * gone. v1.0.26 makes the one form's slab adaptive (slabSizeForAspect
 * below): the height varies per poster, the Tower default stands for
 * posterless events. Slab geometry lives in hologram-layout
 * (HOLO_SLAB); the split is kept so this module stays free of geometry
 * imports (layout imports state). */
export const HOLO_SLAB_H={tall:249} as const;
export const HOLO_FURN_BASE=95; // 10 gap + venue 23 + time 24 + countdown 38
export const HOLO_FURN_NAME_LINE=31;
const NAME_CHARS_PER_LINE={tall:15} as const;

/** Adaptive light-box (v1.0.26; Tucker, Nov 18: "The container should
 * adapt to what the image size is"). The Tower stays the only design,
 * but the slab's DIMENSIONS take the poster image's own proportions —
 * the same sizing law as the Flyer Board cards (each card sized to its
 * poster's exact proportions, never forced into a uniform shape). The
 * poster is scaled DOWN to map size: the slab holds the Tower's area
 * budget (140x249), so total presence stays in the Tower family, and
 * aspect/width/height are clamped so extreme posters never become
 * slivers or walls. A landscape poster gets a wide, shorter slab with
 * the poster filling it — no letterbox bands; a portrait poster stays
 * tower-like. No poster (or aspect not measured yet) keeps the sheet's
 * default Tower proportions, which are also the posterless form. */
export const SLAB_AREA=140*249;
export const SLAB_ASPECT_MIN=0.5,SLAB_ASPECT_MAX=2.25;
export const SLAB_W_MIN=120,SLAB_W_MAX=280,SLAB_H_MIN=120,SLAB_H_MAX=260;
export const SLAB_DEPTH=28;
/** Horizontal slack the solver footprint keeps around the slab (the
 * furniture block is wider than a portrait slab; the name centres in
 * the footprint). The Tower default: 140 + 48 = the historic 188. */
export const SLAB_FORM_PAD=48;
export function slabSizeForAspect(aspect?:number):{w:number,h:number,d:number}{
 if(!aspect||!Number.isFinite(aspect)||aspect<=0)return {w:140,h:HOLO_SLAB_H.tall,d:SLAB_DEPTH};
 const a=Math.min(SLAB_ASPECT_MAX,Math.max(SLAB_ASPECT_MIN,aspect));
 let w=Math.sqrt(SLAB_AREA*a),h=SLAB_AREA/w;
 if(h>SLAB_H_MAX){h=SLAB_H_MAX;w=SLAB_AREA/h;}
 if(h<SLAB_H_MIN){h=SLAB_H_MIN;w=SLAB_AREA/h;}
 if(w>SLAB_W_MAX){w=SLAB_W_MAX;h=SLAB_AREA/w;}
 if(w<SLAB_W_MIN){w=SLAB_W_MIN;h=SLAB_AREA/w;}
 return {w:Math.round(w),h:Math.round(h),d:SLAB_DEPTH};
}
/** Solver footprint width for a slab: slab plus its furniture slack,
 * never narrower than the Tower's historic 188. */
export function slabFormWidth(slabW:number){return Math.max(188,slabW+SLAB_FORM_PAD);}
/** Name wrap allowance for a footprint width: the Tower's 188px
 * footprint fits 15 condensed characters per line; wider footprints
 * fit proportionally more. */
export function nameCharsPerLine(formW:number){return Math.max(10,Math.floor(formW/(188/NAME_CHARS_PER_LINE.tall)));}
export function hologramHeights(entity:Entity,demoTime:string,aspect?:number){
 const slab=slabSizeForAspect(aspect);
 const title=representativeEvent(entity.events,demoTime)?.title||'';
 const lines=Math.min(2,Math.max(1,Math.ceil(title.length/nameCharsPerLine(slabFormWidth(slab.w)))));
 return {tall:slab.h+HOLO_FURN_BASE+lines*HOLO_FURN_NAME_LINE};
}
export const HOLOGRAM_FOLD_MS=500;
