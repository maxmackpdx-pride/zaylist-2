// Presentation port from zaylist-maps, source 80a3886.
import type {Entity} from '../types';
import {representativeEvent,hologramHeights,slabSizeForAspect,slabFormWidth} from './hologram-state';

/** Screen-space layout for the Mapz DOM holograms (Muse's E4 morph model).
 *
 * Why this exists: through v1.0.4 the hologram forms were chosen by a naive
 * zoom/edge heuristic and every plaque was glued, centred, to its waypoint
 * at one fixed size (348 px wide, 242 px rise). On the sparse 4-event demo
 * dataset that read fine; at production density (~15 event venues in a
 * downtown phone viewport) a dozen full-size plaques rendered at once,
 * slid off the top/side edges, and piled onto each other unreadably.
 *
 * This solver applies the E4 laws instead:
 *  - ONE plaque form since v1.0.25 — The Tower (see HOLO_SLAB) — which
 *    shrinks proportionally to fit the space above its anchor (the fit
 *    scale in the plaque loop) instead of morphing to other shapes;
 *    since v1.0.26 the Tower's slab is sized per poster (its own
 *    aspect at the Tower's area budget, slabSizeForAspect in
 *    hologram-state), so the solver's footprint, fit scale and
 *    collision boxes all run off the per-poster box;
 *  - plaques tile next to each other or stack on each other — their rects
 *    NEVER overlap (a GAP is kept between rects);
 *  - every plaque rect sits fully inside the viewport insets;
 *  - when space runs out, lower-priority holograms collapse to their far
 *    disc (disc only, no plaque) instead of overlapping or shrinking into
 *    illegibility — priority is the selected venue first, then the
 *    soonest/nearest representative event, then nearest the centre;
 *  - discs are first-class placements too (v1.0.17): every disc carries a
 *    real box that must clear every plaque and disc already placed, sit
 *    fully inside the same chrome-aware viewport, and keep a sane beam
 *    back to its waypoint. A disc that cannot fit is not emitted at all —
 *    through v1.0.16 discs were boxless and glued to their anchors, so at
 *    metro zoom a tight venue cluster piled its discs, beams and ground
 *    rings into one unreadable stack (Tucker's phone, Nov 10).
 *  - beams never cross (v1.0.18): every placement registers its beam
 *    segment, and a candidate whose segment would properly cross a
 *    placed one is rejected in favour of the next slot, a demotion, or
 *    hiding — the X-crossed beams in the Pearl cluster screenshot came
 *    from placements that were individually legal but not
 *    order-preserving relative to their anchors. The disc box also grew
 *    a countdown strip under the circle (HOLO_DISC_CD), part of the
 *    disc's collision footprint like any other part of the form.
 * Natural form widths are the E4 demo's measured geometry (380/200/188);
 * natural heights come from hologramHeights (the demo's per-venue measured
 * heights, which already grow with ALSO TONIGHT lines), plus a title-wrap
 * allowance for the column forms. Everything renders at one presentation
 * scale: 0.6 on phone widths, 1 on desktop — the E4 units rule.
 * Pure and deterministic: same input, same layout, no clocks or randomness
 * beyond the supplied demoTime. */
export type MapzHoloForm='tall'|'disc';
export type HoloBox={x:number,y:number,w:number,h:number};
export type HoloPlacement={
 id:string;form:MapzHoloForm;box:HoloBox|null;scale:number;
 anchor:{x:number,y:number};
 /** The plaque's light-box slab in natural px (v1.0.26): sized from
  * the representative poster's measured aspect by slabSizeForAspect,
  * the Tower default when the event has no poster or its aspect has
  * not landed yet. The component renders exactly these dimensions —
  * what the solver sized is what the screen shows. */
 slab?:{w:number,h:number,d:number};
};
export type HoloCandidate={entity:Entity;x:number;y:number};

export const HOLO_FORM_W:Record<Exclude<MapzHoloForm,'disc'>,number>={tall:188};
/** Below this zoom holograms are far discs only (the E4 far threshold). */
export const HOLO_FAR_ZOOM=14.1;

const FORM_ORDER=['tall'] as const;
type PlaqueForm=typeof FORM_ORDER[number];
/** Beam length for the Tower (natural px), from the E4 dims. */
const BEAM:Record<PlaqueForm,number>={tall:96};
/** The beam must clear the waypoint head (natural px). */
const HEAD=46;
/** Poster slab geometry (natural px): the glass light-box the poster is
 * sealed in, centred in the form's footprint width, with the furniture
 * block flowing under it inside the same solver box. v1.0.25 ships ONE
 * form — scene 03 · The Tower from the approved lightbox sheet (Tucker,
 * Nov 18: "#3 only"; scenes 01/02 are out, not variants or fallbacks).
 * HOLO_SLAB is the sheet's exact box geometry, 140x249x28 — since
 * v1.0.26 it is the DEFAULT slab (posterless events, unmeasured
 * posters); a measured poster sizes its own slab via slabSizeForAspect
 * and the placement carries it. Slab heights mirror HOLO_SLAB_H in
 * hologram-state. */
export const HOLO_SLAB:Record<PlaqueForm,{w:number,h:number,d:number}>={
 tall:{w:140,h:249,d:28}};
/** Far-form footprint (rendered px — the far state is fixed-size CSS at
 * every presentation scale). Since v1.0.24 the far state is no longer a
 * 46px logo disc: it is the venue's real logo as a double-thick extruded
 * silhouette (logo zone, top) over the SAME furniture block the near
 * state carries (name, venue, start time, countdown — the furniture
 * belongs to the hologram, not the poster), and the beam is measured to
 * the box's BOTTOM edge, exactly like a plaque. The box reserves
 * HOLO_FAR_LOGO_H for the logo zone and the rest for furniture. */
export const HOLO_FAR_W=168;
export const HOLO_FAR_H=309;
export const HOLO_FAR_LOGO_H=152;
const FAR_HOME_BEAM=110,FAR_MIN_BEAM=30,FAR_MAX_BEAM=260;
/** Distance falloff for the far form (v1.0.26; Tucker's zoom
 * choreography, Nov 18: "Further away the logo scales down and beam
 * shortens"). At the spin band (zoom >= HOLO_FAR_ZOOM) the far form
 * renders at the scale the fit law gives it; below the band it
 * settles toward its waypoint — the whole object (extruded logo,
 * furniture, home beam) shrinks by a constant ratio per zoom step —
 * until the rendered scale reaches FAR_RENDER_FLOOR, where the
 * hologram releases to the plain waypoint (the solver's normal
 * release, at the scale where the 30px name would render under
 * ~11px and stop being legible at map distance). */
export const FAR_FALLOFF_PER_ZOOM=0.22;
export const FAR_RENDER_FLOOR=0.36;
export function farFalloff(zoom:number){
 if(zoom>=HOLO_FAR_ZOOM)return 1;
 return Math.pow(2,(zoom-HOLO_FAR_ZOOM)*FAR_FALLOFF_PER_ZOOM);
}
/** Far dodge offsets (rendered px) around the home position: a coarse
 * grid over the whole beam-reachable region, tried nearest-home first.
 * (A ring dodge set was tried first and hid half the Pearl cluster by
 * one-pixel near misses — the grid finds the slots between neighbours
 * the rings stepped over.) */
const FAR_DODGES:[number,number][]=(()=>{const out:[number,number][]=[];
 for(let dy=-144;dy<=80;dy+=16)for(let dx=-176;dx<=176;dx+=16)out.push([dx,dy]);
 out.sort((a,b)=>(a[0]*a[0]+a[1]*a[1])-(b[0]*b[0]+b[1]*b[1])||a[1]-b[1]||a[0]-b[0]);
 return out;})();
const MIN_BEAM=30;
const MAX_BEAM=460;
/** Fit-scale floor (v1.0.25): a Tower scaled below this renders its
 * 30px name under ~14px — illegible at map distance — so the candidate
 * demotes to its far form rather than shrinking further. */
const FIT_FLOOR=0.45;
/** Rendered px kept between plaque rects and around the viewport. INSET.t
 * is only the floor: since the Expanding Icons switcher returned to the
 * top of the map as compact chrome (Tucker, Nov 8), MapSurface measures
 * the bar's real rendered bottom edge (and the host site header's) at
 * solve time and passes the larger clearance in as `topInset`, so no
 * plaque can render under the chrome. */
const GAP=10;
const INSET={l:6,r:6,t:16,b:4};
/** Anchor band: anchors further off-screen than this get no hologram. */
const BAND={x:60,top:60,bottom:340};
/** Horizontal dodge steps (rendered px) tried when centring collides. */
const DODGE=176;

export function hologramScale(viewportWidth:number){return viewportWidth<700?0.6:1;}

function naturalHeight(entity:Entity,form:PlaqueForm,demoTime:string,aspect?:number){
 // v1.0.24: hologramHeights IS the full natural height — poster slab
 // plus the four-line furniture block, with the name's wrap allowance
 // already counted. No further allowance is added here. v1.0.25: the
 // Tower is the only plaque form, so there is one height. v1.0.26:
 // the height runs off the per-poster slab when an aspect is known.
 void form;
 return hologramHeights(entity,demoTime,aspect).tall;
}

type Sized={form:PlaqueForm,w:number,h:number,bottom:number};
function sizeFor(entity:Entity,form:PlaqueForm,anchor:{x:number,y:number},s:number,demoTime:string,aspect?:number):Sized{
 return {
  form,
  // v1.0.26: the footprint width follows the per-poster slab (slab
  // plus furniture slack, Tower floor 188); before, every plaque
  // reserved the fixed HOLO_FORM_W.
  w:slabFormWidth(slabSizeForAspect(aspect).w)*s,
  h:naturalHeight(entity,form,demoTime,aspect)*s,
  bottom:anchor.y-(HEAD+BEAM[form])*s,
 };
}
const rectOf=(cx:number,bottom:number,w:number,h:number):HoloBox=>({x:cx-w/2,y:bottom-h,w,h});
const hit=(a:HoloBox,b:HoloBox,g:number)=>a.x<b.x+b.w+g&&a.x+a.w+g>b.x&&a.y<b.y+b.h+g&&a.y+a.h+g>b.y;
/** Beam segments (v1.0.18): every placed hologram — plaque or far form —
 * registers the segment its beam is drawn along, from the waypoint head
 * (32 rendered px above the anchor, where the component's beam box
 * starts) to the bottom centre of its form.
 * A candidate whose segment properly crosses a placed segment is
 * rejected: Tucker's zoomed-out screenshot showed Camp/Stag/Darcelle
 * beams crossing in an X because disc placement was not order-preserving
 * relative to the anchors. Proper crossings only: segments that merely
 * touch at a shared/co-located anchor or run collinear (a vertical
 * stack) do not count — the fanning from one building is not a crossing. */
type BeamSeg={ax:number,ay:number,bx:number,by:number};
const orient=(px:number,py:number,qx:number,qy:number,rx:number,ry:number)=>(qx-px)*(ry-py)-(qy-py)*(rx-px);
function segCross(s:BeamSeg,t:BeamSeg){
 const d1=orient(t.ax,t.ay,t.bx,t.by,s.ax,s.ay),d2=orient(t.ax,t.ay,t.bx,t.by,s.bx,s.by);
 const d3=orient(s.ax,s.ay,s.bx,s.by,t.ax,t.ay),d4=orient(s.ax,s.ay,s.bx,s.by,t.bx,t.by);
 return ((d1>0&&d2<0)||(d1<0&&d2>0))&&((d3>0&&d4<0)||(d3<0&&d4>0));
}
const inside=(r:HoloBox,width:number,height:number,topInset:number)=>r.x>=INSET.l&&r.y>=topInset&&r.x+r.w<=width-INSET.r&&r.y+r.h<=height-INSET.b;

/** The beam's RENDERED lean (v1.0.19). The solver registers each beam as
 * the straight segment from the waypoint head to its form's bottom
 * centre — but the component draws the beam as a CSS box skewed about
 * its bottom centre, and CSS skewX displaces the box's TOP by
 * −tan(angle)·height: a positive angle leans the top AWAY from the
 * form. The skew that lands the beam's top on the form's centre is
 * therefore −atan2(dx, beamH) — the convention beamAttachment has
 * always used. Through v1.0.18 ClaudeHologram skewed by +atan2, so
 * every leaning beam rendered as the mirror image of its solved
 * segment: in solver space nothing crossed, while on screen a dodged
 * disc's beam ploughed across its neighbours (Sanctuary's red beam
 * through Camp's vertical beam at the pitched Pearl framing, Nov 10).
 * Clamped to the ±26° visual cap the disc solver already enforces
 * (DISC lean bound, 0.49 ≈ tan 26°). */
export function beamSkewDeg(dx:number,beamH:number){
 const lean=Math.atan2(dx,Math.max(20,beamH))*180/Math.PI;
 return -Math.max(-26,Math.min(26,lean));
}

export function solveMapzHolograms(candidates:HoloCandidate[],opts:{
 width:number;height:number;zoom:number;demoTime:string;
 selectedId?:string|null;maxPlaques?:number;topInset?:number;
 /** Measured poster aspects (width/height) keyed by poster URL —
  * the adaptive slab's input (v1.0.26). Absent entries keep the
  * Tower default slab. Filled by poster-aspect's runtime measurement;
  * the solver stays pure. */
 posterAspects?:ReadonlyMap<string,number>;
}):HoloPlacement[]{
 const {width,height,zoom,demoTime}=opts;
 const topInset=Math.max(INSET.t,Math.min(height,opts.topInset??INSET.t));
 if(!(width>0&&height>0))return [];
 const s=hologramScale(width);
 const now=Date.parse(demoTime);
 const maxPlaques=opts.maxPlaques??(width<700?6:12);
 // Attach priority data; drop candidates that cannot show a hologram at
 // all (no representative event, or anchor far off-camera).
 type Item=HoloCandidate&{repStart:number;dist:number;rank:number;aspect?:number};
 const items:Item[]=[];
 for(const c of candidates){
  const rep=representativeEvent(c.entity.events,demoTime);
  if(!rep)continue;
  if(c.x<-BAND.x||c.x>width+BAND.x||c.y<-BAND.top||c.y>height+BAND.bottom)continue;
  items.push({...c,repStart:Date.parse(rep.startAt),dist:Math.hypot(c.x-width/2,c.y-height/2),rank:0,
   aspect:rep.poster?opts.posterAspects?.get(rep.poster):undefined});
 }
 items.sort((a,b)=>
  Number(b.entity.id===opts.selectedId)-Number(a.entity.id===opts.selectedId)
  ||Math.abs(a.repStart-now)-Math.abs(b.repStart-now)
  ||a.dist-b.dist);
 items.forEach((it,i)=>{it.rank=i;});

 const placements=new Map<string,HoloPlacement>();
 const placed:HoloBox[]=[];
 const beams:BeamSeg[]=[];
 /** Place a far form for `it`, or nothing at all. The far box (logo zone
  * over the furniture block) must sit fully inside the chrome-aware
  * viewport, keep its beam within the sane length bounds (and the
  * component's 26-degree visual lean cap), clear every box already
  * placed (plaques and far forms share one collision set), and keep its
  * beam from crossing any beam already drawn. Candidates are tried in
  * priority order, so what hides is always the lowest-priority overflow. */
 const disc=(it:Item)=>{
  // Fit scale (v1.0.25): the same law as the plaque path, applied to
  // the far stack. At natural size the far form (309) plus the anchor
  // gap and a minimum beam only fits above anchors in the viewport's
  // bottom band (anchor.y >= topInset + 32 + FAR_MIN_BEAM + 309), so
  // at an ordinary far zoom centred on downtown every downtown far
  // form silently vanished and only low-anchor outliers placed — the
  // far state's logo billboards never showed for the venues in the
  // middle of the map. The solver shrinks the WHOLE far form
  // proportionally (Tucker's scaling law: the object gets smaller,
  // never re-typeset) just enough for a legal shelf to exist above
  // its anchor: esFit is the exact scale at which the minimum stack
  // (gap + FAR_MIN_BEAM + form) reaches the top shelf. Below
  // FIT_FLOOR the logo and name stop being legible, so the venue
  // keeps its shield only. Never scales UP.
  const es=Math.min(s,(it.y-topInset-32-FAR_MIN_BEAM)/HOLO_FAR_H);
  if(!(es>=FIT_FLOOR))return;
  // Distance falloff (v1.0.26): past the spin band the far form
  // settles toward its waypoint — rendered scale and home beam both
  // shrink with distance (farFalloff), and below FAR_RENDER_FLOOR
  // the hologram releases to the plain waypoint shield. The fit gate
  // above stays on the pre-falloff scale, so which venues keep a far
  // form is unchanged; only its rendered size settles.
  const fs=es*farFalloff(zoom);
  if(fs<FAR_RENDER_FLOOR)return;
  const w=HOLO_FAR_W*fs,h=HOLO_FAR_H*fs;
  const homeY=it.y-32-FAR_HOME_BEAM*(fs/s)-h;
  for(const [dx,dy] of FAR_DODGES){
   const rect:HoloBox={x:it.x-w/2+dx,y:homeY+dy,w,h};
   if(!inside(rect,width,height,topInset))continue;
   const beam=it.y-32-(rect.y+h);
   if(beam<FAR_MIN_BEAM||beam>FAR_MAX_BEAM)continue;
   // The component caps the beam's visual lean at 26 degrees; never solve
   // a far form the beam cannot actually reach.
   if(Math.abs(rect.x+w/2-it.x)>beam*0.49)continue;
   if(placed.some(p=>hit(rect,p,GAP)))continue;
   const seg:BeamSeg={ax:it.x,ay:it.y-32,bx:rect.x+w/2,by:rect.y+h};
   if(beams.some(b=>segCross(seg,b)))continue;
   placed.push(rect);beams.push(seg);
   placements.set(it.entity.id,{id:it.entity.id,form:'disc',box:rect,scale:fs,anchor:{x:it.x,y:it.y}});
   return;
  }
 };
 if(zoom<HOLO_FAR_ZOOM){items.forEach(disc);return ordered(items,placements);}

 let plaqueCount=0;
 for(const it of items){
  if(plaqueCount>=maxPlaques){disc(it);continue;}
  const anchor={x:it.x,y:it.y};
  // Fit scale (v1.0.25): the Tower's stack (slab 249 + furniture) plus a
  // minimum beam is ~480 natural px, so at the old fit-or-demote rule a
  // plaque could only ever fit above anchors in the viewport's bottom
  // band — at the default camera EVERY hologram degraded to its far
  // text state, the failure Tucker rejected on v1.0.24. The solver now
  // shrinks the WHOLE hologram proportionally (Tucker's scaling law:
  // the object gets smaller, never re-typeset) just enough for a legal
  // shelf to exist above its anchor: esFit is the exact scale at which
  // the top shelf's beam reaches MIN_BEAM. Below FIT_FLOOR the name
  // would render under ~14px and the plaque stops being legible, so the
  // candidate demotes to its far form instead. Never scales UP.
  const hNat=naturalHeight(it.entity,'tall',demoTime,it.aspect);
  const es=Math.min(s,(it.y-topInset)/(HEAD+MIN_BEAM+hNat));
  if(!(es>=FIT_FLOOR)){disc(it);continue;}
  let best:{form:PlaqueForm,rect:HoloBox,cost:number}|null=null;
  for(let fi=0;fi<FORM_ORDER.length;fi++){
   const form=FORM_ORDER[fi],sz=sizeFor(it.entity,form,anchor,es,demoTime,it.aspect);
   const consider=(cx:number,bottom:number,kind:number)=>{
    const beamLen=it.y-HEAD*es-bottom;
    if(beamLen<MIN_BEAM*es||beamLen>MAX_BEAM*es)return;
    const rect=rectOf(cx,bottom,sz.w,sz.h);
    if(!inside(rect,width,height,topInset))return;
    if(placed.some(p=>hit(rect,p,GAP)))return;
    // No beam crossings (v1.0.18): a plaque whose beam would slice
    // across a neighbour's beam is not a legal slot, however cheap.
    const seg:BeamSeg={ax:it.x,ay:it.y-32,bx:rect.x+rect.w/2,by:rect.y+rect.h};
    if(beams.some(b=>segCross(seg,b)))return;
    const cost=fi*100000+kind*10000+Math.abs(cx-it.x)+Math.abs(bottom-sz.bottom)*0.25;
    if(!best||cost<best.cost)best={form,rect,cost};
   };
   // Shelves: the form's home height, the top shelf under the chrome, and
   // stacked on / tucked under every plaque already placed — each tried
   // centred on the waypoint, then dodged sideways beside its neighbours.
   const bottoms=new Set<number>([sz.bottom,topInset+sz.h]);
   for(const p of placed){bottoms.add(p.y-GAP);bottoms.add(p.y+p.h+GAP+sz.h);}
   for(const bottom of bottoms){
    const kind=bottom===sz.bottom?0:1;
    for(let dx=0;dx<=DODGE;dx+=14){
     consider(it.x+dx,bottom,kind);
     if(dx)consider(it.x-dx,bottom,kind);
    }
   }
  }
  if(best){
   placed.push(best.rect);plaqueCount++;
   beams.push({ax:it.x,ay:it.y-32,bx:best.rect.x+best.rect.w/2,by:best.rect.y+best.rect.h});
   placements.set(it.entity.id,{id:it.entity.id,form:best.form,box:best.rect,scale:es,anchor,slab:slabSizeForAspect(it.aspect)});
  } else disc(it);
 }
 return ordered(items,placements);
}

/** Plaques first (priority order), discs last so they paint above. */
function ordered(items:{entity:Entity}[],placements:Map<string,HoloPlacement>){
 const all=items.map(it=>placements.get(it.entity.id)).filter((p):p is HoloPlacement=>!!p);
 return [...all.filter(p=>p.form!=='disc'),...all.filter(p=>p.form==='disc')];
}
