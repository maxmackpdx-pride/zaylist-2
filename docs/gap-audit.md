# Zaylist 2.0 — Gap Audit: live zaylist.com vs the new mobile build

Date: Sun 2026-11-29 (PST). Audit only — no code was changed.
Method: production source (`~/workspace/site-live` — client/src, server/, shared/) as the feature map, spot-verified against the live site's public pages and the live `/api/events` + `/api/directory` JSON; sandbox census from `~/workspace/new-zaylist-build` (src/, server/index.js, README.md, CONTRACT.md, docs/). Sandbox census totals: 41 REAL · 20 STUB · 8 ABSENT across 69 features.
Working censuses: /tmp/gap-audit-parts/ (events-placez-search-about, home-outzide-needz-gigz-sellz, hub-account-inbox, worlds, sandbox).

**Two framing facts before the gaps:**
- **Guest passes and QR door/bar redemption do not exist in production at all** — no symbol, table, route, or UI anywhere in site-live. The sandbox's SIMULATED passes are not "behind" production; they are a 2.0 invention (see §3). Production admission is metadata only (`shared/admission.ts`: FREE/TICKETED/DOOR_FEE + external ticketUrl), and production "check-in" is a social attendance bubble with no door token or staff verify.
- **QR scan sign-in exists in NEITHER.** In site-live it is local-uncommitted working-tree files (`client/src/components/ui/qr-code-scan-login.tsx`, `hub/sections/HubQrSignIn.tsx`, `hub/sections/hubQrLoginHost.ts` whose fetch functions hard-return null); there is no `/api/auth/qr/*` route and no QR-session table. Its password fallback (real `POST /api/auth/login`) is the only working part. Not counted as a live feature anywhere below.

---

## 1. MISSING ENTIRELY in the new build

### 1.1 Accounts and authentication — the whole identity layer
Live: register / login / logout / forgot + reset password / Google OAuth / community-standards agreement / suspension appeal (`server/routes.ts` auth block; `components/AuthModal.tsx`; `users` table `shared/schema.ts:397`). Every participation action on the live site (save, RSVP, chat, follow, claim, submit, message) is auth-gated; anonymous clicks open AuthModal. Sandbox: no login, session, or auth anywhere — one unauthenticated local user (server comment + docs/you-system.md §4).

### 1.2 Mapz — the Portland living map
Live: `/map` + `/map-demo` (`components/RetainedMapzRoute.tsx`, `pages/MapzMapDemo.tsx`, `client/public/mapz-map/` on shared `client/public/map-foundation/`, MapLibre). One map, 8 switchable layers (events, places, rezources, mizzed, gigz, giftz, sellz, houz), event hologram cards, venue logo marks, board pins, layer filters, search, "Your RSVPs" drawer, and in-map compose for places/mizzed/gigz/giftz/sellz/houz. Sandbox: a generic MapLibre background behind the drawers — no layers, no pins (except Outzide destination dots), no compose, no RSVP drawer. The MapSwitch (Portland ↔ Outzide camera restore) is also absent.

### 1.3 Z/ Communities — production's actual clubs-and-groups system
Live: `/z` directory (`pages/ZIndex.tsx`) + `/z/:slug` detail (`pages/Community.tsx`) + `server/communities.ts`: searchable community grid with member counts, create-a-community (auth, 3/day cap), community posts with threaded replies and up/down votes, Upcoming/Past event tabs, join policies (open / request / invite) with moderator approval, and a Moderator Desk (member approve/remove, make moderator, transfer ownership, claim an auto-seeded page, report queue, audit log). Communities are auto-seeded from directory businesses of type `group`. Sandbox: Scenez is a directory of snapshot businesses (group/bar/venue) — there is no community object, no membership, no posts/votes, no moderation.

### 1.4 Real inbox and messaging
Live: `components/InboxOverlay.tsx` + `components/FloatingInbox.tsx` — message threads across categories (messages, spotted, gigs, gifting, sellz, housing, hosts, checkins), received/sent/deleted folders, anonymous Mizzed reply threads with mutual identity reveal (`POST /api/messages/thread/:threadId/reveal`), group/beach chat unlocked by check-in, unread + queue attention badges, plus role accounts (Personal / Admin / Owner) inside the same overlay. Sandbox: a notifications list whose mechanism is real (badge = list length, rows deep-link) but whose 4 rows are hardcoded samples; no threads, no messaging, no reveal.

### 1.5 Push notifications
Live: web push end to end — `POST|DELETE /api/push/subscribe`, `push_subscriptions` table, per-category preferences stored server-side (`users.notification_prefs`; messages / my_events / account / admin, the admin category triple-gated), prompt + toggle UI, admin test/broadcast endpoints. Sandbox: 6 settings switches persist to the sandbox store with a verbatim note that "Production notification delivery is not wired in the sandbox."

### 1.6 Needz — the curated resources directory and crisis layer
Live: standalone `/needz` (`pages/Resources.tsx`; `/resources` redirects). ~208 curated orgs/programs in 10 categories (`lib/resourcesData.ts`, `lib/foodPantries.ts`) with descriptions, addresses, hours, how-to-start, programs, source-checked dates, white logos; a pinned "In immediate danger?" card (911, DV guidance incl. ORS citations), hotline strip (988, Call to Safety, Trevor Project, Trans Lifeline), and crisis-intent search that pins crisis lines above results (`lib/crisisSearch.ts`). Note: production deliberately moved Needz OFF Placez on 2026-09-30 ("Placez is for spending time and money; Resources is for getting help and giving back" — resourcesData.ts header). Sandbox: the full-screen Needz hub keyword-filters the snapshot *business* directory (nonprofit/healthcare/service rows only); the Placez pop-up routes to it. The curated org data, food pantries, hotlines, and crisis layer are not in the build.

### 1.7 Hoüz — the full housing system
Live: `/my-houz` (+ aliases) → Boardz housing (`server/housing/routes.ts` + `store.ts`): four post types (LOOKING / OFFERING / FORMING / MANAGED), composer with photo upload, rent/area/household/pets/slots data, property-manager application + admin approval flow for MANAGED posts, **CHAT / JOIN / WAITLIST requests with lead Accept / Decline / Withdraw / Nudge** (server forces WAITLIST when a FORMING house is full), a members-only forming workspace (shared place shortlist, dates, waitlist count, mark-full, convert), board stats, and a Mapz `houz` layer. Sandbox: read-only snapshot listings with an open state; no composer, no requests, no workspace, no map — and no price field in the snapshot rows (honestly noted in the UI).

### 1.8 Boardz as one system — saved, archive, follow, map placement
Live: `/boardz` (`pages/Boards.tsx`, `lib/allBoards.ts`) unifies six categories (mizzed, giftz, sellz, housing, gigz, outz) with intent filters, Saved view (`GET /api/boards/saved`), My posts, Archive (`server/boardArchiveRoutes.ts`), per-board follow, board pins on Mapz, DEMO posts mixed in and labeled, and per-post detail overlays. Sandbox: working boards exist only inside Placez, Outzide, and Scenez; there is no unified board, no saved/archive/follow, and no board UI at all in Afterz, Ridez, Hoüz, or ZayDark (the server accepts those world keys; nothing renders them).

### 1.9 Sellz — the full marketplace flow
Live: `/sellz` → Boardz (`server/routes.ts:3689+`, `components/board/SellzListingCard.tsx`): listings with 1–6 photos (photo required), price/condition/category/price-band/neighborhood filters, save, message seller / make an offer, seller chooses a buyer, report, owner edit, renew-30-days, delete; explicit "no in-app payments" rule. Sandbox: the Glitz Sellz tab is a read-only list of snapshot `sellz_posts`. No photos, filters, offers, or lifecycle.

### 1.10 Giftz — the full free-giving flow
Live: `/giftz` → Boardz (`server/routes.ts:3481+`): GIFT and ISO posts, raise-a-hand capped at 3 ("n of 3 hands up"), offer-to-ISO, poster chooses a recipient, mark gifted/found, reopen, renew, report, and a server posting-open gate (`GET /api/gifting/status` can pause new posts). Sandbox: the Glitz Gifts tab is an empty state — "NO GIFTS YET — There are no gifts in the sandbox snapshot."

### 1.11 Gigz as its own board
Live: `/gigz` → Boardz (`server/routes.ts:3348+`): two-way board (POSTING_GIG "Hiring" / LOOKING_FOR_WORK "Available"), compose, message the poster into the inbox, owner edit/delete, Remote-only and My Gigz filters, board follow, Mapz pins + compose. In production code Gigz is a Boardz room, not a Placez sub-feature. Sandbox: read-only gig rows inside Placez Services & Shops (from snapshot `gig_posts`); no compose, no messaging, no LOOKING_FOR_WORK side.

### 1.12 Event host and owner tooling
Live, inside the event modal (`components/EventModal.tsx` + routes): edit event, up to 3 co-hosts (add by username), invite-audience (past attendees + venue followers), host updates ("Latest from host"), transfer hosting, message-the-host, claim an unclaimed event, report/flag, talent/lineup panel with self-nomination and host approve/reject, and the `/submit` flow behind it — including flyer OCR autofill (`POST /api/flyer-autofill`, `server/flyerReader/`). Admins get full edit/hide/delete. Sandbox: none of it — event open state is INFO/MAPS/PEOPLE/MORE/NEARBY over snapshot records, ticket link out, RSVP, share.

### 1.13 Event social systems — attendance, event chat, Add to Calendar
Live: Save and RSVP are separate systems (`hooks/useSavedEvents.ts`, `hooks/useEventRsvp.ts`): attendance carries a phrase ("I am interested" / "I Was There") and a visibility (public / friends / anonymous, friends rows masked), an attendee cluster with live WebSocket updates (`server/attendanceWs.ts`), message-an-attendee; window-gated event chat inside the modal (`shared/eventChatWindow.ts` — opens 48h before, closes 4h after); Add to Calendar (Google / iCal); a Mizzed Connection tab in the same modal. Sandbox: RSVP toggle + Add to Schedule (same sandbox action), heart; no attendance phrases/visibility, no chat, no calendar export, and the event FEED tab never renders ("FEED has no per-event records in the snapshot API").

### 1.14 Place detail depth — follow, claim, edit, events at the venue
Live: `/directory/:id/:slug?` modal (`components/PlaceModal.tsx`): artwork/logo hero with swipe-to-map second slide, hours, per-location phones and storefronts, Google + Apple directions, website/Instagram/donate, upcoming AND past event flyer rails, a Gigz tab, promoters list, a Mizzed section with "Post a connection from this Placez card," **Follow venue** (which also pins a heart on the follower's Stacks board, `server/hearts.ts`), **Claim this business**, owner/linked-user **Edit venue info**, and owner-only promoter roster, blocklist, and logo-request endpoints. Sandbox: places appear in category lists with SVG logos and can be hearted, but there is no follow, claim, edit, hours/directions surface, or venue event rails.

### 1.15 Add a Place
Live: `/directory?add=1` (`components/DirectoryAddPlaceForm.tsx`): signed-in members add a place with duplicate-match checking before publish (strong duplicate blocks unless confirmed distinct or claimed), goes live immediately, and "I run it" files an ownership claim alongside. Sandbox: no add-a-place flow anywhere.

### 1.16 Public profiles
Live: `/u/:username` (`pages/MemberProfile.tsx` + `components/profile/*`): hero with avatar + ring, wall, Hosting panel, Top 8, flyer stash, Outz Adventures (owner-only, absent for visitors), About, accent picker, block/report, message. Sandbox: the You system has the user's own Edit Profile only; no public profile page exists for anyone.

### 1.17 The flag avatar-ring system and preset avatars
Live: `shared/avatarRings.ts` — 18 ring IDs (`none` + 16 flag variants: rainbow, progress, lesbian, gay-men, bisexual, transgender, nonbinary, pansexual, genderfluid, genderqueer, intersex, asexual, aromantic, agender, leather, bear — plus `chain` with a padlock badge), rendered as conic-gradients keyed by `[data-ring]` in `client/src/index.css:5525-5545`, stored per-user (`users.avatar_ring`, default "none"), with a full picker + photo crop editor (`components/AvatarEditor.tsx`) and 22 preset avatars (6 icon + 16 illustrated `/avatars/*.webp`). One wrinkle worth knowing: `normalizeAvatarRing()` falls back to `"progress"` for missing/unknown values, so unset rings *render* as Progress Pride. Sandbox: exactly one spectrum ring, no variants, no picker, photo upload only.

### 1.18 The Hub's social core — Feed, Post composer, People, right rail
Live: `/dashboard` Hub (`components/hub/HubV2.tsx`): a mixed Feed (tabs all/events/posts/rsvps/boards/followed/people/outside; votes + replies; `GET /api/hub/feed`), a Post composer (text/photo, audience ALL/RSVPS, post-as self/event/venue — absent entirely when the server says canPost=false), People (Following/Followers/Discover + followed places), Events (Going/Hosting), and a right rail ("Your next moves," "Who to follow," weather). Sandbox Hub: guest-pass stubs + the Owner Desk (AdminDesk). No feed, no composer, no people, no follow graph.

### 1.19 The production admin system
Live: `/admin` (`pages/Admin.tsx`, 3,607 lines; tabs overview/events/users/gigs/promoters/venue-claims/team/ads, nav filtered by role — absent, not disabled), the shared keyholder queue in the inbox (Events/claims, Promoters, Venue claims, New venues, Moderation, Missed conn, GIFTZ, River Brats, GIGZ + guide mailbox, with claim/release and approve/reject per kind), promoter approval lifecycle, an ads manager, QSearch pairing tooling, and the primary-owner-only Owner Desk over `GET /api/admin/feedback` (contact/sponsor/bug/feedback/escalations/logo requests). Sandbox AdminDesk is real but sandbox-scoped: snapshot/sandbox counts and a moderation queue that can only delete sandbox rows.

### 1.20 River Brats — beach check-ins, beach chat, and the carpool system
Live, on `/outzide/rooster-rock` and `/outzide/sauvie-island` (`pages/NudeBeaches.tsx`, `components/river-brats/*`): day-scoped carpool board (today +7 days; Offering/Needing; directions TO_BEACH "Going out" / FROM_BEACH "Heading back"; seats; request → poster's **Select & message** creates an inbox message — there is no explicit accept/decline endpoint), beach check-ins (PLANNED → GPS-verified HERE; raw coordinates never stored), and per-beach per-day chat. The two beaches also have dedicated logistics pages (conditions, parking/pass, rules, farm stops). Sandbox: Rooster Rock and Sauvie Island are generic destination cards; no River Brats anything.

### 1.21 Home's other furniture — tunnel, Tonight rail, Worlds rail, live stats
Live Home (`pages/Home.tsx`, `components/home/*`): the scroll-driven Perspective Tunnel of live event + Outzide cards over the globe, the Tonight/Today rail (today's events + daily Placez/Outzide picks), a 9-card Worlds rail (OUTZ → EVENTZ → PLACEZ → HAUZ → GIFTZ → GIGZ → SELLZ → MIZZED → Z/) with DEMO-sticker fallbacks, a Start-here chooser, and a live stat strip fed by `GET /api/home/stats` every 60s — including NEW USERS WITHIN 90 DAYS. Sandbox Home: the ported globe + worldmark + welcome pop-up are real, but there is no tunnel, no Tonight rail, no Worlds rail, and the counter bar has 2 columns (the NEW USERS column is deliberately omitted — no honest source).

### 1.22 Outzide's field-map depth and destination social layer
Live: `/outzide` is a full iframe MapLibre app (`client/public/outzide-map/`) — terrain toggle, wildfire layer + legend, closures, kind/region filters with counts, list view, share links (`/outzide/share/:placeId`), and live conditions/alerts on the detail page (temp, forecast, wind, NWS alerts with source + expiry, `GET /api/outz`). Destination detail (`pages/OutzPlace.tsx`) adds Follow, multi-date check-in with who's-going, **check-in-gated group chat**, a wall (LOOKING_FOR_COMPANY / CARPOOL / TRIP_NOTE posts with comments), and star ratings. Sandbox: directory + open state are real, but conditions honestly read "Unavailable," the location-chat panel is a labeled stub, there is no follow, no wall comments, ratings are sample-seeded (chip reads "· SAMPLE"), and the map is the shell background map rather than the field app.

### 1.23 Search depth
Live: the nav search overlay (Cmd/Ctrl+K, no /search page) merges three sources into 10 groups — NEEDZ, EVENTZ, PLACEZ, Z/LISTS, SELLZ, GIGZ, GUIDES, PEOPLE, ORGANIZATIONS, PAGES — via `GET /api/v1/search` plus client-side NEEDZ resources (with phone-number matching) and nav pages; in-page event search is typo-tolerant and parses age phrases into real filters that never match UNVERIFIED listings. Sandbox search covers events, businesses, and destinations only, in two groups.

---

## 2. PRESENT BUT STUBBED OR THINNER

### 2.1 Ridez — simulated where production's carpool machinery is real
Sandbox `src/worlds/Ridez.tsx` is entirely local state (Going/Departing tabs, 2.5s timer to a "match," a hardcoded sample offer from "Alex"), labeled verbatim: "Simulated — Ridez matching has no production endpoint." Fair as far as it goes — production has no Ridez world either — but production's River Brats carpool (see 1.20) does have real posts, requests, and a select-and-message backend; the sandbox has no equivalent of that machinery anywhere.

### 2.2 Mizzed — real board, thinner rules
Sandbox Mizzed is real (posts/replies persist in the sandbox store, paper-flip open, SPOTTED AT deep-links), but the snapshot carried no Mizzed posts, so the board runs on 6 seeded samples (labeled). Production adds: anonymity with mutual reveal in the inbox, the enforced event window (posts open at event start, close +7 days), event and beach modes of the same panel, and an admin approve/reject queue. None of those exist in the sandbox.

### 2.3 Scenez hub — different object, sample Featured
The sandbox hub's directory is real snapshot data with working hearts, but its Featured row is labeled "Sample picks — The snapshot has no featured flag for scenes," and the hub's object (businesses) is not production's object (communities, §1.3). The Scenez board is real (sandbox posts persist).

### 2.4 Event board / Flyer Wall — fewer bands, filters, and no ads
Production `/events`: 7 day tabs with counts + pinned day dock, time bands (Happening now / Today / Late / Tomorrow preview / "Next up" fallback), This Week rail, a filters drawer (9 type filters, 6 sorts, month windows, PAST archive), countdown badges, day-motif fallback for flyer-less events, and served ads + affiliate cards scattered into the grid. Sandbox Flyer Wall: ALL/TODAY/WEEKEND filters and Happening Now/Later/Weekend/Plan Ahead sections over 120 snapshot events; its Submit Your Event cards are a labeled stub ("Event submission is not wired in the sandbox").

### 2.5 Placez directory — no survey front door, lanes, or filters
Production `/directory` opens with a discovery survey, then lanes-by-category or a progressive grid, with subcategory chips, a neighborhood dropdown, and follow/board-share actions. Sandbox Placez has the ruled categories (FAVORITES / RESTAURANTS / SERVICES AND SHOPS + Gigz, NEEDZ pop-up, BOARD) over snapshot data — no survey, no subcategory/neighborhood filtering.

### 2.6 Needz hub — real rows, wrong corpus
The sandbox Needz hub's expand-in-place rows are real snapshot businesses, but production's corpus is the curated ~208-org directory (§1.6), and production's guided help includes the crisis layer. Sandbox corpus = whatever nonprofit/healthcare/service businesses the Nov 3 snapshot holds.

### 2.7 Hoüz listings — real records, missing fields and actions
Listings and the open state are real, but snapshot rows carry no price field (UI says so rather than inventing one), and production's photos, household-member blocks, affordability badges, save/report/compose, and stats are absent (the request system is §1.7).

### 2.8 My Schedule — a list where production has a calendar
Sandbox SchedulePage resolves sandbox RSVPs against snapshot events and deep-links them. Production `/schedule` (+ `/events?tab=schedule`) is a week calendar merging saves, RSVPs, and Outzide/River Brats check-ins, with density options and an "Export to Stories" image export.

### 2.9 Settings — switches persist, delivery doesn't
Sandbox Settings saves 6 real switches and Calm Mode genuinely works (stills the globe, applies at cold start). Production settings are fewer but wired: 4 server-stored notification categories, per-device push subscription, calm mode synced via `PUT /api/users/me/calm`. Sandbox note, verbatim: "nothing is emailed or pushed anywhere."

### 2.10 About — ported, with two documented cuts
The sandbox About overlay is production's page ported whole (verbatim fragment + stylesheet in a shadow root), minus: the live analytics refresh (counters stand on the fragment's baked fallback values) and the auth-aware "Message Tucker" action (swallowed so the sandbox never navigates away). Its idea/contact forms still point at production endpoints.

### 2.11 AdminDesk — real, but sandbox-scoped and preview-blind
Real counts and a working moderation Remove (§1.19 for the production comparison), sign-ups honestly a dash (`signups90Days: null`). One concrete defect: AdminDesk raw-fetches `/api/sandbox/admin/*` instead of using previewApi, so in the static GitHub Pages preview build it can only show its error states.

### 2.12 Inbox rows — mechanism real, content sample
Badge count is derived from the list, clears on open, and all 4 rows deep-link to real objects (a Mizzed post, the Ridez sample offer, a Hoüz listing, a Gigz listing). The rows themselves are hardcoded samples under a "Sandbox sample notifications" header — there is no notification *source* behind them.

### 2.13 Outzide open state — the honest stubs
Location chat panel: "Location chat is not wired in the sandbox yet." Weather/wind: "Unavailable" (snapshot forecasts are stale Sept 2026 dates). Trail-tip waypoints: real and persistent, but the 6 seeded ones are flagged samples. Star ratings: real mechanism over sample seeds.

### 2.14 Glitz — two of three tabs are labeled placeholders
Artitz: "GALLERY STUB — artist galleries land with the full app." Gifts: §1.10. The hub's dormant map ("MAP DORMANT — Map wakes when a location is shared") never wakes in the sandbox. Sellz is real-but-read-only (§1.9).

---

## 3. IN THE NEW BUILD WITH NO LIVE EQUIVALENT

### 3.1 The app shell itself
Six-stop slider (PLACEZ / AFTERZ / OUTZIDE / RIDEZ / HOÜZ / ZAYDARK) fused with a five-slot dock (Scenez / Mizzed / HUB / Needz / Glitz) whose accent follows the stop; worlds as drawers over maps with rest/full/peek detents; hubs full-screen; the card-open law (open = fill the drawer, close restores the exact slot). Production is pages and modals with real URLs; none of this chrome exists there.

### 3.2 ZayDark as a world
Presence panel (Anonymous / Stand Out, radius, duration), ACTION with set times (30 MIN / 1 HR / 2 HRS / UNTIL 6 AM), a safety CHECK IN, text-only city chat, and simulated anonymous dots on a label-less map — all labeled "Sandbox simulation." Production: ZayDark is a roadmap teaser mark and two redirects to /about; no presence, timer, chat, or endpoint exists. The 2.0 UI is ahead of production here, and entirely simulated.

### 3.3 Afterz as a world
Sample rooms with the Remind me → I want to come → You're in ladder, waitlist ("Second please"), and a Host an Afterz flow — all local state over hardcoded SAMPLE_ROOMS. Production: Afterz is a teaser logo on Home's NEXT card; no page, admission system, waitlist, or board exists. (Production's real host-controlled admission lives in Hoüz requests and community join policies, §1.7/§1.3.)

### 3.4 Glitz as a hub
No "Glitz" exists anywhere in production (zero hits in client/src, shared/, server/). The hub form — Artitz / Gifts / Sellz behind one dock door, map dormant until a location share — is a 2.0 invention; its contents are ports of Boardz rooms (Giftz, Sellz) plus one stub (Artitz).

### 3.5 Hub guest passes
Two pass cards labeled "Sandbox pass — not a real ticket" with a "SIMULATED" note and a decorative QR placeholder grid that encodes nothing. Production has no passes, wallet, or redemption of any kind (§framing). The passes count in `/api/sandbox/me` is honestly null.

### 3.6 The You system in drawer form
Avatar seated on the drawer (mirroring the inbox disc), tap → the sheet's third view (WORLD | NOTIFICATIONS | YOU), menu rows to full-screen Edit Profile / Schedule / Hearts / Posts / Passes / Settings / About, backed by sandbox profile/settings endpoints with live counts. Production has the pieces scattered (Hub Profile editor, Hub People, /schedule, settings) but no drawer-resident You, no unified My Hearts / My Posts pages, and no avatar on a sheet.

### 3.7 Ridez as a city ride-hailing world
Going/Departing tabs, destination entry, request → match flow. Production's only rides are beach-scoped carpools (§1.20); there is no /ridez route, no /api/rides*, not even a roadmap mark.

### 3.8 Scenez as a full-screen hub with FEATURED / DIRECTORY / BOARD
The hub form and tab set are 2.0's. Production's clubs/groups live at /z with Posts / Upcoming / Past tabs and no board (§1.3).

### 3.9 The Needz pop-up inside Placez
"WHAT DO YOU NEED?" — a one-level pop-up off the Placez Needz tile, with a Services row routing to Services and Shops. Production has no such pop-up; its Needz is a standalone page, deliberately moved off Placez (§1.6). The 2.0 dock-door full-screen Needz (guided sort) is likewise a new form over a thinner corpus.

### 3.10 Mizzed paper-flip open
The sandbox flips a Mizzed post open like paper (reserved for Mizzed by ruling). Production board open is a continuity scale-grow into a torn-paper zine dialog (`BoardCardContinuity.tsx`, zine-open.css); a full search found no flip/rotateY/backface code for Mizzed or any board post in production.

### 3.11 AdminDesk inside the Hub
An owner desk as a Hub tab over sandbox endpoints. Production's Owner Desk is an inbox account view for the primary owner, and its admin is a separate /admin page (§1.19).

### 3.12 The counter bar's form
Production has a stat strip too, so the bar itself is a port — what's new is only its placement in the Home sheet flow between tagline and strip, and its 2-column honesty (EVENTZ from the snapshot's Nov 3 data, PLACEZ TO BACK, no third column). Listed here so it isn't mistaken for a production element in this position.

---

## Notes (max 5 lines, per brief)
The biggest gaps are not screens but systems: auth, messaging, Mapz, communities, and the Boardz/Hoüz backends.
Several "missing" 2.0 worlds (ZayDark, Afterz, Glitz, Ridez-as-world) are missing from production too — the sandbox is ahead there, in simulation.
Production's Needz-off-Placez move and its no-passes/no-QR reality contradict two sandbox assumptions; both are flagged in place above.
