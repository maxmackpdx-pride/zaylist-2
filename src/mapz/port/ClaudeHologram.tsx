// Presentation port from zaylist-maps, source 80a3886.
import {useEffect,useRef,useState,type CSSProperties} from 'react';
import type {Entity} from '../types';
import {representativeEvent,hologramCountdown,hologramSeed,startTimeLabel} from './hologram-state';
import {HOLO_SLAB,HOLO_FAR_W,HOLO_FAR_LOGO_H,beamSkewDeg,type HoloPlacement,type MapzHoloForm} from './hologram-layout';
import {notePosterAspect} from './poster-aspect';

export type ClaudeHoloForm=MapzHoloForm;

const SPIN_MS=680,SPIN_DEG=540;

/** Muse lightbox hologram for Mapz (v1.0.25, replacing the E4 plaque +
 * far disc). The beam rises from the TOP of the waypoint — no ground
 * ring, no light pool (Tucker's lock: shield on the exact spot, beam,
 * hologram, at most the waypoint's own tight ground dot, which lives on
 * the waypoint) — and carries one of two states:
 *
 * NEAR (The Tower — the ONLY plaque form since v1.0.25; Tucker, Nov 18:
 * "#3 only", scenes 01/02 of the lightbox sheet are out): the
 * representative event's poster sealed in the glass light-box slab —
 * since v1.0.26 the slab takes the poster's own proportions at the
 * Tower's area budget (140x249x28 is the default: posterless events
 * and unmeasured posters), so a landscape poster fills a wide, shorter
 * box instead of letterboxing inside the portrait Tower — a 3px edge cage whose border blends the
 * waypoint's ASSIGNED colour (--hc) at the slab base into the poster's
 * own border token (--tok, the event's flyer-accent colour, falling
 * back to the assigned colour) at the top, a near-white core line
 * inside the cage, bright corner nodes, scan-streaks inside the slab's
 * side faces, and a thin mid glass pane carrying its own separatic
 * cross-glitch on a 6.3s clock. The poster renders at 95% opacity,
 * contain-fit and uncropped. An event with NO poster gets the same
 * light-box with a designed typographic face inside (event title, star
 * rule, venue, start time — in the spirit of the Flyer Board's
 * posterless treatment), never bare text on a plate.
 *
 * FAR (disc form): the poster spins quickly (540° in 680ms, swapping
 * edge-on at the midpoint) into the venue's real logo — NO box, plate
 * or disc around it: the logo itself is a double-thick extruded
 * silhouette with the governed edge light tracing its outline, and its
 * back face is a plain half-turn so it reads correctly from behind, never
 * flipped. Past the spin band the far form settles with distance
 * (v1.0.26): logo, furniture and beam shrink progressively as the
 * camera pulls out (farFalloff in hologram-layout) until the solver
 * releases the venue back to its plain waypoint. A venue with a logo asset ALWAYS shows that logo (the
 * pre-v1.0.17 logo<->flame alternation stays dead); a failed or missing
 * logo falls back to the venue name — never a broken-image glyph.
 *
 * FURNITURE LAW (Tucker, Nov 17): the block under the slab/logo is
 * exactly four lines — event name, venue, start TIME, countdown — at
 * map-readable sizes. Never a calendar date, never a weekday, never
 * "STARTS IN"; the countdown is the production `IN HH H MM M` readout
 * (no days unit, ever). The furniture belongs to the HOLOGRAM, not the
 * poster: it stays up in both states and through the spin, trails the
 * sway with a slight lag, and each line hovers on its own phase.
 *
 * Motion: the slab/logo hovers — a slight side-to-side sway (±12°) plus
 * a gentle bob — and NEVER rotates fully while idle and is never
 * drag-rotated. Tapping the slab or the logo summons the full card
 * through onSelect, threading the representative event's id alongside
 * the entity id so the opened card features the exact event this
 * hologram advertises (the host routes it to a standalone overlay,
 * never the drawer). Waypoint taps, by contrast, pass the entity id
 * alone. */
export function ClaudeHologram({entity,form,placement,demoTime,reducedMotion=false,selected=false,onSelect}:{
 entity:Entity;form:ClaudeHoloForm;placement?:HoloPlacement;demoTime:string;reducedMotion?:boolean;selected?:boolean;
 onSelect:(id:string,eventId?:string)=>void;
}){
 const event=representativeEvent(entity.events,demoTime);
 const [logoFailed,setLogoFailed]=useState(false);
 useEffect(()=>{setLogoFailed(false);},[entity.id,entity.logo]);
 // Displayed state for the near<->far spin: `shown` lags `form` by half
 // a turn — the swap happens edge-on at the spin's midpoint.
 const [shown,setShown]=useState<ClaudeHoloForm>(form);
 const shownRef=useRef(form);shownRef.current=shown;
 const spinRef=useRef({active:false,start:0,target:form as ClaudeHoloForm});
 const spinEl=useRef<HTMLDivElement>(null),furnEl=useRef<HTMLDivElement>(null);
 const lagRef=useRef(0);
 const seed=hologramSeed(entity.id);
 const periodMs=(6.8+(seed%5)*0.35)*1000,phase=(seed%628)/100;
 const rx=4; // The Tower's sheet tilt (scene 03: rx 4, sway ±12°)
 useEffect(()=>{
  if(reducedMotion){spinRef.current.active=false;setShown(form);return;}
  if(form!==shownRef.current&&!spinRef.current.active)
   spinRef.current={active:true,start:performance.now(),target:form};
 },[form,reducedMotion]);
 useEffect(()=>{
  if(reducedMotion)return;
  let raf=0;
  const loop=(t:number)=>{
   const el=spinEl.current,fe=furnEl.current;
   let spinDeg=0,spinScale=1;
   const spin=spinRef.current;
   if(spin.active){
    const p=Math.min(1,(t-spin.start)/SPIN_MS);
    const e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
    spinDeg=e*SPIN_DEG;spinScale=1-0.16*Math.sin(Math.PI*p);
    if(p>=0.5&&shownRef.current!==spin.target)setShown(spin.target);
    if(p>=1)spin.active=false;
   }
   const sway=Math.sin(t/periodMs*Math.PI*2+phase);
   lagRef.current+=(sway-lagRef.current)*0.055;
   if(el)el.style.transform=`rotateX(${rx}deg) rotateY(${sway*12+spinDeg}deg) scale(${spinScale})`;
   if(fe)fe.style.transform=`perspective(1150px) rotateY(${lagRef.current*13}deg) rotateX(${lagRef.current*2.5}deg)`;
   raf=requestAnimationFrame(loop);
  };
  raf=requestAnimationFrame(loop);
  return ()=>cancelAnimationFrame(raf);
 },[reducedMotion,periodMs,phase,rx]);
 if(!event||entity.mode!=='mapz')return null;
 const cd=hologramCountdown(event,demoTime);
 const open=()=>onSelect(entity.id,event.id);
 const keyOpen=(e:React.KeyboardEvent)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}};

 // Placed geometry (from solveMapzHolograms): the hologram renders at
 // the solver's rect — fully on-camera, tiled against its neighbours —
 // and the beam stretches/leans from the waypoint head to the form's
 // bottom edge (the furniture block's bottom in BOTH states since
 // v1.0.24: the beam lands under the furniture, never through it).
 // Without a placement (unit renders) the legacy anchor-centred
 // geometry applies.
 const box=placement&&placement.form!=='disc'?placement.box:null;
 const farBox=placement&&placement.form==='disc'?placement.box:null;
 const geomBox=box??farBox;
 let beamStyle:CSSProperties|undefined,floatStyle:CSSProperties|undefined,bodyStyle:CSSProperties|undefined;
 if(geomBox&&placement){
  // v1.0.25 beam geometry, from the sheet: the cone is WIDEST at the
  // form (352px near / 276px far, in sheet px at scale 1) and narrows
  // to a slim base at the waypoint, so the beam element spans from the
  // form's TOP edge down to the waypoint head — the slab/logo and the
  // furniture occlude its upper span, and the visible fan below the
  // furniture carries the sheet's narrowed profile instead of a fat
  // column. The solver's beam segment (waypoint head to the form's
  // bottom centre) is a sub-segment of the same centre line, so the
  // no-crossing geometry is unchanged.
  const beamTargetY=geomBox.y;
  const beamH=Math.max(24,placement.anchor.y-32-beamTargetY);
  // The skew sign is load-bearing (v1.0.19): CSS skewX displaces the
  // beam box's top by −tan(angle)·height, so the angle that lands the
  // beam on the form is −atan2(dx, beamH) — beamSkewDeg carries that
  // convention.
  const skew=beamSkewDeg(geomBox.x+geomBox.w/2-placement.anchor.x,beamH);
  // Far beam width: the sheet's 276 at scale 1, scaled with the far
  // object like everything else (v1.0.26) — through v1.0.25 it was a
  // literal 276 at every scale, which on a phone (near beam 352x0.6)
  // made the far beam WIDER than the near cone it steps down from.
  beamStyle={height:beamH,width:box?Math.round(352*placement.scale):Math.round(276*placement.scale),transform:`translateX(-50%) skewX(${skew}deg)`,transformOrigin:'50% 100%'};
  floatStyle={left:geomBox.x-placement.anchor.x,top:geomBox.y-placement.anchor.y};
  bodyStyle=box
   // v1.0.26: the body width is the solver's own footprint (per-poster
   // since the slab adapts) un-scaled back to natural px — the fixed
   // HOLO_FORM_W lookup is gone from the render path.
   ?{width:Math.round(box.w/placement.scale),height:box.h/placement.scale,transform:`scale(${placement.scale})`,transformOrigin:'0 0'}
   // v1.0.26: the far body renders at natural size under the same
   // proportional scale as the plaque body. Through v1.0.25 it took
   // the solver's scaled box as its literal size while its content
   // (logo slab, furniture) rendered UNSCALED inside — the reserved
   // footprint was never what the screen showed, and the far form
   // could not settle with distance. Now the extruded logo and its
   // furniture genuinely shrink with the placement scale (fit scale
   // x distance falloff), the whole object smaller, never re-typeset.
   :{width:HOLO_FAR_W,height:farBox!.h/placement.scale,transform:`scale(${placement.scale})`,transformOrigin:'0 0'};
 }
 // The slab the solver sized for this hologram (per-poster since
 // v1.0.26); unplaced renders keep the sheet's Tower default.
 const slab=placement?.slab??HOLO_SLAB.tall;
 const hz=slab.d/2;
 const faceBase:CSSProperties={borderImage:'linear-gradient(to top, var(--hc) 0%, color-mix(in srgb, var(--tok) 55%, var(--hc)) 48%, var(--tok) 100%) 1'};
 const posterInner=event.poster
  ?<div className="glwrap"><img className="gbase" src={event.poster} alt="" onLoad={e=>notePosterAspect(event.poster,e.currentTarget.naturalWidth,e.currentTarget.naturalHeight)}/><img className="glc a" src={event.poster} alt="" aria-hidden="true"/><img className="glc b" src={event.poster} alt="" aria-hidden="true"/></div>
  :<div className="artboard" aria-hidden="true"><span className="ab-title">{event.title}</span><span className="ab-rule">★</span><span className="ab-venue">{entity.name}</span><span className="ab-time">{startTimeLabel(event)}</span></div>;
 /* The front card's countdown module, at hologram scale (v1.0.28): the
  * flyer face carries the same top-left dark-glass countdown module as
  * the new front card, but in the hologram law's form — the production
  * `IN HH H MM M` readout or LIVE, never the card's "STARTS IN" label
  * and never a days unit. The law's furniture block below the slab is
  * unchanged and remains the persistent readout through the spin and
  * the far state; the module is a face treatment of the near state,
  * like the poster itself. The front card's Gigz/Carpool boxes and
  * price chip do NOT come across: the furniture law admits exactly
  * name, venue, start time and countdown at map scale, and the events
  * API carries no per-event gig/carpool counts (the board front itself
  * renders dashes for them). */
 const cdModule=<div className="holo-cdmod" aria-hidden="true">{cd.live?<span className="holo-cd-live">● LIVE</span>:cd.text==='TIME UNAVAILABLE'?null:<><span className="holo-cd-in">IN</span> <b>{cd.text.replace(/^IN /,'')}</b></>}</div>;
 const nearBody=<div className={`box3d form-${form}`} role="button" tabIndex={0}
   aria-label={`${event.title} at ${entity.name}`} onClick={open} onKeyDown={keyOpen}
   style={{width:slab.w,height:slab.h,'--hz':hz+'px','--xd':(-(seed%3)*1.93)+'s'} as CSSProperties}>
   <div className="face front" style={{...faceBase,transform:`translateZ(${hz}px)`}}>{posterInner}{cdModule}<div className="sheen"/></div>
   <div className="face back" style={{...faceBase,transform:`rotateY(180deg) translateZ(${hz}px)`}}>
    {event.poster&&<img className="backposter" src={event.poster} alt=""/>}<div className="backtint"/>
   </div>
   <div className="face side r" style={{...faceBase,width:slab.d,left:'50%',marginLeft:-hz,transform:`rotateY(90deg) translateZ(${slab.w/2}px)`}}/>
   <div className="face side l" style={{...faceBase,width:slab.d,left:'50%',marginLeft:-hz,transform:`rotateY(-90deg) translateZ(${slab.w/2}px)`}}/>
   <div className="face side t" style={{...faceBase,height:slab.d,top:'50%',marginTop:-hz,transform:`rotateX(90deg) translateZ(${slab.h/2}px)`}}/>
   <div className="face side b" style={{...faceBase,height:slab.d,top:'50%',marginTop:-hz,transform:`rotateX(-90deg) translateZ(${slab.h/2}px)`}}/>
   <div className="face mid" style={{transform:'translateZ(0px) scale(0.93)'}}/>
  </div>;
 const logoHz=14;
 const farBody=<div className="farLogo" role="button" tabIndex={0}
   aria-label={`${event.title} at ${entity.name} — open event`} onClick={open} onKeyDown={keyOpen}
   style={{height:HOLO_FAR_LOGO_H}}>
   {entity.logo&&!logoFailed
    ?<div className="logoslab" style={{width:158,height:HOLO_FAR_LOGO_H-8}}>
      {[-logoHz,-logoHz/2,0,logoHz/2].map(z=><img key={z} className="llayer" src={entity.logo} alt="" aria-hidden="true" style={{transform:`translateZ(${z}px)`}}/>)}
      {/* Back face: rotateY(180deg) alone presents the artwork reading correctly
          from behind. A scaleX(-1) "pre-mirror" double-flips it — composed with
          the wrapper's own half-turn it nets a mirrored read (the Badlands
          far-logo defect, fixed v1.0.27). Never re-add it. */}
      <img className="lback" src={entity.logo} alt="" aria-hidden="true" style={{transform:`rotateY(180deg) translateZ(${logoHz}px)`}}/>
      <img className="lfront" src={entity.logo} alt="" onError={()=>setLogoFailed(true)} style={{transform:`translateZ(${logoHz}px)`}}/>
     </div>
    :<div className="farname">{entity.name}</div>}
  </div>;
 return <div className={`holo${form==='tall'?' tall':form==='disc'?' discOnly':''}${geomBox?' placed':''}`}
  style={{'--hc':entity.accent,'--tok':event.accent||entity.accent} as CSSProperties} data-venue={entity.id} data-event-id={event.id} data-selected={selected}>
  <div className={form==='disc'?'beam3d far':'beam3d'} style={beamStyle}><div className="cone"/><div className="core"/><div className="scan"/><div className="hot"/></div>
  <div className="float" style={floatStyle}>
   <div className="holoBody" style={bodyStyle}>
    <div className="bob"><div className="persp"><div className="spinwrap" ref={spinEl}>
     {shown==='disc'?farBody:nearBody}
    </div></div></div>
    <div className="furn" ref={furnEl}>
     <div className="fname">{event.title}</div>
     <div className="fvenue">{entity.name}</div>
     <div className="ftime"><b>{startTimeLabel(event)}</b></div>
     <div className="fcd">{cd.live?<span className="cd">LIVE</span>:cd.text==='TIME UNAVAILABLE'?'':<>IN <span className="cd">{cd.text.replace(/^IN /,'')}</span></>}</div>
    </div>
   </div>
  </div>
 </div>;
}
