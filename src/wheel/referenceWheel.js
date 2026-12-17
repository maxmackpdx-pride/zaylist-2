// Canvas renderer and landing choreography from the supplied Drawer Pages prototype.
// React owns the drawer, navigation and canvas lifetime. The beam, droplets,
// morphs and overlays share the prototype's single animation clock.
import { WHEEL_WORLDS, NW, circDelta, wrapIdx, wrapProg } from "./worlds";

export function mountReferenceWheel({ root, appEl, gelCanvas, zdSteamCanvas, houzKeyCanvas, fxCanvas, initialIndex, onWorld, onSettle, onPass }) {
  const worlds = Object.fromEntries(WHEEL_WORLDS.map(world => [world.key, world]));
  const order = WHEEL_WORLDS.map(world => world.key);
  let currentIndex = initialIndex;
  let notify = false;
  let paused = false;
  let frame;
  var gel={ target:initialIndex, disp:initialIndex, vel:0, dragging:false,
    dotDisp:[], dotVel:[], lastT:0, pulseAt:-1e9, wasMoving:true, lastWorldIdx:0,
    zdLandAt:-1e9, lastFlick:1,
    /* ZayDark arrival rework: zdWide eases 0..1 while ZayDark
       sits landed — the wheel stretches wider and runs thinner
       (ZayDark only). zdOff eases 0..1 once the arrival flicker
       has run: the wheel's light STAYS OFF, only the red stays
       lit, gradienting into the now-dark neighbouring colours,
       its bloom kept on the previous taper math at +15%. */
    zdWide:0, zdOff:0, lastTopZdOff:0,
    /* devil horns: the centre dot's fluid transformation on
       ZayDark — devilP is the horns' growth, sprung in
       gelFrame (0 = plain red circle dot, 1 = horns fully
       grown, with a jello overshoot past 1 as they settle) */
    devilP:0, devilVel:0,
    /* heartSel: Scenez's selector morph, eased 0..1 in
       gelFrame — 1 while Scenez sits landed at centre (the
       capsule IS the red tilted heart), 0 everywhere else
       (the normal capsule); scrolling away eases it back */
    heartSel:0,
    /* gigzLandAt: Gigz's landing stamp, set in gelFrame
       alongside pulseAt — the coin flip's clock starts
       there; -1e9 while Gigz is not the landed world */
    gigzLandAt:-1e9,
    /* mizzedSel: Mizzed's selector morph, eased 0..1 in
       gelFrame exactly like heartSel — 1 while Mizzed sits
       landed at centre (the box has fluid-shaped into a
       magnifying glass around the dot), 0 everywhere else;
       scrolling away eases it back to the normal box */
    mizzedSel:0,
    /* outz: Outzide's arrival signature — outzSel eases
       0..1 like the other selector morphs while Outzide
       sits landed (the box has fluid-shaped into a
       COMPASS around the dot); the needle is a sprung
       angle integrated in gelFrame (a = radians off
       north, v = its velocity): tossed off-north at the
       landing, it swings with the wheel's jello language
       and settles pointing NORTH at the top */
    outzLandAt:-1e9, outzSel:0, outzNeedle:{a:-2.35, v:0},
    /* needz: Needz's arrival signature — needzLandAt is
       the landing stamp the heartbeat's clock runs from;
       ekgBeam eases 0..1 while the WHOLE wheel is a
       heartbeat line (the first few beats after landing),
       then eases back out as the line returns to normal;
       ekgBeat is the per-beat amplitude pulse; needzBoxSel
       eases 0..1 and STAYS while Needz sits landed — the
       box keeps its heartbeat shape after the rest of the
       line has gone back to normal */
    needzLandAt:-1e9, needzBoxSel:0, ekgBeam:0, ekgBeat:0,
    /* ECG enhancements (Tucker, Dec 1, "all that"): the
       trace is DRAWN by a bright writing head that sweeps
       the wheel once per beat (ekgPhase is the beat-cycle
       phase the head's position runs from, ekgCycle the
       beat count) with a phosphor fade behind it and a
       faint monitor afterglow; the cadence is beat-pause
       (the sweep takes the first ~45% of each cycle, the
       line rests for the remainder); ekgBeat pulses as
       the head crosses the centre R spike, so the centre
       dot pulses on the spike; ekgSmall is the envelope
       that holds the centre dot SMALL — UPDATED (Tucker,
       Dec 1): the dot now shrinks MORE than the first
       pass's 50% (down to ~30% of its size, with a jello
       squash as it shrinks) and STAYS small for as long
       as Needz sits landed, easing back only when the
       wheel leaves Needz. The heartbeat that runs
       THROUGH it runs 2x larger (see ekgOff); the shape
       the box KEEPS on the final stop is just 1x (see
       gelEkgSelector) */
    ekgPhase:0, ekgCycle:0, ekgSmall:0,
    /* ridezSel: Ridez's selector morph, eased 0..1 in
       gelFrame exactly like the others — 1 while Ridez
       sits landed at centre (the box has fluid-shaped
       into a WAYPOINT — a map pin — around the dot, the
       pin's circle part wrapping the dot, and simple
       CYAN markings on the dot itself have turned it
       into a TIRE inside that circle), 0 everywhere else;
       scrolling away eases it back to the normal box.
       ridezLandAt is Ridez's landing stamp, set in
       gelFrame alongside pulseAt — the tire's spin clock
       runs from it (see gelRidezTireAngle): the tire
       SPINS on arrival and comes to a jello stop */
    ridezSel:0, ridezLandAt:-1e9,
    /* afterz: Afterz's arrival signature — afterzLandAt
       is its landing stamp (the flicker's clock, shared
       with ZayDark's pattern); azOff eases 0..1 once the
       flicker has run and HOLDS while Afterz sits landed:
       the wheel's other colours dim to NEAR off (a faint
       trace and a little of their bloom stays — not the
       full black of ZayDark), while the Afterz yellow
       stays lit with the same +15% bloom increase
       ZayDark's red gets. azSel is the CRESCENT MOON
       selector morph, eased like the other morphs */
    afterzLandAt:-1e9, azOff:0, azSel:0, azFill:0, lastTopAzOff:0,
    /* placez: Placez's arrival signature — placezSel is
       the WAYPOINT selector morph, eased like the others;
       placezLandAt is the landing stamp the icon morph
       sequence runs from: inside the waypoint, Placez's
       icons reshape fluidly into each other (pin →
       heart → house, the substance squashing and
       regrowing between shapes — never a dissolve) and
       settle on a BLACK DOT at the centre, which stays
       while Placez sits landed */
    placezSel:0, placezLandAt:-1e9,
    /* hub: the Hub's arrival signature — (1) the FEED:
       hubLandAt stamps the landing, and the spectrum
       arrives as COMETS (see gelHubComets / HUB_COMETS:
       six RGB light trails, short and long, slow to
       fast, streaking in from both sides along the
       wheel's own arc into the centre dot) while the
       wheel itself turns GREY under the glitch
       (hubGrey) — the old gradient convergence is gone:
       it never read as the full wheel. (2) hubSel —
       the selector morph, eased like the others: the
       box fluid-shapes into a HOUSE outline around the
       dot, the dot as its door */
    hubSel:0, hubLandAt:-1e9, hubConv:0, hubFront:2.45,
    /* Hub EXTENDED (Tucker, Dec 1): while the comets
       feed, the wheel GLITCHES (hubGlitch strikes at
       each launch and each merge) and sits GREY
       (hubGrey: gelColorHot and the droplet loop take
       every colour to a luminance grey — the spectrum
       is in flight, not on the wheel). As the last
       comets land, the house SUCKS the spectrum up:
       hubRain rises and the house's outline turns RGB
       RAINBOW all the way around with a thin, slightly
       bloomed line in its centre. hubOff is Hub's
       lights-off — but LESS than ZayDark's: once the
       spectrum is in the house the wheel remains WHITE
       — LIT, at full strength — and it fades back on
       when you scroll away. */
    hubOff:0, hubRain:0, hubGlitch:0, hubGrey:0,
    /* houz: Hoüz's arrival signature state machine — mode
       idle → in (the keyhole opens, the liquid key grows,
       the pencil blueprint draws itself in section by
       section) → hold (the blueprint fades on its 4–5s
       clock, drawn from born in gelHouzSig, while the key
       STAYS — dropped by gravity to rest on the box) → out
       (only the absorb back into the box when the wheel
       scrolls away). t is the phase clock; born is the
       landing stamp; formedAt is stamped AT the landing
       itself, so the key's gravity fall runs from the
       first frame — it falls as it grows, never hanging
       stuck for a second first. */
    houz:{mode:'idle', t:0, born:-1e9, formedAt:-1, outMode:'fade',
      /* two-joint pendulum physics for the key (integrated in
         gelFrame): a1/v1 = the ring's swing at its contact point
         on the box, a2/v2 = the key's own swing at the ring —
         the key LAGS the ring; drop/dropVel = the gravity fall
         on an underdamped spring; sq/sqVel = the landing squash;
         lastVel/lastTop track wheel & drawer motion so real
         movement feeds the swing small impulses. */
      phys:{a1:-0.9, v1:0, a2:-0.9, v2:0, drop:0, dropVel:0, sq:0, sqVel:0, landed:false, lastVel:0, lastTop:0}},
    /* the four approved enhancements (Tucker, Dec 1, "yes all
       of it"): press = eased thumb pressure 0..1 with pressFrac
       the thumb's x as a fraction of the bar; wakes = ripples
       shed by fast dots [{xf, born, col, str}]; topL/topR =
       the top bar gradient's live inner stops (living
       gradient). Settle echo needs no state — it is driven
       off pulseAt, the landing stamp it shares with the
       landing signatures. */
    press:0, pressTarget:0, pressFrac:0.5, wakes:[], wakeLast:{},
    lastTopHubOff:0,
    /* Ridez SMOKE (Tucker, Dec 1): liquid-born smoke off
       the spinning tire — ridezSmoke is the live particle
       set [{x0,y0,vx,vy,born,life,col,kind}], spawned and
       drawn in drawGelBottom; smokeAcc is the spawn
       accumulator, tirePrevAng/tirePrevLand track the
       tire's spin speed and the brake-puff moment */
    ridezSmoke:[], smokeLast:0, smokeAcc:0, smokeLastSpawn:0, tirePrevAng:0, tirePrevLand:-1,
    topL:13, topR:87, lastTopStops:'' };
  /* the wheel starts on Placez (index 1) — the Hub is index 0 */
  for(var gi=0; gi<order.length; gi++){ gel.dotDisp.push(initialIndex); gel.dotVel.push(0); }
  var gelReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* the wheel has no ends: progress is never clamped. A discrete
     jump takes the SHORT way around — from Scenez, Placez is one
     step forward, not nine steps back. */
  function positionSlider(prog){
    /* a discrete jump (tap a world, dock nav, search result):
       the target moves and the gel spring carries the wheel
       there — lag, stretch, gather, settle. While a finger is
       dragging, the drag owns the target instead. */
    if(!gel.dragging) gel.target=gel.disp+circDelta(prog-gel.disp);
  }
  /* wheel geometry — Tucker's spacing, measured from the centre
     as a fraction of the way to the edge (half the bar):
       next world out ....... 45% of the way to the edge
       the one after that ... 85% of the way to the edge
     One curve passes through both points and the centre:
     frac(a) = .475a − .025a²  (a=1 → .45, a=2 → .85), so the
     steps gently compress outward like a rim passing across.
     Both bars share this geometry — same wheel, two POVs. */
  /* DEMO TUNE — SPACING: the whole curve stretched 20%
     (a=1 → 0.54, a=2 → 1.02), a rounder disc. */
  function wheelFrac(a){ return 0.57*a-0.03*a*a; }
  function wheelX(d, W, f){ var s=d<0?-1:1, a=Math.abs(d); return W/2 + s*(W/2)*wheelFrac(a); }
  function wheelInv(x, W, f){
    var o=(x-W/2)/(W/2); if(o===0) return 0; var s=o<0?-1:1, ao=Math.abs(o);
    /* invert .475a − .025a² = ao */
    var disc=0.3249-0.12*ao; if(disc<0)disc=0;
    var a=(0.57-Math.sqrt(disc))/0.06; return s*a;
  }
  function gelHexRgb(hex){
    var n=parseInt(hex.slice(1),16);
    return [ (n>>16)&255, (n>>8)&255, n&255 ];
  }
  var gelRgbCache={};
  /* WHEEL colour is not always the page colour: Gigz's PAGE
     primary is violet, but violet was never asked for on the
     wheel — there Gigz's colour is its acid #D4FF00, so the
     beam at Gigz gradients Needz green → acid → Glitz gold
     with NO violet in it, and the top bar's Gigz stop is acid
     too. Violet belongs only to Gigz's page chrome and to
     the $ cut-out in its dot. Every other world's wheel
     colour is its page accent, exactly as before. */
  function gelWheelAccent(key){ return worlds[key].wheel; }
  function gelColorAt(p, alpha){
    p=wrapProg(p);
    var i=Math.floor(p); if(i>NW-1)i=NW-1;
    var f=p-i; if(f<0)f=0; if(f>1)f=1;
    var ca=gelRgbCache[order[i]]||(gelRgbCache[order[i]]=gelHexRgb(gelWheelAccent(order[i])));
    var nb=order[wrapIdx(i+1)];
    var cb=gelRgbCache[nb]||(gelRgbCache[nb]=gelHexRgb(gelWheelAccent(nb)));
    var r=Math.round(ca[0]+(cb[0]-ca[0])*f), g=Math.round(ca[1]+(cb[1]-ca[1])*f), b=Math.round(ca[2]+(cb[2]-ca[2])*f);
    return 'rgba('+r+','+g+','+b+','+alpha+')';
  }
  function gelRgbAt(p){
    p=wrapProg(p);
    var i=Math.floor(p); if(i>NW-1)i=NW-1;
    var f=p-i; if(f<0)f=0; if(f>1)f=1;
    var ca=gelRgbCache[order[i]]||(gelRgbCache[order[i]]=gelHexRgb(gelWheelAccent(order[i])));
    var nb=order[wrapIdx(i+1)];
    var cb=gelRgbCache[nb]||(gelRgbCache[nb]=gelHexRgb(gelWheelAccent(nb)));
    return [ca[0]+(cb[0]-ca[0])*f, ca[1]+(cb[1]-ca[1])*f, ca[2]+(cb[2]-ca[2])*f];
  }
  /* ZayDark lights-off colour: once zdOff eases in, every colour
     on the wheel darkens toward black by its distance from the
     ZayDark stop — the red at the centre stays lit and HOT (a
     breath of orange heat in its heart), and the gradient runs
     red → dark as the neighbouring colours go off. At zdOff 0
     this is exactly gelColorAt. */
  function gelColorHot(p, alpha){
    /* HUB GREY (Tucker, Dec 1): while the comets feed
       the Hub, the wheel itself turns GREY under the
       glitch — every colour taken to a luminance grey,
       because the spectrum is in flight, not on the
       wheel. As the comets finish and the house takes
       the spectrum, the grey lets go into hubOff's
       white (the block below, folded in here so the
       two crossfade instead of stepping). Scrolling
       away fades full colour back on. */
    var hubGrey=gel.hubGrey||0;
    if(hubGrey>0.004 && (gel.zdOff||0)<=0.004 && (gel.azOff||0)<=0.004){
      var gbase=gelRgbAt(p);
      var glum=(gbase[0]*0.35+gbase[1]*0.50+gbase[2]*0.15)/255;
      var gv=92+78*glum;
      var grr=gbase[0]+(gv-gbase[0])*hubGrey;
      var ggg=gbase[1]+(gv-gbase[1])*hubGrey;
      var gbb=gbase[2]+(gv-gbase[2])*hubGrey;
      var hubOffG=gel.hubOff||0;
      if(hubOffG>0.004){
        var hgdist=Math.abs(circDelta(p-order.indexOf('hub')));
        var hgw=hubOffG*(0.90-0.28*gelSmooth(0,2.6,hgdist));
        var hgdim=1; /* the white stays LIT (Tucker, Dec 1): Hub's white carries no dim */
        grr=(grr+(255-grr)*hgw)*hgdim; ggg=(ggg+(255-ggg)*hgw)*hgdim; gbb=(gbb+(255-gbb)*hgw)*hgdim;
      }
      return 'rgba('+Math.round(grr)+','+Math.round(ggg)+','+Math.round(gbb)+','+alpha+')';
    }
    /* HUB lights-off, in the beam's gradient (Tucker,
       Dec 1): Hub's off is LESS than ZayDark's — the
       spectrum has been sucked up into the house, so the
       wheel remains WHITE — LIT: every colour is drawn toward
       white at full strength (no dim on Hub's white), whitest at the Hub
       stop and melting smoothly back through the gradient
       (the same smooth-falloff treatment as the off
       wheels below). Scrolling away eases hubOff back to
       0 and the colours fade back on. */
    var hubOff=gel.hubOff||0;
    if(hubOff>0.004 && (gel.zdOff||0)<=0.004 && (gel.azOff||0)<=0.004){
      var hrgb=gelRgbAt(p);
      var hdist=Math.abs(circDelta(p-order.indexOf('hub')));
      var hw=hubOff*(0.90-0.28*gelSmooth(0,2.6,hdist));
      var hdim=1; /* lit — see the grey block above */
      return 'rgba('+Math.round((hrgb[0]+(255-hrgb[0])*hw)*hdim)+','+Math.round((hrgb[1]+(255-hrgb[1])*hw)*hdim)+','+Math.round((hrgb[2]+(255-hrgb[2])*hw)*hdim)+','+alpha+')';
    }
    /* Afterz lights-off, in the beam's gradient: the same
       distance falloff as ZayDark's, run from the Afterz
       stop — but the darkening stops at NEAR off (a trace
       of the colour stays in the line) and the yellow at
       the centre stays lit. GRADIENT HELP (Tucker, Dec 1):
       the falloff is WIDE and smooth now — it starts at
       the lit stop itself and melts across nearly three
       stops, and the lit yellow BLEEDS warm into its
       neighbours as they go down, so the gradient reads
       as one melt (yellow → warm dim → near-off), never
       a step between a lit stop and a dead one. ZayDark
       below gets the same wide melt. */
    var azOff=gel.azOff||0;
    if(azOff>0.004 && (gel.zdOff||0)<=0.004){
      var argb=gelRgbAt(p);
      var adist=Math.abs(circDelta(p-order.indexOf('afterz')));
      var adark=azOff*gelSmooth(0.1,0.7,adist);
      var ano=gelNeonOff(argb,adark);
      var ar=ano[0], ag=ano[1], ab=ano[2];
      if(ar>255)ar=255; if(ag>255)ag=255; if(ab>255)ab=255;
      return 'rgba('+Math.round(ar)+','+Math.round(ag)+','+Math.round(ab)+','+alpha+')';
    }
    var off=gel.zdOff||0;
    if(off<=0.004) return gelColorAt(p, alpha);
    var rgb=gelRgbAt(p);
    var dist=Math.abs(circDelta(p-order.indexOf('zaydark')));
    /* DEMO TUNE: lights OFF — every colour but the red goes to
       black within half a stop of ZayDark (was a wide 2.7-stop
       melt that left the neighbours ~70% lit). */
    var dark=off*gelSmooth(0.1,0.7,dist);
    var heat=off*(1-gelSmooth(0,0.8,dist));
    var zno=gelNeonOff(rgb,dark);
    var r=zno[0]+30*heat;
    var g=zno[1]+10*heat;
    var b=zno[2]+2*heat;
    if(r>255)r=255; if(g>255)g=255; if(b>255)b=255;
    return 'rgba('+Math.round(r)+','+Math.round(g)+','+Math.round(b)+','+alpha+')';
  }
  /* DEMO TUNE — NEON OFF: a switched-off tube is not black; it
     is dark glass that still holds a trace of its colour. k is
     the off amount 0..1. */
  function gelNeonOff(c,k){
    return [c[0]*(1-k)+(c[0]*0.13+12)*k, c[1]*(1-k)+(c[1]*0.13+12)*k, c[2]*(1-k)+(c[2]*0.13+14)*k];
  }
  /* DEMO TUNE — WATER BALLOON: a side droplet as if both ends of
     a water balloon were pinched and pulled — a full belly, then
     concave necks drawn out long and thin until they ARE the
     beam (bh = the beam's half-thickness there). The profile is
     a gaussian on top of the beam, so the flanks curve inward
     the way stretched rubber does; travel leans the belly into
     its motion and drags the trailing neck longer. */
  function gelBalloonPath(ctx,cx,cy,rx,ry,bh,lean){
    var L=rx*1.55, N=28;
    var sL=rx*(0.5-0.12*lean), sR=rx*(0.5+0.12*lean);
    var belly=lean*rx*0.12;
    var top=[], bot=[];
    for(var i=0;i<=N;i++){
      var u=-L+2*L*i/N;
      var du=u-belly, sg=du<0?sL:sR;
      var h=bh+(ry-bh)*Math.exp(-(du*du)/(2*sg*sg));
      top.push([cx+u,cy-h]); bot.push([cx+u,cy+h]);
    }
    ctx.beginPath();
    ctx.moveTo(top[0][0],cy);
    for(var a=0;a<top.length;a++) ctx.lineTo(top[a][0],top[a][1]);
    ctx.lineTo(top[N][0],cy);
    for(var b=bot.length-1;b>=0;b--) ctx.lineTo(bot[b][0],bot[b][1]);
    ctx.closePath();
  }
  function gelRoundness(ad){ var r=1-Math.pow(Math.min(1,ad/2.6),1.5); return r<0?0:r; }
  function gelSmooth(a,b,x){ var t=(x-a)/(b-a); if(t<0)t=0; if(t>1)t=1; return t*t*(3-2*t); }
  /* ---- BLOOM TUNING (Tucker, Dec 1) ----
     Overall bloom on the fluid wheel is HALVED from the
     previous pass: bottom bar 16 → 8 (the top bar's 10 → 5
     went with its dots when they were removed — the top bar
     is now a pure gradient line with no dots to bloom).
     The CENTRE dot carries 10% MORE bloom than the rest of
     the wheel (×1.10). Bloom TAPERS with position on the
     wheel — full at the centre, falling smoothly to NONE
     at 91% of the way to the edge, i.e. 9% away from the
     edge there is no bloom left (pos is wheelFrac: 0 at
     centre, 1 at the edge). The selector (landing capsule)
     outline is 30% thinner and carries 10% LESS bloom
     than the centre dot (×0.90 of the centre value) —
     applied where the capsule is stroked below. ---- */
  var GEL_BLOOM_BOTTOM=8, GEL_BLOOM_TOP=5;
  function gelBloomBlur(pos,isCentre,base){
    var taper=1-gelSmooth(0,0.91,Math.min(1,pos));
    if(taper<=0) return 0;
    return base*taper*(isCentre?1.10:1);
  }
  /* ---- pinched-lens path — NOT a perfect oval. At pinch 0 this
     traces an ellipse; as pinch rises the two ends are pulled in
     tighter into the beam: the curve leaves each tip at a shallow
     angle (pointed, melted-in) instead of the ellipse's vertical
     tangent, the middle keeps its height, and the silhouette sits
     flatter / lower — a lens fused to the line. tailSide/tailAmt
     add the motion physics, BARELY: the side BEHIND the travel
     pinches a touch tighter (comet tail) and the leading side
     stays a touch rounder, so the dot leans into its motion
     without ever reading as an effect. ---- */
  function gelPinchPath(ctx,cx,cy,rx,ry,pinch,tailSide,tailAmt){
    var pL=pinch, pR=pinch;
    if(tailAmt>0){ if(tailSide>0){ pR+=tailAmt; pL-=tailAmt*0.55; } else if(tailSide<0){ pL+=tailAmt; pR-=tailAmt*0.55; } }
    if(pL<0)pL=0; if(pL>0.92)pL=0.92; if(pR<0)pR=0; if(pR>0.92)pR=0.92;
    var k=0.5523;
    ctx.beginPath();
    ctx.moveTo(cx-rx,cy);
    /* left tip → top centre */
    ctx.bezierCurveTo(cx-rx+rx*0.34*pL, cy-ry*(k-0.40*pL), cx-rx*k*(1-0.16*pL), cy-ry, cx, cy-ry);
    /* top centre → right tip */
    ctx.bezierCurveTo(cx+rx*k*(1-0.16*pR), cy-ry, cx+rx-rx*0.34*pR, cy-ry*(k-0.40*pR), cx+rx, cy);
    /* right tip → bottom centre */
    ctx.bezierCurveTo(cx+rx-rx*0.34*pR, cy+ry*(k-0.40*pR), cx+rx*k*(1-0.16*pR), cy+ry, cx, cy+ry);
    /* bottom centre → left tip */
    ctx.bezierCurveTo(cx-rx*k*(1-0.16*pL), cy+ry, cx-rx+rx*0.34*pL, cy+ry*(k-0.40*pL), cx-rx, cy);
    ctx.closePath();
  }
  /* ---- landing jello: after the wheel's pulse moment, a decaying
     squash-and-rebound wobble — wide & flat, then tall, then wide,
     each swing smaller — strongest at the centre, gentler on the
     neighbours, gone in ~0.9s. The dot settles INTO rest, it does
     not stop dead. ---- */
  function gelJello(now,ad){
    if(gelReduced) return null;
    /* DEMO TUNE — RIPPLING WOBBLE: the jello leaves the centre
       first and reaches each neighbour ~75ms later, so the
       wobble travels outward along the line. */
    var t=(now-gel.pulseAt)/1000 - ad*0.075; if(t<0||t>0.9) return null;
    var amp=Math.exp(-t*5.0)*0.15*(1-0.35*Math.min(1,ad/2));
    if(amp<0.004) return null;
    var w=Math.sin(t*27)*amp;
    return {sx:1+w, sy:1-w*0.9};
  }
  /* ---- SEAMLESS TWO-TONE DOTS (Glitz gold, Scenez blue) ----
     No hard white disc and no hard dot/beam seam:
     1) BLEND HALO — a soft radial fringe in the dot's own
        colour melts the droplet's edge into the fluid: full
        strength inside the dot (invisible there — same hue),
        dissolving to nothing outside it, so the dot becomes
        the beam with no seam line to see.
     2) SHEEN — the white is not a centre at all: a wide, flat
        lay of light across the dot's upper face (a radial
        GRADIENT, hottest at its heart, feathering to fully
        transparent at its edge), drawn from the dot's LIVE
        rx/ry — after velocity stretch, comet-tail pinch and
        the landing jello have already deformed them — so the
        sheen itself flexes, squashes and rebounds with the
        same gel animation as the rest of the wheel; it is
        part of that animation, not a sticker on top of it.
        And it is ARRIVAL-ONLY: it shines IN as the dot
        travels toward the centre — sweeping across the upper
        face as it brightens — sits full only at the centre,
        and disappears as the dot moves away, so by the
        second-dot spot the dot is solid colour again.
     Scenez's small red dot is REMOVED — red now lives only
     in Scenez's landing hearts (see the landing pulse). ---- */
  function gelBlendHalo(ctx,cx,cy,rx,ry,pinch,tailSide,tailAmt,rgb,alpha){
    gelPinchPath(ctx,cx,cy,rx*1.24,ry*1.24,pinch,tailSide,tailAmt);
    var gr=Math.max(rx,ry)*1.24; if(gr<1)gr=1;
    var g=ctx.createRadialGradient(cx,cy,gr*0.45,cx,cy,gr);
    g.addColorStop(0,'rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+','+(0.34*alpha)+')');
    g.addColorStop(0.78,'rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+','+(0.16*alpha)+')');
    g.addColorStop(1,'rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+',0)');
    ctx.fillStyle=g; ctx.fill();
  }
  function gelShine(ctx,cx,cy,rx,ry,pinch,tailSide,tailAmt,alpha,sheenIn){
    /* a SHEEN, not a core: much wider than it is tall, seated
       up-left across the dot's upper face, so the white reads
       as light lying ON the colour — never a white ball inside
       it. sheenIn (0..1) is the ARRIVAL factor the caller
       derives from the dot's distance from centre: as the dot
       travels in, the sheen sweeps in from the upper edge and
       brightens into its seat; travelling away it dims, slides
       back and is gone — the dot goes solid colour. */
    var srx=rx*0.46, sry=ry*0.22; if(srx<0.9||sry<0.6) return;
    var sx=cx-rx*(0.34-0.20*sheenIn), sy=cy-ry*0.30;
    gelPinchPath(ctx,sx,sy,srx,sry,pinch*0.4,tailSide,tailAmt*0.4);
    var gr=Math.max(srx,sry); if(gr<1)gr=1;
    var g=ctx.createRadialGradient(sx,sy,0,sx,sy,gr);
    g.addColorStop(0,'rgba(255,255,255,'+(0.92*alpha)+')');
    g.addColorStop(0.38,'rgba(255,255,255,'+(0.44*alpha)+')');
    g.addColorStop(0.72,'rgba(255,255,255,'+(0.11*alpha)+')');
    g.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=g; ctx.fill();
  }
  /* ---- Scenez landing heart: a heart outline drawn in a
     32-unit box, rotated TILTED TO THE LEFT (-0.30 rad). The
     stroke keeps a constant ~2px screen width (lineWidth is
     divided back out of the scale), and the caller drives it
     with the standard ripple's own growth and fade, slowed a
     touch, so the heart ripple IS the same ripple effect —
     in red (Scenez red #FF3355) and heart-shaped. The path
     builder is shared: the landing ripples stroke it, and
     Scenez's morphed SELECTOR (below) fills and strokes the
     very same heart, so the two can never drift apart. ---- */
  function gelHeartPath(ctx,cx,cy,size,rot){
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(rot);
    var k=size/16; if(k<0.05)k=0.05; ctx.scale(k,k);
    ctx.beginPath();
    ctx.moveTo(0,11);
    ctx.bezierCurveTo(-15,1,-13,-10,-6.5,-10.5);
    ctx.bezierCurveTo(-2.5,-10.8,0,-7.5,0,-4.5);
    ctx.bezierCurveTo(0,-7.5,2.5,-10.8,6.5,-10.5);
    ctx.bezierCurveTo(13,-10,15,1,0,11);
    ctx.closePath();
    return k;
  }
  function gelHeartStroke(ctx,cx,cy,size,rot,alpha){
    var k=gelHeartPath(ctx,cx,cy,size,rot);
    ctx.strokeStyle='rgba(255,51,85,'+alpha+')';
    ctx.lineWidth=2/k; ctx.stroke();
    ctx.restore();
  }
  /* the SELECTOR heart: the same heart the ripples use, filled
     faintly and stroked solid in Scenez red, with the capsule's
     own bloom allowance — what Scenez's landing capsule morphs
     into on arrival (drawn in the capsule block below) */
  function gelHeartSelector(ctx,cx,cy,size,rot,alpha,bloom){
    var k=gelHeartPath(ctx,cx,cy,size,rot);
    ctx.fillStyle='rgba(255,51,85,'+(0.08*alpha)+')'; ctx.fill();
    ctx.strokeStyle='rgba(255,51,85,'+alpha+')';
    ctx.lineWidth=1.6/k;
    if(bloom>0.15){ ctx.shadowColor='#ff3355'; ctx.shadowBlur=bloom; }
    ctx.stroke(); ctx.shadowBlur=0;
    ctx.restore();
  }
  /* ---- GIGZ COIN FLIP — SLOWED, WITH MORPHS ----
     Gigz's arrival: NO $ on the wheel at all — the $
     selector morph and the violet $ cut-out are both OUT.
     The selector box stays the NORMAL box around the dot,
     and the centre dot — the acid coin — FLIPS like a coin
     WITHIN the box on arrival, seated on the beam the whole
     time — no hop, nothing leaves the fluid.
     The flip is SLOWED (Tucker, Dec 1): ~3.4 seconds, two
     full turns on an ease-out clock from the landing stamp,
     so the spin starts brisk and unwinds gently into the
     landing. And IN ITS SPIN the coin MORPHS: each time it
     comes face-up it is wearing a different face — plain
     DOT, then a RECORD, then a MIC, then a HIGH HEEL, then
     back to DOT for the landing — the faces change while
     the coin is edge-on between them, the way a morph
     should. The faces are engravings: dark marks cut into
     the acid, drawn in the droplet loop from the live,
     flip-squashed rx/ry so they turn WITH the coin, fading
     out through each edge-on moment. Its bloom is the
     standard wheel bloom — no Gigz exception anywhere.
     EXTENDED (Tucker, Dec 1): two more faces join the
     sequence — FANCY LIPS and a PEACH — so the spin now
     runs three full turns over ~4.9s (DOT → RECORD → MIC
     → HEEL → LIPS → PEACH → DOT), and the spin has a
     SLIGHT SLOWDOWN at each icon: the phase warp below
     (a sine dent on the ease) drops the angular speed to
     ~45% exactly as each face comes face-up and hurries
     it through the edge-on crossings between faces, so
     every icon gets its little moment to read.
     EXTENDED AGAIN (Tucker, Dec 1): the MIC is TILTED,
     and two more faces join — MUSIC NOTES and a CAMERA —
     so the spin now runs four full turns over ~6.5s
     (DOT → RECORD → MIC → HEEL → LIPS → PEACH → NOTES →
     CAMERA → DOT), the warp's slowdown dent retuned to
     the eight face centres. ---- */
  function gelGigzFlip(now){
    if(gelReduced || gel.gigzLandAt<0) return {c:1, face:0, on:false};
    var ft=(now-gel.gigzLandAt)/6500; /* SLOWED + EXTENDED: four turns, eight faces */
    if(ft<0 || ft>=1) return {c:1, face:8, on:false};
    var fe=1-Math.pow(1-ft,2); /* easeOutQuad: a fairly even spin through the morphs — each face dwells longer than the one before — unwinding gently into the landing */
    var fw=fe - 0.55*Math.sin(2*Math.PI*8*fe)/(2*Math.PI*8); /* the slowdown warp: identity at each face centre (fe = k/8), slowest there, quickest edge-on */
    var ang=fw*Math.PI*8; /* four full turns = eight edge-on crossings */
    var face=Math.round(ang/Math.PI); if(face<0)face=0; if(face>8)face=8;
    return {c:Math.cos(ang), face:face, on:true};
  }
  /* the coin's faces, engraved in a 15.5-unit disc (the
     centre dot's own radius): 1 record, 2 mic (TILTED),
     3 heel, 4 fancy lips, 5 peach, 6 music notes,
     7 camera. Faces 0 and 8 are the plain dot — nothing
     drawn. The caller has already translated to the dot
     and scaled by the live rx/ry, so the engraving
     squashes edge-on with the coin itself. */
  function gelGigzFace(ctx, face){
    ctx.strokeStyle='rgba(26,32,6,0.88)';
    ctx.fillStyle='rgba(26,32,6,0.88)';
    ctx.lineWidth=1.5; ctx.lineCap='round'; ctx.lineJoin='round';
    if(face===1){ /* RECORD: rim, one groove, label hole */
      ctx.beginPath(); ctx.arc(0,0,9.4,0,Math.PI*2); ctx.stroke();
      ctx.globalAlpha*=0.55;
      ctx.beginPath(); ctx.arc(0,0,6.9,0,Math.PI*2); ctx.stroke();
      ctx.globalAlpha/=0.55;
      ctx.beginPath(); ctx.arc(0,0,2.5,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='#d4ff00';
      ctx.beginPath(); ctx.arc(0,0,0.85,0,Math.PI*2); ctx.fill();
    } else if(face===2){ /* MIC: grille head, neck, handle — TILTED (Tucker, Dec 1): the whole mic leans ~22° in its engraving, a mic mid-performance, not a mic at attention */
      ctx.save();
      ctx.translate(0,0.6); ctx.rotate(-0.38); ctx.translate(0,-0.6);
      ctx.beginPath(); ctx.arc(0,-4.6,4.6,0,Math.PI*2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-4.6,-4.6); ctx.lineTo(4.6,-4.6); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-3.9,-1.8); ctx.lineTo(3.9,-1.8); ctx.stroke();
      ctx.beginPath();
      if(ctx.roundRect) ctx.roundRect(-1.9,0.6,3.8,9.2,1.9); else ctx.rect(-1.9,0.6,3.8,9.2);
      ctx.fill();
      ctx.beginPath(); ctx.moveTo(-4.4,-0.4); ctx.quadraticCurveTo(0,3.4,4.4,-0.4); ctx.stroke();
      ctx.restore();
    } else if(face===3){ /* HIGH HEEL: a stiletto pump, filled */
      ctx.beginPath();
      ctx.moveTo(-9.2,3.4);
      ctx.quadraticCurveTo(-9.6,-0.6,-5.4,-1.2); /* toe up over the vamp */
      ctx.quadraticCurveTo(-1.2,-1.7,2.6,-4.9); /* the topline rising to the heel breast */
      ctx.quadraticCurveTo(5.6,-7.4,7.6,-7.6); /* heel top */
      ctx.lineTo(8.6,5.6); /* down the back of the stiletto */
      ctx.lineTo(5.9,5.6);
      ctx.quadraticCurveTo(5.2,1.2,3.4,-0.4); /* the heel's inner curve */
      ctx.quadraticCurveTo(0.4,2.2,-3.4,3.1); /* the arch */
      ctx.lineTo(-9.2,3.4);
      ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-9.4,5.6); ctx.lineTo(8.8,5.6); ctx.stroke(); /* the sole line */
    } else if(face===4){ /* FANCY LIPS: full lips, filled, with the acid mouth-line cut through and a sparkle at the corner */
      ctx.beginPath();
      ctx.moveTo(-9.4,0.2);
      ctx.bezierCurveTo(-6.2,-5.6,-3.4,-5.2,-1.2,-3.1); /* up to the left peak */
      ctx.bezierCurveTo(-0.4,-2.3,0.4,-2.3,1.2,-3.1); /* the cupid's-bow dip */
      ctx.bezierCurveTo(3.4,-5.2,6.2,-5.6,9.4,0.2); /* down from the right peak */
      ctx.bezierCurveTo(6.4,6.4,3.0,7.6,0,7.6); /* the lower lip, full */
      ctx.bezierCurveTo(-3.0,7.6,-6.4,6.4,-9.4,0.2);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle='#d4ff00'; ctx.lineWidth=1.15; /* the mouth line, cut in acid */
      ctx.beginPath();
      ctx.moveTo(-9.2,0.2);
      ctx.bezierCurveTo(-4.5,1.5,4.5,1.5,9.2,0.2);
      ctx.stroke();
      ctx.strokeStyle='rgba(26,32,6,0.88)';
      ctx.beginPath(); /* the fancy sparkle, top right */
      ctx.moveTo(7.6,-8.6); ctx.lineTo(8.15,-6.9); ctx.lineTo(9.8,-6.35); ctx.lineTo(8.15,-5.8); ctx.lineTo(7.6,-4.1); ctx.lineTo(7.05,-5.8); ctx.lineTo(5.4,-6.35); ctx.lineTo(7.05,-6.9);
      ctx.closePath(); ctx.fill();
    } else if(face===5){ /* PEACH: round fruit, cleft curving down from the top, a leaf at the stem */
      ctx.beginPath();
      ctx.moveTo(0,-7.2);
      ctx.bezierCurveTo(-6.8,-7.6,-9.6,-3.4,-9.3,1.2); /* left cheek */
      ctx.bezierCurveTo(-9.0,6.4,-4.6,9.6,0,9.6);
      ctx.bezierCurveTo(4.6,9.6,9.0,6.4,9.3,1.2); /* right cheek */
      ctx.bezierCurveTo(9.6,-3.4,6.8,-7.6,0,-7.2);
      ctx.stroke();
      ctx.beginPath(); /* the cleft */
      ctx.moveTo(0,-6.9);
      ctx.bezierCurveTo(-1.7,-2.5,-1.7,3.0,0.1,8.4);
      ctx.stroke();
      ctx.beginPath(); /* the leaf */
      ctx.moveTo(0.2,-7.3);
      ctx.bezierCurveTo(1.4,-11.0,5.6,-11.8,8.6,-10.2);
      ctx.bezierCurveTo(6.6,-7.2,2.8,-6.5,0.2,-7.3);
      ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(0,-7.0); ctx.lineTo(-0.6,-9.0); ctx.stroke(); /* the stem */
    } else if(face===6){ /* MUSIC NOTES: a beamed pair of eighth notes, filled — two heads, two stems, one beam across the tops */
      ctx.beginPath(); /* the beam, slanting up to the right */
      ctx.moveTo(-2.1,-5.6); ctx.lineTo(7.3,-7.5); ctx.lineTo(7.3,-4.7); ctx.lineTo(-2.1,-2.8);
      ctx.closePath(); ctx.fill();
      ctx.fillRect(-2.1,-5.6,1.7,10.6); /* left stem */
      ctx.fillRect(5.6,-7.5,1.7,10.9); /* right stem */
      ctx.beginPath(); ctx.ellipse(-3.9,6.2,3.1,2.3,-0.35,0,Math.PI*2); ctx.fill(); /* left head */
      ctx.beginPath(); ctx.ellipse(3.9,4.6,3.1,2.3,-0.35,0,Math.PI*2); ctx.fill(); /* right head */
    } else if(face===7){ /* CAMERA: body, top deck, a lens ringed in acid — say cheese */
      ctx.beginPath();
      if(ctx.roundRect) ctx.roundRect(-9.2,-3.4,18.4,12.6,2.4); else ctx.rect(-9.2,-3.4,18.4,12.6);
      ctx.stroke();
      ctx.beginPath(); /* the top deck / prism bump */
      ctx.moveTo(-3.4,-3.4); ctx.lineTo(-2.2,-6.6); ctx.lineTo(2.6,-6.6); ctx.lineTo(3.8,-3.4);
      ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(0.4,2.9,4.7,0,Math.PI*2); ctx.stroke(); /* the lens */
      ctx.beginPath(); ctx.arc(0.4,2.9,2.1,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='#d4ff00';
      ctx.beginPath(); ctx.arc(0.4,2.9,0.8,0,Math.PI*2); ctx.fill(); /* the glass glint, cut in acid */
      ctx.fillStyle='rgba(26,32,6,0.88)';
      ctx.beginPath(); ctx.arc(6.9,-1.2,1.05,0,Math.PI*2); ctx.fill(); /* the shutter dot */
    }
  }
  /* ---- Mizzed's magnifying glass: the selector box's
     fluid reshaped into the glass's SHAPE around the dot —
     a ring the dot sits inside, and a handle reaching
     down-right out of the ring, both stroked in Mizzed
     magenta with the selector's bloom allowance. NO LENS:
     the circle is never filled, there is no glass in it —
     the dot and the beam show straight through. handleP
     (0..1) grows the handle out of the ring as the morph
     settles. ---- */
  function gelMagnifierSelector(ctx,cx,cy,rad,handleP,alpha,bloom){
    ctx.save();
    ctx.globalAlpha=alpha;
    ctx.strokeStyle='#ff00ff';
    ctx.fillStyle='#ff00ff';
    ctx.lineWidth=2.2;
    ctx.lineCap='round';
    if(bloom>0.15){ ctx.shadowColor='#ff00ff'; ctx.shadowBlur=bloom; }
    ctx.beginPath(); ctx.arc(cx,cy,rad,0,Math.PI*2); ctx.stroke();
    if(handleP>0.02){
      var hx=cx+rad*0.7071, hy=cy+rad*0.7071;
      var hl=15*handleP;
      ctx.beginPath();
      ctx.moveTo(hx,hy);
      ctx.lineTo(hx+hl*0.7071, hy+hl*0.7071);
      ctx.stroke();
      /* the fluid neck where the handle leaves the ring */
      ctx.beginPath(); ctx.arc(hx,hy,2.5,0,Math.PI*2); ctx.fill();
    }
    ctx.shadowBlur=0;
    ctx.restore(); ctx.globalAlpha=1;
  }
  /* ---- Outzide's COMPASS (REDONE, Tucker, Dec 1 —
     "just make it a compass with a compass animation
     from the fluid; this sucks what's there"): the
     selector box's fluid reshapes into a real compass
     around the dot. THE BEZEL (this function): a double
     ring — outer ring at the selector's radius, a finer
     inner ring inside it, like a printed compass card —
     with TWELVE ticks (every 30°: cardinals long,
     intercardinals short, north's longest and marked
     with a small triangle in the bezel where the needle
     comes home) and its LETTERS in the fluid: N at the
     top and S at the bottom in Outzide orange, E and W
     at the sides in BLACK with a breath of orange halo
     so the black letterforms read against the dark
     wheel. THE NEEDLE (gelCompassNeedle, drawn OVER the
     droplet) is formed FROM THE FLUID and animated like
     it: see its own note. Both stay part of the beam
     like Scenez's heart and Mizzed's glass. ---- */
  function gelCompassSelector(ctx,cx,cy,rad,alpha,bloom){
    ctx.save();
    ctx.globalAlpha=alpha;
    ctx.strokeStyle='#ff7b00';
    ctx.lineCap='round';
    if(bloom>0.15){ ctx.shadowColor='#ff7b00'; ctx.shadowBlur=bloom; }
    /* the bezel: a double ring — the compass's case */
    ctx.lineWidth=2.2;
    ctx.beginPath(); ctx.arc(cx,cy,rad,0,Math.PI*2); ctx.stroke();
    ctx.lineWidth=0.8; ctx.globalAlpha=alpha*0.55;
    ctx.beginPath(); ctx.arc(cx,cy,rad-3.6,0,Math.PI*2); ctx.stroke();
    ctx.globalAlpha=alpha; ctx.lineWidth=1.6;
    /* ticks: twelve points, the cardinals long, the
       intercardinals short, north's longest of all */
    for(var tk=0; tk<12; tk++){
      var ta=tk*Math.PI/6;
      var tl=(tk===0)?5.6:((tk%3===0)?4.4:2.4);
      var r1=rad-4.6, r0=r1-tl;
      ctx.beginPath();
      ctx.moveTo(cx+Math.sin(ta)*r0, cy-Math.cos(ta)*r0);
      ctx.lineTo(cx+Math.sin(ta)*r1, cy-Math.cos(ta)*r1);
      ctx.stroke();
    }
    /* the north marker: a small filled triangle in the
       bezel at the top — the needle's home, marked
       before it arrives */
    ctx.beginPath();
    ctx.moveTo(cx, cy-(rad-1.0));
    ctx.lineTo(cx-2.6, cy-(rad-5.2));
    ctx.lineTo(cx+2.6, cy-(rad-5.2));
    ctx.closePath(); ctx.fillStyle='#ff7b00'; ctx.fill();
    ctx.shadowBlur=0;
    /* the letters, grown out of the same fluid, seated
       INSIDE the ring: N and S just inside the ring's top
       and bottom in orange; E and W at the ring's sides
       in black, given a soft orange halo so the black
       letterforms read against the dark wheel */
    ctx.font='800 9.5px "Barlow Condensed", sans-serif';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillStyle='#ff7b00';
    ctx.fillText('N', cx, cy-rad+10.5);
    ctx.fillText('S', cx, cy+rad-10.5);
    ctx.shadowColor='rgba(255,123,0,0.85)'; ctx.shadowBlur=5;
    ctx.fillStyle='#000000';
    ctx.fillText('E', cx+rad-4.5, cy);
    ctx.fillText('W', cx-rad+4.5, cy);
    ctx.shadowBlur=0;
    ctx.restore(); ctx.globalAlpha=1;
  }
  /* ---- The Outzide compass NEEDLE, drawn OVER the
     droplet, FORMED FROM THE FLUID (the redo, Dec 1):
     on arrival it EXTRUDES out of the dot's own
     substance — length growing from a plump droplet nub
     to the full needle across the first ~0.6s — and it
     stays liquid for its whole swing: the faster it
     flies the THINNER it stretches (and a breath longer,
     the way a droplet necks under motion), its TIP LAGS
     the root by a bend against the swing (a fluid flex,
     capped so it reads as flex and not a noodle), and
     as the spring settles it fattens back into a plump
     needle at rest. Two fluid kites off the pivot, like
     a real compass card: the NORTH half lit Outzide
     orange with a hot white core line running down it
     (light inside the fluid, following the bend), the
     SOUTH half the needle's dark half — near-black with
     the orange rim of the beam it was poured from. The
     swing itself is gelFrame's spring: tossed off-north
     on landing, sliding back and forth with jello decay,
     and it LANDS ON N — pointing at the top — where it
     rests while Outzide sits at centre. The pivot is a
     liquid cap seated dead centre, breathing a breath
     wider while the needle is flying. ---- */
  function gelCompassNeedle(ctx,cx,cy,alpha,now){
    var nd=gel.outzNeedle; if(!nd) return;
    var a=nd.a, v=nd.v||0;
    var form=1;
    if(gel.outzLandAt>0) form=gelSmooth(0.05,0.62,(now-gel.outzLandAt)/1000);
    if(form<0.02) return;
    var spd=Math.min(1, Math.abs(v)/5.5);
    var bend=Math.max(-0.38, Math.min(0.38, -v*0.045)); /* the tip trails the swing */
    var aT=a+bend; /* the tip's angle — the root's, flexed */
    var L=14.6*form*(1+0.10*spd); /* stretched a touch longer at speed */
    var wdt=4.9*form*(1-0.34*spd); /* and thinner — liquid under motion */
    var nx=Math.sin(a), ny=-Math.cos(a);
    var tx=Math.sin(aT), ty=-Math.cos(aT);
    var px=-ny, py=nx; /* the root's perpendicular */
    ctx.save();
    ctx.globalAlpha=alpha;
    /* the SOUTH half: the dark kite */
    ctx.beginPath();
    ctx.moveTo(cx+px*wdt*0.82, cy+py*wdt*0.82);
    ctx.quadraticCurveTo(cx-nx*L*0.40+px*wdt*0.30, cy-ny*L*0.40+py*wdt*0.30, cx-tx*L*0.74, cy-ty*L*0.74);
    ctx.quadraticCurveTo(cx-nx*L*0.40-px*wdt*0.30, cy-ny*L*0.40-py*wdt*0.30, cx-px*wdt*0.82, cy-py*wdt*0.82);
    ctx.closePath();
    ctx.fillStyle='rgba(12,9,7,0.94)'; ctx.fill();
    ctx.strokeStyle='rgba(255,123,0,0.75)'; ctx.lineWidth=0.9; ctx.stroke();
    ctx.shadowColor='#ff7b00'; ctx.shadowBlur=5*alpha;
    /* the NORTH half: the lit kite */
    ctx.beginPath();
    ctx.moveTo(cx-px*wdt*0.82, cy-py*wdt*0.82);
    ctx.quadraticCurveTo(cx+nx*L*0.42-px*wdt*0.34, cy+ny*L*0.42-py*wdt*0.34, cx+tx*L, cy+ty*L);
    ctx.quadraticCurveTo(cx+nx*L*0.42+px*wdt*0.34, cy+ny*L*0.42+py*wdt*0.34, cx+px*wdt*0.82, cy+py*wdt*0.82);
    ctx.closePath();
    ctx.fillStyle='#ff7b00'; ctx.fill();
    /* the hot core line down the north half, following
       the bend */
    ctx.beginPath();
    ctx.moveTo(cx+nx*1.5, cy+ny*1.5);
    ctx.quadraticCurveTo(cx+nx*L*0.45, cy+ny*L*0.45, cx+tx*L*0.80, cy+ty*L*0.80);
    ctx.strokeStyle='rgba(255,255,255,0.85)'; ctx.lineWidth=1.3; ctx.lineCap='round'; ctx.stroke();
    ctx.shadowBlur=0;
    /* the pivot: a liquid cap, breathing with the flight */
    var pr2=2.9+0.5*spd;
    ctx.beginPath(); ctx.arc(cx,cy,pr2,0,Math.PI*2); ctx.fillStyle='#ff7b00'; ctx.fill();
    ctx.beginPath(); ctx.arc(cx,cy,1.25,0,Math.PI*2); ctx.fillStyle='#ffffff'; ctx.fill();
    ctx.restore(); ctx.globalAlpha=1;
  }
  /* ---- Ridez's WAYPOINT: the selector box's fluid
     reshaped into a map pin around the dot — a circle
     lifted a touch off the dot (the dot sits inside the
     pin's circle part, wearing its tire markings), its
     sides sweeping down to a point below, stroked in
     Ridez violet with the selector's bloom allowance and
     staying part of the beam like the other morphs.
     pointP (0..1) grows the point out of the circle as
     the morph settles, the way the magnifier's handle
     grows out of its ring. ---- */
  function gelWaypointSelector(ctx,cx,cy,rad,pointP,alpha,bloom,col){
    col=col||'#8a3dff'; /* Ridez violet by default; Placez passes its white */
    ctx.save();
    ctx.globalAlpha=alpha;
    ctx.strokeStyle=col;
    ctx.lineWidth=2.2;
    ctx.lineCap='round'; ctx.lineJoin='round';
    if(bloom>0.15){ ctx.shadowColor=col; ctx.shadowBlur=bloom; }
    var ccx2=cx, ccy2=cy-rad*0.08;
    var tipY=ccy2+rad*(1.02+0.48*pointP);
    var a0=Math.PI*0.78, a1=Math.PI*2.22;
    var lx=ccx2+Math.cos(a0)*rad, ly=ccy2+Math.sin(a0)*rad;
    ctx.beginPath();
    ctx.moveTo(lx,ly);
    ctx.arc(ccx2,ccy2,rad,a0,a1,false); /* the long way over the top, ending lower-right */
    ctx.quadraticCurveTo(ccx2+rad*0.52, ccy2+rad*0.82, ccx2, tipY); /* right side down to the point */
    ctx.quadraticCurveTo(ccx2-rad*0.52, ccy2+rad*0.82, lx, ly); /* back up the left side */
    ctx.closePath();
    ctx.stroke();
    ctx.shadowBlur=0;
    ctx.restore(); ctx.globalAlpha=1;
  }
  /* ---- Ridez's TIRE SPIN: on arrival the tire SPINS
     and comes to a JELLO STOP (Tucker, Dec 1). The spin
     is a clock off the landing stamp, in the Gigz coin's
     family: two full turns on an ease-out cubic over
     ~1.9s — brisk off the line, unwinding as it settles —
     then the stop itself wobbles: a decaying rock of
     ±~11°, each swing smaller, gone in about a second,
     the wheel's jello language spoken in rotation. Two
     full turns land the tread exactly where it started,
     so the rest position never jumps. Under
     prefers-reduced-motion the tire never spins. ---- */
  function gelRidezTireAngle(now){
    if(gelReduced || gel.ridezLandAt<0) return 0;
    var t=(now-gel.ridezLandAt)/1000; if(t<0) return 0;
    var TURNS=Math.PI*4, T=1.9;
    if(t<T){ var p=t/T; return (1-Math.pow(1-p,3))*TURNS; }
    var u=t-T; if(u>1.1) return TURNS;
    return TURNS + Math.sin(u*24)*0.20*Math.exp(-u*4.2);
  }
  /* ---- Ridez's TIRE: simple CYAN markings on the
     centre dot itself — a sidewall ring near the rim,
     ten short tread ticks inside it, and a hub at the
     centre — that turn the violet dot into a tire while
     Ridez sits landed, drawn OVER the droplet inside
     the waypoint's circle (the way Outzide's needle is
     drawn over its dot). Cyan #00FFFF (Tucker, Dec 1 —
     supersedes the first orange call; it matches the
     cyan streaks and grid of the current Ridez hero).
     sel (0..1) fades the markings in with the morph and
     grows them out of the dot; rot is the spin angle
     from gelRidezTireAngle — the tread ticks ride it,
     so the tire visibly spins on arrival and rocks to
     its jello stop (ring and hub are circles: they read
     the same at any angle, the ticks carry the spin). ---- */
  function gelTireMarkings(ctx,cx,cy,rad,sel,rot){
    var R=rad*(0.80+0.20*sel);
    ctx.save();
    ctx.globalAlpha=0.95*sel;
    ctx.lineCap='round';
    /* CYAN AND WHITE (Tucker, Dec 1): the markings are
       cyan and white together — the sidewall ring in
       cyan, the tread ticks ALTERNATING cyan / white
       around the rim (so the spin reads as it turns),
       and a white hub at the centre */
    ctx.strokeStyle='#00ffff';
    ctx.shadowColor='#00ffff'; ctx.shadowBlur=4*sel;
    /* the sidewall ring */
    ctx.lineWidth=2.3;
    ctx.beginPath(); ctx.arc(cx,cy,R*0.96,0,Math.PI*2); ctx.stroke();
    /* the tread: simple short ticks around the rim,
       alternating cyan and white, riding the spin */
    ctx.lineWidth=2.1;
    for(var tk=0; tk<10; tk++){
      var ta=tk*Math.PI/5+0.31+(rot||0);
      ctx.strokeStyle=(tk%2===0)?'#00ffff':'#ffffff';
      ctx.shadowColor=(tk%2===0)?'#00ffff':'#ffffff';
      ctx.beginPath();
      ctx.moveTo(cx+Math.cos(ta)*R*0.68, cy+Math.sin(ta)*R*0.68);
      ctx.lineTo(cx+Math.cos(ta)*R*0.89, cy+Math.sin(ta)*R*0.89);
      ctx.stroke();
    }
    ctx.shadowBlur=0;
    /* the hub, in white */
    ctx.fillStyle='#ffffff';
    ctx.beginPath(); ctx.arc(cx,cy,R*0.20,0,Math.PI*2); ctx.fill();
    ctx.restore(); ctx.globalAlpha=1;
  }
  /* ---- Ridez SMOKE (Tucker, Dec 1): liquid-born smoke
     off the spinning tire, with burnout physics. While
     the tire SPINS, it flings droplets off its rim —
     each particle is born a tiny bright droplet of the
     fluid (cyan, white, or a whisper of pink — the
     trans-flag braid) that EVAPORATES as it flies: it
     swells, thins, and turns to vapour. The spawn rate
     FOLLOWS THE SPIN SPEED — thickest at the launch,
     thinning as the tire unwinds — and when the jello
     BRAKE bites at the stop, a last puff shakes loose.
     The smoke drifts BACKWARD off the top of the tire
     and a thin haze lingers a breath after the stop.
     Particles are integrated analytically from their
     birth stamp (drag + a breath of buoyancy), so the
     motion is smooth physics, never keyframes.
     WHERE IT DRAWS (Tucker, Dec 1 — layer law): on the
     FX OVERLAY, not in the wheel's canvas — in the
     canvas it sat clipped inside 56px, UNDER the sheet
     and its hero. drawFxOverlay calls gelRidezSmoke
     with the wheel-to-app offset, so the smoke pours
     up over the page. AND IT IS FLUID (Tucker, Dec 1):
     each particle renders as a wide, flat vapour mass,
     broader than the spacing between particles and
     stretched like the ZayDark steam masses, over a
     low haze ribbon hugging the wheel — so the masses
     overlap and merge into ONE continuous liquid body
     of smoke, never a spray of separate puffs. ---- */
  var gelSmokeCols=['0,255,255','0,255,255','255,255,255','255,255,255','245,169,192']; /* cyan, cyan, white, white, pink — the braid, pink a whisper */
  function gelRidezSmokeSpawn(cx,cy,now,n,spread){
    gel.smokeLastSpawn=now;
    for(var si=0; si<n; si++){
      if(gel.ridezSmoke.length>110) gel.ridezSmoke.shift();
      var sa=Math.random()*Math.PI*2;
      gel.ridezSmoke.push({
        x0:cx+(Math.random()-0.5)*10, y0:cy-11-Math.random()*4,
        vx:-(10+Math.random()*22)*(spread||1), vy:-(4+Math.random()*9),
        born:now+Math.random()*60, life:1000+Math.random()*900,
        col:gelSmokeCols[Math.floor(Math.random()*gelSmokeCols.length)],
        seed:Math.random()*7 });
    }
  }
  function gelRidezSmoke(ctx,now,offX,offY,cx,cy){
    var sm=gel.ridezSmoke;
    /* the BODY of the smoke: full while the tire is
       flinging droplets, thinning as the last of them
       evaporate — the haze ribbon is drawn at this
       strength, and outlives the last particle a breath */
    var body=0;
    if(gel.smokeLastSpawn && now-gel.smokeLastSpawn<1500) body=1-(now-gel.smokeLastSpawn)/1500;
    if(sm.length) body=Math.max(body, Math.min(1, sm.length/24));
    ctx.save();
    if(body>0.02){
      /* the haze ribbon: two low, wide LIQUID masses
         hugging the top of the wheel, cyan and white —
         the body the flung droplets feed and evaporate
         into, stretched flat like the steam wall's base */
      var rg1=ctx.createRadialGradient(cx-14,cy-13,0,cx-14,cy-13,58);
      rg1.addColorStop(0,'rgba(0,255,255,'+(0.10*body)+')');
      rg1.addColorStop(1,'rgba(0,255,255,0)');
      ctx.save(); ctx.translate(cx-14,cy-13); ctx.scale(1,0.30); ctx.translate(-(cx-14),-(cy-13));
      ctx.beginPath(); ctx.arc(cx-14,cy-13,58,0,Math.PI*2); ctx.fillStyle=rg1; ctx.fill(); ctx.restore();
      var rg2=ctx.createRadialGradient(cx+12,cy-15,0,cx+12,cy-15,52);
      rg2.addColorStop(0,'rgba(255,255,255,'+(0.09*body)+')');
      rg2.addColorStop(1,'rgba(255,255,255,0)');
      ctx.save(); ctx.translate(cx+12,cy-15); ctx.scale(1,0.30); ctx.translate(-(cx+12),-(cy-15));
      ctx.beginPath(); ctx.arc(cx+12,cy-15,52,0,Math.PI*2); ctx.fillStyle=rg2; ctx.fill(); ctx.restore();
    }
    for(var i=sm.length-1; i>=0; i--){
      var p=sm[i], age=(now-p.born)/1000;
      if(age<0) continue;
      if(age*1000>p.life){ sm.splice(i,1); continue; }
      var lf=age*1000/p.life;
      /* drag integration: position from velocity with
         exponential drag, plus buoyancy lifting the
         vapour as it ages and a slow sideways wander —
         computed in wheel-canvas coordinates, then
         mapped into the app by the caller's offset */
      var dr=(1-Math.exp(-age*1.5))/1.5;
      var x=offX+p.x0+p.vx*dr+Math.sin(age*2.1+p.seed)*3.5*lf;
      var y=offY+p.y0+p.vy*dr-5.5*age*age*0.5-2.5*age;
      var drop=age<0.16; /* born a droplet, then vapour */
      /* FLUID masses, not puffs: wide and flat, each
         broader than the gaps between them, swelling
         as they climb — neighbours merge sideways into
         one continuous body, the way the steam wall's
         masses do */
      var r=drop? 2.4+age*11 : 5.5+lf*18;
      var a=(drop?0.40:0.13)*(1-lf)*(1-lf*0.3);
      if(a<0.006) continue;
      var g=ctx.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,'rgba('+p.col+','+a+')');
      g.addColorStop(0.55,'rgba('+p.col+','+(a*0.45)+')');
      g.addColorStop(1,'rgba('+p.col+',0)');
      ctx.save(); ctx.translate(x,y); ctx.scale(1.45,0.72); ctx.translate(-x,-y);
      ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2);
      ctx.fillStyle=g; ctx.fill(); ctx.restore();
    }
    ctx.restore();
  }
  /* ---- Afterz's CRESCENT MOON: the selector box's fluid
     reshaped into a crescent around the dot — the eclipse
     moon of the Afterz hero, in Afterz yellow. The path is
     two arcs: the outer circle swept the long way around
     the dark side, the inner circle swept back to close
     the crescent's belly — one continuous outline, stroked
     solid. CENTERED (Tucker, Dec 1): the old -0.32 rad
     tilt is gone — the crescent stands upright, centred
     on the dot. CHANGE OF PLANS (Tucker, Dec 1, from his
     screenshot): the dot's fluid was to FILL the moon —
     dropped as too hard. The crescent stays wrapped
     around the centre dot exactly as it renders, with
     only its faint default wash inside, and a BLACK
     HOUSE ICON sits in the centre of the dot instead
     (gelAfterzHouse). It stays part of the beam like
     the other morphs (the caller lays the same tether,
     jello and pump breath). ---- */
  function gelCrescentSelector(ctx,cx,cy,rad,alpha,bloom,fillCol){
    ctx.save();
    ctx.translate(cx,cy);
    ctx.globalAlpha=alpha;
    var R=rad;
    ctx.beginPath();
    ctx.arc(0,0,R,-0.927,0.927,true); /* outer edge, the long way through the dark side */
    ctx.arc(R*0.42,0,R*0.82,1.349,Math.PI*2-1.349,false); /* inner edge back, closing the belly */
    ctx.closePath();
    ctx.fillStyle=fillCol||'rgba(255,221,0,0.10)'; ctx.fill();
    ctx.strokeStyle='#ffdd00'; ctx.lineWidth=2.0; ctx.lineCap='round'; ctx.lineJoin='round';
    if(bloom>0.15){ ctx.shadowColor='#ffdd00'; ctx.shadowBlur=bloom; }
    ctx.stroke(); ctx.shadowBlur=0;
    ctx.restore(); ctx.globalAlpha=1;
  }
  /* ---- Afterz's HOUSE ICON (Tucker, Dec 1 — the change
     of plans from his screenshot): a small BLACK HOUSE
     seated in the centre of the centre dot, inside the
     crescent — Afterz is the hosted house party, and the
     house marks the dot while Afterz sits landed. A
     solid silhouette (roof peak, eaves, walls) with a
     breath of the dot's own yellow standing in it as
     the door. Drawn over the droplet, fading with the
     crescent's own morph (azsel). ---- */
  function gelAfterzHouse(ctx,cx,cy,alpha){
    if(alpha<=0.01) return;
    var s=15.5; /* the glyph's half-extent — sized to sit inside the ~31px dot */
    ctx.save();
    ctx.globalAlpha=alpha;
    ctx.fillStyle='#000000';
    ctx.beginPath();
    ctx.moveTo(cx-s*0.52, cy+s*0.02); /* left eave */
    ctx.lineTo(cx, cy-s*0.55); /* the peak */
    ctx.lineTo(cx+s*0.52, cy+s*0.02); /* right eave */
    ctx.lineTo(cx+s*0.36, cy+s*0.02);
    ctx.lineTo(cx+s*0.36, cy+s*0.48); /* right wall down */
    ctx.lineTo(cx-s*0.36, cy+s*0.48); /* the floor */
    ctx.lineTo(cx-s*0.36, cy+s*0.02); /* left wall up */
    ctx.closePath(); ctx.fill();
    ctx.fillStyle='#ffdd00'; /* the door: the dot's own yellow standing in the black house */
    ctx.fillRect(cx-s*0.11, cy+s*0.14, s*0.22, s*0.34);
    ctx.restore(); ctx.globalAlpha=1;
  }
  /* ---- Afterz's SPOTLIGHT (Tucker, Dec 1): a beam of
     yellow light that WIDENS on the dot, flickers, and
     goes away — a nod to the beams of light that fall
     from the sky on the Afterz map. It reads as a SUBTLE
     SPOTLIGHT, not a harsh beam: a soft-edged cone from
     above and a soft pool where it lands. Inside the
     flicker it MOVES a little, like a follow-spot trying
     to centre on the dot — small hunting drifts and
     corrections — and at the end it STAYS ON steady for
     a breath, centred, before it goes away. Clocked off
     the Afterz landing stamp: flicker ~1.76s, steady
     breath to ~2.4s, gone by ~2.88s — the whole pass
     CUT BY 20% (Tucker, Dec 1), and the hunting motion
     runs from the very first frame (the hunt is phase-
     shifted so the spot is already off-centre and moving
     when it strikes on, never waking up late). Drawn in TWO parts
     (Tucker, Dec 1 — layer law: heroes sit on the far
     back layer and effects never go under them): the
     POOL stays in the bottom canvas just under the
     droplets, so the dot sits in its light; the CONE is
     drawn on the top-layer overlay (drawFxOverlay),
     falling the full height of the app, over the sheet
     and its hero header. ---- */
  function gelAfterzSpot(ctx,cx,cy,now,part,topY){
    if(gelReduced || gel.afterzLandAt<0) return;
    var t=(now-gel.afterzLandAt)/1000;
    if(t<0 || t>2.88) return;
    var fl;
    if(t<1.76){
      /* the flicker: a bright hunting light with dropouts */
      var q=Math.floor(t*13);
      var hh=Math.sin(q*127.1+311.7)*43758.5453; hh-=Math.floor(hh);
      fl=0.62+0.38*Math.sin(t*23)*Math.sin(t*7.3+1.1);
      if(hh<0.16) fl*=0.22; else if(hh<0.30) fl*=0.55;
      fl*=Math.min(1,t/0.2); /* it strikes on fast */
    } else if(t<2.4){
      fl=0.9+0.1*Math.sin(t*23)*Math.sin(t*7.3+1.1); /* nearly steady… */
      fl=0.55+0.45*gelSmooth(1.76,2.04,t)+ (fl-1)*0.2; /* …settling to full for the breath */
      if(fl>1)fl=1;
    } else {
      fl=1-gelSmooth(2.4,2.88,t); /* and away */
    }
    if(fl<=0.01) return;
    /* the hunt: drifts and corrections, largest inside
       the flicker, settling to centre as it steadies */
    var huntAmp=(t<1.76)?1:Math.max(0,1-(t-1.76)/0.4);
    /* the motion starts at the BEGINNING (Tucker, Dec 1):
       the hunt's lead sine is phase-shifted (+1.9), so at
       t=0 the spot is already ~7px off centre and moving —
       a follow-spot caught mid-correction from the first
       frame, not one that drifts awake over the flicker */
    var hunt=(Math.sin(t*2.3+1.9)*0.62+Math.sin(t*4.1+0.7)*0.38)*9*huntAmp;
    var bx=cx+hunt, ax=cx+hunt*0.35; /* the pool hunts more than the source */
    var ty=(topY==null ? -4 : topY); /* the cone's source height: the wheel canvas's top, or the app's top on the overlay */
    ctx.save();
    if(part!=='pool'){
      /* the cone: narrow above, widening onto the dot */
      var cg=ctx.createLinearGradient(0,ty,0,cy+2);
      cg.addColorStop(0,'rgba(255,240,170,0)');
      cg.addColorStop(0.55,'rgba(255,230,130,'+(0.05*fl)+')');
      cg.addColorStop(1,'rgba(255,221,0,'+(0.16*fl)+')');
      ctx.beginPath();
      ctx.moveTo(ax-3.5,ty); ctx.lineTo(ax+3.5,ty);
      ctx.lineTo(bx+25,cy+1); ctx.lineTo(bx-25,cy+1);
      ctx.closePath(); ctx.fillStyle=cg; ctx.fill();
    }
    if(part!=='cone'){
      /* the pool where the light lands on the dot */
      var pg=ctx.createRadialGradient(bx,cy,0,bx,cy,27);
      pg.addColorStop(0,'rgba(255,244,190,'+(0.30*fl)+')');
      pg.addColorStop(0.45,'rgba(255,221,0,'+(0.16*fl)+')');
      pg.addColorStop(1,'rgba(255,221,0,0)');
      ctx.save(); ctx.translate(bx,cy); ctx.scale(1,0.42); ctx.translate(-bx,-cy);
      ctx.beginPath(); ctx.arc(bx,cy,27,0,Math.PI*2);
      ctx.fillStyle=pg; ctx.fill(); ctx.restore();
    }
    ctx.restore();
  }
  /* ---- The Hub's HOUSE: the selector box's fluid
     reshaped into a house outline around the dot — roof
     peak, eaves, walls coming down to the beam — with a
     door arch drawn around the centre dot itself, so
     the dot IS the door (the logged-in home, and the dot
     has come home to it). Stroked in Hub white with the
     selector's bloom allowance, staying part of the beam
     like the other morphs — and once the house has
     sucked up the fed spectrum (rain, from gelFrame),
     the outline turns RGB rainbow all the way around
     with a thin, slightly bloomed line in its centre.
     size is the shared selector scale from the caller
     (jello and pump included). ---- */
  function gelHouseSelector(ctx,cx,cy,size,alpha,bloom,rain){
    var ov=size*1.34, ww=size*1.12, pk=size*1.18, ev=size*0.42, bs=size*0.52;
    rain=rain||0;
    ctx.save();
    ctx.globalAlpha=alpha;
    ctx.strokeStyle='#ffffff';
    ctx.fillStyle='rgba(255,255,255,'+(0.07*(1-rain*0.6))+')';
    ctx.lineWidth=2.1; ctx.lineCap='round'; ctx.lineJoin='round';
    if(bloom>0.15){ ctx.shadowColor='#ffffff'; ctx.shadowBlur=bloom; }
    ctx.beginPath();
    ctx.moveTo(cx-ov, cy-ev); /* left eave overhang */
    ctx.lineTo(cx, cy-pk); /* up to the peak */
    ctx.lineTo(cx+ov, cy-ev); /* down to the right eave */
    ctx.lineTo(cx+ww, cy-ev);
    ctx.lineTo(cx+ww, cy+bs); /* right wall down to the beam */
    ctx.lineTo(cx-ww, cy+bs); /* along the beam */
    ctx.lineTo(cx-ww, cy-ev); /* left wall up */
    ctx.closePath();
    ctx.fill();
    if(rain<0.99) ctx.stroke();
    /* THE RAINBOW (Tucker, Dec 1): the house has SUCKED
       UP the fed spectrum, and its outline turns RGB
       RAINBOW all the way around — the same house path
       stroked in a spectrum gradient that runs the full
       six and comes back to its start, crossfaded in
       over the white as gel.hubRain rises */
    if(rain>0.01){
      var rg=ctx.createLinearGradient(cx-ov,cy,cx+ov,cy);
      rg.addColorStop(0,'#ff3355'); rg.addColorStop(0.2,'#ff7b00');
      rg.addColorStop(0.4,'#ffd23d'); rg.addColorStop(0.58,'#2bff00');
      rg.addColorStop(0.76,'#0066ff'); rg.addColorStop(0.9,'#8a3dff');
      rg.addColorStop(1,'#ff3355');
      ctx.save();
      ctx.globalAlpha=alpha*rain;
      ctx.strokeStyle=rg;
      ctx.beginPath();
      ctx.moveTo(cx-ov, cy-ev);
      ctx.lineTo(cx, cy-pk);
      ctx.lineTo(cx+ov, cy-ev);
      ctx.lineTo(cx+ww, cy-ev);
      ctx.lineTo(cx+ww, cy+bs);
      ctx.lineTo(cx-ww, cy+bs);
      ctx.lineTo(cx-ww, cy-ev);
      ctx.closePath();
      ctx.stroke();
      /* the THIN LINE IN THE CENTRE, slightly bloomed:
         one hair of the same spectrum running through
         the house's middle — the gathered light, seated */
      ctx.lineWidth=1.1;
      ctx.shadowColor='#ffffff'; ctx.shadowBlur=Math.max(2,bloom*0.8);
      ctx.beginPath();
      ctx.moveTo(cx-ww, cy);
      ctx.lineTo(cx+ww, cy);
      ctx.stroke();
      ctx.restore();
    }
    /* the door: an arch framing the centre dot itself —
       its radius is the dot's own, so the dot fills the
       doorway exactly */
    ctx.globalAlpha=alpha;
    ctx.strokeStyle='#ffffff';
    ctx.lineWidth=2.1;
    var dw=size*0.84;
    ctx.beginPath();
    ctx.moveTo(cx-dw, cy+bs);
    ctx.lineTo(cx-dw, cy-size*0.05);
    ctx.arc(cx, cy-size*0.05, dw, Math.PI, 0);
    ctx.lineTo(cx+dw, cy+bs);
    ctx.stroke();
    ctx.shadowBlur=0;
    ctx.restore(); ctx.globalAlpha=1;
  }
  /* ---- Placez's WAYPOINT ICONS: inside the waypoint's
     circle, Placez's icons reshape into each other —
     FLUID morphing (Tucker, Dec 1: "I didn't say
     dissolving, this is fluid"): the substance of one
     icon squashes down into a wide low blob of itself
     and the next icon grows up out of that same blob,
     no fading between shapes. The sequence runs pin →
     heart → house off the landing stamp (~0.8s a shape),
     then the last shape melts down and a BLACK DOT
     grows out of it at the centre and STAYS while
     Placez sits landed. The glyphs are solid near-black
     silhouettes on the white dot, drawn over the droplet
     at the end of the frame like the tire and needle. ---- */
  function gelPlacezGlyph(ctx, which){
    ctx.beginPath();
    if(which===0){ /* map pin */
      ctx.arc(0,-1.8,4.4,0,Math.PI*2);
      ctx.moveTo(-3.9,0.6); ctx.lineTo(3.9,0.6); ctx.lineTo(0,8.8); ctx.closePath();
    } else if(which===1){ /* heart — a saved place */
      ctx.moveTo(0,7.6);
      ctx.bezierCurveTo(-10.5,0.7,-9.1,-7.4,-4.6,-7.7);
      ctx.bezierCurveTo(-1.8,-7.9,0,-5.2,0,-3.1);
      ctx.bezierCurveTo(0,-5.2,1.8,-7.9,4.6,-7.7);
      ctx.bezierCurveTo(9.1,-7.4,10.5,0.7,0,7.6);
      ctx.closePath();
    } else { /* house — a venue, a home */
      ctx.moveTo(0,-7.8); ctx.lineTo(8.2,-0.6); ctx.lineTo(5.9,-0.6);
      ctx.lineTo(5.9,7.6); ctx.lineTo(-5.9,7.6); ctx.lineTo(-5.9,-0.6);
      ctx.lineTo(-8.2,-0.6); ctx.closePath();
    }
    ctx.fill();
  }
  function gelPlacezRgb(ctx,cx,cy,t,sel){
    if(gelReduced || t<0 || t>3.4 || sel<=0.005) return;
    ctx.save();
    ctx.globalCompositeOperation='lighter';
    /* the spectrum ring: wraps the dot while the icons morph,
       spinning, its arc growing in then unwinding out */
    var env=Math.min(1,t/0.25)*(1-gelSmooth(2.3,2.9,t));
    if(env>0.01){
      var rot=t*5.2, R=21.5, span=Math.PI*2*Math.min(1,t/0.6);
      var segs=48;
      ctx.lineCap='round';
      for(var i=0;i<segs;i++){
        var a0=rot+span*i/segs, a1=rot+span*(i+1)/segs;
        var hue=(i/segs*360+t*240)%360;
        ctx.beginPath(); ctx.arc(cx,cy,R,a0,a1+0.02);
        ctx.strokeStyle='hsla('+hue+',100%,60%,'+(0.85*env*sel)+')';
        ctx.lineWidth=2.2; ctx.shadowColor='hsl('+hue+',100%,60%)'; ctx.shadowBlur=8;
        ctx.stroke();
      }
      ctx.shadowBlur=0;
    }
    /* the chromatic shockwave: as the black dot lands (2.4s),
       three rings — R, G, B — leave the dot a beat apart and split */
    var cols=['255,40,70','40,255,120','60,130,255'];
    for(var k=0;k<3;k++){
      var st=(t-2.4-k*0.05)/0.75;
      if(st<0||st>=1) continue;
      var rr=17+38*st;
      ctx.beginPath(); ctx.ellipse(cx+(k-1)*1.6*st*3,cy,rr,rr*0.62,0,0,Math.PI*2);
      ctx.strokeStyle='rgba('+cols[k]+','+(0.7*(1-st)*sel)+')';
      ctx.lineWidth=2.2*(1-st)+0.5; ctx.stroke();
    }
    ctx.restore();
  }
  function gelPlacezIcons(ctx,cx,cy,now,sel){
    if(sel<=0.005) return;
    var t=(gelReduced || gel.placezLandAt<0) ? 99 : (now-gel.placezLandAt)/1000;
    gelPlacezRgb(ctx,cx,cy,t,sel);
    ctx.save();
    ctx.globalAlpha=0.96*sel;
    ctx.fillStyle='#0a0b0e';
    if(t>=2.4){
      /* settled: the black dot at the centre — it grows
         out of the last morph's blob in the first 0.3s,
         then simply stays, part of the landed Placez dot */
      var dp=gelReduced?1:Math.min(1,(t-2.4)/0.3);
      var e=gelSmooth(0,1,dp);
      ctx.beginPath();
      ctx.ellipse(cx,cy,4.9*(0.55+0.45*e)*(1+0.22*(1-e)),4.9*(0.55+0.45*e)*(1-0.18*(1-e)),0,0,Math.PI*2);
      ctx.fill();
      ctx.restore(); ctx.globalAlpha=1;
      return;
    }
    var slot=Math.floor(t/0.8); if(slot>2)slot=2;
    var lt=t-slot*0.8, sx=1, sy=1;
    if(lt<0.28){ var p=gelSmooth(0,1,lt/0.28); sx=1.32-0.32*p; sy=0.22+0.78*p; }
    else if(lt>0.52){ var p2=gelSmooth(0,1,(lt-0.52)/0.28); sx=1+0.32*p2; sy=1-0.78*p2; }
    ctx.translate(cx,cy); ctx.scale(sx,sy);
    gelPlacezGlyph(ctx, slot);
    ctx.restore(); ctx.globalAlpha=1;
  }
  /* ---- Needz HEARTBEAT (EKG): one waveform, two jobs.
     gelQrs is a single heartbeat complex in s units (0 at
     the R peak): a small P bump, the Q dip, the sharp R
     spike, the S dip, the T bump, flat either side.
     In the beam loop it is stamped along the WHOLE wheel
     (side complexes + the centre) so the entire line
     becomes a heartbeat trace for the first few beats;
     in the selector block the same curve is traced across
     the box's width as the shape the box KEEPS after the
     rest of the line returns to normal. ---- */
  function gelQrs(s){
    function g(c,w){ var d=(s-c)/w; return Math.exp(-d*d); }
    return 0.16*g(-0.52,0.17) - 0.20*g(-0.13,0.075) + g(0,0.085) - 0.30*g(0.14,0.085) + 0.24*g(0.52,0.19);
  }
  function gelEkgSelector(ctx,cx,cy,alpha,bloom){
    ctx.save();
    ctx.globalAlpha=alpha;
    ctx.strokeStyle='#a6ff3e';
    ctx.lineWidth=2.2; ctx.lineCap='round'; ctx.lineJoin='round';
    if(bloom>0.15){ ctx.shadowColor='#a6ff3e'; ctx.shadowBlur=bloom; }
    ctx.beginPath();
    /* the kept shape is just 1x (Tucker, Dec 1): the
       original 19.5-unit throw — the 2x size belongs to
       the live beats running through the line, not to
       the shape the box settles with on the final stop */
    for(var px=-34; px<=34; px+=2){
      var y=cy-gelQrs(px/19)*19.5;
      if(px===-34) ctx.moveTo(cx+px,y); else ctx.lineTo(cx+px,y);
    }
    ctx.stroke();
    ctx.shadowBlur=0;
    ctx.restore(); ctx.globalAlpha=1;
  }
  /* ---- Glitz landing glitter: a fixed constellation of
     sparkles around the centre dot, each twinkling on its own
     phase and speed — a four-point star that swells as it
     flashes, white and Glitz gold alternating, with a tiny
     core spark — fading out over ~1.25s. Deterministic seed,
     so the burst is composed, never random noise. Entries:
     [angle, distance, size, phase, twinkle speed]. ---- */
  var gelSparks=[[-2.8,34,3.0,0.4,8],[-2.1,48,2.2,2.1,10],[-1.5,28,2.6,4.0,7],[-0.9,52,3.4,1.2,9],[-0.3,36,2.0,5.1,11],[0.4,46,2.8,2.8,8],[1.0,30,2.2,0.9,10],[1.6,50,3.1,3.6,7],[2.2,38,2.4,5.5,9],[2.8,44,2.0,1.9,11],[3.6,32,2.7,4.4,8],[4.3,49,2.3,0.2,10],[5.0,35,3.0,2.5,7],[5.7,43,2.1,3.9,9]];
  function gelSparkles(ctx,cx,cy,t){
    var fade=1-t/1.25; if(fade<=0) return;
    for(var si=0; si<gelSparks.length; si++){
      var sp=gelSparks[si];
      var tw=Math.sin(t*sp[4]+sp[3]); tw=tw<0?0:tw; tw=tw*tw*tw;
      var a=tw*fade; if(a<0.03) continue;
      var dist=sp[1]*(1+0.10*t);
      var x=cx+Math.cos(sp[0])*dist, y=cy+Math.sin(sp[0])*dist*0.72;
      var sz=sp[2]*(0.7+0.5*tw); if(sz<0.4) continue;
      ctx.save(); ctx.translate(x,y); ctx.rotate(sp[3]+t*1.5);
      ctx.beginPath();
      ctx.moveTo(0,-sz); ctx.lineTo(sz*0.28,-sz*0.28); ctx.lineTo(sz,0); ctx.lineTo(sz*0.28,sz*0.28);
      ctx.lineTo(0,sz); ctx.lineTo(-sz*0.28,sz*0.28); ctx.lineTo(-sz,0); ctx.lineTo(-sz*0.28,-sz*0.28);
      ctx.closePath();
      ctx.globalAlpha=a;
      ctx.fillStyle=(si%3===0)?'#ffce3d':'#ffffff';
      ctx.fill(); ctx.restore();
      ctx.beginPath(); ctx.arc(x,y,Math.max(0.6,sz*0.22),0,Math.PI*2);
      ctx.globalAlpha=a*0.9; ctx.fillStyle='#ffffff'; ctx.fill(); ctx.globalAlpha=1;
    }
  }

  /* ---- ZAYDARK LANDING SIGNATURE — flicker + steam ----
     ALL of it starts AT ARRIVAL (Tucker, Dec 1 — the old
     1-second delay is gone): the moment the wheel STOPS on
     ZayDark (zdLandAt is the landing moment, stamped in
     gelFrame alongside pulseAt), the light of the ENTIRE
     wheel flickers — the light drops hard, catches, surges,
     dips once more, and goes OUT, and stays out (gel.zdOff
     then holds the neighbours dark with only the red lit).
     The profile below is that flicker as [seconds after
     arrival, light level] keyframes, linearly interpolated
     frame by frame; gelFrame applies the one returned level
     to the wheel's canvases (element opacity) — so beam,
     droplets, capsule and shine all flicker as one light.
     The top colour bar never takes the level: it stays a
     plain moving gradient (Tucker, Dec 1).
     From the same arrival moment, steam rises off the wheel
     (gelSteam, drawn on the overlay canvas above the
     page): a WALL of steam across the WHOLE wheel, end
     to end — overlapping vapour masses of varying height
     and transparency that rise slowly and dissolve
     upward, dimming with the lights as they go off (see
     the steam wall below) — over about five seconds,
     then it's gone. Moving the
     wheel again cancels the signature (gelFrame clears
     zdLandAt), and under prefers-reduced-motion neither
     part runs. ---- */
  var gelZdFlickerKeys=[[0,1],[0.035,0.16],[0.075,0.10],[0.115,0.14],[0.155,0.80],[0.195,0.94],[0.235,0.30],[0.285,0.60],[0.345,0.93],[0.43,0.35],[0.55,0]];
  function gelZdFlicker(now){
    if(gelReduced || gel.zdLandAt<0) return 1;
    if(order[wrapIdx(Math.round(gel.disp))]!=='zaydark') return 1;
    var ft=(now-gel.zdLandAt)/1000; /* seconds since ARRIVAL — no delay */
    if(ft<0) return 1;
    if(ft>0.55) return 0; /* the flicker ends OFF — and stays off */
    for(var ki=1; ki<gelZdFlickerKeys.length; ki++){
      if(ft<=gelZdFlickerKeys[ki][0]){
        var k0=gelZdFlickerKeys[ki-1], k1=gelZdFlickerKeys[ki];
        var f=(ft-k0[0])/(k1[0]-k0[0]); if(f<0)f=0; if(f>1)f=1;
        return k0[1]+(k1[1]-k0[1])*f;
      }
    }
    return 1;
  }
  /* ---- Afterz's flicker: the SAME profile as ZayDark's
     (gelZdFlickerKeys — one landing language), but it
     lands at NEAR off, not off (Tucker, Dec 1): the last
     keyframe's 0 becomes 0.06, a faint trace of light
     that never quite reaches black, and past 0.55s
     gel.azOff takes over inside the drawing the way
     zdOff does — neighbours held near-off with a little
     of their bloom still breathing, the yellow lit. ---- */
  var gelAzFlickerKeys=gelZdFlickerKeys.map(function(k){ return [k[0], k[1]===0?0.06:k[1]]; });
  function gelAzFlicker(now){
    if(gelReduced || gel.afterzLandAt<0) return 1;
    if(order[wrapIdx(Math.round(gel.disp))]!=='afterz') return 1;
    var ft=(now-gel.afterzLandAt)/1000;
    if(ft<0) return 1;
    if(ft>0.55) return 0.06; /* near off — the hand-off level azOff holds in the drawing */
    for(var ki=1; ki<gelAzFlickerKeys.length; ki++){
      if(ft<=gelAzFlickerKeys[ki][0]){
        var k0=gelAzFlickerKeys[ki-1], k1=gelAzFlickerKeys[ki];
        var f=(ft-k0[0])/(k1[0]-k0[0]); if(f<0)f=0; if(f>1)f=1;
        return k0[1]+(k1[1]-k0[1])*f;
      }
    }
    return 1;
  }
  /* steam WALL (round 5, Tucker, Dec 1): the thin-stream
     render was wrong — still too invisible, and it read
     as separate thin lines. The steam is now a WALL
     running across the WHOLE wheel on the top layer:
     many wide, soft vapour masses standing in overlapping
     columns along the full width, merging into one
     continuous body of steam. Each column carries its
     OWN height and its OWN transparency (the deterministic
     table below), and each column's height breathes
     slowly, so the wall's top edge is an irregular,
     organic skyline and its density varies unevenly
     along its length — never a uniform curtain. The
     masses still RISE, slowly (the round-4 keepers):
     every column cycles soft masses upward through its
     own height, swelling wider and thinning as they
     climb, so the wall reads as one body of steam
     lifting off the wheel rather than little puff
     clouds. Because the masses overlap, their alphas
     accumulate — the wall is plainly more present than
     the old wisps (a lone wisp peaked at 0.22; the
     wall's dense spots stack well past that) while its
     edges still dissolve to nothing. Drawn on the
     full-app overlay canvas (drawZdSteamOverlay), ABOVE
     the scrollable area and its hero header, so the rise
     is never clipped by the wheel's own canvas, and it
     still gradients with the lights-off state below. */
  function gelSteamRand(n){ var x=Math.sin(n*127.1+311.7)*43758.5453; return x-Math.floor(x); }
  /* wall columns: [x as a fraction of the wheel's
     half-width, height factor, transparency factor,
     phase] — 26 columns spanning the full width, each
     one's height (0.55–1.17 of the wall's ~104px full
     rise) and density (0.5–1.05) its own, so no two
     stretches of the wall match */
  var gelSteamCols=[];
  for(var gci=0; gci<26; gci++){
    var gr1=gelSteamRand(gci*3+1), gr2=gelSteamRand(gci*3+2), gr3=gelSteamRand(gci*3+3);
    gelSteamCols.push([-0.97+(gci/25)*1.94+(gr1-0.5)*0.05, 0.55+0.62*gr2, 0.5+0.55*gr3, gr1*7.3+gr2*3.1]);
  }
  function gelSteam(ctx,cx,cy,now,halfW){
    var t=(now-gel.zdLandAt)/1000; /* seconds since ARRIVAL — no delay */
    if(t<0 || t>5.2) return;
    if(!halfW || halfW<40) halfW=44;
    /* the steam GRADIENTS WITH THE LIGHTS-OFF state: as
       gel.zdOff eases to 1 once the flicker ends, the steam
       dims toward a quarter of its lit strength and its
       colour cools from pale vapour to dark ash grey — it
       goes down with the lights, gradienting into the dark
       alongside the neighbour colours, instead of staying
       bright over a blacked-out wheel */
    var off=gel.zdOff||0; if(off<0)off=0; if(off>1)off=1;
    var dim=1-0.76*off;
    var cr=Math.round(232-112*off), cg=Math.round(238-110*off), cb=Math.round(244-106*off);
    /* the wall's own envelope: it swells in over the
       first half-second and dissolves across the last
       ~1.3s, so the whole signature is over by ~5.2s */
    var genv=Math.min(1,t/0.55)*Math.min(1,Math.max(0,(5.2-t)/1.3));
    if(genv<=0.01) return;
    /* a low, wide haze hugging the wheel — the wall's
       base, stretched across the wheel's FULL width, out
       of which the wall's masses lift */
    var baseEnv=genv;
    if(baseEnv>0.02){
      var bg=ctx.createRadialGradient(cx,cy-4,0,cx,cy-4,halfW);
      bg.addColorStop(0,'rgba('+cr+','+cg+','+cb+','+(0.09*baseEnv*dim)+')');
      bg.addColorStop(0.6,'rgba('+cr+','+cg+','+cb+','+(0.04*baseEnv*dim)+')');
      bg.addColorStop(1,'rgba('+cr+','+cg+','+cb+',0)');
      ctx.save(); ctx.translate(cx,cy-4); ctx.scale(1,0.30); ctx.translate(-cx,-(cy-4));
      ctx.beginPath(); ctx.arc(cx,cy-4,halfW,0,Math.PI*2);
      ctx.fillStyle=bg; ctx.fill(); ctx.restore();
    }
    /* THE WALL: for each column, three soft masses cycle
       upward through the column's own height, staggered
       a third of a cycle apart so the column is never
       empty; each mass is WIDER than the column spacing
       from birth, so neighbouring masses merge sideways
       into one continuous wall whose top edge and density
       are set by each column's own height and transparency
       factors — organic variation across the wall, not a
       curtain. Each mass swells wider and thinner as it
       climbs (a ~3.4s cycle through a 57–121px rise:
       ~17–36px/s depending on the column — slow, and
       rising the whole way), swaying a breath sideways
       as it goes. */
    var colW=(halfW*2)/gelSteamCols.length;
    for(var ci=0; ci<gelSteamCols.length; ci++){
      var col=gelSteamCols[ci];
      /* the column's height breathes slowly, so the
         wall's skyline never sits still or repeats */
      var colH=104*col[1]*(1+0.13*Math.sin(t*0.45+col[3]*1.7));
      for(var bk=0; bk<3; bk++){
        var p=(t/3.4+col[3]+bk/3)%1;
        var env=Math.sin(p*Math.PI); if(env<0.03) continue;
        var y=cy-5-p*colH;
        var r=colW*(1.1+0.9*p); /* radius grows as the mass rises and spreads */
        var x=cx+col[0]*halfW+Math.sin(t*0.55+col[3]*2.1+p*2.2)*5*p;
        var a=0.30*env*col[2]*genv*dim; /* per-mass peak; where masses overlap the wall stacks denser and reads — and the thinner columns stay thinner, by design. Still dimmed further as the lights go off */
        var g=ctx.createRadialGradient(x,y,0,x,y,r);
        g.addColorStop(0,'rgba('+cr+','+cg+','+cb+','+a+')');
        g.addColorStop(0.55,'rgba('+cr+','+cg+','+cb+','+(a*0.45)+')');
        g.addColorStop(1,'rgba('+cr+','+cg+','+cb+',0)');
        ctx.save(); ctx.translate(x,y); ctx.scale(1.3,0.78); ctx.translate(-x,-y);
        ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2);
        ctx.fillStyle=g; ctx.fill(); ctx.restore();
      }
    }
  }
  /* ---- ZAYDARK DEVIL HORNS — the red dot forms into the
     devil emoji: two horns GROW OUT OF THE FLUID of the
     centre circle dot, one at each upper side, in the dot's
     own token red so horn and dot read as one fluid shape —
     a small liquid neck swells at each horn's root where it
     leaves the circle, the horn rises and curls outward to
     its point, and the growth itself is gel: gel.devilP is
     sprung in gelFrame, so the horns overshoot a breath and
     settle with the wheel's jello language, and melt back
     into the dot when the wheel scrolls away. No face is
     drawn — the horns alone make the emoji read. Drawn in
     the bottom canvas over the centre droplet (the top bar
     is a pure gradient line with no dot to grow from). ---- */
  function gelDevilHorns(ctx,cx,cy,rad){
    var p=gel.devilP;
    if(p<=0.02) return;
    var grow=p>1.18?1.18:p;
    var h=16.5*grow, w=9.5*grow;
    ctx.save();
    ctx.fillStyle='#ff0000';
    ctx.shadowColor='#ff0000';
    ctx.shadowBlur=gelBloomBlur(0,true,GEL_BLOOM_BOTTOM)*grow*(1+1.3*(gel.zdOff||0)); /* horns share the red's +15% bloom once the lights are off */
    for(var hs3=-1; hs3<=1; hs3+=2){
      var bx=cx+hs3*rad*0.58, by=cy-rad*0.70;
      /* the liquid neck at the root — the fluid swelling
         where the horn leaves the circle */
      ctx.beginPath(); ctx.arc(bx,by+1.5,w*0.42,0,Math.PI*2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(bx-w*0.58, by+3.5);
      /* outer edge: up and out to the point */
      ctx.bezierCurveTo(bx-w*0.66, by-h*0.42, bx+hs3*w*0.22, by-h*0.76, bx+hs3*w*1.08, by-h);
      /* inner edge: back down toward the circle */
      ctx.bezierCurveTo(bx+hs3*w*0.30, by-h*0.50, bx+w*0.58, by-h*0.28, bx+w*0.58, by+3.5);
      /* the base closes in a shallow concave hug of the
         circle, so horn and dot share one silhouette */
      ctx.bezierCurveTo(bx, by-1.5, bx-w*0.22, by-1, bx-w*0.58, by+3.5);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  /* ---- HOÜZ ARRIVAL SIGNATURE — keyhole, liquid key,
     blueprint ----
     Landing on Hoüz (gel.houz is stamped at the stop in
     gelFrame) brings three things, all of one piece:
     1) A KEYHOLE opens in the centre of the centre dot — a
        dark round-over-slot silhouette seated dead centre.
     2) A liquid KEY grows out of the selector box from its
        BOTTOM-RIGHT corner, hanging on a small ring. Key and
        ring wear ONE gradient — Hoüz cyan at the top running
        to white at the bottom. GRAVITY takes it from the
        very start (Tucker, Dec 1 — the key was stuck for a
        second before falling; now it falls as it grows):
        it drops a short fall, rotating from its grown
        diagonal to a true hang, until the
        RING comes to rest on the selector box with the key
        hanging below it — landing with a jello squash, then
        swaying on the ring as a pendulum, each swing smaller,
        until it stops.
     3) A BLUEPRINT motif measures the box — but drawn like
        PENCIL SKETCHES, not drafting ink: hair-thin lines
        (0.6px) with a faint second pass offset a breath off
        the first, the way a pencil line doubles. And the
        sections are DRAWN IN at different times, as if a
        hand is sketching them: the corner brackets first
        (staggered corner to corner), then the dashed
        extension lines and the dimension line they carry,
        then the ruler ticks pacing the bottom edge one by
        one. The brackets still snap to the box's frame as
        they draw.
     Timing (Tucker, Dec 1, refined): the blueprint lives
     about 4–5 seconds and then FADES AWAY — but THE KEY
     STAYS, resting on the box, for as long as Hoüz sits at
     centre. Scroll away and the exit is an ABSORB instead:
     the key shrinks back into the corner it grew from, the
     keyhole closes first, any blueprint left dissolves —
     the liquid takes its key back. Drawn in the bottom
     canvas only, like the Glitz sparkles and Scenez hearts:
     the top bar is a pure gradient line with no dot to hold
     a keyhole. ---- */
  function gelHouzSig(ctx,cx,cy,now){
    var hz=gel.houz; if(hz.mode==='idle') return;
    var t=hz.t, a, g;
    if(hz.mode==='in'){
      a=Math.min(1,t/0.35);
      var gt=Math.min(1,t/0.85); g=1-Math.pow(1-gt,3);
    } else if(hz.mode==='hold'){ a=1; g=1; }
    else {
      var dur=hz.outMode==='absorb'?0.5:0.65;
      var op=Math.min(1,t/dur); if(op>=1) return;
      a=1-op;
      g= hz.outMode==='absorb' ? 1-op*op*(3-2*op) : 1;
    }
    if(a<=0.004) return;
    var age=(now-hz.born)/1000; if(age<0)age=0;
    var capHW=34, capHH=7.6; /* the capsule the dot lands on */
    /* --- the blueprint, measuring the box: pencil-thin
       sketch lines, drawn in section by section at
       different times. The brackets start wide and SNAP
       to the frame (an easeOutBack on the pad) while they
       draw. Section clocks, from the landing:
         brackets ......... 0.10s → 0.80s (corners staggered)
         extensions + dim . 0.60s → 1.35s
         ruler ticks ...... 1.10s → 1.80s (tick by tick)
       The whole motif fades on the 4–5s timing; the key
       below does NOT fade with it. --- */
    var bpFade=1-gelSmooth(4.0,4.9,age);
    var bpA=a*bpFade;
    if(bpA>0.004){
      var snap;
      if(hz.mode==='in'){
        var st=Math.min(1,t/0.8), c1=1.35;
        snap=1+(c1+1)*Math.pow(st-1,3)+c1*Math.pow(st-1,2);
      } else snap=1;
      var pad=9+(1-snap)*8; if(pad<8.2)pad=8.2;
      var bx0=cx-capHW-pad, bx1=cx+capHW+pad, by0=cy-capHH-pad, by1=cy+capHH+pad;
      var bl=9; /* bracket arm length */
      /* collect the sketch as segments, each carrying its
         own draw-in progress p (0 = not yet drawn, 1 = full)
         and a fixed pencil wobble so the line never sits
         machine-straight — the wobble is per-segment and
         constant, so the sketch doesn't shimmer frame to
         frame, it just reads hand-drawn */
      var segs=[], dsegs=[], csegs=[];
      function seg(list,x1,y1,x2,y2,p,wob){
        if(p<=0.004) return;
        if(p>1)p=1;
        list.push({x1:x1,y1:y1,x2:x1+(x2-x1)*p,y2:y1+(y2-y1)*p,
          mx:(x1+x2)/2+(wob||0), my:(y1+y2)/2-((wob||0)*0.6)});
      }
      var pBr=gelSmooth(0.10,0.80,age);
      var corners=[
        [bx0,by0, 1, 1, 0.35],[bx1,by0,-1, 1,-0.3],
        [bx1,by1,-1,-1, 0.3],[bx0,by1, 1,-1,-0.35]];
      for(var ci=0;ci<4;ci++){
        var cn=corners[ci], cp=Math.min(1,Math.max(0,pBr*1.35-ci*0.12));
        seg(segs, cn[0], cn[1]+cn[3]*bl, cn[0], cn[1], Math.min(1,cp*1.6), cn[4]);
        seg(segs, cn[0], cn[1], cn[0]+cn[2]*bl, cn[1], Math.min(1,Math.max(0,cp*1.6-0.6)), cn[4]*0.7);
      }
      var dimY=by0-5.5;
      var pDim=gelSmooth(0.60,1.35,age);
      var pExt=Math.min(1,pDim*2.2), pLine=Math.min(1,Math.max(0,pDim*2.2-0.7)), pHead=Math.min(1,Math.max(0,pDim*2.2-1.5));
      seg(dsegs, cx-capHW, cy-capHH-1, cx-capHW, dimY-2.5, pExt, 0.25);
      seg(dsegs, cx+capHW, cy-capHH-1, cx+capHW, dimY-2.5, pExt, -0.25);
      seg(segs, cx-capHW, dimY, cx+capHW, dimY, pLine, 0.2);
      seg(segs, cx-capHW, dimY+2.6, cx-capHW, dimY-2.6, pHead, 0);
      seg(segs, cx+capHW, dimY+2.6, cx+capHW, dimY-2.6, pHead, 0);
      seg(segs, cx-capHW, dimY, cx-capHW+4.4, dimY-1.7, pHead, 0);
      seg(segs, cx-capHW, dimY, cx-capHW+4.4, dimY+1.7, pHead, 0);
      seg(segs, cx+capHW, dimY, cx+capHW-4.4, dimY-1.7, pHead, 0);
      seg(segs, cx+capHW, dimY, cx+capHW-4.4, dimY+1.7, pHead, 0);
      var tickXs=[];
      for(var tx=bx0+6; tx<bx1-3; tx+=8.5) tickXs.push(tx);
      var pTick=gelSmooth(1.10,1.80,age);
      for(var ti=0;ti<tickXs.length;ti++){
        var tp=Math.min(1,Math.max(0,pTick*tickXs.length-ti));
        var ttl=((ti%2)===0)?5.5:3.8;
        seg(segs, tickXs[ti], by1+1.5, tickXs[ti], by1+1.5+ttl, tp, (ti%3-1)*0.2);
      }
      /* DRAFTING CENTERLINES (approved addition 2): a long-short
         dashed centre line through the keyhole and the dot,
         running a bit past the box on BOTH sides — horizontal
         and vertical — drawn outward from the centre as the
         sketch proceeds, fading with the blueprint. */
      var pCen=gelSmooth(0.35,1.05,age);
      if(pCen>0.004){
        var chW=(capHW+pad+8)*pCen, cvH=(capHH+pad+8)*pCen;
        csegs.push({x1:cx-chW,y1:cy,x2:cx+chW,y2:cy,mx:cx,my:cy});
        csegs.push({x1:cx,y1:cy-cvH,x2:cx,y2:cy+cvH,mx:cx,my:cy});
      }
      /* the pencil stroke itself: hair-thin, laid down
         twice — a main pass and a fainter ghost pass offset
         half a pixel, the double line a pencil leaves */
      ctx.save();
      ctx.lineWidth=0.6;
      ctx.lineCap='round';
      ctx.strokeStyle='rgba(165,233,255,0.9)';
      for(var pass=0;pass<2;pass++){
        ctx.globalAlpha=bpA*(pass===0?0.62:0.26);
        ctx.save();
        if(pass===1) ctx.translate(0.45,0.3);
        ctx.setLineDash([]);
        ctx.beginPath();
        for(var si=0;si<segs.length;si++){
          var sg=segs[si];
          ctx.moveTo(sg.x1,sg.y1); ctx.quadraticCurveTo(sg.mx,sg.my,sg.x2,sg.y2);
        }
        ctx.stroke();
        if(dsegs.length){
          ctx.setLineDash([2.5,2.5]);
          ctx.beginPath();
          for(var di2=0;di2<dsegs.length;di2++){
            var dg=dsegs[di2];
            ctx.moveTo(dg.x1,dg.y1); ctx.quadraticCurveTo(dg.mx,dg.my,dg.x2,dg.y2);
          }
          ctx.stroke();
          ctx.setLineDash([]);
        }
        if(csegs.length){
          ctx.setLineDash([8,3,2,3]); /* long-short drafting dash */
          ctx.beginPath();
          for(var ci2=0;ci2<csegs.length;ci2++){
            var cg=csegs[ci2];
            ctx.moveTo(cg.x1,cg.y1); ctx.lineTo(cg.x2,cg.y2);
          }
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.restore();
      }
      ctx.restore();
      /* SELF-WRITING DIMENSION NUMERALS (approved addition 1):
         as the dimension line finishes drawing, its measure
         writes itself in along it — digit by digit, pencil
         mono hand, each digit a breath wobbly and a touch
         rotated, fading with the sketch. The measure is the
         box's own width: 68. */
      var numStr='68';
      ctx.save();
      ctx.font='600 7px "JetBrains Mono", monospace';
      ctx.textAlign='center'; ctx.textBaseline='bottom';
      for(var ni=0;ni<numStr.length;ni++){
        var np=gelSmooth(0.95+ni*0.30, 1.30+ni*0.30, age);
        if(np<=0.004) continue;
        ctx.save();
        ctx.globalAlpha=bpA*np*0.85;
        ctx.translate(cx+(ni-(numStr.length-1)/2)*5.2, dimY-2.2);
        ctx.rotate((ni===0?-0.07:0.06)*np);
        ctx.fillStyle='rgba(165,233,255,0.95)';
        ctx.fillText(numStr[ni], 0, 0);
        ctx.restore();
      }
      ctx.restore();
    }
    /* --- the keyhole, dead centre of the centre dot --- */
    var khA=a*(hz.mode==='in'?gelSmooth(0,0.5,t):1);
    if(hz.mode==='out'&&hz.outMode==='absorb') khA*=Math.max(0,1-t/0.22);
    if(khA>0.02){
      ctx.save(); ctx.globalAlpha=khA;
      ctx.fillStyle='rgba(2,13,15,0.95)';
      ctx.beginPath(); ctx.arc(cx,cy-2.7,3.1,0,Math.PI*2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx-2.1,cy-1.4); ctx.lineTo(cx+2.1,cy-1.4);
      ctx.lineTo(cx+3.3,cy+4.7); ctx.lineTo(cx-3.3,cy+4.7);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    /* --- the liquid key itself is NOT drawn here any more:
       it lives on the TOP-LAYER overlay canvas (drawHouzKeyOverlay
       / gelHouzKeyDraw, below), so the hanging key and ring are
       never clipped by this 56px canvas and never hidden behind
       the bottom chrome they swing over. The keyhole and the
       blueprint stay here, seated on the dot and the box. --- */
  }
  /* ---- HOÜZ KEY, TOP LAYER — two-joint pendulum ----
     The key grows out of the box's liquid (the neck at the
     anchor), then gravity takes it on a TWO-JOINT pendulum
     integrated in gelFrame (gel.houz.phys):
       joint 1 — the RING pivots and rolls slightly at its
         contact point on the selector box;
       joint 2 — the KEY pivots again at the ring, so it LAGS
         the ring's motion, overshooting a breath after the
         ring has already turned.
     The timing is a real pendulum's: the swing speeds through
     the bottom of the arc and lingers at the extremes (the
     sin(angle) gravity term does that on its own), air drag
     grows with swing speed so the decay is non-uniform, and
     wheel/drawer motion feeds in small impulses. The drop is
     an underdamped spring: the ring falls, overshoots its
     rest a touch, and the landing fires the squash spring
     and a kick into joint 2. One gradient, cyan over white,
     for ring and key alike. */
  function gelHouzKeyDraw(ctx,ax,ay,now){
    var hz=gel.houz; if(hz.mode==='idle') return;
    var t=hz.t, a, g;
    if(hz.mode==='in'){
      a=Math.min(1,t/0.35);
      var gt=Math.min(1,t/0.85); g=1-Math.pow(1-gt,3);
    } else if(hz.mode==='hold'){ a=1; g=1; }
    else {
      var dur=hz.outMode==='absorb'?0.5:0.65;
      var op=Math.min(1,t/dur); if(op>=1) return;
      a=1-op;
      g= hz.outMode==='absorb' ? 1-op*op*(3-2*op) : 1;
    }
    if(a<=0.004 || g<=0.01) return;
    var ph=hz.phys;
    var drop=ph.drop*(hz.mode==='out'?a:1);
    var jx=1+ph.sq, jy=1-ph.sq;
    /* the liquid neck at the root: fullest while the key is
       still growing out of the box, and again as it melts
       back in — the key is the box's own liquid, drawn out */
    var neckR=3.8*(1-g);
    if(neckR>0.35){
      ctx.save(); ctx.globalAlpha=a;
      var nGrad=ctx.createLinearGradient(ax,ay-neckR-1,ax,ay+neckR+1);
      nGrad.addColorStop(0,'#00ffff'); nGrad.addColorStop(1,'#ffffff');
      ctx.beginPath(); ctx.arc(ax,ay,neckR+1.1,0,Math.PI*2);
      ctx.fillStyle=nGrad; ctx.fill(); ctx.restore();
    }
    ctx.save();
    ctx.globalAlpha=a;
    ctx.shadowColor='rgba(0,255,255,0.35)'; ctx.shadowBlur=5*a;
    var kGrad=ctx.createLinearGradient(ax,ay-4,ax,ay+30);
    kGrad.addColorStop(0,'#00ffff'); kGrad.addColorStop(1,'#ffffff');
    ctx.fillStyle=kGrad; ctx.strokeStyle=kGrad;
    /* joint 1: the ring at its contact point on the box —
       it rolls a little as it swings (a fraction of a1) */
    ctx.translate(ax,ay+drop);
    ctx.scale(Math.max(0.02,g*jx), Math.max(0.02,g*jy));
    ctx.save();
    ctx.rotate(ph.a1*0.45);
    ctx.beginPath(); ctx.arc(0,0,3.4,0,Math.PI*2);
    ctx.lineWidth=1.7; ctx.stroke();
    ctx.restore();
    /* joint 2: the key hangs from the ring's lower edge and
       swings on its own angle — the lag lives in the gap
       between a2 and a1 */
    ctx.translate(0,3.1);
    ctx.rotate(ph.a2-ph.a1*0.45);
    /* neck from the ring down to the bow */
    ctx.fillRect(-1.1,-0.6,2.2,3.4);
    /* the bow: a solid ring with its hole */
    ctx.beginPath();
    ctx.arc(0,7.4,4.9,0,Math.PI*2);
    ctx.arc(0,7.4,2.2,0,Math.PI*2);
    ctx.fill('evenodd');
    /* the shaft and its two teeth */
    ctx.fillRect(-1.6,11.2,3.2,11.4);
    ctx.fillRect(1.6,16.8,3.8,2.7);
    ctx.fillRect(1.6,20.4,3.0,2.7);
    ctx.restore();
  }

  /* ===== PHASE 1 — RETINA + SMOOTHNESS (migration plan,
     Dec 1): per-canvas DPR handling, before → after.
     BEFORE: all five canvases already sized through this
     one helper at min(3, devicePixelRatio) with the
     context scaled so drawing stays in CSS pixels — but
     every frame, for every canvas, it re-measured with
     getBoundingClientRect and re-fetched the context,
     and the three full-app overlays were sized, cleared
     and composited every frame even while their
     signatures were idle.
     AFTER: the DPR rule itself is unchanged (backing =
     CSS size × DPR, context scaled by DPR, all drawing
     in CSS pixels) and now runs through a resize
     generation: sizes are measured once and cached until
     a resize / orientation change / DPR change bumps the
     generation, contexts are fetched once and cached,
     the wheel's app-space metrics are measured once per
     frame and shared by the overlays, an overlay whose
     signature is idle is cleared ONCE and then hidden so
     the compositor drops its full-screen layer, and the
     one signature with a reduced-cost path is ZayDark's
     steam (below). Per canvas:
       #gelCanvas (wheel beam + droplets) .. cap 3, drawn every frame
       #gelTop (top grab strip) ............ cap 3, never drawn on —
                                             cleared once, not per frame
       #zdSteam (ZayDark steam wall) ....... cap 2 — REDUCED-COST PATH:
                                             vapour only (soft radial
                                             gradients, no hard edge
                                             anywhere in it), so its
                                             backing stops at 2x while
                                             every crisp layer keeps 3x
       #houzKey (Hoüz key + blueprint) ..... cap 3, idle-gated
       #fxTop (Afterz cone · Ridez smoke ·
               Hub comets + bokeh) ......... cap 3, idle-gated
     (Ridez's smoke has no canvas of its own: it draws on
     #fxTop, so the smoke overlay IS #fxTop.) The top
     colour bar is a CSS gradient and the heroes are
     artwork with srcset renditions — both resolution-
     independent, neither passes through here. */
  var gelSizeGen=0, gelDprSeen=window.devicePixelRatio||1, gelFrameNo=0, gelMxCache=null;
  function gelBumpSizeGen(){ gelSizeGen++; gelMxCache=null; }
  const resizeEvents = new AbortController();
  if(window.addEventListener){
    window.addEventListener('resize', gelBumpSizeGen, {signal: resizeEvents.signal});
    window.addEventListener('orientationchange', gelBumpSizeGen, {signal: resizeEvents.signal});
    if(window.visualViewport) window.visualViewport.addEventListener('resize', gelBumpSizeGen, {signal: resizeEvents.signal});
  }
  function gelSizeCanvas(cv, cap){
    var rawDpr=window.devicePixelRatio||1;
    if(rawDpr!==gelDprSeen){ gelDprSeen=rawDpr; gelBumpSizeGen(); }
    var dpr=Math.min(cap||3, rawDpr);
    var cached=cv._gelSize;
    if(cached && cached.gen===gelSizeGen && cached.dpr===dpr){
      cached.ctx.setTransform(dpr,0,0,dpr,0,0);
      return cached;
    }
    var r=cv.getBoundingClientRect(); if(r.width<10 || r.height<1) return null;
    var w=Math.round(r.width*dpr), h=Math.round(r.height*dpr);
    if(cv.width!==w||cv.height!==h){ cv.width=w; cv.height=h; cv._gelDrawn=false; /* a resize clears the canvas itself */ }
    var ctx=cv._gelCtx||(cv._gelCtx=cv.getContext('2d'));
    if(!ctx) return null;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    var sized={ctx:ctx, W:r.width, H:r.height, dpr:dpr, gen:gelSizeGen};
    cv._gelSize=sized;
    return sized;
  }
  /* the wheel's place in the app, measured ONCE per frame
     and shared by every overlay (before: each overlay
     re-measured both rects itself, every frame) */
  function gelWheelMetrics(){
    if(gelMxCache && gelMxCache.frame===gelFrameNo) return gelMxCache;
    var gr=gelCanvas.getBoundingClientRect(), ar=appEl.getBoundingClientRect();
    if(gr.width<10) return null;
    gelMxCache={frame:gelFrameNo, ox:gr.left-ar.left, oy:gr.top-ar.top,
      cx:gr.left-ar.left+gr.width/2, cy:gr.top-ar.top+gr.height/2-3.2, halfW:gr.width/2};
    return gelMxCache;
  }
  /* an idle overlay's last job: if it drew before, size it
     and clear it exactly once; then hide it so the
     compositor drops the full-screen layer entirely.
     Returns true when the caller should do nothing more
     this frame. An already-transparent canvas re-cleared
     60x a second was the frame budget's biggest leak —
     the signatures themselves are all bounded (26 steam
     columns, <=110 smoke particles, 6 comets). */
  function gelOverlayIdle(cv, cap){
    if(cv._gelDrawn){
      var s=gelSizeCanvas(cv, cap); if(!s) return true;
      s.ctx.clearRect(0,0,s.W,s.H);
      cv._gelDrawn=false;
    }
    if(cv._gelHidden!==true){ cv._gelHidden=true; cv.style.visibility='hidden'; }
    return true;
  }
  function gelOverlayShow(cv){
    if(cv._gelHidden){ cv._gelHidden=false; cv.style.visibility='visible'; }
  }
  function drawGelBottom(){
    var s=gelSizeCanvas(gelCanvas); if(!s) return;
    var ctx=s.ctx, W=s.W, H=s.H, cy=H/2, F=0.185;
    ctx.clearRect(0,0,W,H);
    /* HUB GLITCH (Tucker, Dec 1): while Hub's spectrum
       feeds run, the whole wheel GLITCHES — a quantised
       jitter that jumps the drawing sideways in slices
       of time, its strength carried by gel.hubGlitch
       from gelFrame (the transform is re-seated by
       gelSizeCanvas every frame, so the jump never
       accumulates) */
    if((gel.hubGlitch||0)>0.02 && !gelReduced){
      var gtq=Math.floor(performance.now()/47);
      var gh1=Math.sin(gtq*127.1)*43758.5453; gh1-=Math.floor(gh1);
      var gh2=Math.sin(gtq*311.7)*43758.5453; gh2-=Math.floor(gh2);
      ctx.translate((gh1-0.5)*7*(gel.hubGlitch||0), (gh2-0.5)*2.5*(gel.hubGlitch||0));
    }
    var disp=gel.disp;
    /* DEMO TUNE — SHARED PHYSICS: the gel sloshes with the
       drawer. gel.slosh (px) is a damped spring driven by the
       sheet's acceleration (see gelFrame); the whole beam bows
       with it, most at the centre, and the droplets ride it. */
    var slosh=gel.slosh||0;
    function arcY(x){ var t=(x-W/2)/(W/2); return cy - 3.2*(1-t*t) + slosh*(1-0.55*t*t); }
    /* DEMO TUNE — PASS SIGNATURE: while scrubbing, each world
       that crosses the centre gets a short touch of its colour
       (a quick ring and a breath of bloom) instead of its full
       arrival; the full arrival plays only once the wheel rests. */
    if(!gelReduced && gel.passAt>0){
      var pst=(performance.now()-gel.passAt)/340;
      if(pst>=0 && pst<1){
        var prgb=gelRgbCache[gel.passKey]||(gelRgbCache[gel.passKey]=gelHexRgb(gelWheelAccent(gel.passKey)));
        var pcx=W/2, pcy=arcY(pcx);
        var pfl=ctx.createRadialGradient(pcx,pcy,0,pcx,pcy,22);
        pfl.addColorStop(0,'rgba('+prgb[0]+','+prgb[1]+','+prgb[2]+','+(0.28*(1-pst))+')');
        pfl.addColorStop(1,'rgba('+prgb[0]+','+prgb[1]+','+prgb[2]+',0)');
        ctx.beginPath(); ctx.arc(pcx,pcy,22,0,Math.PI*2); ctx.fillStyle=pfl; ctx.fill();
        ctx.beginPath(); ctx.ellipse(pcx,pcy,13+15*pst,(13+15*pst)*0.62,0,0,Math.PI*2);
        ctx.strokeStyle='rgba('+prgb[0]+','+prgb[1]+','+prgb[2]+','+(0.5*(1-pst))+')';
        ctx.lineWidth=1.6*(1-pst)+0.4; ctx.stroke();
      }
    }
    /* ZAYDARK STRETCH (ZayDark only): while zdWide eases in,
       every x on the wheel is pushed away from centre — the
       whole wheel stretches wider — and the beam/droplet
       thickness thins (beamHalfAt and the droplet ry read
       zdW). No other world ever sees this transform. */
    var zdW=gel.zdWide||0;
    /* DEMO TUNE — TAFFY: after a fast release the spring
       overshoots its stop; gel.taffy (signed, eased in gelFrame)
       pulls the leading side of the wheel out like taffy and
       thins it, then it snaps back as the overshoot returns. */
    var taffy=gel.taffy||0, tSg=taffy<0?-1:1, tAm=Math.abs(taffy);
    function sx(x){
      var bx=zdW>0.004 ? W/2+(x-W/2)*(1+0.14*zdW) : x;
      if(tAm>0.01){ var u=(bx-W/2)/(W/2); if(u*tSg>0) bx+=tSg*tAm*W*0.07*u*u; }
      return bx;
    }
    /* NEEDZ HEARTBEAT centreline: while gel.ekgBeam is up
       (the first few beats after a Needz landing), the
       beam's centreline is displaced by the heartbeat
       waveform — complexes at both sides AND at the centre
       (the box is part of the line then) — so the ENTIRE
       wheel reads as one EKG trace. The amplitude breathes
       with each beat (gel.ekgBeat). The centre DOT does not
       ride this offset (see the droplet loop): it stays put
       while the line beats around it. */
    var nek=gel.ekgBeam||0, nbeat=gel.ekgBeat||0;
    function ekgOff(x){
      if(nek<=0.004) return 0;
      var u=(x-W/2)/(W/2);
      /* the heartbeat runs 2x LARGER (Tucker, Dec 1):
         11.5 → 23 units of throw — the trace that goes
         through the (now much smaller) centre dot beats
         twice as tall while the beats run. The shape the
         box keeps on the final stop is just 1x — that
         lives in gelEkgSelector at its original throw.
         PEAKS (Tucker, Dec 1): like a real monitor, a
         peak GROWS as the pulse — the writing head —
         reaches it, and the CENTRE complex runs 2–3x
         the side complexes: the sides stand at 0.36 of
         the throw, the centre at 0.88 (≈2.4x), and each
         surges as the head crosses it (the head crosses
         u=-0.63 / 0 / +0.63 at beat phases ≈0.09 /
         0.225 / 0.36 — the sweep the trace below is
         drawn with). A soft knee at the top keeps the
         surging centre spike on the glass. */
      var eph2=gel.ekgPhase||0;
      function ekgPulse(c){ var d=(eph2-c)*4.2; return Math.exp(-d*d); }
      var tot=gelQrs((u+0.63)/0.17)*0.58*(1+0.50*ekgPulse(0.09))
            + gelQrs((u-0.63)/0.17)*0.58*(1+0.50*ekgPulse(0.36))
            + gelQrs(u/0.19)*1.92*(1+0.75*ekgPulse(0.225));
      var th=23*nek*tot;
      if(th>48) th=48+(th-48)*0.3; else if(th<-48) th=-48+(th+48)*0.3;
      return -th;
    }
    /* ---- the beam: one continuous fluid curve. Thickness is
       fattest at the centre, gathers (swells) as it approaches
       each droplet, necks thin between droplets when the wheel
       is moving fast — and the END TAPER now comes in SOONER
       and runs thinner: the profile starts giving up its
       thickness just past the first world and the taper takes
       the line to nothing exactly at the screen edge (offset
       2.41 on the wheel curve, where wheelFrac reaches 1), with
       the colour gradient dissolving over the same stretch —
       no joins, no blunt tip, no pill segments, and no wide
       band lingering at the ends. Colour is the world-to-world
       gradient of the tokens themselves. ---- */
    var speed=Math.min(1, Math.abs(gel.vel)*0.55);
    var neck=1-0.38*speed;
    /* the line's own half-thickness at wheel offset a — shared
       with the droplets, whose thickness must land exactly on
       this at 90% of the way to the edge */
    function beamHalfAt(a){
      var p=Math.exp(-(a*a)/4.2);
      return (0.45+2.9*p)*(1-gelSmooth(1.6,2.41,a))*(1-0.36*zdW); /* thinner on ZayDark */
    }
    function beamAlphaAt(a){ return 0.95*(1-gelSmooth(1.7,2.41,a)); }
    var topPts=[], botPts=[], ekgPts=[];
    for(var d=-2.6; d<=2.601; d+=0.06){
      var x=sx(wheelX(d,W,F)), y=arcY(x)+ekgOff(x);
      if(nek>0.004) ekgPts.push([x,y]);
      var ad=Math.abs(d);
      var prof=Math.exp(-(d*d)/4.2);
      var taper=1-gelSmooth(1.6,2.41,ad);
      var half=beamHalfAt(ad);
      for(var i=0;i<order.length;i++){
        var od=circDelta(i-disp), dd=d-od;
        half+=gelRoundness(Math.abs(od))*1.5*Math.exp(-(dd*dd)/0.035)*taper;
      }
      half*= (1-(1-neck)*(1-prof));
      /* THUMB-PRESSURE SWELL (enhancement 1): while a thumb
         drags the wheel, the fluid swells slightly under it —
         a soft gaussian bulge in the beam centred on the
         thumb's x — and relaxes away on release (gel.press is
         eased in gelFrame / the drag handlers). */
      if(gel.press>0.01 && !gelReduced){
        var pdx=x-(gel.pressFrac*W);
        /* DEMO TUNE — POOLING: the longer the thumb holds, the
           more fluid pools under it (pressHold 0..1 over ~1.2s):
           a taller, wider swell */
        var ph=gel.pressHold||0;
        half+=1.7*gel.press*(1+1.3*ph)*Math.exp(-(pdx*pdx)/(2312*(1+1.6*ph)));
      }
      /* DEMO TUNE — RELEASE REBOUND: letting go springs the pooled
         fluid back with a decaying wobble where the thumb was */
      if(!gelReduced && gel.releaseAt>0){
        var rt=(performance.now()-gel.releaseAt)/1000;
        if(rt<0.9){
          var rdx=x-(gel.releaseFrac*W);
          half+=gel.releaseAmp*2.2*Math.exp(-rt*5.5)*Math.sin(rt*26)*Math.exp(-(rdx*rdx)/3400);
        }
      }
      /* DEMO TUNE — TOUCHING DROPLETS: when two neighbours'
         springs carry them closer than their rest spacing, the
         fluid bridges between them (a neck swelling at the
         midpoint); pulled further apart than rest, the line
         thins there instead, until the pair snaps apart. */
      if(!gelReduced){
        for(var bi=0; bi<order.length; bi++){
          var bj=(bi+1)%order.length;
          var oa=circDelta(bi-gel.dotDisp[bi]), ob=circDelta(bj-gel.dotDisp[bj]);
          if(Math.abs(oa)>2.4||Math.abs(ob)>2.4||Math.abs(ob-oa)>2) continue;
          var xa=wheelX(oa,W,F), xb=wheelX(ob,W,F);
          var ra=circDelta(bi-disp), rb=circDelta(bj-disp);
          var rest=Math.abs(wheelX(rb,W,F)-wheelX(ra,W,F));
          var gap=Math.abs(xb-xa); if(rest<1) continue;
          var mid=(xa+xb)/2, bdx=x-mid, bw=Math.max(16,gap*gap*0.12);
          var comp=1-gap/rest;
          if(comp>0.04) half+=Math.min(1,comp*2.2)*2.4*Math.exp(-(bdx*bdx)/bw)*taper;
          else if(comp<-0.06) half*=1-Math.min(0.55,(-comp-0.06)*1.6)*Math.exp(-(bdx*bdx)/bw);
        }
      }
      if(tAm>0.01 && d*tSg>0) half*=1-0.42*tAm*Math.min(1,ad/2.2);
      /* SETTLE ECHO (enhancement 3): on landing, a faint pulse
         travels OUT the beam both ways from the centre dot —
         a swelling crest whose distance from centre grows
         with time since pulseAt, fading as it goes, gone in
         ~0.9s. It runs on EVERY world: the shared landing
         language underneath the special signatures (Glitz
         sparkles, Scenez hearts, ZayDark flicker). */
      if(!gelReduced){
        var et=(performance.now()-gel.pulseAt)/900;
        if(et>0 && et<1){
          var eD=ad-(et*2.2);
          half+=1.2*(1-et)*Math.exp(-(eD*eD)/0.015);
        }
      }
      /* ---- a small liquid pump on the line: a little pulse of
         fluid is pushed out of the centre droplet and travels
         down the beam both ways, swelling the line slightly as
         it passes — through the second dots and on, fading as
         it goes — then the next pump follows. Small on purpose:
         under a pixel of extra swell at its crest. ---- */
      if(!gelReduced){
        var pumpP=((performance.now()/1500)%1)*1.45;
        var pumpD=Math.abs(d)-pumpP;
        half+=0.85*(1-pumpP/1.45)*Math.exp(-(pumpD*pumpD)/0.02)*(1-nek); /* the pump stands down while the line is a heartbeat trace */
      }
      /* HUB: no crest on the beam anymore — the feed
         left the gradient behind (Tucker, Dec 1): the
         wheel turns grey and the spectrum arrives as
         comets on the FX overlay (gelHubComets), riding
         this same arc above the page. */
      /* while the heartbeat owns the line it runs THINNER —
         a trace, not the thick fluid beam — easing back to
         full fluid as the beats end */
      half*= (1-0.42*nek);
      topPts.push([x,y-half]); botPts.push([x,y+half]);
    }
    var grad=ctx.createLinearGradient(0,0,W,0);
    /* finer stops than the old seven: the lights-off
       darkening (gelColorHot) is sampled every half stop,
       so the lit colour melts into the dark in the beam
       itself instead of banding stop to stop */
    var gstops=[-2.45,-2,-1.5,-1,-0.5,0,0.5,1,1.5,2,2.45];
    for(var gs=0; gs<gstops.length; gs++){
      var gd=gstops[gs];
      var ga=beamAlphaAt(Math.abs(gd));
      var off=wheelX(gd,W,F)/W; if(off<0)off=0; if(off>1)off=1;
      /* one colour path for every state: gelColorHot
         carries ZayDark's melt, Afterz's near-off, Hub's
         grey-under-the-glitch and its white-off — the
         old Hub streaming-gradient branch is gone with
         the feed it belonged to */
      grad.addColorStop(off, gelColorHot(disp+gd, ga));
    }
    ctx.beginPath();
    ctx.moveTo(topPts[0][0], topPts[0][1]);
    for(var tp=1; tp<topPts.length; tp++) ctx.lineTo(topPts[tp][0], topPts[tp][1]);
    for(var bp=botPts.length-1; bp>=0; bp--) ctx.lineTo(botPts[bp][0], botPts[bp][1]);
    ctx.closePath(); ctx.fillStyle=grad; ctx.fill();
    /* DEMO TUNE — LIGHT IN THE GEL: the beam's own path is the
       clip; three soft caustic glints drift through it at
       different speeds and a thin inner highlight runs along its
       upper face, so the line reads as light travelling inside
       liquid. Additive, faint, gone in the off states. */
    if(!gelReduced){
      var litK=(1-(gel.zdOff||0))*(1-(gel.azOff||0)*0.85)*(1-nek);
      if(litK>0.05){
        ctx.save(); ctx.clip();
        ctx.globalCompositeOperation='lighter';
        var tnow=performance.now()/1000;
        var glints=[[0.11,0.0,46,0.16],[-0.07,0.37,30,0.12],[0.16,0.71,62,0.10]];
        for(var gi2=0; gi2<glints.length; gi2++){
          var gg=glints[gi2];
          var gu=((tnow*gg[0]+gg[1])%1+1)%1;
          var gx2=gu*W, gy2=arcY(gx2);
          var edgeK=Math.sin(gu*Math.PI);
          ctx.save(); ctx.translate(gx2,gy2); ctx.scale(1,0.16);
          var cg2=ctx.createRadialGradient(0,0,0,0,0,gg[2]);
          cg2.addColorStop(0,'rgba(255,255,255,'+(gg[3]*litK*edgeK)+')');
          cg2.addColorStop(1,'rgba(255,255,255,0)');
          ctx.beginPath(); ctx.arc(0,0,gg[2],0,Math.PI*2); ctx.fillStyle=cg2; ctx.fill();
          ctx.restore();
        }
        ctx.beginPath();
        for(var hp=0; hp<topPts.length; hp++){ var hpY=topPts[hp][1]+(botPts[hp][1]-topPts[hp][1])*0.28; if(hp===0) ctx.moveTo(topPts[hp][0],hpY); else ctx.lineTo(topPts[hp][0],hpY); }
        var hl=ctx.createLinearGradient(0,0,W,0);
        var hs=((tnow*0.05)%1+1)%1;
        hl.addColorStop(0,'rgba(255,255,255,0)');
        hl.addColorStop(Math.max(0.01,hs-0.2),'rgba(255,255,255,0)');
        hl.addColorStop(hs,'rgba(255,255,255,'+(0.22*litK)+')');
        hl.addColorStop(Math.min(0.99,hs+0.2),'rgba(255,255,255,0)');
        hl.addColorStop(1,'rgba(255,255,255,0)');
        ctx.strokeStyle=hl; ctx.lineWidth=0.7; ctx.stroke();
        ctx.restore();
      }
    }
    /* NEEDZ ECG TRACE — the writing head, the phosphor
       fade and the monitor afterglow (Tucker, Dec 1,
       "all that"): the displaced centreline is re-stroked
       as a monitor trace in Needz green. A bright writing
       head sweeps the wheel once per beat (its position
       runs from gel.ekgPhase: the sweep occupies the
       first ~45% of the cycle — the beat — and the line
       then rests for the pause). Behind the head the
       trace stays lit and decays like phosphor, brightest
       where the head just passed, fading with the time
       since it passed; a wide, blurred under-stroke is
       the faint afterglow the line carries. The waveform
       itself is the real P-Q-R-S-T morphology (gelQrs:
       small P bump, Q dip, tall R spike, S dip, soft T
       bump, flat). */
    if(nek>0.004 && ekgPts.length>2 && !gelReduced){
      var eph=gel.ekgPhase||0, ecyc=gel.ekgCycle||0;
      var headU=-1.05+Math.min(1,eph/0.45)*2.1;
      function ekgGlow(u){
        var passP=0.45*(u+1.05)/2.1; if(passP<0)passP=0; if(passP>0.45)passP=0.45;
        var age;
        if(eph>=passP) age=(eph-passP)*1.15;
        else { if(ecyc===0) return 0; age=(eph+1-passP)*1.15; }
        return Math.exp(-age/0.5);
      }
      /* DEMO TUNE — NEON MONITOR TRACE: three passes per
         segment (a wide green bloom, a saturated tube, a
         white-hot filament), a scan bar riding the writing
         head, and on each R spike the centre dot fires a
         beep: a ring and a few sparks off the peak. */
      ctx.save();
      ctx.lineCap='round'; ctx.lineJoin='round';
      ctx.globalCompositeOperation='lighter';
      var passes=[[9,'166,255,62',0.10,14],[3.2,'166,255,62',0.45,6],[1.1,'235,255,215',0.95,0]];
      for(var pz=0; pz<passes.length; pz++){
        var P=passes[pz];
        if(P[3]){ ctx.shadowColor='rgba(166,255,62,0.9)'; ctx.shadowBlur=P[3]; } else ctx.shadowBlur=0;
        for(var ep=1; ep<ekgPts.length; ep++){
          var eu=(ekgPts[ep][0]-W/2)/(W/2);
          var eg=ekgGlow(eu); if(eg<0.02) continue;
          ctx.beginPath();
          ctx.moveTo(ekgPts[ep-1][0], ekgPts[ep-1][1]);
          ctx.lineTo(ekgPts[ep][0], ekgPts[ep][1]);
          ctx.strokeStyle='rgba('+P[1]+','+(P[2]*eg*nek)+')';
          ctx.lineWidth=P[0];
          ctx.stroke();
        }
      }
      ctx.shadowBlur=0;
      if(eph<0.52){
        var hx=sx(W/2+headU*(W/2)), hy=arcY(hx)+ekgOff(hx);
        /* scan bar */
        var sb=ctx.createLinearGradient(hx-14,0,hx+3,0);
        sb.addColorStop(0,'rgba(166,255,62,0)');
        sb.addColorStop(0.85,'rgba(166,255,62,'+(0.16*nek)+')');
        sb.addColorStop(1,'rgba(166,255,62,0)');
        ctx.fillStyle=sb; ctx.fillRect(hx-14,0,17,H);
        /* the writing head */
        var hg2=ctx.createRadialGradient(hx,hy,0,hx,hy,12);
        hg2.addColorStop(0,'rgba(255,255,255,'+(0.95*nek)+')');
        hg2.addColorStop(0.3,'rgba(166,255,62,'+(0.6*nek)+')');
        hg2.addColorStop(1,'rgba(166,255,62,0)');
        ctx.beginPath(); ctx.arc(hx,hy,12,0,Math.PI*2);
        ctx.fillStyle=hg2; ctx.fill();
      }
      /* the beep: fired from the peak as the head crosses it */
      var bt=(eph-0.225)/0.35;
      if(bt>0 && bt<1){
        var px=sx(W/2), py=arcY(px)+ekgOff(px);
        ctx.beginPath(); ctx.ellipse(px,py,8+26*bt,(8+26*bt)*0.7,0,0,Math.PI*2);
        ctx.strokeStyle='rgba(166,255,62,'+(0.6*(1-bt)*nek)+')'; ctx.lineWidth=1.6*(1-bt)+0.4; ctx.stroke();
        for(var sp=0; sp<6; sp++){
          var sa=-Math.PI/2+(sp-2.5)*0.42, sd=6+22*bt;
          ctx.beginPath(); ctx.arc(px+Math.cos(sa)*sd, py+Math.sin(sa)*sd*0.8, 1.3*(1-bt)+0.3, 0, Math.PI*2);
          ctx.fillStyle='rgba(225,255,190,'+(0.85*(1-bt)*nek)+')'; ctx.fill();
        }
      }
      ctx.restore();
    }
    /* HOT RED, VERY SUBTLE GLOW (ZayDark only): a low, wide
       heat haze seated on the centre of the beam — the red
       reads hot, not neon. Its spread is the red's bloom
       spread at +15%, and its strength does NOT taper the
       way the wheel's bloom does: it holds across the red's
       gradient and only dissolves at its own edge. */
    var heat=Math.max(gel.zdOff||0, zdW*0.25);
    if(heat>0.01 && !gelReduced){
      var hx0=W/2, hy0=arcY(hx0), hRad=52*1.6;
      var hg=ctx.createRadialGradient(hx0,hy0,0,hx0,hy0,hRad);
      hg.addColorStop(0,'rgba(255,36,8,'+(0.32*heat)+')');
      hg.addColorStop(0.55,'rgba(255,0,0,'+(0.14*heat)+')');
      hg.addColorStop(1,'rgba(255,0,0,0)');
      ctx.save(); ctx.translate(hx0,hy0); ctx.scale(1,0.34); ctx.translate(-hx0,-hy0);
      ctx.beginPath(); ctx.arc(hx0,hy0,hRad,0,Math.PI*2);
      ctx.fillStyle=hg; ctx.fill(); ctx.restore();
    }
    /* WAKE RIPPLES (enhancement 2), drawn on the beam: fast-
       travelling dots shed tiny ripples behind them (spawned
       in the droplet loop below, where speed is known). Each
       ripple is anchored where it was shed, expands and fades
       within ~0.85s, its strength scaled by the shedding
       dot's speed. */
    if(!gelReduced && gel.wakes.length){
      for(var wi2=gel.wakes.length-1; wi2>=0; wi2--){
        var wk=gel.wakes[wi2];
        var wa=(performance.now()-wk.born)/850;
        if(wa>=1){ gel.wakes.splice(wi2,1); continue; }
        if(wa<0) continue;
        var wx=wk.xf*W, wy=arcY(wx);
        ctx.beginPath();
        ctx.ellipse(wx, wy, 6+20*wa, (6+20*wa)*0.5, 0, 0, Math.PI*2);
        var wrgb=gelRgbCache[wk.col]||(gelRgbCache[wk.col]=gelHexRgb(gelWheelAccent(wk.col)));
        ctx.strokeStyle='rgba('+wrgb[0]+','+wrgb[1]+','+wrgb[2]+','+(0.34*(1-wa)*wk.str)+')';
        ctx.lineWidth=1.5-1.0*wa; ctx.stroke();
      }
    }
    /* ---- landing pulse: one soft ring breathes out of the
       centre droplet when the wheel settles on a stop — with
       two worlds carrying their own landing signature:
         GLITZ — the ripple is REDUCED (smaller reach, fainter,
         thinner) and glitter does the celebrating instead:
         sparkles twinkle and spark around the dot for just
         over a second (gelSparkles, above).
         SCENEZ — the ripple is RED and HEART-SHAPED, the heart
         TILTED TO THE LEFT, expanding and fading with the same
         growth (20 → 50) and fade as the standard ripple it
         replaces, but a little SLOWER (Tucker, Dec 1): 950ms
         a heart against the standard 750ms — and there are
         MORE of them: three hearts in succession, each
         starting 240ms after the one before, the followers a
         touch fainter, so the landing beats three times
         before it rests. ---- */
    var now=performance.now();
    var landedKey=order[wrapIdx(Math.round(disp))];
    var pt=(now-gel.pulseAt)/750;
    if(landedKey==='scenez' && !gelReduced){
      var hxp=wheelX(0,W,F), hyp=arcY(hxp);
      for(var hk=2; hk>=0; hk--){
        var hpt=(now-gel.pulseAt-hk*240)/950;
        if(hpt>=0 && hpt<1) gelHeartStroke(ctx, hxp, hyp, 20+30*hpt, -0.30, 0.5*(1-hpt)*(hk===0?1:0.72));
      }
    }
    if(pt>=0 && pt<1 && !gelReduced){
      var cxp=wheelX(0,W,F), cyp=arcY(cxp);
      if(landedKey==='scenez'){
        /* hearts drawn above — three staggered ripples */
      } else if(landedKey==='glitz'){
        ctx.beginPath();
        ctx.ellipse(cxp, cyp, 15+19*pt, (15+19*pt)*0.62, 0, 0, Math.PI*2);
        ctx.strokeStyle=gelColorAt(disp, 0.18*(1-pt));
        ctx.lineWidth=1.2; ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.ellipse(cxp, cyp, 20+30*pt, (20+30*pt)*0.62, 0, 0, Math.PI*2);
        ctx.strokeStyle=gelColorAt(disp, 0.5*(1-pt));
        ctx.lineWidth=2; ctx.stroke();
      }
    }
    if(landedKey==='glitz' && !gelReduced){
      var gst=(now-gel.pulseAt)/1000;
      if(gst>=0 && gst<1.25){
        var gcx=wheelX(0,W,F);
        gelSparkles(ctx, gcx, arcY(gcx), gst);
      }
    }
    /* ---- the landing capsule (the SELECTOR) the live droplet
       sits on: glass faintly tinted with the live world's token.
       Its THICKNESS is reduced by 60% (Tucker, Dec 1): height
       38px → 15.2px, the corner radius following at half the
       height — the same width and the same centre, now a thin
       oval pad the dot lands on instead of a tall capsule
       around it. Its OUTLINE is 30% thinner this pass
       (lineWidth 2 → 1.4) and carries 10% LESS bloom than
       the centre dot (centre bloom ×0.90). ---- */
    var ccx=wheelX(0,W,F), ccy=arcY(ccx);
    /* SCENEZ SELECTOR MORPH: on arrival the capsule morphs
       into the same red tilted heart as Scenez's landing
       ripples — Scenez red #FF3355, tilted left (-0.30 rad),
       the heart a nod to the queer leather pride flag — and
       morphs back to the normal capsule as the wheel scrolls
       away (gel.heartSel eases in gelFrame). Mid-morph the
       capsule fades and draws in while the heart grows out
       of it, both centred on the same dot, so the selector
       never jumps or pops between its two shapes. */
    var hs2=gel.heartSel;
    /* The selector morphs share the capsule: Scenez's heart,
       Mizzed's magnifying glass, Outzide's compass, Needz's
       heartbeat shape, Ridez's waypoint, Afterz's crescent
       moon, Placez's waypoint and the Hub's house — whichever
       signature is live, the normal box fades and draws in
       by the same factor while its fluid shape grows around
       the dot. While Needz's heartbeat owns the whole line
       (nek), the box is part of that line, so the capsule
       yields to it too. (Gigz morphs nothing: its box stays
       the normal box and the coin flips inside it.) */
    var msel=gel.mizzedSel||0;
    var osel=gel.outzSel||0;
    var nsel=gel.needzBoxSel||0;
    var rsel=gel.ridezSel||0;
    var azsel=gel.azSel||0;
    var psel=gel.placezSel||0;
    var hubsel=gel.hubSel||0;
    var morph=Math.max(hs2,msel,osel,nsel,rsel,azsel,psel,hubsel,nek);
    if(morph<0.995){
      ctx.beginPath();
      var cw=(68-20*morph)*(1+0.30*zdW), chh=15.2*(1-0.34*zdW), cr=chh/2;
      ctx.moveTo(ccx-cw/2+cr, ccy-chh/2);
      ctx.lineTo(ccx+cw/2-cr, ccy-chh/2); ctx.arc(ccx+cw/2-cr, ccy, cr, -Math.PI/2, Math.PI/2);
      ctx.lineTo(ccx-cw/2+cr, ccy+chh/2); ctx.arc(ccx-cw/2+cr, ccy, cr, Math.PI/2, Math.PI*1.5);
      ctx.closePath();
      ctx.fillStyle=gelColorHot(disp, 0.07*(1-morph)); ctx.fill();
      ctx.strokeStyle=gelColorHot(disp, 0.9*(1-morph)); ctx.lineWidth=1.4;
      ctx.shadowColor=gelWheelAccent(order[wrapIdx(Math.round(disp))]);
      ctx.shadowBlur=gelBloomBlur(0,true,GEL_BLOOM_BOTTOM)*0.90*(1-morph)*((order[wrapIdx(Math.round(disp))]==='zaydark'||order[wrapIdx(Math.round(disp))]==='afterz')?1.15:1);
      ctx.stroke(); ctx.shadowBlur=0;
    }
    if(hs2>0.005){
      /* the heart settles with the wheel's own jello — a
         decaying squash on its scale just after the stop,
         the same landing language as the droplets */
      var hJel=gelJello(now,0);
      /* THE HEART STAYS FLUID, PART OF THE BEAM: it is not a
         badge laid over the line — a soft tether of the beam's
         own live colour melts its base into the fluid, and
         its scale breathes with the beam's own liquid pump
         (the same 1500ms pulse that travels the line), so
         heart and beam swell and settle as one body. */
      var pumpBreath=1+0.045*Math.sin(((now/1500)%1)*Math.PI*2)*hs2;
      var hSize=(24+8*hs2)*(hJel?hJel.sx:1)*pumpBreath;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(ccx, ccy, hSize*0.92, beamHalfAt(0)+3.2, 0, 0, Math.PI*2);
      ctx.fillStyle=gelColorAt(disp, 0.38*hs2); ctx.fill();
      var hgr=ctx.createRadialGradient(ccx,ccy,0,ccx,ccy,hSize*1.05);
      hgr.addColorStop(0,'rgba(255,51,85,'+(0.20*hs2)+')');
      hgr.addColorStop(1,'rgba(255,51,85,0)');
      ctx.beginPath(); ctx.arc(ccx,ccy,hSize*1.05,0,Math.PI*2);
      ctx.fillStyle=hgr; ctx.fill();
      ctx.restore();
      gelHeartSelector(ctx, ccx, ccy, hSize, -0.30, 0.95*hs2, gelBloomBlur(0,true,GEL_BLOOM_BOTTOM)*0.90*hs2);
    }
    if(msel>0.005){
      /* MIZZED MAGNIFYING GLASS: on arrival the box's fluid
         reshapes into a magnifying glass around the dot —
         ring and handle only, NO lens, just the shape —
         staying part of the beam like Scenez's heart: a
         soft tether of the beam's own live colour melts
         its base into the fluid, and it settles with the
         same landing jello and breathing pump */
      var mJel=gelJello(now,0);
      var mPump=1+0.045*Math.sin(((now/1500)%1)*Math.PI*2)*msel;
      var mRad=(17.5+4.5*msel)*(mJel?mJel.sx:1)*mPump;
      var mHandle=gelSmooth(0.35,1,msel);
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(ccx, ccy, mRad*0.92, beamHalfAt(0)+3.2, 0, 0, Math.PI*2);
      ctx.fillStyle=gelColorAt(disp, 0.38*msel); ctx.fill();
      ctx.restore();
      gelMagnifierSelector(ctx, ccx, ccy, mRad, mHandle, 0.95*msel, gelBloomBlur(0,true,GEL_BLOOM_BOTTOM)*0.90*msel);
    }
    if(osel>0.005){
      /* OUTZIDE COMPASS: on arrival the box's fluid reshapes
         into a compass around the dot — ring and ticks here,
         staying part of the beam like the other morphs (the
         same tether, jello and pump breath); the NEEDLE is
         drawn over the droplet at the end of this frame
         (gelCompassNeedle), swinging in its own jello and
         settling north */
      var oJel=gelJello(now,0);
      var oPump=1+0.045*Math.sin(((now/1500)%1)*Math.PI*2)*osel;
      var oRad=(18+3.5*osel)*(oJel?oJel.sx:1)*oPump;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(ccx, ccy, oRad*0.92, beamHalfAt(0)+3.2, 0, 0, Math.PI*2);
      ctx.fillStyle=gelColorAt(disp, 0.38*osel); ctx.fill();
      ctx.restore();
      gelCompassSelector(ctx, ccx, ccy, oRad, 0.95*osel, gelBloomBlur(0,true,GEL_BLOOM_BOTTOM)*0.90*osel);
    }
    if(rsel>0.005){
      /* RIDEZ WAYPOINT: on arrival the box's fluid reshapes
         into a map pin around the dot — the pin's CIRCLE
         part wraps the dot (which wears its cyan tire
         markings, drawn over the droplet at the end of
         this frame), its point growing down out of the
         circle as the morph settles — staying part of the
         beam like the other morphs: the same tether of the
         beam's own live colour, the same landing jello and
         breathing pump */
      var rJel=gelJello(now,0);
      var rPump=1+0.045*Math.sin(((now/1500)%1)*Math.PI*2)*rsel;
      var wRad=(18+3*rsel)*(rJel?rJel.sx:1)*rPump;
      var wPoint=gelSmooth(0.30,1,rsel);
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(ccx, ccy, wRad*0.92, beamHalfAt(0)+3.2, 0, 0, Math.PI*2);
      ctx.fillStyle=gelColorAt(disp, 0.38*rsel); ctx.fill();
      ctx.restore();
      gelWaypointSelector(ctx, ccx, ccy, wRad, wPoint, 0.95*rsel, gelBloomBlur(0,true,GEL_BLOOM_BOTTOM)*0.90*rsel);
    }
    if(azsel>0.005){
      /* AFTERZ CRESCENT MOON: on arrival the box's fluid
         reshapes into a crescent moon around the dot —
         the eclipse moon of its hero, in Afterz yellow —
         CENTERED on the dot. The fill-the-moon plan is
         DROPPED (Tucker, Dec 1, change of plans from his
         screenshot): the crescent keeps only its faint
         wash, wrapped around the dot as it renders, and
         a black HOUSE icon marks the dot's centre
         instead (drawn over the droplet with the other
         centre overlays below) — staying part of the
         beam like the other morphs: the same tether,
         landing jello and pump */
      var aJel=gelJello(now,0);
      var aPump=1+0.045*Math.sin(((now/1500)%1)*Math.PI*2)*azsel;
      var cRad=(19+4*azsel)*(aJel?aJel.sx:1)*aPump;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(ccx, ccy, cRad*0.92, beamHalfAt(0)+3.2, 0, 0, Math.PI*2);
      ctx.fillStyle=gelColorAt(disp, 0.38*azsel); ctx.fill();
      ctx.restore();
      gelCrescentSelector(ctx, ccx, ccy, cRad, 0.95*azsel, gelBloomBlur(0,true,GEL_BLOOM_BOTTOM)*0.90*azsel);
    }
    if(psel>0.005){
      /* PLACEZ WAYPOINT: on arrival the box's fluid
         reshapes into a waypoint around the dot — a map
         pin in Placez white, its circle part wrapping the
         dot (which carries the morphing icons, drawn over
         the droplet at the end of this frame, settling on
         a black dot) — staying part of the beam like the
         other morphs: same tether, jello and pump */
      var pJel=gelJello(now,0);
      var pPump=1+0.045*Math.sin(((now/1500)%1)*Math.PI*2)*psel;
      var pwRad=(18+3*psel)*(pJel?pJel.sx:1)*pPump;
      var pwPoint=gelSmooth(0.30,1,psel);
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(ccx, ccy, pwRad*0.92, beamHalfAt(0)+3.2, 0, 0, Math.PI*2);
      ctx.fillStyle=gelColorAt(disp, 0.38*psel); ctx.fill();
      ctx.restore();
      gelWaypointSelector(ctx, ccx, ccy, pwRad, pwPoint, 0.95*psel, gelBloomBlur(0,true,GEL_BLOOM_BOTTOM)*0.90*psel, '#ffffff');
    }
    if(hubsel>0.005){
      /* THE HUB'S HOUSE: on arrival the box's fluid
         reshapes into a house outline around the dot,
         the dot as its door — staying part of the beam
         like the other morphs: the same tether of the
         beam's own live colour, the same landing jello
         and breathing pump */
      var hbJel=gelJello(now,0);
      var hbPump=1+0.045*Math.sin(((now/1500)%1)*Math.PI*2)*hubsel;
      var hbSize=(15+3.5*hubsel)*(hbJel?hbJel.sx:1)*hbPump;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(ccx, ccy, hbSize*1.05, beamHalfAt(0)+3.2, 0, 0, Math.PI*2);
      ctx.fillStyle=gelColorAt(disp, 0.38*hubsel); ctx.fill();
      ctx.restore();
      gelHouseSelector(ctx, ccx, ccy, hbSize, 0.95*hubsel, gelBloomBlur(0,true,GEL_BLOOM_BOTTOM)*0.90*hubsel, gel.hubRain||0);
      /* the merge flashes live on the FX overlay now,
         one per comet as it lands home (gelHubComets) */
    }
    if(nsel>0.005 && nek<0.6){
      /* NEEDZ: THE BOX KEEPS ITS HEARTBEAT SHAPE — after the
         whole line has beaten and returned to normal, the
         box stays a heartbeat segment: the QRS trace drawn
         across the box's width in Needz green, part of the
         beam (same tether, jello, pump breath), crossfaded
         in as the whole-line heartbeat (nek) lets go. It
         stays for as long as Needz sits at centre. */
      var nJel=gelJello(now,0);
      var nPump=1+0.045*Math.sin(((now/1500)%1)*Math.PI*2)*nsel;
      var nA=0.95*nsel*(1-nek);
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(ccx, ccy, 31, beamHalfAt(0)+3.2, 0, 0, Math.PI*2);
      ctx.fillStyle=gelColorAt(disp, 0.38*nsel*(1-nek)); ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.translate(ccx,ccy);
      ctx.scale((nJel?nJel.sx:1)*nPump*(0.55+0.45*nsel), (nJel?nJel.sy:1));
      ctx.translate(-ccx,-ccy);
      gelEkgSelector(ctx, ccx, ccy, nA, gelBloomBlur(0,true,GEL_BLOOM_BOTTOM)*0.90*nsel);
      ctx.restore();
    }
    /* ---- Afterz's SPOTLIGHT: the POOL, under the
       droplets, so the dot sits in its light — the cone
       itself falls on the top-layer overlay
       (drawFxOverlay), over the sheet and its hero,
       flickering and hunting a little as it tries to
       centre, steady for a breath at the end, then gone
       (gelAfterzSpot) ---- */
    if(!gelReduced) gelAfterzSpot(ctx, ccx, ccy, now, 'pool');
    /* ---- droplets: comet tail first, then the body. Shape is
       a journey — far out, a flat wide lens absorbed by the
       beam (stretched wider, squashed flat, low contrast);
       near the centre, a perfect circle at full contrast.
       Velocity stretches each droplet along its travel. ---- */
    for(var di=order.length-1; di>=0; di--){
      var od2=circDelta(di-gel.dotDisp[di]);
      var ad2=Math.abs(od2); if(ad2>2.9) continue;
      var dx=sx(wheelX(od2,W,F)), dy=arcY(dx);
      /* NEEDZ: the droplets ride the heartbeat line while it
         owns the wheel — except the centre dot, which STAYS
         PUT while the line beats around it: the ride factor
         is 0 at the centre and full by the second-dot spot,
         and the riding dots fade back into the trace a touch */
      var ekgRide=gelSmooth(0.10,0.42,ad2);
      /* DEMO TUNE: every dot rides the trace — the centre dot
         IS the R peak, carried up the spike on each beat */
      dy+=ekgOff(dx);
      var round=gelRoundness(ad2);
      var rad=15.5-3.1*ad2; if(rad<6.5)rad=6.5;
      /* shape MATCHES POSITION on the wheel: pos is how far the
         droplet sits from the centre as a fraction of the way
         to the edge. The further out, the wider it stretches
         and the flatter it gets — and at 90% of the way out its
         thickness lands EXACTLY on the line's own thickness
         there (beamHalfAt): past that point the droplet is the
         line, fully absorbed, fading with it. At the centre
         (pos 0) nothing is absorbed: a perfect circle. */
      var pos=Math.min(1, wheelFrac(ad2));
      /* DEMO TUNE — ABSORBED: the side dots are pulled into the
         wheel at rest, a shorter ramp, so they read as one body */
      var absorb=gelSmooth(0,0.55,pos);
      /* the SECOND dots (the 45% neighbours) rest MORE stretched:
         a pinch-pull peaked exactly at their resting spot — like
         a very stretchy ball pinched at both ends and pulled —
         so at rest they are drawn out wider and a touch thinner
         than the plain position curve gives them, plus a slight,
         very slight size increase. The pinch is a narrow gaussian
         on |offset| = 1, so the centre dot and the far dots keep
         the shape they already had. */
      var pinch=Math.exp(-((ad2-1)*(ad2-1))/0.16);
      rad*=1+0.07*pinch;
      var rx=rad*(1+0.85*absorb)*(1+0.42*pinch);
      var ry=(rad+(beamHalfAt(ad2)-rad)*absorb)*(1-0.12*pinch);
      /* per-droplet velocity → squash & stretch on top */
      var dvx=0;
      if(di===Math.round(gel.dotDisp[di])) dvx=gel.dotVel[di]*W*F;
      var st=Math.min(0.5, Math.abs(gel.dotVel[di])*1.15);
      var dirv=gel.dotVel[di]<0?-1:1;
      rx*=1+st; ry*=1-st*0.5;
      if(tAm>0.01 && od2*tSg>0){ var tk=tAm*Math.min(1,ad2/2); rx*=1+0.35*tk; ry*=1-0.25*tk; }
      /* PINCHED ENDS, not a perfect oval: the shape pinch grows
         with absorption and peaks on the second dots — their ends
         are pulled tighter into the beam, the middle keeps its
         height while the tips drop away, and the whole lens sinks
         a fraction lower on the y-axis into the line (dy sink).
         At the centre absorb is 0, so the live dot stays a
         perfect circle, as before. */
      var shapePinch=0.68*absorb+0.24*pinch; if(shapePinch>0.88)shapePinch=0.88;
      ry*=1-0.02*shapePinch;
      dy+=0.85*absorb;
      /* COMET TAIL IN THE SHAPE, barely: the trailing side (the
         side the dot came from — dotVel sign is the trailing
         side, since screen motion is the inverse of dotDisp)
         pinches a touch tighter than the leading side. Capped
         at 0.20 of pinch, scaled gently off velocity, so it is
         felt as physics, never seen as an effect. */
      var tailAmt=gelReduced?0:Math.min(0.20, Math.abs(gel.dotVel[di])*0.085);
      /* LANDING JELLO: decaying squash-and-rebound after a stop */
      var jel=gelJello(now,ad2);
      if(jel){ rx*=jel.sx; ry*=jel.sy; }
      /* NEEDZ: the centre dot shrinks MORE and STAYS
         small (Tucker, Dec 1): down to ~30% of its size
         while Needz sits landed — the shrink itself is
         JELLO, a decaying squash-and-stretch wobble in
         the first ~1.3s as the dot pulls in — and on
         every beat it still PULSES as the writing head
         crosses the tall R spike (nbeat) */
      if(order[di]==='needz' && ad2<0.45 && ((gel.ekgSmall||0)>0.004 || nek>0.004)){
        var njt=(gel.needzLandAt>0) ? (now-gel.needzLandAt)/1000 : 99;
        var njel=(njt>0 && njt<1.35) ? Math.sin(njt*23)*0.17*Math.exp(-njt*3.1) : 0;
        var nsc=(1-0.42*(gel.ekgSmall||0))*(1+0.34*nbeat);
        rx*=nsc*(1+njel); ry*=nsc*(1-njel*0.85);
      }
      var alpha=1-0.48*Math.pow(Math.min(1,ad2/2.6),2);
      /* as absorption completes, the droplet's contrast gives
         over to the beam's own fading alpha — it becomes line */
      alpha=alpha+(beamAlphaAt(ad2)-alpha)*absorb;
      /* DEMO TUNE — NEEDZ: the centre dot dissolves into the trace
         as the heartbeat takes over, leaving the spike large */
      if(order[di]==='needz' && ad2<0.45) alpha*=(1-gelSmooth(0.45,0.9,nek));
      else alpha*= (1-0.5*nek*ekgRide);
      var col=worlds[order[di]].accent;
      /* GIGZ: the droplet — the coin — is ACID #D4FF00, the
         world's wheel colour (its page primary is violet;
         violet never touches the wheel). Acid is just a
         colour: no burning/hot animation, and no bloom
         exception — the coin blooms on the standard taper
         below like every other dot. */
      if(order[di]==='gigz') col='#d4ff00';
      /* comet tail smear: kept, but tighter and fainter — it
         supports the shape's trailing pinch, it is not the tail
         itself — longest on the absorbed lenses, gone at rest */
      var tailLen=Math.min(42, Math.abs(gel.dotVel[di])*118)*(0.5+(1-round));
      if(tailLen>3 && !gelReduced){
        var tg=ctx.createLinearGradient(dx,0,dx-dirv*tailLen,0);
        var rgb=gelRgbCache[order[di]]||(gelRgbCache[order[di]]=gelHexRgb(col));
        if(order[di]==='gigz') rgb=[212,255,0]; /* the tail smears in the coin's own acid, never the violet page primary */
        tg.addColorStop(0,'rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+','+(0.22*alpha)+')');
        tg.addColorStop(1,'rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+',0)');
        ctx.beginPath();
        ctx.ellipse(dx-dirv*tailLen/2, dy, tailLen/2, ry*0.56, 0, 0, Math.PI*2);
        ctx.fillStyle=tg; ctx.fill();
      }
      /* WAKE RIPPLES (enhancement 2), spawned here: a dot
         travelling fast sheds a ripple into the beam behind
         it — throttled per dot, capped, strength scaled by
         speed, only while the speed is really up. */
      if(!gelReduced && Math.abs(gel.dotVel[di])>1.05 && gel.wakes.length<26){
        var wl=gel.wakeLast[di]||0;
        if(now-wl>115){
          gel.wakeLast[di]=now;
          gel.wakes.push({xf:dx/W, born:now, col:order[di], str:Math.min(1, Math.abs(gel.dotVel[di])/3)});
        }
      }
      /* THUMB-PRESSURE (enhancement 1), the dot half: dots
         near the dragging thumb gain contrast (and a breath
         of size) while the pressure is on, relaxing with it
         on release. */
      if(gel.press>0.01 && !gelReduced){
        var tdx=dx-(gel.pressFrac*W);
        var pBoost=gel.press*Math.exp(-(tdx*tdx)/4232);
        alpha=alpha+(1-alpha)*0.38*pBoost;
        rx*=1+0.09*pBoost; ry*=1+0.09*pBoost;
      }
      ry*=1-0.22*zdW; /* droplets run thinner on ZayDark too */
      /* ZayDark lights-off, per droplet: non-red droplets go
         dark (their light is OFF — a dim unlit silhouette of
         their colour, no bloom), the red stays lit. Distance
         is from the ZayDark stop, so the second dots catch a
         little of the red's gradient before going dark. */
      var zdDark=0, fillCol=col;
      if((gel.zdOff||0)>0.004){
        var ddist=Math.abs(circDelta(di-order.indexOf('zaydark')));
        zdDark=(gel.zdOff||0)*gelSmooth(0.1,0.7,ddist); /* wide smooth falloff — droplets shade continuously with the beam's melt, no step at the second dots */
        if(zdDark>0.004){
          var drgb=gelRgbCache[order[di]]||(gelRgbCache[order[di]]=gelHexRgb(col));
          var dno=gelNeonOff(drgb,zdDark); fillCol='rgb('+Math.round(dno[0])+','+Math.round(dno[1])+','+Math.round(dno[2])+')';
        }
      }
      /* Afterz lights-off, per droplet: the same falloff
         from the Afterz stop, but the dimming lands at
         NEAR off — the fill is taken down 97% (a trace of
         the colour stays) and, below, the bloom is only
         partly taken, so the dark dots still breathe a
         little light. The yellow stays lit. */
      var azDark=0;
      if((gel.azOff||0)>0.004){
        var adist2=Math.abs(circDelta(di-order.indexOf('afterz')));
        azDark=(gel.azOff||0)*gelSmooth(0.1,0.7,adist2); /* the same wide melt as the beam */
        if(azDark>0.004){
          var argb2=gelRgbCache[order[di]]||(gelRgbCache[order[di]]=gelHexRgb(col));
          var ano2=gelNeonOff(argb2,azDark); fillCol='rgb('+Math.round(ano2[0])+','+Math.round(ano2[1])+','+Math.round(ano2[2])+')';
        }
      }
      /* HUB lights-off, per droplet: the colour is drawn
         toward pale white and dimmed — the wheel remains
         white while Hub's spectrum lives in the house —
         melting smoothly by distance from the Hub stop,
         and fading back to full colour on scroll away as
         hubOff eases out */
      var hubWh=0;
      if((gel.hubOff||0)>0.004){
        var hdist2=Math.abs(circDelta(di-order.indexOf('hub')));
        hubWh=(gel.hubOff||0)*(0.90-0.28*gelSmooth(0,2.6,hdist2));
        var hrgb3=gelRgbCache[order[di]]||(gelRgbCache[order[di]]=gelHexRgb(col));
        var hdim2=1; /* the white stays LIT: no dim on Hub's white-off */
        fillCol='rgb('+Math.round((hrgb3[0]+(255-hrgb3[0])*hubWh)*hdim2)+','+Math.round((hrgb3[1]+(255-hrgb3[1])*hubWh)*hdim2)+','+Math.round((hrgb3[2]+(255-hrgb3[2])*hubWh)*hdim2)+')';
      }
      /* HUB GREY, per droplet (Tucker, Dec 1): while the
         comets feed the Hub, every droplet goes luminance
         grey with the beam — the spectrum is in flight,
         not on the wheel. As the comets finish, the grey
         releases into the white-off above (folded in, so
         the hand-off crossfades like the beam's). */
      if((gel.hubGrey||0)>0.004){
        var grgb4=gelRgbCache[order[di]]||(gelRgbCache[order[di]]=gelHexRgb(col));
        var glum4=(grgb4[0]*0.35+grgb4[1]*0.50+grgb4[2]*0.15)/255;
        var gv4=92+78*glum4, gm4=gel.hubGrey;
        var grr4=grgb4[0]+(gv4-grgb4[0])*gm4, ggg4=grgb4[1]+(gv4-grgb4[1])*gm4, gbb4=grgb4[2]+(gv4-grgb4[2])*gm4;
        if((gel.hubOff||0)>0.004){
          var hdist3=Math.abs(circDelta(di-order.indexOf('hub')));
          var hw3=(gel.hubOff||0)*(0.90-0.28*gelSmooth(0,2.6,hdist3));
          var hdim3=1; /* lit, like hdim2 above */
          grr4=(grr4+(255-grr4)*hw3)*hdim3; ggg4=(ggg4+(255-ggg4)*hw3)*hdim3; gbb4=(gbb4+(255-gbb4)*hw3)*hdim3;
        }
        fillCol='rgb('+Math.round(grr4)+','+Math.round(ggg4)+','+Math.round(gbb4)+')';
      }
      /* GIGZ COIN FLIP, applied to the centre coin only: the
         flip compresses the coin's width through edge-on
         (a breath of extra height as the edge turns) and
         re-rounds it face-up — pure scale on the seated dot,
         so the fluid is never broken: no hop, no travel, the
         coin stays in its box on the beam for the whole flip.
         SLOWED, and morphing in its spin (gelGigzFlip): the
         face it currently wears is engraved after the fill,
         below. */
      var gigzFace=-1, gigzVis=0;
      if(order[di]==='gigz' && ad2<0.45){
        var gf=gelGigzFlip(now);
        if(gf.on){
          gigzFace=gf.face;
          gigzVis=gelSmooth(0.22,0.62,Math.abs(gf.c)); /* faces fade out through each edge-on moment, and swap there */
          if(Math.abs(gf.c)<0.999){ rx*=Math.max(0.10, Math.abs(gf.c)); ry*=1+0.05*(1-Math.abs(gf.c)); }
        }
      }
      var bloomB=gelBloomBlur(pos, ad2<0.45, GEL_BLOOM_BOTTOM);
      if(order[di]==='zaydark') bloomB*=1+1.3*(gel.zdOff||0); /* the red's bloom: previous taper math, +15% */
      if(order[di]==='afterz') bloomB*=1+1.3*(gel.azOff||0); /* the yellow gets the same +15% increase as ZayDark's red */
      bloomB*=1-zdDark;
      bloomB*=1-azDark; /* near off, not off: ~30% of a dimmed dot's bloom stays breathing */
      /* Hub's white-off keeps every dot's bloom in full — the white stays LIT, bloom and all */
      bloomB*=1-(gel.hubGrey||0)*0.6; /* the grey wheel's bloom dies back with its colour while the comets feed */
      if(bloomB>0.15){ ctx.shadowColor=col; ctx.shadowBlur=bloomB; } else { ctx.shadowBlur=0; }
      var balloonK=gelSmooth(0.35,0.8,ad2);
      if(balloonK>0.02 && !gelReduced){
        var bh=Math.max(0.6, beamHalfAt(ad2)*0.92);
        gelBalloonPath(ctx, dx, dy, rx, ry*(1+0.1*balloonK), bh, -dirv*Math.min(1,tailAmt*5));
      } else gelPinchPath(ctx, dx, dy, rx, ry, shapePinch, dirv, tailAmt);
      ctx.globalAlpha=alpha;
      if(balloonK>0.02 && !gelReduced){
        /* the necks melt into the beam: the droplet's colour
           fades out along each neck, so the beam's own gradient
           carries between the dots with no hard ends */
        var fc=fillCol.charAt(0)==='#' ? gelHexRgb(fillCol) : (fillCol.match(/[\d.]+/g)||[255,255,255]).slice(0,3);
        var nL=rx*1.55;
        var ng=ctx.createLinearGradient(dx-nL,0,dx+nL,0);
        var fcs=fc[0]+','+fc[1]+','+fc[2];
        ng.addColorStop(0,'rgba('+fcs+',0)');
        ng.addColorStop(0.3,'rgba('+fcs+',1)');
        ng.addColorStop(0.7,'rgba('+fcs+',1)');
        ng.addColorStop(1,'rgba('+fcs+',0)');
        ctx.fillStyle=ng;
      } else ctx.fillStyle=fillCol;
      ctx.fill();
      ctx.globalAlpha=1; ctx.shadowBlur=0;
      /* lights-off droplets carry no outline of their own: the
         dark glass is one continuous piece with the beam */
      var offK=0;
      if(offK>0.05){
        var orgb=gelRgbCache[order[di]]||(gelRgbCache[order[di]]=gelHexRgb(col));
        ctx.strokeStyle='rgba('+orgb[0]+','+orgb[1]+','+orgb[2]+','+(0.34*offK*alpha)+')';
        ctx.lineWidth=1; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(dx-rx*0.32,dy-ry*0.42,Math.max(0.8,rx*0.32),Math.max(0.5,ry*0.14),-0.15,0,Math.PI*2);
        ctx.fillStyle='rgba(255,255,255,'+(0.2*offK*alpha)+')'; ctx.fill();
      }
      /* GIGZ MORPHS: while the coin spins, the face it is
         wearing — record, tilted mic, high heel, lips,
         peach, music notes, camera — is engraved on
         it, drawn from the live flip-squashed rx/ry so the
         face turns WITH the coin and flexes with its gel,
         faded through the edge-on moments (gigzVis) so the
         faces swap while the coin is edge-on. Faces 0 and 8
         are the plain dot: nothing is drawn. */
      if(gigzFace>=1 && gigzFace<=7 && gigzVis>0.02){
        ctx.save();
        ctx.globalAlpha=alpha*gigzVis;
        ctx.translate(dx,dy);
        ctx.scale(Math.max(0.06,rx/rad), Math.max(0.06,ry/rad));
        gelGigzFace(ctx, gigzFace);
        ctx.restore(); ctx.globalAlpha=1;
      }
      /* the red reads HOT: a very subtle warm core inside the
         centre red dot once ZayDark's lights are off — heat,
         not a highlight */
      if(order[di]==='zaydark' && ad2<0.45 && (gel.zdOff||0)>0.01 && !gelReduced){
        var hcg=ctx.createRadialGradient(dx,dy,0,dx,dy,rx*0.85);
        hcg.addColorStop(0,'rgba(255,122,52,'+(0.20*(gel.zdOff||0))+')');
        hcg.addColorStop(0.6,'rgba(255,40,10,'+(0.08*(gel.zdOff||0))+')');
        hcg.addColorStop(1,'rgba(255,0,0,0)');
        gelPinchPath(ctx, dx, dy, rx, ry, shapePinch, dirv, tailAmt);
        ctx.fillStyle=hcg; ctx.fill();
      }
      /* two-tone worlds (Glitz gold, Scenez blue) carry white
         on the droplet — as a SEAMLESS SHEEN, not a core:
         the blend halo melts the dot's edge into the fluid and
         the flat gradient sheen (drawn from the live,
         jello-deformed rx/ry, so it flexes with the wheel's
         gel animation) replaces the old solid white disc.
         The sheen is ARRIVAL-ONLY: full at the centre,
         already gone by the second-dot spot — away from
         centre the dot is solid colour, no white on it at
         all. Scenez's small red dot stays removed — no
         accent3 is drawn anywhere on the wheel anymore. */
      var w2=worlds[order[di]];
      if((w2.key === 'scenez' || w2.key === 'glitz') && zdDark<0.5 && azDark<0.55){
        var rgb2=gelRgbCache[order[di]]||(gelRgbCache[order[di]]=gelHexRgb(col));
        gelBlendHalo(ctx, dx, dy, rx, ry, shapePinch, dirv, tailAmt, rgb2, alpha);
        var sheenIn=1-gelSmooth(0.12,0.95,ad2);
        if(sheenIn>0.02) gelShine(ctx, dx, dy, rx, ry, shapePinch, dirv, tailAmt, alpha*sheenIn, sheenIn);
      }
    }
    /* ---- ZayDark devil horns: grown out of the centre
       dot's own fluid (see gelDevilHorns above), drawn over
       the droplet they grow from. The steam that used to be
       drawn here has moved to the overlay canvas above the
       page (drawZdSteamOverlay) — widened across the dot
       and the wheel, and slowed down. ---- */
    if(!gelReduced) gelDevilHorns(ctx, ccx, ccy, 15.5);
    /* ---- Outzide's compass NEEDLE, over the droplet it
       pivots on: sprung in gelFrame from a tossed off-north
       angle, it swings with a jello decay and settles
       pointing north at the top, resting there while
       Outzide sits at centre (its ring lives in the
       selector block above) ---- */
    if(!gelReduced && osel>0.005) gelCompassNeedle(ctx, ccx, ccy, 0.95*osel, now);
    /* Afterz's HOUSE ICON, over the centre droplet (see
       gelAfterzHouse): the black house seated in the
       yellow dot inside the crescent, riding the
       crescent's own morph in and out */
    if(azsel>0.005) gelAfterzHouse(ctx, ccx, ccy, 0.95*azsel);
    /* ---- Ridez's TIRE markings, over the droplet inside
       the waypoint's circle: simple cyan markings — a
       sidewall ring, tread ticks, a hub — that turn the
       centre dot into a tire while Ridez sits landed,
       growing in with the morph (gel.ridezSel), flexing
       with the landing jello like the dot itself, and
       SPINNING on arrival into a jello stop — the spin
       angle comes from gelRidezTireAngle, clocked off
       the landing stamp ---- */
    if(rsel>0.005){
      /* SMOKE off the spinning tire: the spawn rate
         follows the tire's LIVE spin speed — measured
         off the spin angle frame to frame — and when
         the jello brake bites at ~1.9s a last puff
         shakes loose. The smoke itself is DRAWN on the
         FX overlay (drawFxOverlay → gelRidezSmoke), on
         the top layer over the sheet and its hero —
         only the spawning lives here, where the spin
         is measured */
      var tang=gelRidezTireAngle(now);
      var sdt2=gel.smokeLast? Math.min(0.05,(now-gel.smokeLast)/1000):0;
      gel.smokeLast=now;
      if(gel.tirePrevLand!==gel.ridezLandAt){ gel.tirePrevLand=gel.ridezLandAt; gel.tirePrevAng=tang; gel.brakePuffed=false; }
      var tspd=sdt2>0? Math.abs(tang-gel.tirePrevAng)/sdt2 : 0;
      gel.tirePrevAng=tang;
      if(!gelReduced && rsel>0.25){
        if(tspd>1.1){ gel.smokeAcc+=tspd*sdt2*2.1; var snw=Math.floor(gel.smokeAcc); gel.smokeAcc-=snw; if(snw>0) gelRidezSmokeSpawn(ccx,ccy,now,Math.min(snw,5),1); }
        var tt2=(gel.ridezLandAt>0)?(now-gel.ridezLandAt)/1000:99;
        if(!gel.brakePuffed && tt2>=1.9 && tt2<2.8){ gel.brakePuffed=true; gelRidezSmokeSpawn(ccx,ccy,now,9,1.35); } /* the brake puff, as the jello stop bites */
      }
      var tJel2=gelJello(now,0); gelTireMarkings(ctx, ccx, ccy, 15.5*(tJel2?tJel2.sx:1), rsel, tang);
    } else if(gel.ridezSmoke.length){ gel.smokeLast=now; } /* the smoke itself is drawn on the FX overlay; its haze lingers a breath after the stop */
    /* ---- Placez's WAYPOINT ICONS, over the droplet inside
       the waypoint's circle: pin → heart → house, each
       shape squashing fluidly into the next (never a
       dissolve), settling on a BLACK DOT at the centre
       that stays while Placez sits landed ---- */
    if(psel>0.005) gelPlacezIcons(ctx, ccx, ccy, now, psel);
    /* ---- Hoüz arrival signature, in-canvas half: keyhole in
       the centre dot and the blueprint measuring the box —
       drawn last, over the droplet they belong to (see
       gelHouzSig above). The liquid KEY itself is drawn on
       the top-layer overlay (drawHouzKeyOverlay), never
       clipped or chrome-hidden here. Both halves keep
       drawing through the absorb-out as the wheel leaves
       Hoüz, since the box it melts back into is this capsule. ---- */
    if(!gelReduced) gelHouzSig(ctx, ccx, ccy, now);
  }
  /* ---- ZayDark steam, on the overlay ABOVE the page: the
     overlay canvas covers the whole app and sits over the
     sheet's scrollable area and its hero header, so the
     widened, slowed steam (gelSteam) rises over the page
     instead of being clipped inside the wheel's 56px canvas
     or sliding behind the sheet. Its origin is the wheel's
     live centre, mapped from the gel canvas's place in the
     app each frame, so it tracks the dot exactly — horns
     and all — wherever the chrome sits. Cleared every
     frame; draws only while ZayDark's signature runs. ---- */
  function drawZdSteamOverlay(now){
    if(!zdSteamCanvas) return;
    /* PHASE 1 idle gate + reduced-cost path: the steam
       wall is live only inside its 5.2s window on a landed
       ZayDark; every other frame the overlay is cleared
       once and hidden instead of sized + cleared +
       composited full-screen. While live it renders at
       DPR cap 2 (see the per-canvas table at
       gelSizeCanvas): vapour has no hard edge to lose. */
    var steamLive=!gelReduced && gel.zdLandAt>0 && (now-gel.zdLandAt)<=5200
      && order[wrapIdx(Math.round(gel.disp))]==='zaydark';
    if(!steamLive){ gelOverlayIdle(zdSteamCanvas, 2); return; }
    gelOverlayShow(zdSteamCanvas);
    var s=gelSizeCanvas(zdSteamCanvas, 2); if(!s) return;
    var ctx=s.ctx;
    ctx.clearRect(0,0,s.W,s.H);
    var mx=gelWheelMetrics(); if(!mx) return;
    zdSteamCanvas._gelDrawn=true;
    /* the wheel's half-width goes in with the origin, so
       the steam's spread is measured against the WHOLE
       wheel (the gel canvas spans the full track), not
       against the selector box at its centre */
    gelSteam(ctx, mx.cx, mx.cy, now, mx.halfW);
  }
  /* ---- Hoüz key, on the TOP-LAYER overlay: same mapping as
     the steam overlay (the wheel's live centre, in app
     coordinates), so the key tracks the selector box exactly
     while hanging BELOW it — over the dock and chrome it
     would otherwise be hidden behind. Cleared every frame;
     draws only during Hoüz's signature. ---- */
  function drawHouzKeyOverlay(now){
    if(!houzKeyCanvas) return;
    /* PHASE 1 idle gate: the key draws only while Hoüz's
       signature runs; idle frames clear once and hide the
       layer instead of re-clearing it full-screen. */
    if(gelReduced || gel.houz.mode==='idle'){ gelOverlayIdle(houzKeyCanvas); return; }
    gelOverlayShow(houzKeyCanvas);
    var s=gelSizeCanvas(houzKeyCanvas); if(!s) return;
    var ctx=s.ctx;
    ctx.clearRect(0,0,s.W,s.H);
    var mx=gelWheelMetrics(); if(!mx) return;
    houzKeyCanvas._gelDrawn=true;
    /* the anchor: the selector box's bottom-right corner */
    gelHouzKeyDraw(ctx, mx.cx+34-4, mx.cy+7.6-1.5, now);
  }
  /* ---- HUB COMETS + BOKEH (Tucker, Dec 1): the feed
     is no longer a gradient on the wheel — the wheel
     turns GREY under the glitch (gel.hubGrey, read by
     gelColorHot and the droplet loop) and the spectrum
     arrives as COMETS: six of them, the spectrum six,
     short and long, slow to fast, streaking in from
     the sides ALONG THE WHEEL'S OWN ARC — bright head
     in front, tail trailing off behind it along the
     curve — each one merging into the centre dot with
     a flash. Every merge throws BOKEH: soft CIRCULAR
     lens discs, big and small, scattered across the
     whole app on this highest FX layer — not
     constrained to any chrome, layer box, or size
     limit — and once the house holds the spectrum a
     faint bokeh shimmer stays alive under the rainbow.
     The schedule is deterministic from the landing
     stamp, so comets, grey, glitch and suck-up all run
     at once, smooth, inside ~3.5 seconds. The feed runs
     FASTER now (Tucker, Dec 1): the whole schedule is
     compressed to a little over half its first timing —
     last merge at 2.2s. ---- */
  var HUB_COMETS=[
    {side:-1, t0:0.085, dur:0.40, tail:2.30, col:'255,40,70'},
    {side: 1, t0:0.235, dur:0.345, tail:1.10, col:'40,255,110'},
    {side:-1, t0:0.425, dur:0.305, tail:2.60, col:'50,120,255'},
    {side: 1, t0:0.59, dur:0.26, tail:1.00, col:'255,40,70'},
    {side:-1, t0:0.77, dur:0.22, tail:1.90, col:'40,255,110'},
    {side: 1, t0:0.92, dur:0.18, tail:1.40, col:'50,120,255'}
  ];
  function gelHubHash(n){ var x=Math.sin(n*127.1+311.7)*43758.5453; return x-Math.floor(x); }
  function gelHubComets(ctx,cx,cy,halfW,now){
    if(gel.hubLandAt<0) return;
    var hbt=(now-gel.hubLandAt)/1000; if(hbt<0) return;
    ctx.save();
    ctx.globalCompositeOperation='lighter';
    for(var ci=0; ci<HUB_COMETS.length; ci++){
      var cm=HUB_COMETS[ci], mt=cm.t0+cm.dur;
      /* the merge flash: a soft ring breathing out of
         the dot and a hot breath of the comet's colour
         as it lands home */
      if(hbt>=mt && hbt<mt+0.5){
        var mp=(hbt-mt)/0.5;
        ctx.beginPath(); ctx.arc(cx,cy,8+52*mp,0,Math.PI*2);
        ctx.strokeStyle='rgba('+cm.col+','+(0.40*(1-mp))+')';
        ctx.lineWidth=2.2*(1-mp)+0.6; ctx.stroke();
        var mg=ctx.createRadialGradient(cx,cy,0,cx,cy,30);
        mg.addColorStop(0,'rgba(255,255,255,'+(0.34*(1-mp))+')');
        mg.addColorStop(0.4,'rgba('+cm.col+','+(0.20*(1-mp))+')');
        mg.addColorStop(1,'rgba('+cm.col+',0)');
        ctx.beginPath(); ctx.arc(cx,cy,30,0,Math.PI*2);
        ctx.fillStyle=mg; ctx.fill();
      }
      var pr=(hbt-cm.t0)/cm.dur;
      if(pr<0 || pr>1) continue;
      /* the fall in: accelerating toward the centre,
         the way light falls into the hub */
      var pe=Math.pow(pr,1.6);
      var ho=cm.side*2.45*(1-pe);
      var env=Math.min(1,pr/0.10)*(1-gelSmooth(0.92,1,pr)*0.55);
      if(env<0.02) continue;
      /* the tail: samples behind the head ALONG THE
         ARC — every sample sits on the wheel's own
         curve (wheelFrac across, the beam's 3.2px arc
         lift down), shrinking and thinning as it
         trails off behind the light */
      /* DEMO TUNE — RGB COMETS: one continuous tapered tail
         along the arc, split into its R, G and B channels.
         The three channels ride together (white-hot) at the
         head and fan apart down the tail, so each comet
         trails a chromatic fringe into the dark. */
      var NN=28, pts=[];
      for(var j=0; j<=NN; j++){
        var bk=j/NN;
        var o=ho+cm.side*cm.tail*1.35*Math.pow(bk,1.15);
        var ao=Math.abs(o); if(ao>2.5) break;
        var u=(o<0?-1:1)*wheelFrac(ao);
        pts.push([cx+u*halfW, cy+3.2*u*u, bk]);
      }
      var chans=[['255,30,60',-1],['30,255,90',0],['40,110,255',1]];
      ctx.lineCap='round';
      for(var c=0;c<3;c++){
        for(var q=1;q<pts.length;q++){
          var p0=pts[q-1], p1=pts[q], tr=1-p1[2];
          var spread=chans[c][1]*2.6*p1[2];
          ctx.beginPath();
          ctx.moveTo(p0[0], p0[1]+chans[c][1]*2.6*p0[2]);
          ctx.lineTo(p1[0], p1[1]+spread);
          ctx.strokeStyle='rgba('+chans[c][0]+','+(env*0.9*Math.pow(tr,1.4))+')';
          ctx.lineWidth=0.6+4.2*tr*tr;
          ctx.stroke();
        }
      }
      /* the head: a white-hot core in its own colour's glow,
         with a short horizontal glint */
      var hu=(ho<0?-1:1)*wheelFrac(Math.abs(ho));
      var hX=cx+hu*halfW, hY=cy+3.2*hu*hu;
      var hg3=ctx.createRadialGradient(hX,hY,0,hX,hY,16);
      hg3.addColorStop(0,'rgba(255,255,255,'+(0.95*env)+')');
      hg3.addColorStop(0.22,'rgba('+cm.col+','+(0.7*env)+')');
      hg3.addColorStop(1,'rgba('+cm.col+',0)');
      ctx.beginPath(); ctx.arc(hX,hY,16,0,Math.PI*2);
      ctx.fillStyle=hg3; ctx.fill();
      var gl=ctx.createLinearGradient(hX-22,hY,hX+22,hY);
      gl.addColorStop(0,'rgba(255,255,255,0)'); gl.addColorStop(0.5,'rgba(255,255,255,'+(0.7*env)+')'); gl.addColorStop(1,'rgba(255,255,255,0)');
      ctx.fillStyle=gl; ctx.fillRect(hX-22,hY-0.6,44,1.2);
    }
    ctx.restore();
  }
  /* DEMO TUNE — LENS FLARES (were soft bokeh orbs): each
     comet's merge fires a flare from the wheel's centre — an
     anamorphic streak across the app, a starburst glint, and
     a line of ghosts strung along the optical axis through
     the frame (rings with chromatic rims, a hexagonal
     aperture ghost, a soft halo), fading as the next comet
     lands. Once the house holds the spectrum, the last flare
     keeps a faint shimmer. */
  function gelFlareGhost(ctx,x,y,r,col,a,hex){
    if(a<0.01||r<1) return;
    ctx.beginPath();
    if(hex){ for(var h=0;h<6;h++){ var an=Math.PI/6+h*Math.PI/3; var px=x+Math.cos(an)*r, py=y+Math.sin(an)*r; if(h===0)ctx.moveTo(px,py); else ctx.lineTo(px,py); } ctx.closePath(); }
    else ctx.arc(x,y,r,0,Math.PI*2);
    var g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'rgba('+col+','+(0.05*a)+')');
    g.addColorStop(0.7,'rgba('+col+','+(0.08*a)+')');
    g.addColorStop(0.86,'rgba(255,60,90,'+(0.16*a)+')');
    g.addColorStop(0.93,'rgba(60,255,140,'+(0.14*a)+')');
    g.addColorStop(1,'rgba(70,130,255,'+(0.12*a)+')');
    ctx.fillStyle=g; ctx.fill();
  }
  /* DEMO TUNE — LENS FLARES CAUSED BY THE COMETS. Each comet
     head is the light source. Every ghost sits on the optical
     axis through the source and the lens centre (the app's
     centre): P = C + k·(S − C). Negative k lands on the far
     side of centre, so as a comet streaks in along the arc its
     ghosts sweep the opposite way, mirrored, exactly as a real
     lens does. Brightness follows the source: the head's own
     envelope, stronger as it nears the optical centre. The
     anamorphic streak rides the head. When a comet merges, the
     source sits at the centre and the ghosts collapse into one
     burst; after the last merge a faint flare keeps shimmering
     from the house. */
  /* DEMO TUNE — SUN FLARES. Each comet head is the light
     source; its flare is a realistic sun-flare: a hot core, a
     starburst of thin unequal rays (diffraction spikes), and a
     thin chromatic halo ring around it. Two more starburst
     ghosts sit on the optical axis through the source and the
     lens centre, P = C + k·(S − C). The lens centre is in the
     bottom half (H·0.72) and every ghost is held below the
     screen's midline, so the whole flare lives in the bottom
     half and sweeps with the comet. */
  var GEL_SUNS=[[1,1,0],[-0.45,0.34,1]]; /* [k, scale, seed] */
  function gelStarburst(ctx,x,y,R,col,I,seed,rot){
    if(I<0.02||R<2) return;
    /* hot core */
    var core=ctx.createRadialGradient(x,y,0,x,y,R*0.42);
    core.addColorStop(0,'rgba(255,255,255,'+(0.9*I)+')');
    core.addColorStop(0.25,'rgba('+col+','+(0.55*I)+')');
    core.addColorStop(1,'rgba('+col+',0)');
    ctx.beginPath(); ctx.arc(x,y,R*0.42,0,Math.PI*2); ctx.fillStyle=core; ctx.fill();
    /* starburst rays: 16 thin spikes of unequal length */
    ctx.save(); ctx.translate(x,y); ctx.rotate(rot);
    for(var i=0;i<16;i++){
      var a=i*Math.PI/8+(gelHubHash(seed*9.1+i)-0.5)*0.08;
      var len=R*(i%2===0?1.15:0.6)*(0.7+0.6*gelHubHash(seed*4.7+i*1.3));
      var w=(i%2===0?1.3:0.8)*(0.7+0.5*I);
      ctx.save(); ctx.rotate(a);
      var rg=ctx.createLinearGradient(0,0,len,0);
      rg.addColorStop(0,'rgba(255,255,255,'+(0.75*I)+')');
      rg.addColorStop(0.3,'rgba('+col+','+(0.35*I)+')');
      rg.addColorStop(1,'rgba('+col+',0)');
      ctx.beginPath(); ctx.moveTo(0,-w); ctx.lineTo(len,0); ctx.lineTo(0,w); ctx.closePath();
      ctx.fillStyle=rg; ctx.fill();
      ctx.restore();
    }
    ctx.restore();
    /* the halo ring: thin, chromatic (red outside, blue inside) */
    var rr=R*0.95;
    var ring=ctx.createRadialGradient(x,y,rr*0.86,x,y,rr*1.06);
    ring.addColorStop(0,'rgba(70,120,255,0)');
    ring.addColorStop(0.3,'rgba(70,130,255,'+(0.10*I)+')');
    ring.addColorStop(0.55,'rgba(80,255,150,'+(0.12*I)+')');
    ring.addColorStop(0.78,'rgba(255,70,90,'+(0.13*I)+')');
    ring.addColorStop(1,'rgba(255,70,90,0)');
    ctx.beginPath(); ctx.arc(x,y,rr*1.06,0,Math.PI*2); ctx.fillStyle=ring; ctx.fill();
  }
  function gelFlareFrom(ctx,sx,sy,C,col,I,seed,W,H){
    if(I<0.02) return;
    var big=Math.min(W,H)*0.26; /* the main sun's radius: ~140px on a phone */
    /* anamorphic streak through the source, nearly full width */
    var sw=W*(0.5+0.45*I);
    var st=ctx.createLinearGradient(sx-sw,sy,sx+sw,sy);
    st.addColorStop(0,'rgba('+col+',0)'); st.addColorStop(0.5,'rgba(255,255,255,'+(0.6*I)+')'); st.addColorStop(1,'rgba('+col+',0)');
    ctx.fillStyle=st; ctx.fillRect(sx-sw,sy-1,sw*2,2);
    var dx=sx-C[0], dy=sy-C[1], mid=H*0.5;
    for(var i=0;i<GEL_SUNS.length;i++){
      var g=GEL_SUNS[i];
      var gx=C[0]+g[0]*dx, gy=C[1]+g[0]*dy;
      gy=sy; /* DEMO TUNE — flares ride the wheel's own row only */
      gelStarburst(ctx,gx,gy,big*g[1]*(0.75+0.25*I),col,I*(i===0?1:0.35),seed*3+g[2],(sx-C[0])*0.004+g[2]*0.4);
    }
  }
  function gelHubBokeh(ctx,cx,cy,now,W,H,halfW){
    var rain=gel.hubRain||0;
    var hbt=gel.hubLandAt>0 ? (now-gel.hubLandAt)/1000 : -1;
    var C=[W/2,H*0.72], maxD=Math.hypot(W/2,H*0.5);
    ctx.save();
    ctx.globalCompositeOperation='lighter';
    for(var ci=0; ci<HUB_COMETS.length; ci++){
      var cm=HUB_COMETS[ci], mt=cm.t0+cm.dur;
      var pr=(hbt-cm.t0)/cm.dur;
      if(pr>=0 && pr<=1){
        var pe=Math.pow(pr,1.6), ho=cm.side*2.45*(1-pe);
        var env=Math.min(1,pr/0.10)*(1-gelSmooth(0.92,1,pr)*0.55);
        var hu=(ho<0?-1:1)*wheelFrac(Math.abs(ho));
        var hX=cx+hu*halfW, hY=cy+3.2*hu*hu;
        var near=1-Math.min(1,Math.hypot(hX-C[0],hY-C[1])/maxD);
        gelFlareFrom(ctx,hX,hY,C,cm.col,env*(0.45+0.55*near)*0.8,ci,W,H);
      }
      /* the merge: source at the centre dot, one burst */
      var age=hbt-mt, menv=0;
      if(age>0 && age<0.9) menv=Math.min(1,age/0.06)*(1-gelSmooth(0.15,0.9,age));
      if(ci===HUB_COMETS.length-1 && rain>0.02) menv=Math.max(menv, rain*0.22*(0.6+0.4*Math.sin(now/520)));
      if(menv>0.02) gelFlareFrom(ctx,cx,cy,C,cm.col,menv,ci+7,W,H);
    }
    ctx.restore();
  }
  /* ---- THE FX OVERLAY (Tucker, Dec 1 — layer law):
     heroes sit on the FAR BACK layer and effects never
     go under them, so the effects that travel beyond the
     wheel's strip live here, on a full-app canvas above
     the sheet, its hero header, and the chrome: Afterz's
     spotlight CONE (its pool stays in the wheel canvas,
     under the dot), Ridez's fluid SMOKE (it sat clipped
     under the hero while it lived in the wheel canvas),
     and Hub's COMETS and their BOKEH. The Hoüz key
     keeps the one layer above this. Its origin is the
     wheel's live centre, mapped from the gel canvas's
     place in the app each frame, like the steam and key
     overlays. Cleared every frame. ---- */
  function drawFxOverlay(now){
    if(!fxCanvas) return;
    /* PHASE 1 idle gate: this layer carries three
       signatures — Afterz's spotlight cone (a 2.88s
       window from its landing), Ridez's smoke (live
       particles, or a spawn inside the last 1.5s) and
       Hub's comets + bokeh (while Hub sits landed or its
       rainbow still holds). When none of them is live the
       overlay is cleared once and hidden; before, it was
       sized, cleared and composited full-screen on every
       frame of every world. */
    var fxLive=!gelReduced && (
      (gel.afterzLandAt>0 && (now-gel.afterzLandAt)>=0 && (now-gel.afterzLandAt)<=2880)
      || gel.ridezSmoke.length>0
      || (gel.smokeLastSpawn && now-gel.smokeLastSpawn<1500)
      || gel.hubLandAt>0 || (gel.hubRain||0)>0.004);
    if(!fxLive){ gelOverlayIdle(fxCanvas); return; }
    gelOverlayShow(fxCanvas);
    var s=gelSizeCanvas(fxCanvas); if(!s) return;
    var ctx=s.ctx;
    ctx.clearRect(0,0,s.W,s.H);
    var mx=gelWheelMetrics(); if(!mx) return;
    fxCanvas._gelDrawn=true;
    var cx=mx.cx, cy=mx.cy;
    gelAfterzSpot(ctx, cx, cy, now, 'cone', -12);
    /* Ridez's smoke lives HERE now (Tucker, Dec 1): on
       the top layer it pours up over the sheet and its
       hero instead of sitting clipped under them in the
       wheel's canvas — the wheel-canvas origin maps
       straight into app coordinates (offX / offY) */
    if(gel.ridezSmoke.length || (gel.smokeLastSpawn && now-gel.smokeLastSpawn<1500)) gelRidezSmoke(ctx, now, mx.ox, mx.oy, cx, cy);
    /* Hub's comets and their bokeh: the spectrum in
       flight along the wheel's arc, and the circular
       light it throws across the whole app */
    if(gel.hubLandAt>0 || (gel.hubRain||0)>0.004){ gelHubComets(ctx, cx, cy, mx.halfW, now); gelHubBokeh(ctx, cx, cy, now, s.W, s.H, mx.halfW); }
  }
  function gelFrame(now){
    frame = requestAnimationFrame(gelFrame);
    if (paused || document.hidden) { gel.lastT = 0; return; }
    const sheetBox = root.getBoundingClientRect();
    const sheetTop = sheetBox.top;
    gelFrameNo++; /* PHASE 1: stamps the shared per-frame wheel metrics (gelWheelMetrics) */
    if(!gel.lastT) gel.lastT=now;
    var dt=(now-gel.lastT)/1000; gel.lastT=now;
    if(dt>0.05)dt=0.05; if(dt<=0)dt=0.016;
    if(gelReduced){
      gel.disp=gel.target; gel.vel=0;
      for(var ri=0; ri<order.length; ri++){ gel.dotDisp[ri]=gel.disp; gel.dotVel[ri]=0; }
    } else {
      /* the wheel spring: stiff enough to follow a finger,
         damped light enough to overshoot and jiggle once —
         damping eased a fraction this pass so the landing
         overshoot decays as a jello wobble, not a single bounce */
      var acc=(gel.target-gel.disp)*135 - gel.vel*10.8;
      gel.vel+=acc*dt; gel.disp+=gel.vel*dt;
      /* each droplet on its own softer spring — farther
         droplets effectively lag more, because the beam has
         further to pull them */
      for(var i2=0; i2<order.length; i2++){
        var acc2=(gel.disp-gel.dotDisp[i2])*95 - gel.dotVel[i2]*9.6;
        gel.dotVel[i2]+=acc2*dt; gel.dotDisp[i2]+=gel.dotVel[i2]*dt;
      }
    }
    /* thumb pressure eases in while dragging and relaxes on
       release (enhancement 1) — fast in, soft out */
    if(gel.dragging) gel.pressHold=Math.min(1,(gel.pressHold||0)+dt/1.2);
    if(!gel.dragging && gel.wasDragging){
      gel.releaseAt=now; gel.releaseFrac=gel.pressFrac; gel.releaseAmp=0.35+0.65*(gel.pressHold||0);
      gel.pressHold=0; gel.releasedAt=now;
    }
    gel.wasDragging=gel.dragging;
    /* taffy: only in the ~1s after a release, while the spring
       has carried the wheel past its stop */
    var tfTgt=0;
    if(!gel.dragging && gel.releasedAt && now-gel.releasedAt<1100){
      var ov=circDelta(gel.disp-gel.target);
      if(ov*gel.vel>0 || Math.abs(ov)>0.02) tfTgt=Math.max(-1,Math.min(1,ov*4));
    }
    gel.taffy=(gel.taffy||0)+(tfTgt-(gel.taffy||0))*Math.min(1,dt*18);
    if(gelReduced) gel.taffy=0;
    var pRate=gel.pressTarget>gel.press?11:5.5;
    gel.press+=(gel.pressTarget-gel.press)*Math.min(1, dt*pRate);
    if(Math.abs(gel.press-gel.pressTarget)<0.004) gel.press=gel.pressTarget;
    /* the world follows the wheel's centre, continuously —
       and around the wrap: past Scenez comes Placez again.
       PHASE 2 DEFECT FIX (reproduced in the Phase 2 probe
       session): while a DISCRETE jump (menu, search result,
       dock nav, tap on a side droplet) is still in spring
       transit — target set, disp more than half a stop
       behind it — the rounded centre still reads the world
       being left, and announcing it rebuilt that world over
       the jump: the jump reverted and its hero fade raced
       (the double-landing "reboots once" family). In transit
       the follow waits; it fires the moment disp rounds
       onto the destination, which is when it would have
       announced that world anyway. Drags are untouched:
       while a finger drives, gel.dragging keeps the follow
       live exactly as before. */
    var idx=wrapIdx(Math.round(gel.disp));
    if (idx !== currentIndex && (gel.dragging || Math.abs(gel.target - gel.disp) <= 0.5)) {
      currentIndex = idx;
      onWorld(idx, notify);
    }
    const hero = root.querySelector(".wheel-hero-header");
    if (hero) {
      const scale = 1 - .4 * Math.max(0, Math.min(1, 2 * sheetBox.height / appEl.clientHeight - 1));
      const drift = (Math.round(gel.disp) - gel.disp) * 26;
      const pose = scale.toFixed(3) + ":" + drift.toFixed(1);
      if (hero.dataset.pose !== pose) {
        hero.dataset.pose = pose;
        hero.style.setProperty("--hero-scale", scale.toFixed(3));
        hero.style.setProperty("--hero-drift", drift.toFixed(1) + "px");
        hero.style.setProperty("--hero-overlap", -(hero.offsetHeight * (1 - scale)) + "px");
      }
    }
    /* DEMO TUNE — one physics clock for the drawer: the sheet's
       velocity and acceleration, published on gel for every layer
       (the slosh below; the Hoüz key already swings from sheetTop). */
    if(gel.lastSheetTop===undefined) gel.lastSheetTop=sheetTop;
    var shV=(sheetTop-gel.lastSheetTop)/Math.max(dt,0.008);
    var shA=(shV-(gel.sheetVel||0))/Math.max(dt,0.008);
    if(shA>40000)shA=40000; if(shA<-40000)shA=-40000;
    gel.sheetVel=shV; gel.lastSheetTop=sheetTop;
    if(gelReduced){ gel.slosh=0; gel.sloshV=0; }
    else{
      gel.sloshV=(gel.sloshV||0)+(-190*(gel.slosh||0)-8.5*(gel.sloshV||0)-shA*0.011)*dt;
      gel.slosh=(gel.slosh||0)+gel.sloshV*dt;
      if(gel.slosh>9){gel.slosh=9;gel.sloshV*=-0.3;} if(gel.slosh<-9){gel.slosh=-9;gel.sloshV*=-0.3;}
    }
    /* landing: motion dies out on a stop → one pulse */
    var moving=gel.dragging || Math.abs(gel.vel)>0.35 || Math.abs(gel.target-gel.disp)>0.03;
    var passIdx=wrapIdx(Math.round(gel.disp));
    if(gel.passIdx===undefined) gel.passIdx=passIdx;
    if(passIdx!==gel.passIdx){
      gel.passIdx=passIdx;
      if(moving){ gel.passAt=now; gel.passKey=order[passIdx]; if(onPass) onPass(passIdx); }
    }
    if(moving){ gel.wasMoving=true;
      /* moving again cancels a pending ZayDark signature and
         restores the wheel's light to full */
      gel.zdLandAt=-1e9;
      gel.gigzLandAt=-1e9; /* moving again cancels Gigz's coin flip */
      gel.needzLandAt=-1e9; /* moving again cancels Needz's heartbeat */
      gel.outzLandAt=-1e9; /* and Outzide's compass toss */
      gel.ridezLandAt=-1e9; /* and Ridez's tire spin */
      gel.afterzLandAt=-1e9; /* and Afterz's flicker + lights-off */
      gel.placezLandAt=-1e9; /* and Placez's icon morph sequence */
      gel.hubLandAt=-1e9; /* and the Hub's convergence */
      /* scrolling away absorbs Hoüz's liquid key back into
         the box it grew from (the signature's out phase,
         absorb mode — not the plain fade of old age) */
      if(gel.houz.mode==='in'||gel.houz.mode==='hold'){ gel.houz.mode='out'; gel.houz.outMode='absorb'; gel.houz.t=0; } }
    else if(gel.wasMoving){ gel.wasMoving=false; gel.pulseAt=performance.now();
      /* ZayDark's landing signature starts AT this stop —
         no delay: the flicker runs from arrival and ends OFF,
         the steam rises from arrival (gelZdFlicker / gelSteam) */
      gel.zdLandAt=(order[idx]==='zaydark') ? gel.pulseAt : -1e9;
      /* Gigz's coin flip starts AT this stop, from the same
         landing stamp — the coin flips within its normal box */
      gel.gigzLandAt=(order[idx]==='gigz') ? gel.pulseAt : -1e9;
      /* Needz's heartbeat starts AT this stop: the whole
         wheel becomes the EKG line for its first beats, and
         the box keeps the shape after (see the easings below) */
      gel.needzLandAt=(order[idx]==='needz') ? gel.pulseAt : -1e9;
      /* Outzide's compass starts AT this stop: the needle is
         tossed off-north and swings its jello way home to
         north at the top */
      gel.outzLandAt=(order[idx]==='outzide') ? gel.pulseAt : -1e9;
      if(order[idx]==='outzide' && !gelReduced){ gel.outzNeedle.a=-2.35; gel.outzNeedle.v=1.1; }
      /* Ridez's tire spin starts AT this stop, from the same
         landing stamp — the tire spins inside the waypoint
         and rocks to its jello stop (gelRidezTireAngle) */
      gel.ridezLandAt=(order[idx]==='ridez') ? gel.pulseAt : -1e9;
      /* Afterz's lights-off starts AT this stop, from the
         same landing stamp — flicker first (gelAzFlicker),
         then azOff holds the wheel near-off, yellow lit */
      gel.afterzLandAt=(order[idx]==='afterz') ? gel.pulseAt : -1e9;
      /* Placez's icon morph sequence starts AT this stop:
         pin → heart → house inside the waypoint, settling
         on the black dot (gelPlacezIcons) */
      gel.placezLandAt=(order[idx]==='placez') ? gel.pulseAt : -1e9;
      /* The Hub's convergence starts AT this stop: the
         beam's colours run inward from both ends and
         merge into the white centre dot (gelFrame clock) */
      gel.hubLandAt=(order[idx]==='hub') ? gel.pulseAt : -1e9;
      /* Hoüz's arrival signature starts at this stop: the
         keyhole opens, the key grows, the blueprint snaps
         (gelHouzSig draws it; the clock advances below) */
      if(order[idx]==='houz' && !gelReduced){ gel.houz.mode='in'; gel.houz.t=0; gel.houz.born=gel.pulseAt; gel.houz.formedAt=gel.pulseAt; gel.houz.outMode='fade'; /* formedAt is stamped AT the landing, not when the growth finishes: the pendulum + drop physics below run from the first frame, so the key FALLS as it grows — no second of hanging stuck (Tucker, Dec 1) */
        gel.houz.phys={a1:-0.9, v1:0, a2:-0.9, v2:0, drop:0, dropVel:0, sq:0, sqVel:0, landed:false, lastVel:gel.vel, lastTop:sheetTop}; }
      /* the wheel has landed on a world: its name holds the centre
         slot for 5s, then the pull lines take the same slot */
      onSettle(); }
    /* Scenez's selector morph follows arrival: the heart is
       the selector only while Scenez sits landed at centre —
       it eases in as the wheel settles there (a touch slower
       in than out, so the morph reads as part of the arrival)
       and back to the normal capsule the moment the wheel
       moves off it, in travel or at the next landing alike */
    var hTgt=(order[idx]==='scenez' && !moving) ? 1 : 0;
    if(gelReduced) gel.heartSel=hTgt;
    else{
      gel.heartSel+=(hTgt-gel.heartSel)*Math.min(1, dt*(hTgt>gel.heartSel?4.2:6.5));
      if(Math.abs(hTgt-gel.heartSel)<0.004) gel.heartSel=hTgt;
    }
    /* Mizzed's magnifying-glass morph follows arrival on
       the same terms as Scenez's heart: the glass is the
       selector only while Mizzed sits landed at centre,
       easing in with the arrival and back to the normal
       box the moment the wheel moves off it */
    var mTgt=(order[idx]==='mizzed' && !moving) ? 1 : 0;
    if(gelReduced) gel.mizzedSel=mTgt;
    else{
      gel.mizzedSel+=(mTgt-gel.mizzedSel)*Math.min(1, dt*(mTgt>gel.mizzedSel?4.2:6.5));
      if(Math.abs(mTgt-gel.mizzedSel)<0.004) gel.mizzedSel=mTgt;
    }
    /* Outzide's compass morph follows arrival on the same
       terms, and its NEEDLE is sprung, not eased: tossed
       off-north at the landing (see the stamp above), it
       swings on an underdamped spring — past north, back,
       each swing smaller, the wheel's jello language — and
       comes to rest pointing north at the top. Substepped
       twice for stability, like the Hoüz pendulum. */
    var oTgt=(order[idx]==='outzide' && !moving) ? 1 : 0;
    if(gelReduced) gel.outzSel=oTgt;
    else{
      gel.outzSel+=(oTgt-gel.outzSel)*Math.min(1, dt*(oTgt>gel.outzSel?4.2:6.5));
      if(Math.abs(oTgt-gel.outzSel)<0.004) gel.outzSel=oTgt;
      if(oTgt===1){
        var ond=gel.outzNeedle, odt=dt/2;
        for(var osub=0; osub<2; osub++){
          var oAcc=-58*ond.a - 6.0*ond.v;
          ond.v+=oAcc*odt; ond.a+=ond.v*odt;
        }
        if(Math.abs(ond.a)<0.0015 && Math.abs(ond.v)<0.004){ ond.a=0; ond.v=0; }
      }
    }
    /* Ridez's waypoint morph follows arrival on the same
       terms as Mizzed's glass and Outzide's compass: the
       pin is the selector only while Ridez sits landed at
       centre, easing in with the arrival and back to the
       normal box the moment the wheel moves off it — the
       dot's tire markings ride the same easing */
    var rTgt=(order[idx]==='ridez' && !moving) ? 1 : 0;
    if(gelReduced) gel.ridezSel=rTgt;
    else{
      gel.ridezSel+=(rTgt-gel.ridezSel)*Math.min(1, dt*(rTgt>gel.ridezSel?4.2:6.5));
      if(Math.abs(rTgt-gel.ridezSel)<0.004) gel.ridezSel=rTgt;
    }
    /* Afterz's crescent morph and Placez's waypoint morph
       follow arrival on the same terms as every other
       selector morph: the shape is the selector only
       while its world sits landed at centre */
    var azTgt=(order[idx]==='afterz' && !moving) ? 1 : 0;
    if(gelReduced) gel.azSel=azTgt;
    else{
      gel.azSel+=(azTgt-gel.azSel)*Math.min(1, dt*(azTgt>gel.azSel?4.2:6.5));
      if(Math.abs(azTgt-gel.azSel)<0.004) gel.azSel=azTgt;
    }
    /* the moon-fill clock is GONE (Tucker, Dec 1): the
       fill-the-moon plan was dropped from his screenshot
       ("that's too hard so change of plans. Keep this.")
       — the crescent stays wrapped around the dot as it
       renders, and a black house icon sits in the dot's
       centre instead (gelAfterzHouse, drawn with the
       crescent's azSel easing above). */
    var pzTgt=(order[idx]==='placez' && !moving) ? 1 : 0;
    if(gelReduced) gel.placezSel=pzTgt;
    else{
      gel.placezSel+=(pzTgt-gel.placezSel)*Math.min(1, dt*(pzTgt>gel.placezSel?4.2:6.5));
      if(Math.abs(pzTgt-gel.placezSel)<0.004) gel.placezSel=pzTgt;
    }
    /* The Hub's house morph follows arrival on the same
       terms. The FEED is COMETS now (Tucker, Dec 1 —
       the gradient convergence never read as the full
       wheel, so it's gone): six RGB comets (HUB_COMETS,
       drawn on the FX overlay) streak in from the sides
       along the wheel's arc, slow ones first, fast ones
       last, all merged by 2.2s. While they fly, the
       wheel GLITCHES (hubGlitch strikes at each launch
       and each merge, and only then) and turns GREY
       (hubGrey). As the last comets land, the house
       SUCKS the spectrum up: hubRain rises, the grey
       lets go, hubOff takes the wheel WHITE — LIT at
       full strength, the white stays lit (the spectrum
       lives in the house) — and
       the house outline turns RGB rainbow. Scrolling
       away (hubLandAt cleared) eases grey, off and
       rain back out — the wheel fades back on to full
       colour. The whole sequence runs inside ~3.5s. */
    var hbTgt=(order[idx]==='hub' && !moving) ? 1 : 0;
    if(gelReduced) gel.hubSel=hbTgt;
    else{
      gel.hubSel+=(hbTgt-gel.hubSel)*Math.min(1, dt*(hbTgt>gel.hubSel?4.2:6.5));
      if(Math.abs(hbTgt-gel.hubSel)<0.004) gel.hubSel=hbTgt;
    }
    if(gelReduced){ gel.hubConv=0; gel.hubFront=2.45; gel.hubOff=0; gel.hubRain=0; gel.hubGlitch=0; gel.hubGrey=0; }
    else if(gel.hubLandAt>0){
      var hbt=(now-gel.hubLandAt)/1000;
      if(hbt<0)hbt=0;
      /* the GLITCH rides the comets: a strike as each
         one launches, a spike as each one merges, the
         arrival strike on top — and silence between
         strikes, so the glitch reads as caused by the
         feed, never as a loop running over it */
      var hgEnv=(hbt<0.30) ? 1-hbt/0.30 : 0;
      for(var hci=0; hci<HUB_COMETS.length; hci++){
        var hcm=HUB_COMETS[hci], hmt=hcm.t0+hcm.dur;
        if(hbt>hcm.t0-0.02 && hbt<hcm.t0+0.30) hgEnv=Math.max(hgEnv, 1-Math.abs(hbt-(hcm.t0+0.13))/0.17);
        if(hbt>hmt-0.06 && hbt<hmt+0.34) hgEnv=Math.max(hgEnv, 1-Math.abs(hbt-(hmt+0.12))/0.22);
      }
      if(hgEnv<0)hgEnv=0; if(hgEnv>1)hgEnv=1;
      var hgq=Math.floor(now/53);
      var hgh=Math.sin(hgq*127.1+311.7)*43758.5453; hgh-=Math.floor(hgh);
      gel.hubGlitch=hgEnv*(hgh<0.5 ? 0.45+0.55*(hgh/0.5) : 0.15);
      gel.hubConv=0; gel.hubFront=2.45;
      /* GREY under the glitch: hubGrey rises as the
         first comet launches and holds while they feed;
         as the last ones land it lets go, and hubOff's
         white takes the wheel over */
      var hGreyTgt=(hbt<1.95) ? 1 : 0;
      gel.hubGrey+= (hGreyTgt-(gel.hubGrey||0))*Math.min(1, dt*(hGreyTgt>(gel.hubGrey||0)?3.4:2.4));
      if(Math.abs(hGreyTgt-(gel.hubGrey||0))<0.004) gel.hubGrey=hGreyTgt;
      var hRainTgt=(hbt>1.90) ? 1 : 0;
      gel.hubRain+= (hRainTgt-(gel.hubRain||0))*Math.min(1, dt*2.6);
      if(Math.abs(hRainTgt-(gel.hubRain||0))<0.004) gel.hubRain=hRainTgt;
      var hOffTgt=(hbt>2.23) ? 1 : 0;
      gel.hubOff+= (hOffTgt-(gel.hubOff||0))*Math.min(1, dt*(hOffTgt>(gel.hubOff||0)?2.6:3.2));
      if(Math.abs(hOffTgt-(gel.hubOff||0))<0.004) gel.hubOff=hOffTgt;
    }
    else{
      gel.hubConv=0; gel.hubFront=2.45; gel.hubGlitch=0;
      gel.hubGrey+= (0-(gel.hubGrey||0))*Math.min(1, dt*3); if((gel.hubGrey||0)<0.004) gel.hubGrey=0;
      gel.hubOff+= (0-(gel.hubOff||0))*Math.min(1, dt*3); if((gel.hubOff||0)<0.004) gel.hubOff=0;
      gel.hubRain+= (0-(gel.hubRain||0))*Math.min(1, dt*3); if((gel.hubRain||0)<0.004) gel.hubRain=0;
    }
    /* Needz's heartbeat, in two parts. THE BOX keeps its
       shape: needzBoxSel follows arrival like the other
       selector morphs and STAYS while Needz sits landed.
       THE LINE beats only for a while: ekgBeam rises fast
       at the landing, holds through ~3 beats (one every
       ~0.9s), then eases back out so the rest of the line
       returns to normal — while the box, above, keeps its
       heartbeat shape. ekgBeat is the per-beat pulse the
       trace's amplitude breathes with. Under reduced
       motion the line never beats; the box shape is a
       static morph and still follows its target. */
    var nTgt=(order[idx]==='needz' && !moving) ? 1 : 0;
    if(gelReduced){ gel.needzBoxSel=nTgt; gel.ekgBeam=0; gel.ekgBeat=0; gel.ekgSmall=0; }
    else{
      gel.needzBoxSel+=(nTgt-gel.needzBoxSel)*Math.min(1, dt*(nTgt>gel.needzBoxSel?4.2:6.5));
      if(Math.abs(nTgt-gel.needzBoxSel)<0.004) gel.needzBoxSel=nTgt;
      var nekTgt=0;
      if(gel.needzLandAt>0){
        /* beat-pause cadence: a 1.15s cycle — the writing
           head sweeps in the first ~45%, the line rests
           (pause) for the rest; ~3 cycles, then the line
           lets go back to normal fluid */
        var nbt=(now-gel.needzLandAt)/1150; /* beats since landing */
        nekTgt = nbt<3.05 ? 1 : 0; /* a few beats — then the line lets go */
        var nph=nbt-Math.floor(nbt);
        gel.ekgPhase=nph; gel.ekgCycle=Math.floor(nbt);
        /* the spike pulse fires as the head crosses the
           centre complex's R peak (head at u=0 is phase
           ~0.225 of the cycle) */
        gel.ekgBeat = nbt<3.2 ? Math.exp(-Math.pow((nph-0.225)*4.2,2)) : 0;
        /* the dot shrinks MORE and STAYS small (Tucker,
           Dec 1): ekgSmall rises fast at the landing and
           HOLDS at 1 for as long as Needz sits landed —
           no return to full size after the second beat.
           The droplet loop turns it into a ~30% dot with
           a jello squash on the shrink itself */
        gel.ekgSmall = gelSmooth(0,0.10,nbt);
      } else { gel.ekgBeat=0; gel.ekgSmall+=(0-gel.ekgSmall)*Math.min(1,dt*7); if(gel.ekgSmall<0.004) gel.ekgSmall=0; }
      gel.ekgBeam+=(nekTgt-gel.ekgBeam)*Math.min(1, dt*(nekTgt>gel.ekgBeam?7.5:3.0));
      if(Math.abs(nekTgt-gel.ekgBeam)<0.004) gel.ekgBeam=nekTgt;
    }
    /* Hoüz signature clock: the key grows over ~0.85s —
       but its gravity runs from formedAt, which is stamped
       AT the landing (see the landing branch above), so
       the fall and the swing start immediately, while the
       key is still growing out of the box: it just falls
       right from the start. The signature then holds (the
       blueprint fades on its own clock; the key stays);
       an absorb-out, set when the wheel moved away, runs
       its own shorter clock back into the box */
    var hzSt=gel.houz;
    if(hzSt.mode==='in'){ hzSt.t+=dt; if(hzSt.t>=0.95) hzSt.mode='hold'; }
    else if(hzSt.mode==='hold'){ /* the hold has no auto-out: the
       blueprint fades on its own 4–5s clock inside gelHouzSig
       (drawn from born) while THE KEY STAYS at rest on the box.
       Only scrolling away ends the hold — the absorb-out set in
       the moving branch above. */ }
    else if(hzSt.mode==='out'){ hzSt.t+=dt; if(hzSt.t>=(hzSt.outMode==='absorb'?0.5:0.65)) hzSt.mode='idle'; }
    /* TWO-JOINT PENDULUM, integrated (not keyframed): joint 1
       the ring at its contact point, joint 2 the key at the
       ring — coupled both ways, so the key lags, overshoots,
       and settles after the ring. Gravity is sin(angle): the
       swing speeds through the bottom and lingers at the
       extremes on its own. Air drag grows with speed
       (quadratic term), so big swings decay faster than small
       ones — non-uniform, organic. Wheel acceleration and
       drawer movement feed in as small impulses. The drop is
       an underdamped spring; crossing its rest the first time
       is the landing — it fires the squash spring and kicks
       joint 2. Substepped twice for stability. */
    if(hzSt.formedAt>0 && hzSt.mode!=='out' && !gelReduced){
      var ph2=hzSt.phys;
      var wAcc=(gel.vel-ph2.lastVel)/Math.max(dt,0.008); ph2.lastVel=gel.vel;
      var tVel=(sheetTop-ph2.lastTop)/Math.max(dt,0.008); ph2.lastTop=sheetTop;
      var sdt=dt/2;
      for(var sub=0; sub<2; sub++){
        var dAcc2=(4.6-ph2.drop)*110 - ph2.dropVel*8.5;
        ph2.dropVel+=dAcc2*sdt; ph2.drop+=ph2.dropVel*sdt;
        if(!ph2.landed && ph2.drop>=4.45 && ph2.dropVel>0){ ph2.landed=true; ph2.sqVel-=2.8; ph2.v2+=0.6; }
        var a1A=-26*Math.sin(ph2.a1) - (0.80+0.45*Math.abs(ph2.v1))*ph2.v1 + 6*Math.sin(ph2.a2-ph2.a1) - wAcc*0.045 - tVel*0.0012;
        var a2A=-34*Math.sin(ph2.a2) - (0.70+0.40*Math.abs(ph2.v2))*ph2.v2 - 9*Math.sin(ph2.a2-ph2.a1) - wAcc*0.075 - tVel*0.002;
        ph2.v1+=a1A*sdt; ph2.a1+=ph2.v1*sdt;
        ph2.v2+=a2A*sdt; ph2.a2+=ph2.v2*sdt;
        var sqA=-150*ph2.sq - 10*ph2.sqVel;
        ph2.sqVel+=sqA*sdt; ph2.sq+=ph2.sqVel*sdt;
      }
    }
    /* ZayDark stretch + lights-off easing: zdWide follows the
       landing (ZayDark only — the target is 0 everywhere else),
       zdOff rises once the arrival flicker has finished
       (0.55s) and HOLDS while ZayDark sits at centre; moving
       away drops both and the lights come back. */
    var zdElapsed=gel.zdLandAt>0 ? (now-gel.zdLandAt)/1000 : -1;
    var zdWideTgt=(!gelReduced && order[idx]==='zaydark' && !moving) ? 1 : 0;
    gel.zdWide+= (zdWideTgt-gel.zdWide)*Math.min(1, dt*(zdWideTgt>gel.zdWide?3.2:5));
    if(Math.abs(zdWideTgt-gel.zdWide)<0.004) gel.zdWide=zdWideTgt;
    var zdOffTgt=(zdWideTgt===1 && zdElapsed>0.55) ? 1 : 0;
    gel.zdOff+= (zdOffTgt-gel.zdOff)*Math.min(1, dt*(zdOffTgt>gel.zdOff?7:4));
    if(Math.abs(zdOffTgt-gel.zdOff)<0.004) gel.zdOff=zdOffTgt;
    /* Afterz lights-off easing: azOff rises once Afterz's
       arrival flicker has finished (0.55s, the same
       hand-off as ZayDark) and HOLDS while Afterz sits at
       centre; moving away drops it and the lights come
       back. No stretch-and-thin — that stays ZayDark's. */
    var azElapsed=gel.afterzLandAt>0 ? (now-gel.afterzLandAt)/1000 : -1;
    var azOffTgt=(!gelReduced && order[idx]==='afterz' && !moving && azElapsed>0.55) ? 1 : 0;
    gel.azOff+= (azOffTgt-gel.azOff)*Math.min(1, dt*(azOffTgt>gel.azOff?7:4));
    if(Math.abs(azOffTgt-gel.azOff)<0.004) gel.azOff=azOffTgt;
    /* devil horns spring: while ZayDark sits landed at
       centre the horns grow out of the dot's fluid — an
       underdamped spring, so they overshoot a breath and
       settle like gel; the moment the wheel moves off
       ZayDark the target drops and they melt back in */
    var devilTgt=(!gelReduced && order[idx]==='zaydark' && !moving) ? 1 : 0;
    if(gelReduced){ gel.devilP=devilTgt; gel.devilVel=0; }
    else{
      var dAcc=(devilTgt-gel.devilP)*120 - gel.devilVel*9.5;
      gel.devilVel+=dAcc*dt; gel.devilP+=gel.devilVel*dt;
      if(devilTgt===0 && gel.devilP<0.004 && Math.abs(gel.devilVel)<0.02){ gel.devilP=0; gel.devilVel=0; }
    }
    drawGelBottom();

    drawZdSteamOverlay(now);
    drawHouzKeyOverlay(now);
    drawFxOverlay(now);
    /* the top colour bar's gradient follows the wheel
       continuously: centre is the colour at the wheel's live
       position, and a little of the colour a full step either
       side lives around the corners — so mid-swipe the corner
       hints are already crossfading toward the world you're
       travelling to, and at rest they are exactly the
       previous / next worlds. Updated only when the wheel
       has actually moved a touch, never every frame. */
    if(gel.lastTopProg==null || Math.abs(gel.disp-gel.lastTopProg)>0.004){
      gel.lastTopProg=gel.disp;
      /* PLAIN world colours only (Tucker, Dec 1): the bar
         is a plain moving gradient — its colours pass by
         as you swipe, the neighbours living only on the
         corners. The wheel's lights-off states never
         touch it: the dark-state treatment that had
         drifted in here (gelColorHot) is removed, and
         the bar's perfect state is restored. */
      root.style.setProperty('--top-prev', gelColorAt(gel.disp-1, 1));
      root.style.setProperty('--top-cur', gelColorAt(gel.disp, 1));
      root.style.setProperty('--top-next', gelColorAt(gel.disp+1, 1));
    }
    /* LIVING GRADIENT (enhancement 4): the corner hint GROWS
       INWARD on the side you're travelling toward — heading
       to the next world, the right (next) hint reaches from
       87% toward 70%; heading back, the left (previous) hint
       reaches from 13% toward 30% — growth scaled by wheel
       speed, easing back to the resting 13 / 87 when the
       wheel settles. */
    var growT=Math.min(1, Math.abs(gel.vel)*0.55);
    var lT=13, rT=87;
    if(gel.vel>0.15) rT=87-17*growT; else if(gel.vel<-0.15) lT=13+17*growT;
    gel.topL+=(lT-gel.topL)*Math.min(1, dt*6);
    gel.topR+=(rT-gel.topR)*Math.min(1, dt*6);
    var stopsStr=gel.topL.toFixed(2)+'/'+gel.topR.toFixed(2);
    if(stopsStr!==gel.lastTopStops){
      gel.lastTopStops=stopsStr;
      root.style.setProperty('--top-l', gel.topL.toFixed(2)+'%');
      root.style.setProperty('--top-r', gel.topR.toFixed(2)+'%');
    }
    /* the ZayDark flicker, applied as ONE light level across
       the whole wheel: the wheel's canvases dim together.
       The top colour bar never takes the level — it is a
       plain moving gradient (Tucker, Dec 1). The flicker
       now runs AT arrival and ends at
       0 — but past 0.55s the canvas opacity comes back to 1
       and gel.zdOff (inside the drawing) keeps the light OFF
       selectively: neighbours dark, only the red still lit.
       Without that hand-off, opacity 0 would kill the red too. */
    var flickRaw=gelZdFlicker(now);
    var flick=(zdElapsed>0.55) ? 1 : flickRaw;
    /* Afterz's flicker runs the same hand-off: inside its
       0.55s window it drives the one light level (ending
       at near-off 0.06, never black); past it, opacity
       returns to 1 and gel.azOff holds the wheel near-off
       inside the drawing, yellow lit */
    if(gel.afterzLandAt>0){
      var azFlick=(azElapsed>0.55) ? 1 : gelAzFlicker(now);
      if(azFlick<1 || flick<1) flick=Math.min(flick, azFlick);
    }
    /* Hub's GLITCH flicker: while the comets feed, the
       one light level takes hard random dropouts — the
       lights-off language of ZayDark's flicker, spoken
       in glitches — then the level hands off to
       hubOff's lit white in the drawing, the way
       ZayDark hands off to zdOff */
    if(gel.hubLandAt>0 && !gelReduced){
      var hbt2=(now-gel.hubLandAt)/1000;
      if(hbt2>=0 && hbt2<2.6){
        var hq2=Math.floor(now/61);
        var hh2=Math.sin(hq2*269.5)*43758.5453; hh2-=Math.floor(hh2);
        var hf2=1;
        /* the dropouts ride the comets (Tucker, Dec 1):
           a strike as each comet launches and a dip as
           it merges into the dot — between strikes the
           level holds, so the flicker is caused by the
           feed, not looped over it */
        if(hbt2<0.26 && hh2<0.30) hf2=Math.min(hf2,0.5); /* the arrival strike */
        for(var hci2=0; hci2<HUB_COMETS.length; hci2++){
          var hcm2=HUB_COMETS[hci2], hmt2=hcm2.t0+hcm2.dur;
          if(hbt2>hcm2.t0-0.02 && hbt2<hcm2.t0+0.28){ if(hh2<0.20) hf2=Math.min(hf2,0.30); else if(hh2<0.30) hf2=Math.min(hf2,0.62); }
          if(hbt2>hmt2-0.04 && hbt2<hmt2+0.30) hf2=Math.min(hf2,0.42); /* the merge dip */
        }
        flick=Math.min(flick,hf2);
      }
    }
    if(flick!==gel.lastFlick){
      gel.lastFlick=flick;
      var flickStr=flick<1 ? String(Math.round(flick*1000)/1000) : '';
      if(gelCanvas) gelCanvas.style.opacity=flickStr;
      if(zdSteamCanvas) zdSteamCanvas.style.opacity=flickStr;
    }

  }
  const resizeObserver = new ResizeObserver(gelBumpSizeGen);
  resizeObserver.observe(gelCanvas);
  resizeObserver.observe(appEl);
  frame = requestAnimationFrame(gelFrame);
  return {
    get target() { return gel.target; },
    go(index, announce = true) {
      notify = announce;
      positionSlider(index);
    },
    press(fraction) {
      notify = true;
      gel.dragging = true;
      gel.pressTarget = gelReduced ? 0 : 1;
      gel.pressFrac = fraction;
    },
    drag(target, fraction) {
      gel.target = target;
      gel.pressFrac = fraction;
    },
    release(target) {
      gel.dragging = false;
      gel.pressTarget = 0;
      gel.target = target;
    },
    pause(value) { paused = value; },
    reduce(value) { gelReduced = value; },
    destroy() {
      cancelAnimationFrame(frame);
      resizeEvents.abort();
      resizeObserver.disconnect();
    }
  };
}
