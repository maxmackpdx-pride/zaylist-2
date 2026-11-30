# Zaylist 2.0 — The Port List

Date: Sun 2026-11-29 (PST). Identification only — nothing was ported in this pass
(the flag avatar rings port is already running separately and is not re-listed here).
Method: mined from the gap audit (`zaylist-2-gap-audit-2026-11-29.md`), the five asset
logs in `~/workspace/asset-inventory/`, and direct greps of production
(`~/workspace/site-live`) vs the sandbox (`~/workspace/new-zaylist-build`). Every
A/B item below was grep-confirmed absent (or present only as a thinner/raw form)
in the sandbox before listing. Maps sources: production consumes
`site-live/client/public/map-foundation/` + `mapz-map/` + `outzide-map/`; the maps
repo (`maxmackpdx-pride/zaylist-maps`, local `~/workspace/maps-launch/repo-v126`)
is the source of truth per Tucker's ruling — ports come from there.

---

## ⚠ TICKETING — the contradiction, resolved from the code

The gap audit said guest passes and door/bar redemption **do not exist in
production**. The Night System goal record
(`~/workspace/goals/finish-the-night-system-launch-the-last-3/GOAL.md`) says
"QR/PDF guest passes, scanning, door and bar redemption" shipped. **The audit is
right about the code; the goal record's claim is a reported handoff claim that
the same file explicitly flags as "reported, not independently verified."**
The anchors actually verified on Nov 19, 2026 were `/api/health`, the git SHA,
the maps pin, push/email configuration, and `/hub` serving 200 — passes were
never among them. In the production tree itself:

- `shared/schema.ts` holds 64 tables — **none** for passes, tickets, or redemption.
- No pass/wallet/pkpass code exists anywhere in `client/src`, `shared/`, or
  `server/` (the only "wallet" hits are unrelated words). The Hub's section list
  (Feed / Events / People / Profile / Settings / AdminKeys / QrSignIn) has no
  passes surface.
- The only `/scan` routes are QSearch admin scans; the only "redeem" code is
  QSearch **agent-pairing codes** (`server/eventResearchPairing.ts`) — an admin
  tooling flow, not door redemption.
- The goal file itself records wallet activation as unfinished (Google Wallet
  issuer onboarding incomplete, Apple Wallet parked) — consistent with passes
  never having gone live.

**What ticketing production actually has:** admission as metadata —
`shared/admission.ts` (FREE / TICKETED / DOOR_FEE, labels, the
"Get Tickets" vs "Event info" label rule, `ADMISSION_FILTER_TAGS`) — plus an
external `ticketUrl` link-out (`EventModal.tsx`, editable in
`DashboardEventEditor`). The sandbox already carries `ticket_url` + a
Get Tickets button via the snapshot; the taxonomy/filter is item A9 below.
**Guest passes / QR+PDF passes / door & bar scanning & redemption are therefore
NOT ports** — they don't exist to be moved. The sandbox's SIMULATED passes are a
2.0 invention; building the real system is Astra's build list (see §C).

---

## A) PORTABLE NOW — exists in production; moving it is a port, not a build

Sorted by importance to the core surfaces (home, worlds, drawers, hub, you).

### A1. Mapz — the layer system, hologram cards, venue marks
- **What:** the Portland living map's movable machinery: 8 switchable layers
  (events, places, rezources, mizzed, gigz, giftz, sellz, houz), event hologram
  cards, venue logo marks, board pins, countdowns, landmarks, night materials.
- **Production source:** `site-live/client/public/mapz-map/` (57 modules —
  `event-hologram-card.js`, `event-hologram-model.js`, `event-countdown.js`,
  `board-pins.js`, `building-models.js`, `portland-landmarks.js`,
  `st-johns-bridge.js`, `river-flight.js`, `venue-logos/` (33 marks), …) on
  `site-live/client/public/map-foundation/` (`layers.js`, `surface.js`,
  `waypoint-assets/`, `native-pins.js`); layer model in
  `client/src/components/RetainedMapzRoute.tsx`. Canonical source: the maps repo.
- **Becomes in 2.0:** the actual map under every drawer world — the sandbox
  currently has a bare MapLibre background with only Outzide destination dots.
- **Size:** LARGE. **Conflicts:** sandbox `src/components/MapView.tsx` is a
  generic shell map; the port embeds Mapz's layer/hologram modules under the
  drawer shell, not the standalone Mapz page. The MapSwitch (Portland ↔ Outzide
  camera restore) rides along.

### A2. Needz — the curated resources directory + crisis layer (data)
- **What:** ~208 curated orgs/programs in 10 categories with descriptions,
  addresses, hours, how-to-start, source-checked dates; food pantries; the
  crisis layer (pinned "In immediate danger?" card, hotline strip — 988, Call to
  Safety, Trevor Project, Trans Lifeline — and crisis-intent search pinning).
- **Production source:** `client/src/lib/resourcesData.ts` (2,931 lines),
  `client/src/lib/foodPantries.ts`, `client/src/lib/crisisSearch.ts`,
  `client/public/resources-logos/` (151 files, 135 wired), presentation in
  `client/src/pages/Resources.tsx`.
- **Becomes in 2.0:** the full-screen Needz hub's real corpus (today it
  keyword-filters snapshot *businesses* — grep confirms none of this data is in
  the build), the Placez pop-up's SEE ALL RESOURCES target, and search's NEEDZ
  group with phone-number matching.
- **Size:** MEDIUM (data files drop in; the hub UI already exists).
  **Conflicts:** PLACEMENT — production deliberately moved Needz OFF Placez on
  2026-09-30; Tucker's 2.0 ruling puts a Needz pop-up inside Placez and Needz on
  the dock. The data ports cleanly; where it sits follows the 2.0 ruling, not
  production's. Flagged so nobody "fixes" it back.

### A3. Outzide — full photo/overlay/blend/motif art for all 385 destinations
- **What:** the complete destination art library the sandbox only samples:
  v3 photos for 140 destinations (sandbox has 19), the luminous SVG overlay
  triplets + 20 top-ranked `-nodes` glow overlays, blend card art, and the
  per-place motif SVGs that carry the 242 destinations with no photo.
- **Production source:** `site-live/client/public/outzide-map/assets/photos/v3/`
  (420 webp), `…/v3/overlays/` (440 SVG), `…/photos/blend/` (20 webp),
  `…/assets/motifs/places/` (388 SVG); renderer `assets/destination-photos.js`,
  `assets/blend-art.js`, React side `client/src/lib/outzBlendedArt.ts`.
- **Becomes in 2.0:** destination cards and the Outzide map with real art for
  every place, instead of 19 photos + a CSS contour fallback for the other 366.
- **Size:** LARGE (≈860 files, all copy). **Conflicts:** the sandbox treats
  photos with its own screenprint layer (`src/components/art.css`) — Tucker's
  art direction. Port the data + overlays; keep the sandbox's treatment, don't
  re-import production's sculpted-v3 presentation wholesale.

### A4. Section logo family (SVG marks)
- **What:** the wired section marks — afterz, giftz, gigz, mizzed-connection,
  my-houz, my-squadz, needz, our-boardz, our-placez, outz, sellz, zaydark,
  zenegades — plus prime-z. (Companion: `eventz.svg` exists only in the pulled
  working set, `~/workspace/your_files/zaylist-logos-pulled/eventz.svg`;
  production's family ships Eventz as PNG only.)
- **Production source:** `site-live/client/public/brand/family/*.svg`.
- **Becomes in 2.0:** hub headers (Scenez / Glitz), the Worlds rail (A6), world
  identity art. The sandbox's `public/brand/family/` holds **only**
  `zaylist-primary.svg` — the rest are referenced from production URLs inside
  the ported About fragment and nowhere else.
- **Size:** SMALL (file copy + wiring). **Conflicts:** none. (The 13 Drive kits
  are the masters of record but are wired nowhere; the family set above is the
  one production actually runs.)

### A5. Tonight rail + Worlds rail (Home furniture)
- **What:** the Tonight/Today rail (today's events + daily Placez/Outzide
  picks) and the 9-card Worlds rail (OUTZ → EVENTZ → PLACEZ → HAUZ → GIFTZ →
  GIGZ → SELLZ → MIZZED → Z/) that give Home its second and third acts.
- **Production source:** `client/src/components/home/TonightPanel.tsx`,
  `TonightEventCard.tsx`, `TodayLocationCard.tsx`, `HomeWorldCard.tsx` +
  `HomeWorldCard.css`, `homeWorldMotifs.ts`, `WorldFanCarousel.tsx`,
  `HomeStageCard.tsx`.
- **Becomes in 2.0:** Home sections under the globe — sandbox Home is globe +
  worldmark + welcome pop-up + counter bar and nothing else (no tunnel, no
  rails, per the audit).
- **Size:** MEDIUM. **Conflicts:** the Worlds rail's destinations must map to
  2.0's doors (slider stops, dock hubs), not production's page routes.

### A6. Place detail presentation (the read side of PlaceModal)
- **What:** artwork/logo hero with swipe-to-map second slide, hours, per-location
  phones and storefronts, Google + Apple directions, website/Instagram/donate,
  upcoming AND past event flyer rails at the venue, the Gigz tab, promoters list.
- **Production source:** `client/src/components/PlaceModal.tsx` (read
  presentation), route `/directory/:id/:slug?`.
- **Becomes in 2.0:** the Placez open state — today places are category rows
  with a logo and a heart; there is no hours/directions/venue-events surface.
  Everything above renders over data the sandbox snapshot already serves.
- **Size:** MEDIUM–LARGE. **Conflicts:** the same modal carries Follow venue,
  Claim, and Edit — those actions are §B7; the port takes the presentation and
  leaves the actions stubbed exactly as they are today.

### A7. Directory dataset beyond the snapshot (businesses, logos, community marks)
- **What:** production's directory has ~293 businesses with 416 logo files;
  the sandbox snapshot holds 162 businesses and 147 logos. Missing by name even
  among white SVGs: clubprivata, covertcafe, gaylabration,
  inbundancewealthmanagement, lesbiancultureclub (×2), scoreportland,
  steamportland, taquerialospunales, thevelvetrope. Plus the 13 community logos
  (`client/public/community-logos/`, raster-only) the sandbox lacks entirely,
  and every business added since the Nov 3 snapshot.
- **Production source:** `site-live/client/public/directory-logos/`,
  `client/public/community-logos/`, `shared/directoryLogos.ts`,
  `shared/whiteCompanyLogos.ts`, `shared/communityLogos.ts`, served via
  `/api/directory`.
- **Becomes in 2.0:** Placez directory completeness + Scenez's community marks.
- **Size:** MEDIUM — this is the build's own "refresh = re-export" path plus a
  file copy. **Conflicts:** none. (136 production businesses are PNG-only;
  finished SVGs for most already sit in the sandbox folder — the refresh should
  carry the SVG set, per Tucker's SVG rule.)

### A8. Directory subcategories
- **What:** the subcategory taxonomy + chip filtering under Placez's top
  categories (production's directory has subcategory chips and a neighborhood
  dropdown; the sandbox has neither — grep `subcategor` = 0).
- **Production source:** `shared/directorySubcategoryData.ts` (923 lines),
  `shared/directorySubcategories.ts`, chip UI in `client/src/pages/Directory.tsx`.
- **Becomes in 2.0:** subcategory chips inside Placez categories.
- **Size:** MEDIUM (data + chips). **Conflicts:** none — the ruled category set
  (FAVORITES / RIDEZ / RESTAURANTS / NEEDZ / SERVICES AND SHOPS + BOARD) stays;
  subcategories live under it.

### A9. Admission taxonomy + admission filter
- **What:** normalized FREE / TICKETED / DOOR_FEE values, display labels, the
  "Get Tickets" vs "Event info" rule, and the admission filter tags.
- **Production source:** `shared/admission.ts` (see the ticketing box above).
- **Becomes in 2.0:** event chips and a Flyer Wall admission filter. The
  sandbox prints the snapshot's raw admission strings and keys its Get Tickets
  button on `ticket_url` only.
- **Size:** SMALL. **Conflicts:** minor — replaces raw-string display with the
  normalized labels.

### A10. Event type tags
- **What:** the typed event-type taxonomy behind production's 9 Flyer Wall type
  filters. Sandbox `event_types` is a raw string; its Flyer Wall filters are
  ALL / TODAY / WEEKEND only.
- **Production source:** `shared/eventTypeTags.ts` (118 lines),
  `client/src/components/EventTypeTag.tsx`, filter model in
  `client/src/lib/eventBrowseFilters.ts`.
- **Becomes in 2.0:** typed tags on event fronts + the Flyer Wall filter drawer.
- **Size:** SMALL. **Conflicts:** none.

### A11. Countdown system
- **What:** starts-in countdown logic and badges (production shows them on
  /events and inside Mapz holograms). The sandbox has the countdown *card size*
  in its family but zero countdown logic (grep = 0).
- **Production source:** `client/src/lib/countdown.ts`,
  `client/public/mapz-map/event-countdown.js`.
- **Becomes in 2.0:** countdown badges on Flyer Wall fronts and the countdown
  card, wired to real start times.
- **Size:** SMALL. **Conflicts:** none.

### A12. Day motif art (weekday covers + posterless fallback)
- **What:** per-weekday cover art and the day-motif fallback artwork for
  flyer-less events (production: day-colored motif instead of a blank).
- **Production source:** `client/public/motifs/days/covers/mon–sun.webp` (used
  by `client/src/components/events/ThisWeekRail.tsx`); the v3 day motif set
  resolved through `client/src/lib/motifRecipes.snapshot.ts` + fallback logic
  in `client/src/lib/eventPoster.ts`.
- **Becomes in 2.0:** Flyer Wall day bands and the posterless event front
  (today: tape block only).
- **Size:** SMALL. **Conflicts:** the v3 set is served from the Foundation
  Library CDN — port the local covers outright; take the v3 ids as data and
  resolve them the same way production does.

### A13. Outzide kind motifs (art for photo-less destinations)
- **What:** the contour/topo motif rotation (ridge-loop-cyan,
  canyon-overlook-orange, alpine-lake-loop-lime, waterfall-crossing-lime,
  topographic-ridge-basin-amber + grit) assigned per listing kind, and the
  stay-presentation motifs on destination detail.
- **Production source:** `site-live/client/public/motifs/outz/`,
  `client/src/lib/outzKinds.ts` (59 lines), stay presentations in
  `client/src/pages/OutzPlace.tsx`.
- **Becomes in 2.0:** real motif art on the 242 destinations with no photo,
  replacing the sandbox's generic CSS contour fallback.
- **Size:** SMALL. **Conflicts:** none (pairs with A3).

### A14. Adult content gate (ZayDark)
- **What:** production's 18+ entry gate component + styles. Sandbox ZayDark
  has no gate at all (grep confirms).
- **Production source:** `client/src/components/AdultContentGate.tsx` +
  `AdultContentGate.css`.
- **Becomes in 2.0:** the ZayDark stop's entry gate.
- **Size:** SMALL. **Conflicts:** none.

### A15. Profile cover + photo crop editors (You)
- **What:** production's cover editor and avatar/cover crop tooling. Sandbox
  Edit Profile has a plain canvas downscale for the avatar and no cover at all.
- **Production source:** `client/src/components/CoverEditor.tsx`,
  `client/src/components/AvatarEditor.tsx` (crop half),
  `client/src/lib/avatarCrop.ts`, `client/src/lib/coverCrop.ts`.
- **Becomes in 2.0:** Edit Profile's cover section + a real crop step for the
  avatar photo (the ring picker half of AvatarEditor is the separate rings port).
- **Size:** SMALL–MEDIUM. **Conflicts:** replaces the sandbox's home-grown
  downscale path in Edit Profile.

### A16. Add to Calendar
- **What:** Google Calendar link + iCal file generation from an event. Sandbox
  has no calendar export anywhere (grep = 0); My Schedule is a list only.
- **Production source:** the calendar export inside
  `client/src/components/EventModal.tsx`.
- **Becomes in 2.0:** event open state + My Schedule rows.
- **Size:** SMALL (pure client-side generation). **Conflicts:** none.

### A17. Perspective Tunnel (Home)
- **What:** the scroll-driven tunnel of live event + Outzide cards over the
  globe — production Home's signature scroll stage. The sandbox ported the
  globe but deliberately not the tunnel (production's HomeFlight doesn't drive
  it in the sandbox's arrangement).
- **Production source:** `client/src/components/home/perspective-tunnel/`,
  driven from `client/src/components/home/HomeStage.tsx` / `HomeFlight.tsx`.
- **Becomes in 2.0:** Home's scroll stage, if Tucker wants the website's
  composition on the app home.
- **Size:** LARGE. **Conflicts:** REAL — 2.0 Home is a drawer-shell screen
  (strip + dock), not a scrolling page; the tunnel needs a scroll host the
  current Home doesn't have. Listed because it exists and is movable, but it
  fights the shell — Tucker's call before anyone ports it.

### A18. PWA package (manifest, served icons, install card)
- **What:** the installable-app layer: served icon set, web manifest wiring,
  service worker, and the install prompt card. Sandbox has no manifest, no SW,
  no install card (verified in `index.html` / `main.tsx`).
- **Production source:** `site-live/client/public/icons/` (zaylist-180/192/512/
  1024, mask/mono variants, badge-72, apple-touch-icon),
  `site-live/client/src/sw.ts`, `client/src/components/InstallAppCard.tsx`,
  icon/manifest refs in `site-live/client/index.html`.
- **Becomes in 2.0:** an installable 2.0 (the phone-link goal) + install card.
- **Size:** SMALL–MEDIUM. **Conflicts:** the static Pages preview needs its SW
  scoped to the preview base path; the sandbox server build takes it as-is.

### A19. Static content pages (Legal, Access & Safety, Sponsors, Contact)
- **What:** production's standing content pages the app shell will need as
  full-screen destinations (terms/privacy, access & safety, sponsors, contact).
- **Production source:** `client/src/pages/Legal.tsx`, `AccessSafety.tsx`,
  `Sponsors.tsx`, `Contact.tsx`.
- **Becomes in 2.0:** links out of Settings / About / You.
- **Size:** SMALL (content port). **Conflicts:** none; lowest priority in A.

---

## B) EXISTS BUT ENTANGLED — real in production, welded to backend/auth/live data

The portable part is named first; what stays Astra's is named after.

### B1. Boardz motif + paper-art system
- **Portable:** the presentation layer — `shared/boardCardPresentation.ts`
  (`BOARD_PAPER_ART`), `shared/boardMotifs.ts` (per-category motif options for
  housing/gigz/giftz/sellz/mizzed), `components/board/BoardCardMotif.tsx`, the
  procedural cork (`components/board/CorkBackground.tsx`, GLSL), and the room
  shaders (`components/board/BoardShader.tsx` + `components/ui/web-gl-shader.tsx`).
  Sandbox boards have paper posts + the production pins but no motif art, no
  cork, no room shader.
- **Stays Astra's:** the motif *artwork itself* resolves through
  `lib/motifRecipes.snapshot.ts` to the Foundation Library's live CDN — a live
  external dependency, not files on disk.

### B2. Accounts / auth UI
- **Portable:** `components/AuthModal.tsx` (+ CSS), the community-standards
  agreement face (`components/CommunityStandardsGate.tsx`,
  `shared/communityStandards.ts`) — the sign-in/register surfaces the Hub's QR
  block already points at.
- **Stays Astra's:** sessions, Google OAuth, password reset, suspension/appeal
  (see §C).

### B3. Inbox / messaging UI
- **Portable:** `components/InboxOverlay.tsx` (thread list, category folders),
  `components/FloatingInbox.tsx`, `components/inbox/ThreadAvatar.tsx` — the
  faces that would replace the sandbox's 4 sample notification rows.
- **Stays Astra's:** threads, the anonymous Mizzed reveal exchange, role
  accounts (Personal / Admin / Owner), unread/queue state.

### B4. Public profiles
- **Portable:** `pages/MemberProfile.tsx` + `components/profile/*` (hero with
  avatar + ring, wall, Hosting panel, Top 8, flyer stash, About, accent
  picker), `components/IdentityPeek.tsx` (tap-a-face peek), and the share-card
  renderer `server/ogCards.ts`.
- **Stays Astra's:** other users' data, follow/block/report writes. Sandbox has
  own-profile only (the You system).

### B5. Z/ Communities UI
- **Portable:** `pages/ZIndex.tsx` (searchable community grid with member
  counts), `pages/Community.tsx` (posts / Upcoming / Past layout), the join-policy
  faces (open / request / invite) and Moderator Desk faces in
  `server/communities.ts`'s client counterparts.
- **Stays Astra's:** the community object itself — membership, posts/votes,
  approvals, claims, audit log. Sandbox Scenez is a business directory, a
  different object; this port changes what Scenez *is*, so it lands with
  Astra's backend, not before it.

### B6. Hoüz — full data shape + request UI
- **Portable:** the housing post field shape the sandbox snapshot dropped —
  rent/price, area, household members, pets, slots (`shared/housing.ts`,
  `server/housing/store.ts`) — plus the request faces in
  `components/housing/HousingDetail.tsx` (CHAT / JOIN / WAITLIST) and
  `components/ds/HouseholdStack.tsx`. Sandbox listings honestly note "no price
  field"; the field exists in production's data model.
- **Stays Astra's:** the request lifecycle (lead accept/decline/withdraw/nudge,
  forced WAITLIST when full), PM application approval, the forming workspace.

### B7. Place actions (Follow / Claim / Edit / Add a Place)
- **Portable:** the action faces inside `components/PlaceModal.tsx` (Follow
  venue, Claim this business, Edit venue info, promoter roster) and
  `components/DirectoryAddPlaceForm.tsx` (with its duplicate-match check UI).
- **Stays Astra's:** the writes — follow graph + Stacks heart pin
  (`server/hearts.ts`), claim review, duplicate enforcement, owner endpoints.

### B8. Boardz room lifecycle UI (Sellz / Giftz / Gigz)
- **Portable:** the listing cards and editors —
  `components/board/SellzListingCard.tsx`, `GiftListingCard.tsx`,
  `GigPreviewCard.tsx`, `GiftPostEditor.tsx`, price/condition/category filter
  faces, and the unified-board chrome (`lib/allBoards.ts` model,
  `BoardCategoryFollows.tsx`, `BoardArchiveList.tsx`, `BoardFollowButton.tsx`,
  `BoardStatsBar.tsx`). Sandbox Glitz Sellz is read-only, Gifts is an empty
  state, Gigz is read-only rows in Placez.
- **Stays Astra's:** offers + choose-a-buyer, the 3-hands cap + gifted/found
  lifecycle, renew/report, the gifting posting-open gate, saved/archive/follow
  state, board follow.

### B9. Event host tooling UI
- **Portable:** `components/EventTalentPanel.tsx` (lineup + self-nomination
  faces), the co-host / invite-audience / host-updates / claim faces inside
  `components/EventModal.tsx`, and `components/dashboard/DashboardEventEditor.tsx`.
- **Stays Astra's:** co-host writes, invite audiences (past attendees + venue
  followers), transfer hosting, claim adjudication, event submission +
  flyer OCR (`server/flyerReader/`).

### B10. River Brats (beach system)
- **Portable:** the two beach logistics pages' content (`pages/RoosterRock.tsx`,
  `pages/SauvieIsland.tsx`, `pages/NudeBeaches.tsx` — conditions, parking/pass,
  rules, farm stops), the beach data (`client/public/outzide-map/beaches.json`),
  and the carpool board faces in `components/river-brats/*` (day-scoped,
  Offering/Needing, TO_BEACH/FROM_BEACH, seats).
- **Stays Astra's:** GPS-verified HERE check-in (raw coordinates never stored),
  per-beach per-day chat unlock, and Select & message (which writes an inbox
  thread). Sandbox Ridez is a local simulation with none of this machinery.

### B11. Home live stats
- **Portable:** the stat definitions + strip presentation — `GET /api/home/stats`
  shape, `components/HomeStatStrip.tsx`, `components/CountUpValue.tsx`.
  This is the honest source for the counter bar's missing third column
  (NEW USERS WITHIN 90 DAYS).
- **Stays Astra's:** the live numbers themselves — production queries (incl.
  sign-up measurement, which exists nowhere as a portable unit).

### B12. Push notification preferences
- **Portable:** the category model + prefs UI — messages / my_events / account /
  admin in `users.notification_prefs`, `components/DashboardNotificationPrefs.tsx`.
  Sandbox Settings has 6 sandbox-only switches that deliver nothing.
- **Stays Astra's:** VAPID, `push_subscriptions`, per-device subscription,
  admin test/broadcast.

### B13. Search depth
- **Portable:** the 10-group merge presentation (NEEDZ, EVENTZ, PLACEZ, Z/LISTS,
  SELLZ, GIGZ, GUIDES, PEOPLE, ORGANIZATIONS, PAGES) and the client-side NEEDZ
  index (rides on A2's data) + typo-tolerant in-page event search logic
  (`shared/eventSearch.ts`, age-phrase parsing).
- **Stays Astra's:** `GET /api/v1/search` itself. Sandbox search covers 3
  sources in 2 groups.

### B14. Event chat + attendance
- **Portable:** `components/EventChatPanel.tsx`, the pure window logic in
  `shared/eventChatWindow.ts` (opens 48h before, closes 4h after), the
  attendance phrases + visibility model (`shared/attendancePhrases.ts`), and
  `components/AttendanceCluster.tsx` rendering.
- **Stays Astra's:** chat storage, attendance writes, and the live WebSocket
  (`server/attendanceWs.ts`). Sandbox has an RSVP toggle only.

### B15. Hub feed faces
- **Portable:** `components/hub/sections/HubFeedCard.tsx`, `HubFeedBoardFace.tsx`,
  `FeedEventDeck.tsx`, `HubPersonRow.tsx` — the feed/people card faces, and the
  weather widget `components/hub/sections/HubWeatherForecast.tsx`.
- **Stays Astra's:** `GET /api/hub/feed` aggregation, the follow graph, the
  post composer's audience/post-as writes, and the forecast data feed.

### B16. Ads / affiliate cards
- **Portable:** `components/ads/FeedAdCard.tsx`, `PosterAdCard.tsx`,
  `components/AffiliatePosterCard.tsx`, `components/hub/sections/FeedAffiliateAd.tsx`,
  `FeaturedEventAd.tsx`, and the affiliate data in `client/src/lib/affiliateCards.ts`.
- **Stays Astra's:** ad serving, rotation, and tracking (`lib/adTracking.ts` +
  server), and the admin ads manager.

### B17. Production admin shape
- **Portable:** the information architecture — `pages/Admin.tsx`'s tab set
  (overview/events/users/gigs/promoters/venue-claims/team/ads), role-filtered
  nav (absent, not disabled), and the keyholder queue's kind list (Events/claims,
  Promoters, Venue claims, New venues, Moderation, Missed conn, GIFTZ, River
  Brats, GIGZ + guide mailbox) with claim/release + approve/reject faces.
- **Stays Astra's:** every action on live data. Sandbox AdminDesk is real but
  sandbox-scoped; this port is a shape to grow into, not a data path. (Also
  noted in the audit: AdminDesk bypasses previewApi, so it error-states in the
  static preview — a sandbox fix, not a port.)

---

## C) NOT PORTABLE — no movable unit; Astra's build list

One line each, so nobody mistakes them for ports:

- Auth/session backend — register/login/OAuth/reset/suspension behind §B2's faces.
- Communities backend — membership, posts/votes, join approval, Moderator Desk actions, audit log.
- Messaging backend — threads, folders, anonymous reveal, role accounts behind §B3.
- Push delivery — VAPID keys, subscription store, send/broadcast pipeline.
- Hub feed aggregation + follow graph — `/api/hub/feed`, People, post-as writes.
- Attendance live layer — WebSocket updates and visibility enforcement.
- Hoüz request lifecycle — accept/decline/nudge, PM approvals, forming workspace state.
- Boardz state machines — Sellz offers/choose-buyer, Giftz hands cap + lifecycle, Gigz two-way writes, posting gates.
- Event submission + flyer OCR autofill + the ingest pipeline (`server/flyerReader/`, `server/ingest/`).
- Search backend — `GET /api/v1/search` indexing across all sources.
- Sign-up measurement + analytics — a production query/pipeline, no client unit to move.
- QSearch admin tooling — pairing codes (the codebase's only "redeem"), scan jobs, pairing queue.
- **Guest passes / QR+PDF passes / door & bar scanning & redemption — not in
  production at all (see the ticketing box); a build, not a port.**
- QR scan sign-in backend — exists in neither codebase (a parked, uncommitted
  component sits in the site-live working tree; its host functions return null).
- Night System wallet activation — Apple/Google Wallet issuer credentials; an
  activation task on Tucker's plate per the goal record, not code.

---

## Counts

- **A) Portable now: 19 items** (A1–A19).
- **B) Exists but entangled: 17 items** (B1–B17) — each names its portable part.
- **C) Not portable: 15 lines** — Astra's build list, plus two items (passes,
  QR sign-in) that don't exist in production in any form.
