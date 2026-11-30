# Zaylist 2.0 — Living Design Record

*This is the living record of the 2.0 designs: what the design is, what changed, and where we're at. It is kept because a new design guide will be made from it later — when that guide is written, this document is its source. Keep it current: every ruling, change, and state change lands here as a dated entry, newest on top.*

*The screenshots in this repo (`screenshots/`) are history — captures of how things looked at a moment. This document is the current state. Where the two disagree, this document wins.*

*States are reported in four terms only: demo / built / deployed / live-verified. The 2.0 app itself is a read-only sandbox build; "built" for it means built and probe-verified locally at 402×874. Nothing in the sandbox is deployed or live-verified, and this record will not say otherwise.*

---

## 1. Where we're at

**Design discipline — the loose phase (Tucker, Nov 29, 2026).** Right now, while the new design guide is pending, design discipline is **loose — except four things that stay correct, always: our buttons, our glass, our token colors, our fonts.** Everything else can be a little loose until the new design guide lands. The repo's design gate (`docs/design-gate.md`) still stands — everything built from this repo runs through the design principles first — and this clause is its current operating state.

**Home / globe / worldmark.** The app opens on the production-style homepage: the real PortlandMetroGlobe (ported from production code, not approximated), production's rainbow worldmark artwork (`zaylist-primary.svg`, byte-identical) sitting in the globe's upper-center at production's offset, BETA on the globe, the tagline "Not your daddies Craigslist" under the spectrum seam. The worldmark is one element: it rises to top-center and sticks across worlds, tapping it goes home, and it steps out while a full-screen surface is open. The welcome card is a pop-up — floating centered over the globe, visibly detached, real ✕ — not a drawer. A counter bar in production's stat-strip form sits between the tagline and the Home strip: EVENTZ · NEXT 7 DAYS and PLACEZ TO BACK, both real counts from the snapshot data. State: built.

**Slider + dock.** Six stops in Tucker's final order — PLACEZ (white) · AFTERZ (#FFDD00) · OUTZIDE (#FF7B00) · RIDEZ (#FF7B00) · HOÜZ (#00FFFF) · ZAYDARK (#FF0000) — no labels on the slider, parallax-only slide transition. The dock is one combined unit, slider row on top of five icon-only destination pills (Scenez / Mizzed / HUB center / Needz / Glitz); the whole unit's accent follows the active stop's token color. Containers and buttons wear production's live chrome recipe, measured on zaylist.com; the glyphs stay our icon pack (Tucker's ruling). **In flight:** a Map Dock package Tucker supplied (working prototype: three positions — apps tucked / apps visible / drawer open — handle one position per pull, key-lens glass that refracts the map under the dock) is being integrated into the build. Where the package's brief conflicts with standing rulings (its glyph set vs our icon pack, its split bell/inbox vs our inbox-opens-Notifications, its avatar vs our avatar-opens-You), the rulings win and the conflicts are flagged in the open, never silently overridden. State: current dock built; Map Dock integration in flight.

**Drawers + the card-open law.** Worlds with maps are drawers over their maps; the sheet is all black with a little lip on its top edge, opens at resting height (rest / full / peek), and carries the world's hero in its background with parallax. Open = FILL THE DRAWER: a card grows from its slot until it fills the whole sheet and the sheet rises to full; closing shrinks it back into its exact slot. Event cards live in the drawer under the same law. Opened cards carry the six tabs (FEED / INFO / MAPS / PEOPLE / MORE / NEARBY, starting on INFO) and render only the tabs with real records. No flip — the paper flip belongs to Mizzed only. Categories are the drawers' own exact sets, never invented; page two of a drawer is its board (paper posts, production React glitch pins, people first). State: built.

**Hubs.** Scenez (clubs and groups only — FEATURED / DIRECTORY / BOARD), Glitz, Mizzed Connections, and the full-screen Needz are full-screen surfaces with their own title + close; Scenez and Glitz headers also carry the inbox disc (left) and the glow avatar (right) by Tucker's ruling. The Hub (dock center) is the wallet surface; its guest passes are labeled SIMULATED stubs. State: built, with labeled stubs where the back end doesn't exist.

**You system + flag rings.** The glow avatar sits on top of the drawer, top-right, mirroring the inbox disc; tapping it raises the sheet to a third view (WORLD | NOTIFICATIONS | YOU): profile header, Edit Profile, My Schedule, My Hearts, My Posts, My Passes (→ Hub), Settings, About — Edit Profile and its siblings go full screen. The back end is real inside the sandbox (profile/settings endpoints, live counts; the passes count is honestly null). **In flight:** the flag avatar-ring port — production already has the complete system live (16 flag variants + chain, a picker, 22 preset avatars); the sandbox carried over only one spectrum ring, and the set is being ported in, not remade. State: You system built; rings port in flight.

**Inbox homes.** The inbox disc is seated fully inside the sheet's top-left, on by default on Home and in the Scenez/Glitz hubs; its badge is the real notifications count and clears on open. Every notification row now lands on the real object it concerns: Mizzed reply → that Mizzed post, ride offer → Ridez's Incoming Offers, house chat → the Hoüz listing opened full-drawer, gig reply → the gig in Placez Services & Shops. No floating rows, no dead ends. State: built.

**Owner Desk.** The Hub carries a real Owner Desk (admin): live counts from the data, a moderation queue whose Remove actually removes, and a Sign-ups stat shown as a dash — there is no sign-up source in the sandbox, and the number is never invented. State: built.

**Ticketing.** Design only — nothing built. The design (`docs/` working copy: the ticketing design doc) covers getting a ticket (in the expanded card's ticket section, the only place the ticket action lives), holding it (named pass in the Hub), using it (QR scan at the door, bar redemption), the host side, and a staff/party-operations layer: saved parties whose settings and SOPs carry to each monthly edition, owner-assigned tasks, and notes in three homes. Production truth, resolved from the code: production has admission metadata and RSVPs but no pass/scan/redeem system — the Night System record's claim that those shipped is reported, not verified, and the design treats them as new plumbing (Astra's list). Two design choices are flagged for Tucker's word (see Open threads). State: demo (design document).

**§03 permissions.** The permissions standard is written: six roles (Owner / Full Zay'list Access / Promoter / Staff / Talent / Guest) × nine powers, in Foundations Book 03 §03 and the library's permissions page. Its rules run through every design here: tools a role doesn't hold are absent, not disabled; counts never include what the acting role can't see; a promoter sees only their own party; push follows account tier, not role. The ticketing design maps onto the six roles exactly. Not yet written into the 2.0 build's own surfaces beyond the Owner Desk's owner-only-by-construction view. State: standard published; build application partial.

**The critical gaps (Astra's build list).** From the gap audit of the live site against this build: accounts/sign-in (production gates everything on it; the sandbox has one local user), sign-up measurement (the 1,000-in-90-days number has no counter anywhere yet), the full Mapz living map, and real messaging/push. Guest passes and QR redemption exist in neither production nor the build — they are 2.0 inventions, not port gaps.

**The repo.** `maxmackpdx-pride/zaylist-2` holds the build source, the static preview (gh-pages branch), Astra's brief, the vision doc, the gap audit, the asset inventory logs, the design gate, the baked dataset as text, and the screenshot history. One step is Tucker's alone: GitHub Pages is still pointed at the main branch — Settings → Pages → branch gh-pages is the click that makes the preview link live. State: repo built out; preview not yet live-verified.

---

## 2. Change log

*Newest first. Each entry: date · what changed · who ruled it · state where it applies.*

### Nov 29, 2026

- **Loose-phase clause set.** Design discipline is loose right now EXCEPT four things that stay correct always: our buttons, our glass, our token colors, our fonts; everything else can be a little loose until the new design guide lands. (Tucker's ruling — current operating clause of the design gate.)
- **Design gate written into the repo.** `docs/design-gate.md`: everything built from this repo goes through the design principles first; the gate survives the coming new design guide, which becomes its filter when it lands. (Tucker.)
- **Map Dock package arrived and integration started.** Tucker's zip: working dock prototype (three positions, key-lens glass, press feedback) + brief + state screenshots. Integration into the build in flight; brief-vs-ruling conflicts flagged, not overridden. (Tucker supplied.)
- **Flag avatar rings gap found; port ordered.** Production's full ring system (16 flag variants + chain, picker, 22 preset avatars) never carried into the sandbox, which has one spectrum ring. Port, don't remake. (Tucker named it; asset inventory proved it.)
- **Repo renamed and filled.** zaylist-card-sizes-demo → **zaylist-2** (Tucker's rename); build source (218 files), preview, Astra brief, vision, gap audit, asset logs, and the dataset as text pushed to it under Tucker's standing push permission. (Tucker.)
- **Inbox items given real homes.** Every notification row deep-links to its real object — Mizzed post, Ridez offer, Hoüz listing, Placez gig — verified by clicking through all four. (Tucker: "floating inbox items need new homes too.") State: built.
- **Owner Desk built.** Admin inside the Hub: real counts, working moderation removal, sign-ups as an honest dash. (Tucker: "admin stuff too.") State: built.
- **Ticketing design written, with staff/party operations.** Saved parties + SOPs, owner task assignment, promoter sees only their party, notes in three homes — all mapped onto the §03 roles. Production truth resolved from code: no pass/scan/redeem system exists in production. (Tucker; design by Muse.) State: demo (design).
- **Port list commissioned.** A sweep for everything live on the website, already built, that the new build needs moved over — rings being the type case — separate from Astra's build list. (Tucker.) State: in flight.
- **Gap audit completed.** Whole live site against the new build: 23 missing entirely, 14 present but thinner, 12 new-build-only. Critical four: accounts, sign-up counting, Mapz, messaging. (Tucker commissioned.) State: built (document).
- **You system built.** Avatar on the drawer; third sheet view YOU with menu; Edit Profile / Schedule / Hearts / Posts / Settings full-screen; sandbox back end with live counts, passes honestly null; 21st.dev patterns reimplemented in house tokens/glass (patterns only, per-component licenses vary). (Tucker.) State: built.
- **Counter bar added to Home.** EVENTZ · NEXT 7 DAYS = 12, PLACEZ TO BACK = 156 — real counts from the Nov 3 snapshot (production live reads 109 / 161; the difference is the snapshot's age). NEW USERS column omitted: no honest source exists in the sandbox. (Tucker asked if it fits; omission was Muse's call, flagged to him.) State: built.
- **Dock and buttons restyled to production's live recipe.** Measured on zaylist.com (capsule container, soft pills, selected-indicator recipe) — containers and buttons only; our icon pack glyphs unchanged. (Tucker; glyph ruling also Tucker.) State: built.
- **Avatar seat moved onto the drawer.** From Home's top bar (same morning) to the sheet's top-right, mirroring the inbox disc. Top bar keeps HOME / ABOUT + search. (Tucker; supersedes the morning seat.) State: built.
- **Inbox on by default.** Present on Home's strip and inside the Scenez/Glitz hubs, per Tucker's screenshot of the approved Home strip. (Tucker.) State: built.
- **Real worldmark ported; fake retired.** The build's text-styled mark replaced by production's `zaylist-primary.svg`, byte-identical; composition matched to production's phone home. (Tucker caught the fake: "Do you not have the worldmark rainbow ZayList logo?") State: built.
- **Real globe ported; approximation deleted.** Production's PortlandMetroGlobe and its assets replace the hand-drawn CSS globe. (Tucker: "All that code exisist.") State: built.
- **Welcome pop-up ruled a pop-up, not a drawer.** Floats centered over the globe, detached from strip and dock; tagline set as "Not your daddies Craigslist." (Tucker.) State: built.
- **Hub QR scan-login wired in production.** The shadcn QR component integrated and mounted in Hub → Settings with the password path fully wired; the QR session back end does not exist and is parked as a written contract, not faked. (Tucker: "This is for hub QR code.") State: built locally in the production checkout; not pushed.
- **Alignment rounds 1–2 against the approved Second Take.** Dock rebuilt as one unit with accent blending; Outzide open card fills the drawer edge to edge; event cards moved under the card-open law; posterless-card duplication fixed. (Tucker supplied the approved link.) State: built.
- **Event cards live in the drawer.** "Event cards should basically be in the drawer too now too" — same card-open law, full open-state pass. (Tucker.) State: built.
- **Placez businesses carry SVG logos.** 147 finished white SVG logos wired into the logo slot — pre-existing directory work, carried in, not created; the other 15 businesses are a data gap, no logo fabricated. (Tucker.) State: built.
- **Outzide open-card rulings landed.** Art full bleed at top; counters and star ratings ride the graphic's gradient with the name; graphic swipes to the area map (topo, orange contours, cyan river, dashed route to the shield pin); button sprawl cut to one slim bar: JOIN LOCATION CHAT · PLAN YOUR DAY · FIND A BUDDY · HOST AN OUTING · DIRECTIONS. (Tucker, a series of rulings.) State: built.
- **Trail tips defined.** A tip is attached to a waypoint a person left on the map; tapping the waypoint shows the tip; tips are never a list. (Tucker.) State: built.
- **Night palette ruled.** Night versions derive from the day version's own pixels: shadows in a deep navy of token Blue #0066FF, light in token Violet #7B00FF rising to pale violet #D9BFFF. (Tucker.) State: built (method); batch pending his go.
- **Start-from-the-original method set.** Every art ask starts at the destination's original photo; no generation resumes from a previous generation; conversions are 1:1 treatments of the source's own pixels with the real photo blended back at a set share. (Tucker.) Standing method.
- **Production screenshots corrected to inspiration.** Five production screenshots Tucker sent are light inspiration, not a measurement standard; the spec section Muse had written as a standard was rewritten. The Outzide art direction stays open, mid-work. (Tucker's correction.) 
- **Card-open law set.** Open = FILL THE DRAWER — card grows from its slot, sheet rises to full, close returns to the exact slot; no fixed expanded size. (Tucker.) State: built.
- **Sandbox shape agreed; build spec package written.** Read-only sandbox with its own store and a real production export; snapshot + API contract live in the main repo for Astra; maps live in their own repo and are named separately in every handoff. (Tucker.) State: built.
- **GitHub Pages chosen as the phone/Astra route.** Tunnel routes all failed (cloudflared, SSH, localtunnel, Tailscale — Tailscale is client-only by its own doc); the static preview export was built instead. (Tucker's choice.) State: built; live link pending the Pages click.

### Nov 28, 2026

- **Second Take approved.** The Muse's Solve Second Take artifact is Tucker's approved design of record — the reference the real build must match; he re-shared its link Nov 29. (Tucker.) State: demo (approved design).
- **Slider finalized at six stops.** PLACEZ white · AFTERZ #FFDD00 · OUTZIDE #FF7B00 · RIDEZ #FF7B00 · HOÜZ cyan · ZAYDARK #FF0000 last; Scenez removed from the slider; Needz never a stop in the app model; no labels on the slider. (Tucker, a series of rulings.) 
- **Dock of five, one unit.** Scenez / Mizzed / HUB center / Needz / Glitz, slider riding on top of the icon row; the whole unit's accent follows the active stop; icons icon-only. (Tucker.)
- **Inbox seating ruled.** Small round disc seated fully inside the sheet's top-left — "The inbox cannot be floating" — rising with the drawer; opening it switches the sheet to its Notifications tab in place; badge is the real count. (Tucker's corrections.)
- **Worldmark rise-and-stick ruled.** Hero and pinned mark are one element; rises and sticks on the drawer's curve; tap returns home; steps out while a full-screen surface is open. (Tucker.)
- **Full-screen header law.** Every full-screen surface shows only its own title + close — no day list, no worldmark. (Tucker.)
- **Spectrum seam applied.** One continuous 2px nine-stop seam (blue → violet, canonical order), identical everywhere. (Tucker's tap from the doc review — the one suggestion formally applied of 15.)
- **Needz split finalized.** Inside Placez, Needz pops up "WHAT DO YOU NEED?" (including Services, routing to Services and Shops) — "where things are"; the full-screen Needz from the dock does the guided sort. (Tucker.)
- **World definitions locked.** Placez is NOT events; Scenez is clubs and groups, NOT events; ZayDark is a free Sniffies on an anonymous-presence map (dots/heat, no labels) plus city chat. (Tucker.)
- **ZayDark removals.** THE LIST DECIDES and NEARBY NOW removed; they stay removed and were not pulled back by the Five Map Drawers pulls. (Tucker.)
- **Slide transition ruled.** Parallax only; the Bloom Wash is not the slide. (Tucker.)
- **Doc review round.** 15 suggestions from Tucker's 10 uploaded sources presented; only the spectrum seam formally applied; icon-only vs labeled, Hub light mode, and tabs vs stacking flagged as conflicts with his own rulings — his calls, still open. (Muse presented; Tucker pending.)

---

## 3. Open threads

*Undecided or unfinished, in the open — none of these are settled and none should be built past.*

- **Outzide art direction.** Open, mid-work, by Tucker's word ("We were still working on the art"). The front direction pick (A Poster First / B Field Plate / C Trail Pass / D Data Card) was never formally made; the full conversion batch runs only on his explicit go — never given. The Silver Falls summer redo (fresh from the original photo, the day-version way) is still owed: the image service failed on Nov 29 and the ask stands.
- **Ticketing's two flagged choices.** (1) Comp name-change before first scan — the design allows the allocator to rename a comp until its first scan locks it; kill or keep is Tucker's word. (2) Night notes writable by every rostered role (append-only) — narrow to Edit powers if the floor shouldn't write.
- **Icon-only vs labeled.** The dock is icon-only by Tucker's ruling; the pulled-in research says label the primary action in words. Flagged as his call in three places (dock, tabs, Hub light mode) — still his call.
- **NEW USERS counter column.** Omitted from the Home counter bar for lack of an honest source. Whether to show production's 65 as a labeled stand-in is unanswered.
- **Pages branch click.** The preview is pushed to gh-pages; GitHub Pages still points at main. Tucker's one click (Settings → Pages → branch: gh-pages) makes the link live; until then the URL serves the wrong file.
- **Field-guide tabs vs the six-tab law.** The destination field guide's CONDITIONS / YOUR TRIP / WALL tabs vs the ruled FEED / INFO / MAPS / PEOPLE / MORE / NEARBY. Flagged, unresolved.
- **The second cyan.** Production runs #19E3FF beside token #00FFFF. Whether it becomes an acknowledged token is unanswered; raise only if it recurs.
- **Ratings in the guide.** Star ratings are on the Outzide cards by Tucker's ruling; in the design guide they exist only as a proposed amendment.
- **Welcome pop-up pill labels.** EXPLORE / LET'S GO are a helper's pick — the approved artifact's screenshot cuts the pills off. One-word change when Tucker supplies the real labels.
- **Dock shrink direction.** The flat A–D prototypes were never picked; rounds since matched the approved artifact's and production's forms instead. Treated as answered-by-artifact unless Tucker reopens it — and the Map Dock integration (in flight) may reopen it anyway.
- **Drawer incorporation items.** The fuller drawer-pages concepts from Tucker's own prototype branch (Page Two boards, categories-as-pages) are partially in the build via the pulls; the branch concepts themselves were proposed, not approved.

---

*Sources for this record: the build spec package (`~/workspace/living-docs/new-zaylist-build-spec-2026-11-29.md`), the historian's vision doc (`~/workspace/living-docs/zaylist-2-vision-historian-2026-11-29.md`), the build's CONTRACT.md and README.md (`~/workspace/new-zaylist-build/`), the gap audit (`~/workspace/living-docs/zaylist-2-gap-audit-2026-11-29.md`), the ticketing design (`~/workspace/living-docs/zaylist-2-ticketing-design-2026-11-29.md`), and the asset inventory logs (`~/workspace/asset-inventory/`). The port list had not landed when this record was seeded; its findings join the change log when it does.*
