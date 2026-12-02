# Wheel + Drawer — Spec of Record

Exported Dec 1, 2026 from Tucker's rulings in the drawer/wheel design session
(side chat, Nov 30 – Dec 1, 2026). The port is checked against THIS file.
Where anything conflicts, this file — Tucker's words — wins.

Reference implementation: the demo artifact
`drawer-pages-prototype-muse-s-solve-clone` ("Drawer Pages Prototype —
Muse's Solve (Clone)"). The port matches the demo; it does not adapt it.

## Worlds on the wheel (12 stops, continuous loop)

Order: Hub, Placez, Afterz, Outzide, ZayDark, Mizzed, Ridez, Our Haüz, Needz,
Gigz, Glitz, Scenez. The wheel loops — after the last world it wraps to the
first, no ends. Jumps take the short way around.

Returning to a visited world in the same session restores its drawer height,
scroll position, selected section, filters and expanded lists. About and You
have their own scroll positions. A change of account clears room memory.

Colours: Hub white · Placez white · Afterz yellow · Outzide orange ·
ZayDark red · Mizzed magenta · Ridez violet · Our Haüz cyan · Needz green ·
Gigz page primary violet #7B00FF with acid #D4FF00 as a flat accent only ·
Glitz gold (#D4AF37) and white · Scenez royal blue (#2E5BFF) and white with hints of red.

Hub is the logged-in home (default page after log-in; Placez is default after
first visit). Logged-out home is the Zaylist homepage globe. The home button
goes home; the dock's Z returns to Placez; the demo opens on Placez.

Gigz beam rule: at Gigz the wheel beam gradients Needz green → acid → Glitz
gold with NO violet. Violet is the Gigz page primary only. No acid (burning/
hot) ANIMATION anywhere; Gigz bloom follows the same wheel rules as every
other world.

## The wheel (gel bar)

- Continuous fluid bar; dots are droplets in honey — viscoelastic gel motion:
  lag, stretch along travel, neck thin between, swell and round up by surface
  tension nearing center (expanding, gaining contrast), settle with a soft
  jiggle. Nothing snaps. Asymmetric by speed (leading edge fuller, trailing
  edge pinched longer, tail scales with velocity). Landing = momentum squash
  + two decaying wobbles, no position bounce.
- Spacing (Dec 2 wheel handoff): the quadratic is 20% wider than the
  original. From center, the next dot lands at 54% of the way to the edge,
  the following dot at 102%. The tap geometry uses the inverse of this curve.
- Dot shape by position: further out = less circular, absorbed by the line;
  at 90% of the way from center to edge, dot height equals line thickness.
  Resting second dots (45% neighbours): MORE stretched — like a very stretchy
  ball pinched at both ends and pulled — slight size increase, ends pinched
  tighter into the beam, lower on the y-axis. Beam taper thins and gradients
  away sooner; beam thickest at center.
- No white cores in dots (pure colour), EXCEPT Glitz/Scenez shine centers
  (arrival-only shine, below).
- A small liquid pump travels the beam.
- Bloom: overall wheel bloom −50%; center dot +10% bloom vs rest; bloom
  tapers to none 9% away from each edge. Selector (landing capsule) outline
  30% thinner, 10% less bloom than center dot. Landing capsule height 15.2px
  (reduced 60% from 38px).
- Four enhancements (approved "Yes all of it"): (1) thumb-pressure swell —
  fluid swells slightly under the dragging thumb, nearby dots gain contrast,
  relaxes on release; (2) wake ripples — fast dots shed tiny ripples into the
  beam behind them, speed-scaled, gone <1s; (3) settle echo — on landing a
  faint pulse travels out the beam both ways from the center dot; (4) living
  gradient on the top bar — SUPERSEDED by the top-bar ruling below.

## Top color bar

- The lens-masked light pipe rests at 13/74/13. The center carries the active
  world color. The two ends blend into the neighboring worlds as you swipe.
  The light pipe has no dots.
- LEAVE IT ALONE (Dec 1, 2026): "It was really perfect, so there's really
  nothing to change unless it drifted." Restore only if drifted; no dark-state
  or other animation treatments on it.

## Center slot: label + pull lines + DRAG (every world)

- Selector label (single-word world name — "Placez", not "Placez + Events")
  sits center of the icon row, even with the icons, perfectly horizontally
  centered.
- On landing: name shows 5 seconds → fades → two pull lines appear in the
  same slot → DRAG hint.
- DRAG: while the drawer is pulled toward stops, pull lines animate (up-down /
  up-only / down-only by stops remaining) with the word DRAG under them in the
  same jello motion; then DRAG disappears and lines rest at perfect center.
  DRAG shows ONLY as the landing hint — killed the moment any drag begins,
  invisible at rest.
- Scenez and Glitz are drawer worlds like the others (no full-screen hub mode).

## Drawer travel

- Stops are true shares of the screen: 50% (resting), 75%, 100%. Expanded
  drawer goes all the way to the top, corners squaring flush.
- CLOSED stop (added Dec 1, 2026, Tucker's ruling): a fourth stop below
  resting — the sheet collapses to just the lip and the dock, giving the
  map the full screen. Reached by dragging down from the 50% rest; the
  resting law is unchanged (the drawer rests at 50%, never at closed).
  The map controls surface in this state (per the Rev 04 map drawing).
- Bellows bounce between stops (overshoot + squash-and-stretch settle).
- At 50%, starting to scroll up raises the drawer to 75% automatically. Back
  at the content top it holds; only CONTINUED scrolling past the top closes
  it back to 50%. All smooth.

## Lip and dock (final arrangement, Dec 1, 2026)

- Top of the drawer is just the lip: the grip/pull lines centered.
- Avatar top right; the information ⓘ sits immediately next to the avatar
  (to its left). Top left is empty so the grip stays exactly centered.
- The bottom dock carries the top row's former buttons: home, search, bell,
  envelope — with their unread counts and tap behaviour. The old five app
  buttons (Hub, Scenez, Z, Glitz, Mizzed) are OUT of the dock.
- Phase 3 addendum: in the 2.0 port, the apps at the bottom become MAP
  CONTROLS.

### Compact phone measurements

The lip is 48 px. The slider keeps its 56 px interaction zone with 2 px
of clearance above. The bottom icon row uses 48 px plus the device safe
area and keeps 44 px tap targets. The closed stop totals 154 px plus that
safe area. The other three stops keep their 50%, 75% and 100% heights.

Event details enter from the right and dismiss to the left. Their face is
90% of the phone width with 5% at the left and 10% above and below. The
backing continues 3% beyond the right edge. Place details enter from the
top and Outzide destinations rise from the bottom. These detail views
preserve the originating listing, selected filters and scroll position.

## Effect modes (growth vs appearance)

Physical things GROW from the fluid (horns, key, steam). Other things APPEAR /
are drawn around it (blueprint, glitter, ripples). Both modes right, by kind.
Exception: Scenez's heart box stays fluid and part of the beam. Morphing is
fluid, never dissolving — shape changes are the substance reshaping, not fades.

## Layer law

Hero headers sit on the FAR BACK layer; effects must never go under them —
effects render above the heroes, always.

## Landing signatures per world

Standard: landing pulse ripple + settle echo + jello settle. All dots
gradient seamlessly into the fluid (no hard seam).

- Glitz & Scenez shine: smaller white center as a gradient SHINE (not a
  core), flexing with the gel; arrival-only — full only at center, gone by
  the second-dot spot.
- Glitz: ripples REDUCED (smaller, fainter, thinner) + glitter sparkles
  (twinkling white/gold stars) around the center dot on landing.
- Scenez: ripples are red, heart-shaped, heart tilted left, 950ms with 240ms
  stagger, three in succession. On arrival the white selector box morphs into
  the same red tilted heart (token red #FF3355), staying fluid and part of the
  beam (tether in the beam's live colour, breathing with the liquid pump),
  morphing back on scroll away. (The heart nods to the queer leather pride
  flag — context only.)
- ZayDark: ALL arrival effects start AT arrival. Devil horns grow from the
  fluid of the red center dot (liquid necks, jello overshoot/settle; melt
  back on scroll away). Wheel stretches wider and runs thinner — ZayDark
  ONLY. Flicker: whole wheel's light flickers and STAYS OFF; only the red
  stays lit, gradienting into the now-dark neighbour colours, reading HOT
  with a very, very subtle glow; red's bloom keeps the taper math toward the
  drawer ends, spread and bloom +15%. Steam: a WALL of steam across the whole
  wheel on the top layer — overlapping vapour masses, varied heights
  (60–114px) and transparency, organic uneven skyline, NOT a uniform curtain,
  peak alpha 0.30, slow rise, gone by ~5.2s, dimming/cooling to ash grey with
  the lights-off state.
- Our Haüz: keyhole opens in the center of the dot; a key grows from the selector
  box's bottom-right corner out of the box's liquid, on a small ring;
  key+ring gradient cyan-at-top → white-at-bottom. Gravity: ring+key fall
  with slight jello, ring rests ON the box, key hanging below swaying to a
  stop — two-joint pendulum, real pendulum timing, air drag, landing
  squash+kick, impulses when drawer/wheel move. The key FALLS RIGHT FROM THE
  START — no initial hang. Key renders on a TOP layer above the chrome.
  Blueprint motif: thin pencil-sketch lines (0.6px, ghost pass, hand-drawn
  wobble), animated as if being drawn, sections at different times;
  self-writing pencil dimension numerals; dashed drafting centerlines through
  the keyhole/dot. Blueprint fades ~4–5s; THE KEY STAYS while Our Haüz is at
  center; on scroll away the key is absorbed back into the box.
- Gigz: COIN FLIP. The selector box stays/returns as the normal box; the
  center dot flips like a coin WITHIN the box, as fluid (droplet thinning
  edge-on, seated on the beam, no hop). Flip ~6.5s / four turns; in its spin
  the dot morphs dot → record → mic → high heel → fancy lips → peach → music
  notes → camera → back to dot; slight slowdown at each icon; the mic is
  tilted ~22°. Faces engraved dark on the acid coin.
- Mizzed: selector box fluid-shapes into a MAGNIFYING GLASS around the dot —
  no lens, just the shape (magenta ring + handle, part of the beam); morphs
  back on scroll away.
- Outzide: compass — double-ring bezel with twelve ticks, north triangle
  marker, N and S in orange, E & W in black, and a needle formed from the
  fluid — extrudes out of the dot, stretches thinner and bends at the tip as
  it swings with jello decay, fattens as it settles, lands NORTH at the top.
  All fluid.
- Needz: entire wheel turns into a heartbeat (EKG) line, center dot staying
  put; the fluid box becomes part of the trace; after a few beats the line
  returns to normal but the BOX keeps its heartbeat-spike shape at 1×. ECG:
  bright writing head sweeps and draws the trace with phosphor fade behind
  it; real P-Q-R-S-T beat morphology; beat–pause cadence; faint monitor
  afterglow. The heartbeat running through runs 2× larger; peaks grow taller
  as the pulse hits them, center peak 2–3× larger than the others (~2.4×,
  soft-capped). The center dot shrinks MORE than 50% (~30%) with a jello
  squash and STAYS small while Needz is at center.
- Ridez: selector box fluid-reshapes into a WAYPOINT (map pin) in Ridez
  violet, its circle part wrapping the center dot; the dot gains tire
  markings — CYAN AND WHITE alternating tread ticks with a white hub —
  turning it into a TIRE that SPINS on arrival and brakes into a jello stop.
  Smoke: liquid-born — droplets flung off the rim evaporate into vapour;
  trans-flag-feel braid (cyan, white, a whisper of pink); smoke rate follows
  spin speed, brake puff as the jello stop bites, drifts backward off the top
  of the tire, thin haze lingers after the stop. Smoke renders on the top FX
  layer above the hero; wide stretched vapour masses, fluid not particles.
- Afterz: lights-off like ZayDark (flicker → off) BUT off parts dim to NEAR
  off, not full black — some bloom okay; the yellow gets +15% spread/bloom.
  Selector box fluid-shapes into a CRESCENT MOON, centered upright, wrapped
  around the center dot. A BLACK HOUSE ICON sits in the center of the dot
  (the dot-fluid-fills-the-moon idea is DROPPED). Spotlight: subtle yellow
  spotlight (soft cone + pool) widens on the dot, flickers while hunting a
  little like a follow-spot trying to center, holds steady for a breath at
  the end, then goes; starts at the beginning of the arrival; total envelope
  ~2.9s (cut 20% from ~3.6s). Cone renders on the top FX layer.
- Placez: fluid box shapes into a WAYPOINT; inside it, Placez waypoint icons
  morph in and out into each other — fluid reshaping, NOT dissolving/fading —
  and it settles on a BLACK DOT in the center.
- Hub: the wheel turns GREY under a glitch synced to the feeds; six RGB
  COMETS (short and long, slow to fast) stream in from both sides along the
  wheel's arc, bright head in front, tail trailing off along the wheel's
  shape, feeding/merging into the center; lens flares are BOKEH AND CIRCULAR
  on the HIGHEST layer, unconstrained by chrome, layers, or size limits; the
  whole sequence runs at once within 5–7 seconds, smooth. The fluid box
  shapes into a HOUSE outline around the dot, dot as its door; the house
  sucks up the spectrum and turns RGB RAINBOW all the way around its outline,
  with a thin line in the center slightly bloomed. Comet timing (Dec 1,
  2026): the colours flashing in go FASTER — schedule compressed, first
  launch ~0.17s, last merge ~2.2s, full sequence ~3.5s. Hub's lights-off:
  the white STAYS LIT (Dec 1, 2026) — once the spectrum is in the house the
  wheel remains WHITE at full strength with bloom intact, and fades back to
  full colour on scroll away. Hub needs the lights-off gradient help LESS
  than ZayDark/Afterz.

## Lights-off gradients

ZayDark and Afterz falloffs widened to ~2.7 stops with a wider warm bleed of
the lit colour into darkening neighbours, in both beam and droplets. The lit
colour should melt smoothly into the dark.

## Hero headers

- All heroes: same dimensions (one fixed header box), same vignette on all
  edges fading into OLED black, NO image regeneration — framing/scaling/
  re-hue only. NO white lines anywhere — every edge row/column ≈ 0 brightness.
- Framing measured at a HALF-OPEN drawer: heroes start full bleed, visible at
  half-open; logos centered in that space.
- Text: letters very close in size between worlds; all single-word logos
  share one horizontal line slightly ABOVE center; two-line logos keep the
  same per-line size and center the shared line between their two lines.
- Benchmark: Afterz text, corrected — target = Afterz size minus a little
  (Afterz benchmark text height measured 129px; target slightly under).
- Keep as much of the original logo as possible: pad with black added around
  the image where needed (Outzide named) rather than cropping the logo away.
- Buffers: top buffer −50%, bottom buffer +25%.
- Per-world: Mizzed logo at 80% + 18px padding under it. ZayDark: main text
  unchanged; neon sign a little larger within the same dimensions. Tall
  artworks' zooms reduced, origin-weighted (50% 70%) so artwork bottoms are
  never cut by the drawer chrome.
- Heroes crossfade between swipes, decode-gated (banners preloaded/decoded
  up front, hero box and image backed in pure black).
- Eventz hero is PARKED — "eventz we will come back to."
- verify-heroes helper checks all of the above; no hero change ships without
  its report.

## Standing constraints on the port

- Pre-port rule: rebuild, no adaptations. Remove conflicting code ahead of
  time; the new build matches the demo exactly.
- Gates: any gate conflicting with this work changes — EXCEPT token colours,
  which stay gated. Token gates do NOT apply to gradients. The only remaining
  filters are the design standards and React 19 compiler use.
- Token guard: all wheel colours enter as tokens first (Gigz acid #D4FF00,
  Scenez heart red, Ridez cyan/white) — a token PR precedes the component PR.
- iPhone testing is NOT a gate (audit-viewport checks remain a method).
- Logo registry wiring SKIPPED in this pass (standing rule stands).
- Reduced motion & battery: signatures gate on reduced motion; overlay
  canvases pause when the drawer is closed or the tab hidden.
- Accessibility: world stops need VoiceOver labels; the DRAG/label sequence
  must not be the only place the current world is announced.
- Counter numbers must be real and labelled by universe or the bar doesn't
  ship.
- Rollback: the old drawer stays in the repo behind the route until the new
  one is live-verified; the swap is reversible in one commit.
- Report shipping state in four states: demo / built / deployed /
  live-verified.
