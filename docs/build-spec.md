# New Zaylist — Build Spec Package (2026-11-29)

Assembled from Tucker's rulings in the Second Take sessions (Nov 28–29, 2026). This is the spec of record for the new Zaylist build. The Second Take prototype (muse-s-solve-second-take) is the design source; this package is what the real build follows.

## The sandbox shape (Tucker, Nov 28–29)

- The new Zaylist starts as a **read-only sandbox**: a full-stack build with its own store, loaded with a real export from production (events, posters, places, gigs). Nothing it does can write to production.
- Data snapshot and API contract live in the **main repo** so Astra can access them (Astra works through GitHub and handoffs; he has no door into Muse artifacts). As Astra finishes real plumbing (ZayDark chat stream, Afterz board feed, Remind-me endpoint, Ridez declined state), each labeled stub swaps for the real endpoint.
- **Maps come from the maps repo** — maps are their own repository, separate from the main Zaylist repo. Map style and sources are pulled from there; the spec names both repos explicitly.
- Real maps under the drawers (production map style, real pan/zoom), pins plotted from snapshot data. ZayDark presence stays simulated — no real presence feed exists; it is a labeled stub.
- The sandbox wears a small SANDBOX/DEMO marker; it never presents itself as the live app.
- A Railway clone of production was considered and set aside as too expensive for now (second service + database billed around the clock). Revisit as a sometimes-on staging box if the app proves out.

## Card-open law (Tucker, Nov 29, 2026)

- **Open = fill the drawer.** A card grows from its slot until it fills the whole drawer sheet; the feed waits behind it. There is no separate fixed expanded size in the drawer model.
- On open, the sheet **rises to full** and the card fills it. On close, the card shrinks back into the exact slot it came from and the sheet returns to rest.
- The opened card's tabs (FEED / INFO / MAPS / PEOPLE / MORE / NEARBY, starting on INFO) live inside the filled drawer. Only tabs with real, applicable records render (no MAPS tab without a real address).
- This refines the earlier grow-in-place law for the drawer model: one continuous grow, no flip (flip stays reserved for Mizzed), reversing to the same card and scroll position.

## Ten pulls (Tucker asked for 5 + 5, Nov 29)

### From Intuitive UI in 2026
1. Card front = decision only: name, when, how far, cost/status, one vibe line, in fixed slots on every card; max 2 disclosure levels.
2. One actionable surface per card; the primary action is big (44–48px targets, ≥8px gaps) and labelled in words. (Applies to cards. The dock stays icon-only per Tucker's ruling — flagged tension, his call.)
3. Grow-in-place expansion (~300–450ms, token easing) reversing to the exact card and scroll position. (Realized through the card-open law above.)
4. Interaction-cost budgeting: ~4 chunks and 1 primary decision per screen; defaults prefilled, visible, correctable (tonight, here, last party size, home); never ask twice.
5. Night legibility and receding automation: opaque high-contrast cards; controls never move, shrink, or vanish; sheets only for short forks, never stacked, visible Close, Back dismisses; auto-ranking explains itself in plain words with one-tap change and undo.

### From Five Map Drawers (The Rail direction)
6. The map-drawer skeleton: every world is a drawer over its map; worlds flow sideways on the rail/slider.
7. Categories as the drawer's own tap-and-swap pages, exact sets — Placez: FAVORITES / RIDEZ / RESTAURANTS / NEEDZ / SERVICES AND SHOPS; Outzide: FAVORITES / PEOPLE / RIDES / BOARD, with Buddy filed under People (not a standalone category).
8. Page Two of the drawer = the Board: people posts first, expired posts greyed in place; Placez board carries rides + people only, no events. (The Events board is the Flyer Wall — a real working link, already wired in the Second Take.)
9. What's Next + Your RSVPs as the drawer home composition: starts-in headliner over the dated list; RSVPs resurfaced, not buried.
10. World-native mechanics: Outzide Featured Destinations (real artwork, one-line hook, go-time); Afterz invitation window (9 PM–6 AM, spot counts), host flow, Remind me → I want to come → You're in ladder with waitlist, meeting point revealed to accepted guests only; ZayDark presence controls (Show/Hide Me, Anonymous/Stand Out, radius, status modes) over city chat. NOT pulled: THE LIST DECIDES and NEARBY NOW (removed by Tucker Nov 28, 2026 — they stay removed).

## Outzide cards — ground-up redesign (Tucker, Nov 29, 2026)

- Outzide (destination) cards are redesigned from the ground up; they are not event cards with trees on them. The front answers the destination decision: name, distance / drive time, best go-time, one hook line. Everything else lives inside the fill-the-drawer open.
- **The redesign stands on the screenprint recipe** (Tucker's ruling, Nov 29: "Stand on screen print still") — the Nov 23 recipe: engraved screenprint/Xerox treatment from each place's real photo, black-and-cream ink, halftone grain, selective token accents, the shared overlay system. This settles the recipe-vs-v3 question for the redesign; production's sculpted HDR v3 on the live site is a separate matter.
- Four design directions generated Nov 29 (Rooster Rock as the test place): A Poster First (full-bleed art, huge name, bottom data strip) · B Field Plate (framed plate on black, editorial data row) · C Trail Pass (cream pass object, go-time stamp — breaks the black family, flagged) · D Data Card (typographic, data rows). Direction pick pending.
- **Things Tucker likes — production references he sent Nov 29 (the redesign's ingredient list):**
  - The **shield waypoint pin in the art's corner**: black shield, token-colored outline, carrying the place's activity glyph (swim, camp, boot). This is the "waypoint in the corner" in production form.
  - **Full-bleed art with the name overlaid at the art's bottom**, place line under it (CORBETT, OREGON), and a category chip (BEACH · DAY USE, magenta).
  - **Conditions row**: WEATHER / WIND / ACCESS as three honest columns — "Unavailable" stated plainly when there's no data, with an official-source link. Never fake conditions.
  - **Four big action tiles**: OUTZIDE / PEOPLE / RIDES / DIRECTIONS — orange-outline rounded squares, icon + word label.
  - **Plan your event**: Carpool (orange) / Buddy Finder (acid green) / Host an outing chips in their token colors.
  - **Counters on the card** with token-colored borders (Carpool orange, Mizzed magenta, Buddy Finder green), plus a CHECK IN bar on the wide front.
  - **SAVE THIS DESTINATION** footer with the heart in its orange circle; artwork-sources disclosure kept.
  - **Card front composition** (Silver Falls): tall full-bleed art, name block on black below it, category line in green (Camping · Hiking), VIEW DETAILS button + heart circle.
  - **Torn edge** between art and body (field-guide concept and the category tiles) — a production motif worth keeping.
  - **Topographic field-guide language**: topo contour lines, a MAP PREVIEW with dashed route to the pin, "Check in to join destination chat," and the OUTZIDE hero of contour mountains with orange neon ridgelines.
  - **Map badge designs** (Ridgeline diamond / Compass round / Horizon tag): black badges, white glyphs, spectrum dot row, green glow at the pin point.
  - Note: these references are production's sculpted-HDR art; the redesign's art treatment stays screenprint per his ruling, with the shared overlay system (white triangulation mesh + contour lines) bridging the two. The field guide's CONDITIONS / YOUR TRIP / WALL tabs are noted as a destination-specific tab idea — how they sit with the six-tab law is an open point, not silently resolved.
- **Open-card treatment (Tucker, Nov 29):** in the opened (drawer-filling) state the artwork is **full bleed at the top** — edge to edge across the sheet, no frame or plate. **Token orange (#FF7B00), cyan (#00FFFF), and forest green have to POP** — turned up vivid against the black-and-cream linework, the loudest thing on the screen. A **waypoint** (glowing orange pin with pulse ring) sits in the corner of the art (top-right, opposite the inbox at top-left). Reference frame generated Nov 29 (Rooster Rock open in the drawer, full bleed, waypoint in the corner).
- **Open-card refinements (Tucker, Nov 29, after seeing the pair):** he loved the top. **Counters live ON the graphic**, over a **gradient scrim at the bottom of the graphic** (name rides the gradient too). The graphic **swipes right-to-left to reveal the map of the area** (topo map, dashed route to the shield pin) — the graphic is a two-state surface: art ⇄ map. **Too many buttons** in the earlier anatomy: the tile grid and chip rows are cut — below the graphic the card carries the slim honest conditions line, the paragraph, ONE primary action (GET ME THERE), and the SAVE THIS DESTINATION footer. The counters on the graphic double as the doors into their lanes (check-ins / buddies / events).
- **Trail tips, final mechanic (Tucker, Nov 29):** a trail tip is attached to a **waypoint a person left behind on the map** — tips are not a list. You see waypoints on the map state; **tapping a waypoint shows the tip its leaver left there**. Leaving a tip = dropping a waypoint.
- **Destination action set (Tucker, Nov 29):** JOIN LOCATION CHAT · PLAN YOUR DAY · FIND A BUDDY · HOST AN OUTING · DIRECTIONS, presented as one slim action bar (these replace the GET ME THERE button and the old tile grid; FIND A BUDDY and HOST AN OUTING carry forward production's Buddy Finder / Host an outing, Carpool lives in the counters/Ridez). **Ratings** belong on the card: a ratings chip (stars + score + count) rides the graphic's gradient with the counters.

## Design guide as filter (Tucker, Nov 29)

- Every design direction is run through the Zaylist design guide as a filter before it is shown or built from. Filter findings on the Nov 29 concepts: invented counter numbers fail (real data or a dash; Carpool never zero); "forest green" is artwork-only — UI green is Acid Green #2BFF00; ratings are a new addition and enter as a proposed guide amendment, not a silent borrow.
- **Correction (Tucker, Nov 29): the pins are our React glitch pins** — the production pin component with its glitch treatment. The filter checks pin renders against that component verbatim, not against a generic pin reading. (An earlier filter note calling the rendered pins "random chunky pins" was wrong where the render was echoing the glitch pins.)

## Standing chrome (from the Second Take rulings, Nov 28)

- Six-stop slider (Placez white / Afterz #FFDD00 / Outzide #FF7B00 / Ridez #FF7B00 / Hoüz cyan / ZayDark red), no slider labels, merged into one dock unit with the slider on top of five icon-only dock buttons (Scenez / Mizzed / Hub / Needz / Glitz). The whole unit's accent follows the active world's token color.
- Inbox: small round button seated fully inside the drawer sheet's top-left, never floating; opens the sheet's second tab (Notifications) in place.
- Worldmark rises to the top and sticks; full-screen headers carry no day list and no worldmark.
- Spectrum seam: one continuous 2px seam, blue → violet, nine stops, everywhere identical.

## Placez business logos (Tucker, Nov 29, 2026)

- Placez business entries carry **SVG logos** in the logo slot — vector, not raster. The build audits the snapshot's businesses for available SVG logos, wires the slot where a real logo exists, and reports gaps honestly. No fabricated logos.

## Outzide art conversion recipe (Tucker, Nov 29, 2026)

- Sample of record: Rooster Rock v3 (dark field-guide screenprint: black ground, engraved orange cloud bands with the sunburst reduced on Tucker's "slightly less," cyan line-wave water, forest-green treelines, white triangulation mesh, halftone grain, torn print edge cropped by full bleed).
- **Light inspiration only** from Tucker's two photoreal hero vistas (Mt. Hood over the city, falls, glowing route): hints of the glowing route line, the green node-mesh sparkle in foliage, and faceted sky where a scene invites them — seasoning on the print recipe, never a register change. The print stays the print.
- Batch (remaining 18 destinations) runs only on Tucker's explicit go.

## Conversion rulings, round two (Tucker, Nov 29, 2026)

- **Count correction:** the destination universe is ~157 in production; the sandbox snapshot's details data carries 152 destination records, only 19 with processed art files. The conversion batch covers the full set, not 18.
- **Beacon Rock: YES** — its handling is the approved manner (cream engraved rock, halftone cloud bands, mesh, cyan line-wave water). **Silver Falls v1: NO** — "too weird in the rocks" (the white thicket/branch work), and its hard stripe sky is out; skies are engraved cloud bands.
- **Token colors only** in conversions: Safety Orange #FF7B00, Cyan #00FFFF, Acid Green #2BFF00 — no approximate hues.
- **A little brighter** overall.
- **Parallax the sky:** in the Outzide card treatment the sky layer parallaxes against the foreground (sky travels slower), consistent with the standing parallax rulings.

## Day and night versions (Tucker, Nov 29, 2026)

- Destination conversions come in **day and night versions** of the same image. Method, proven on Silver Falls: the day version is the print treatment blended with the real photo (30% dissolve); the night version is derived from the day version's own pixels (darkened, accents kept), NOT a separate generation — a generated night drifts composition and ghosts against the source. Image-for-image holds across both versions by construction.
- Generative conversions that reinterpret the scene are rejected as a batch method; the batch pipeline treats the source pixels.

- **Night palette correction (Tucker, Nov 29, 2026):** night is **navy and moonlight violets** — shadows in a deep navy shade of token Blue #0066FF, light in token Violet #7B00FF rising to a pale violet tint on the highlights. NOT the teal-and-warm grade first shown ("not my color palette"). Token colors govern the night grade, applied as a luminance grade over the day version's pixels.

## START FROM THE ORIGINAL — standing method (Tucker, Nov 29, 2026)

- "Every ask start at the original photo." No generation ever resumes from or builds on a previous generation; chained edits pile exaggerations on exaggerations and drift from the goal. Every conversion, variant, or correction starts fresh from the destination's ORIGINAL source image, with the full recipe stated in that ask. (The night v2 resumed from night v1 and the summer scene inherited stacked style — that chain is discarded; the set restarts from the originals.)

## Production screenshots = INSPIRATION (Tucker uploads, Nov 29, 2026; corrected same night)

Five screenshots sent with no caption. CORRECTION (Tucker): "Those were inspiration" — reference material to draw from lightly, NOT a standard conversions are measured against. The art direction is still being worked out with Tucker; nothing about it is locked from these.
- Production Silver Falls art: black ground, ORANGE rock strata, CREAM waterfall with cyan edge lines, acid-green contour lines through the scene, white mesh, snowy branches cream. The winter scene in the family's sculpted style, not a photo blend.
- Production Beacon Rock art: orange cliff face, cream and green trees, white triangulation mesh, contour-line sky, dock pilings in dark water.
- Production Rooster Rock open card: full-bleed art, shield waypoint top-left, torn orange edge under the art, conditions row (honest "Unavailable" where no data), Plan your event chips (Carpool orange / Buddy Finder green / Host an outing), counters row, CONDITIONS / YOUR TRIP / WALL tabs, SAVE THIS DESTINATION + heart in orange circle.
- No rule drawn: the shots (production Discover, Rooster Rock open card, Beacon Rock art, Silver Falls open card, Mt. Hood hero vista) sit alongside the earlier hero vistas as light inspiration for the ongoing art work.

## Event cards live in the drawer too (Tucker, Nov 29, 2026)

- "Event cards should basically be in the drawer too now too." Event cards open under the same card-open law as destination cards: grow from their slot, fill the drawer, sheet to full, close back into the exact slot. The event card's open state gets the same depth of pass Outzide got (poster, RSVP, Add to Schedule, tickets, share — nothing redundant, every fact and action once).
