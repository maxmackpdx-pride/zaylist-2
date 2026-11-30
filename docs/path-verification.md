# Zaylist 2.0 path verification

November 29, 2026. The published Muse tree contains 13 branches and 107 leaves. The inventory below preserves every leaf, including repeated labels in different branches. Its original tags total 49 In sandbox, 17 Port from live, 28 Design ready, 7 Astra build and 6 Open question. The branch numbers identify paths in this inventory.

The source tree describes the prototype at the time Muse published it. For current product decisions use the [surface contract](../CONTRACT.md) and [living design record](design-record.md). Read current behavior against the named implementation and acceptance check. A source path or a design decision alone does not establish a successful deployment or interaction.

**Design gate.** Match the requested paths to the existing controls. Preserve the slider, dock, icon pack, scope of each world, token colors, button recipe, glass and typefaces. Render counts from visible records, communicate changes and failures in place, and keep the route back to the source item. The historical pager supplies the in-place category pattern. Its four-stop navigation and alternative transitions are historical.

**Sources.** Muse's Second Take, Zaylist 2.0 Tree Map, historical Placez blended pager, and the supplied Map Dock v9 package were inspected. The source package contains the working dock, the six reference captures, and the matching version identifier. Application repository `maxmackpdx-pride/zaylist-2`. Map source repository `maxmackpdx-pride/zaylist-maps`. The production source for ports is `maxmackpdx-pride/pdx-pride-guide`.

## Operated checks

- At 402 × 874 the apps-visible start measured 142 px. The tucked dock measured 90 px, open measured 460 px and full measured 772 px. Tucking removed the app buttons from keyboard navigation while keeping the slider operable. A handle tap restored the app shelf. A long pointer drag moved exactly one rung up, and a long downward drag moved one rung back. Dragging across the rail selected Hoüz at its actual stop.
- The keyboard selected Placez, Afterz, Outzide, Ridez, Hoüz and ZayDark. Home/End selected the first/last stop. Each dock app opened and returned through its own close control. Search opened its focused field, Inbox selected Notifications, the avatar selected You and Home restored the start state.
- Each lip control measured 44 × 44 px. App buttons measured approximately 65.6 × 44 px. The phone document had no horizontal overflow at this size. Tests used the baked preview catalogue and its sandbox identity.
- At 402 × 390, open measured 205.25 px and full measured 288 px. A CSS glass fallback covered the Home logo and kept controls legible when the renderer had no map texture. On a GPU-disabled browser, entering a world retained the working drawer and the map retry control. The separate GPU run rendered public map records with relayed basemap assets. Direct, unrelayed basemap delivery and lens refraction on physical phone hardware remain distinct checks.
- Under the static `/zaylist-2/` base path, the Flyer Wall opened the selected occurrence in the full drawer. A controlled failure of both the remote poster and its CDN motif loaded the correct 480 px local Monday cover. A real-time transition test advanced a Pacific event from “Starts in 3m” through “On now” to expiry; a later weekend stayed outside the current-weekend band. No page exceptions occurred.
- The mobile keyboard regression follows the actual openers through Search, Mizzed, a nested post, Scenez and Settings. Tab and Shift+Tab stay inside the foremost dialog. Escape closes one layer and restores its opener. A separate server-backed test exercised the native Sign in dialog and restored focus through all three levels. [scripts/verify-static-preview.py](../scripts/verify-static-preview.py)
- About resolves all 42 source-relative image paths inside the Pages project. Thirty-six newly bundled public-facing assets match the production source revision. The missing Leaflet mark uses the Simple Icons 14.0.0 vector in white. Opening About lazy-loads its roadmap and artwork.
- At 402 × 874, four separate sandbox accounts issued, renamed, accepted and checked guest passes. The holder name in the wallet and downloaded PDF matched the name at the door. A successful check locked an open editor before admission. A virtual camera reading repeated QR frames sent one check and preserved the drink allowance. An 80-character name fit the roster, wallet and scanner at 320 px and 402 px. Printed passes wrap long names above the QR code. The PDF uses Barlow Regular 1.408, which includes extended Latin and Vietnamese. Characters outside that font’s coverage can appear as missing glyphs on the PDF. [Comp regression tests](../test/comp-rename.test.mjs) · [PDF layout tests](../test/guest-pass-pdf.test.mjs)
- For server-side account, permission, messaging and redemption claims, use the dated checks in [the design record](design-record.md). A tap in the static preview cannot verify a server mutation.

## Tree inventory

### 1. The Front Door

| Path | Muse leaf | Original tag | Current evidence and acceptance check |
| --- | --- | --- | --- |
| 1.1 | Homepage with the globe | In sandbox | Use the production globe and the sandbox welcome path. [src/shell/Home.tsx](../src/shell/Home.tsx), [src/components/PortlandMetroGlobe.tsx](../src/components/PortlandMetroGlobe.tsx) |
| 1.2 | Rainbow worldmark, pinned | In sandbox | One artwork moves between Home and the active world. [src/shell/Worldmark.tsx](../src/shell/Worldmark.tsx) |
| 1.3 | Home — Tonight rail | Port from live | Port A5; verify an event opens into its matching record from Home. [src/shell/Home.tsx](../src/shell/Home.tsx) |
| 1.4 | Home — Worlds rail | Port from live | Port A5; verify all destinations resolve to the six worlds or dock hubs. [src/shell/Home.tsx](../src/shell/Home.tsx) |
| 1.5 | Top bar: HOME / ABOUT + search | In sandbox | Superseded by the logo-only top. Home and Search are dock controls; About is in You. [CONTRACT.md](../CONTRACT.md) |

### 2. The Slider, Six Worlds

| Path | Muse leaf | Original tag | Current evidence and acceptance check |
| --- | --- | --- | --- |
| 2.1 | Placez + Events / Favorites | In sandbox | Hearts feed favorites in the same Placez drawer. [src/worlds/Placez.tsx](../src/worlds/Placez.tsx) |
| 2.2 | Placez + Events / Ridez (category) | In sandbox | Ridez opens through its Placez category. [src/worlds/Placez.tsx](../src/worlds/Placez.tsx) |
| 2.3 | Placez + Events / Restaurants | In sandbox | Filter actual restaurant listings. [src/worlds/Placez.tsx](../src/worlds/Placez.tsx) |
| 2.4 | Placez + Events / Needz (category) | In sandbox | Open the Needz category in Placez. [src/worlds/Placez.tsx](../src/worlds/Placez.tsx) |
| 2.5 | Placez + Events / Needz pop-up — Services option | Design ready | Services routes to Services and Shops in the same drawer. [src/worlds/Placez.tsx](../src/worlds/Placez.tsx) |
| 2.6 | Placez + Events / Services and Shops | In sandbox | Business and gig records share this entry. [src/worlds/Placez.tsx](../src/worlds/Placez.tsx) |
| 2.7 | Placez + Events / Board | In sandbox | People and rides belong here. Event flyers have their own door. [src/worlds/Placez.tsx](../src/worlds/Placez.tsx) |
| 2.8 | Placez + Events / Place cards — storefront artwork | In sandbox | Check artwork availability against individual directory records. [src/worlds/Placez.tsx](../src/worlds/Placez.tsx) |
| 2.9 | Placez + Events / Business SVG logos | Port from live | The public directory refresh found sourced marks for 153 of 161 active entries, including all 22 social groups. The other eight retain their names as text. [public/directory-logos](../public/directory-logos), [docs/port-list.md](../docs/port-list.md) |
| 2.10 | Placez + Events / Place detail pages | Port from live | The full-drawer detail and matching venue events are implemented. Rendering depends on the fields that the snapshot actually supplies. [src/worlds/Placez.tsx](../src/worlds/Placez.tsx), [docs/port-list.md](../docs/port-list.md) |
| 2.11 | Placez + Events / Hero ground — downtown Portland skyline | Design ready | Historical pager reference. The current contract governs this drawer; new hero artwork requires Muse direction. [CONTRACT.md](../CONTRACT.md), [docs/design-record.md](../docs/design-record.md) |
| 2.12 | Afterz | In sandbox | Check the reminder, request, waitlist, host response, and admitted-only meeting point. [server/worlds.js](../server/worlds.js) |
| 2.13 | Outzide / Favorites | In sandbox | Filter destinations to saved records. [src/worlds/Outzide.tsx](../src/worlds/Outzide.tsx) |
| 2.14 | Outzide / People | In sandbox | Check the destination-scoped buddy path. [src/worlds/Outzide.tsx](../src/worlds/Outzide.tsx) |
| 2.15 | Outzide / Rides | In sandbox | Check Outzide’s destination-scoped carpool path. [src/worlds/Outzide.tsx](../src/worlds/Outzide.tsx) |
| 2.16 | Outzide / Board | In sandbox | Check posts and their destination context. [src/worlds/Outzide.tsx](../src/worlds/Outzide.tsx) |
| 2.17 | Outzide / Destination cards — redesigned | Design ready | Current card treatment is governed by the latest Muse ruling. [src/worlds/Outzide.tsx](../src/worlds/Outzide.tsx), [docs/design-record.md](../docs/design-record.md) |
| 2.18 | Outzide / Opened card — full-bleed artwork | Design ready | Inspect the hero, full-drawer expansion, and return to the originating slot. [src/worlds/Outzide.tsx](../src/worlds/Outzide.tsx) |
| 2.19 | Outzide / Card-open law — fill the drawer | In sandbox | Full detent belongs to the opened card. Close restores its original position. [src/worlds/Outzide.tsx](../src/worlds/Outzide.tsx), [src/shell/Dock.tsx](../src/shell/Dock.tsx) |
| 2.20 | Outzide / Trail tips on waypoints | Design ready | Check the tip on its waypoint and distinguish sandbox samples. [src/worlds/Outzide.tsx](../src/worlds/Outzide.tsx) |
| 2.21 | Outzide / Full artwork for all 385 places | Port from live | All 385 source records have a motif destination. The source publishes 143 photos and overlays, 20 ranked glows, 379 individual motif references and six shared route motifs. The separately commissioned screenprint batch awaits approval. [server/destinationArt.js](../server/destinationArt.js), [preview-data/destination-details.json](../preview-data/destination-details.json) |
| 2.22 | Outzide / Four card directions — pick pending | Open question | Poster First, Field Plate, Trail Pass and Data Card await a ruling. Preserve current art and screenprint batch boundaries. [docs/design-record.md](../docs/design-record.md) |
| 2.23 | Ridez / Request a ride | Astra build | Two RSVP accounts checked in, requested a seat, accepted a match and exercised participant-only pickup and revocation. [server/rideEvents.js](../server/rideEvents.js), [tests/ride-events.test.js](../tests/ride-events.test.js) |
| 2.24 | Ridez / Ridez map | Design ready | A matched pair saw the permitted endpoints and direction-aware Maps link. Road navigation opens in the external Maps app. The server discards one-shot GPS coordinates after verifying eligibility. [src/worlds/Ridez.tsx](../src/worlds/Ridez.tsx), [server/rideEvents.js](../server/rideEvents.js) |
| 2.25 | Hoüz / Hoüz map | Design ready | Check a permitted listing's map and its matching detail. [src/components/MapView.tsx](../src/components/MapView.tsx), [src/worlds/Houz.tsx](../src/worlds/Houz.tsx) |
| 2.26 | ZayDark / Anonymous presence map | Design ready | The GPU run had no seeded presence dots. Tests cover opt-in publication, anonymous payloads and expiry. [src/components/WorldMap.tsx](../src/components/WorldMap.tsx), [tests/worlds.test.js](../tests/worlds.test.js) |
| 2.27 | ZayDark / Chat rooms | Astra build | The city stream and anonymized membership are implemented in the sandbox backend; static preview is a demo. [server/worlds.js](../server/worlds.js) |
| 2.28 | ZayDark / Scenez goes last in ZayDark ordering | In sandbox | Preserve the ruled internal ordering. [src/worlds/ZayDark.tsx](../src/worlds/ZayDark.tsx), [docs/design-record.md](../docs/design-record.md) |

### 3. The Dock, Five Stops

| Path | Muse leaf | Original tag | Current evidence and acceptance check |
| --- | --- | --- | --- |
| 3.1 | Hub (center) | In sandbox | Operated: the third of five controls opened Hub, and Close returned to the dock. [src/shell/Dock.tsx](../src/shell/Dock.tsx) |
| 3.2 | Glitz — from the dock only | In sandbox | Operated: the fifth control opened Glitz and Close returned to the dock. [src/shell/Dock.tsx](../src/shell/Dock.tsx) |
| 3.3 | Dock shrink direction | Open question | Resolved and operated: downward closes one rung; upward raises one. [CONTRACT.md](../CONTRACT.md), [src/shell/Dock.tsx](../src/shell/Dock.tsx) |

### 4. The Full-Screen Hubs

| Path | Muse leaf | Original tag | Current evidence and acceptance check |
| --- | --- | --- | --- |
| 4.1 | Scenez — clubs and groups / Featured | In sandbox | Featured content must carry an honest source. [src/shell/Hubs.tsx](../src/shell/Hubs.tsx) |
| 4.2 | Scenez — clubs and groups / Directory | In sandbox | Only clubs and groups belong in this directory. [src/shell/Hubs.tsx](../src/shell/Hubs.tsx) |
| 4.3 | Scenez — clubs and groups / Board | In sandbox | Check an authorized post and its board membership. [src/shell/Hubs.tsx](../src/shell/Hubs.tsx) |
| 4.4 | Glitz / Dormant map → directions view | Design ready | Public meetup directions appear when supplied. The selected pair alone can read a private pickup point. The multi-account regression covers access before and after a new recipient is chosen. Phone navigation in the external maps service remains unverified. [Listing detail](../src/market/ListingDetail.tsx), [market tests](../test/market.test.mjs) |
| 4.5 | Mizzed Connections / One continuous board, all worlds | Design ready | Check cross-world order, source links, and expiry. [src/mizzed/Mizzed.tsx](../src/mizzed/Mizzed.tsx) |
| 4.6 | Mizzed Connections / Boardz needs no map | In sandbox | Open Mizzed as its own overlay. [src/mizzed/Mizzed.tsx](../src/mizzed/Mizzed.tsx), [src/shell/Hubs.tsx](../src/shell/Hubs.tsx) |
| 4.7 | Needz — full screen / Guided sort to the right solution | Design ready | Exercise guided sorting and contact actions. [src/needz](../src/needz), [public/data/needz.json](../public/data/needz.json) |
| 4.8 | Needz — full screen / The real directory — ~208 orgs | Port from live | The imported public dataset has 95 top-level organizations, plus subprograms and pantry locations. Earlier estimates are historical. [public/data/needz.json](../public/data/needz.json), [src/needz](../src/needz) |

### 5. The Drawer System

| Path | Muse leaf | Original tag | Current evidence and acceptance check |
| --- | --- | --- | --- |
| 5.1 | Three sheet views: WORLD \| NOTIFICATIONS \| YOU | In sandbox | Operated: the slider selected the world, the tray selected Notifications and the avatar selected You. [src/shell/Dock.tsx](../src/shell/Dock.tsx) |
| 5.2 | Inbox disc — top-left, inside the sheet | In sandbox | Superseded by the unified lip. Bell and tray are on the right. The tray selected Notifications in the phone test. [CONTRACT.md](../CONTRACT.md), [src/shell/Dock.tsx](../src/shell/Dock.tsx) |
| 5.3 | You — the avatar on the drawer / Profile header | In sandbox | Read the profile associated with the active viewer. [src/shell/Drawer.tsx](../src/shell/Drawer.tsx) |
| 5.4 | You — the avatar on the drawer / Edit Profile — full screen | In sandbox | Account-scoped editing, upload, recrop, reset, cancel and restore of saved originals were exercised at phone size. [src/you/PhotoCrop.tsx](../src/you/PhotoCrop.tsx), [src/you/EditProfile.tsx](../src/you/EditProfile.tsx) |
| 5.5 | You — the avatar on the drawer / My Schedule | In sandbox | Open a saved record and check personal ownership. [src/you/SchedulePage.tsx](../src/you/SchedulePage.tsx) |
| 5.6 | You — the avatar on the drawer / My Hearts | In sandbox | Open a saved record and confirm removal. [src/you/HeartsPage.tsx](../src/you/HeartsPage.tsx) |
| 5.7 | You — the avatar on the drawer / My Posts | In sandbox | Open a post owned by the viewer. [src/you/PostsPage.tsx](../src/you/PostsPage.tsx) |
| 5.8 | You — the avatar on the drawer / My Passes → Hub | In sandbox | The row opens the Hub wallet. [src/shell/Drawer.tsx](../src/shell/Drawer.tsx), [src/shell/Hubs.tsx](../src/shell/Hubs.tsx) |
| 5.9 | You — the avatar on the drawer / Settings | In sandbox | Phone-tested device opt-in, persistent subscription state, mute, disable and cross-account isolation. Actual receipt on a physical subscribed device remains unverified. [src/you/SettingsPage.tsx](../src/you/SettingsPage.tsx) |
| 5.10 | You — the avatar on the drawer / About | In sandbox | The You menu opens the production About content. [src/shell/AboutOverlay.tsx](../src/shell/AboutOverlay.tsx) |
| 5.11 | Flag rings, 22 avatars & the picker | In sandbox | Ported preset faces and flag rings follow the stored profile. [src/components/UserAvatar.tsx](../src/components/UserAvatar.tsx), [src/you/EditProfile.tsx](../src/you/EditProfile.tsx) |

### 6. The Port List, Live, Not Yet Carried Over

| Path | Muse leaf | Original tag | Current evidence and acceptance check |
| --- | --- | --- | --- |
| 6.1 | The real Mapz layers | Port from live | Public world data and interactive layers are connected. Complete map parity requires source-by-source checks on a graphics-capable device. [src/components/WorldMap.tsx](../src/components/WorldMap.tsx), [src/mapz](../src/mapz) |
| 6.2 | Hologram cards | Port from live | Layout, card, aspect and placement modules are ported. Confirm card/pin continuity on the live map. [src/mapz/port/ClaudeHologram.tsx](../src/mapz/port/ClaudeHologram.tsx), [src/mapz/port/hologram-layout.ts](../src/mapz/port/hologram-layout.ts) |
| 6.3 | Section logos — 13 kits | Port from live | A4. Use supplied artwork, including the current readable titles. [public/brand/sections](../public/brand/sections) |
| 6.4 | Needz directory — ~208 orgs | Port from live | The director, Placez entry and search use the same imported resource catalogue. [public/data/needz.json](../public/data/needz.json), [src/needz](../src/needz) |
| 6.5 | Outzide artwork — 385 places | Port from live | A3. Individual assets must match destination IDs. [docs/port-list.md](../docs/port-list.md) |
| 6.6 | Flag rings & avatar picker | In sandbox | Existing production port; see the earlier verified change in the design record. [src/components/UserAvatar.tsx](../src/components/UserAvatar.tsx) |
| 6.7 | Home rails — Tonight & Worlds | Port from live | A5. Both rails need working destinations. [src/shell/Home.tsx](../src/shell/Home.tsx), [docs/port-list.md](../docs/port-list.md) |
| 6.8 | Place detail pages | Port from live | The drawer uses public place records and matching venue events. An authorized owner exercised private ownership review, edit approval and contact. [server/placeClaims.js](../server/placeClaims.js), [test/place-claims.test.mjs](../test/place-claims.test.mjs) |
| 6.9 | 17 half-portable items | Port from live | B1 through B17 identify the source/backend dependencies. [docs/port-list.md](../docs/port-list.md) |

### 7. Ticketing & Passes

| Path | Muse leaf | Original tag | Current evidence and acceptance check |
| --- | --- | --- | --- |
| 7.1 | Ticket in the card | Design ready | Check admission and the matching issue path. [src/worlds/Placez.tsx](../src/worlds/Placez.tsx), [server/passes.js](../server/passes.js) |
| 7.2 | Pass in the Hub wallet | Design ready | A guest accepted an invitation, opened their wallet QR/code and downloaded the PDF in the phone test. Issuer credentials govern platform wallet delivery. [server/passes.js](../server/passes.js), [test/passes.test.mjs](../test/passes.test.mjs) |
| 7.3 | One state list | Design ready | Issuance, guest acceptance, wallet, door and bar read the same stored pass. Retries and event withdrawal are covered by the API regression. [server/passes.js](../server/passes.js), [test/passes.test.mjs](../test/passes.test.mjs) |
| 7.4 | Door scan | Design ready | The door admitted the guest once. Concurrent repeated admissions returned the original recorded result. [server/passes.js](../server/passes.js), [test/passes.test.mjs](../test/passes.test.mjs) |
| 7.5 | Bar redemption | Design ready | Bar redemption consumed the last eligible drink. The server enforces party scope, allowance and idempotency keys. [server/passes.js](../server/passes.js), [test/passes.test.mjs](../test/passes.test.mjs) |
| 7.6 | Two choices parked | Open question | Tucker approved issuer-only comp renaming until the first scan. Tests cover issuer scope, inspection, admission, drink redemption, simultaneous requests and migration of older passes. Night-note permissions remain open. [docs/astra-brief.md](../docs/astra-brief.md), [docs/design-record.md](../docs/design-record.md) |

### 8. Venue Ops, Owners, Staff, Promoters

| Path | Muse leaf | Original tag | Current evidence and acceptance check |
| --- | --- | --- | --- |
| 8.1 | Owners assign tasks to employees | Design ready | At 402 × 874 the host assigned an employee, and the employee completed their own task. Three event scopes and withdrawn-event denial have regression coverage. [server/partyOperations.js](../server/partyOperations.js), [test/party-operations.test.mjs](../test/party-operations.test.mjs) |
| 8.2 | Party templates — saved parties | Design ready | Host saved a reusable edition. Copying carries permitted settings and procedures. The server tests cover ownership, withdrawn events, retries and limits. [server/partyOperations.js](../server/partyOperations.js), [test/party-operations.test.mjs](../test/party-operations.test.mjs) |
| 8.3 | SOPs viewable by permission | Design ready | Host created a staff-only procedure and a rostered staff account read it. Tests distinguish owner, full access, promoter, staff and guest. [server/partyOperations.js](../server/partyOperations.js), [test/party-operations.test.mjs](../test/party-operations.test.mjs) |
| 8.4 | Promoter sees only their party | Design ready | The server checks the requesting member against the event roster on each read or mutation. Three event scopes and withdrawn-event denial were verified. [server/partyOperations.js](../server/partyOperations.js), [test/party-operations.test.mjs](../test/party-operations.test.mjs) |
| 8.5 | Notes, where each role can reach them | Design ready | Event and talent messages use the stored role and event list. Night-note append roles remain a reserved product choice. [server/passes.js](../server/passes.js), [test/passes.test.mjs](../test/passes.test.mjs) |

### 9. Permissions, The §03 Matrix

| Path | Muse leaf | Original tag | Current evidence and acceptance check |
| --- | --- | --- | --- |
| 9.1 | Owner | Design ready | Check scoped authority across all nine powers. [server/auth.js](../server/auth.js), [server/passes.js](../server/passes.js) |
| 9.2 | Full access | Design ready | Check all nine powers separately from owner authority. [server/auth.js](../server/auth.js), [server/passes.js](../server/passes.js) |
| 9.3 | Promoter | Design ready | Only assigned parties count or appear. [server/auth.js](../server/auth.js), [server/passes.js](../server/passes.js) |
| 9.4 | Staff | Design ready | Scope event operations to the staff assignment. [server/auth.js](../server/auth.js), [server/passes.js](../server/passes.js) |
| 9.5 | Talent | Design ready | Check own bookings and absent unauthorized actions. [server/auth.js](../server/auth.js), [server/passes.js](../server/passes.js) |
| 9.6 | Guest | Design ready | Guest gets only the public surface and permitted personal records. [server/auth.js](../server/auth.js), [server/passes.js](../server/passes.js) |
| 9.7 | Nine powers | Design ready | Check role, power and object scope at API, view, and counter. [server/passes.js](../server/passes.js), [docs/design-record.md](../docs/design-record.md) |
| 9.8 | “See it as” preview | Port from live | The event owner can preview a role’s event sections and permitted procedures. The guest view contains no list, pass codes or assigned staff data. [docs/port-list.md](../docs/port-list.md) |
| 9.9 | Write §03 into the 2.0 docs | Open question | The six roles, nine powers and four conditional rules are recorded from the pinned Foundation source. [Matrix](permissions.md). [docs/design-record.md](../docs/design-record.md) |

### 10. Accounts & The Real Back-End

| Path | Muse leaf | Original tag | Current evidence and acceptance check |
| --- | --- | --- | --- |
| 10.1 | Sign-in / accounts | Astra build | Registration, password sessions and the QR lifecycle have sandbox API handlers. The baked preview has no server account. [server/auth.js](../server/auth.js), [src/you/AccountDialog.tsx](../src/you/AccountDialog.tsx) |
| 10.2 | Sign-up counting — 1,000 in 90 days | Astra build | Count successful unique accounts within the rolling window; no device-local records. [server/auth.js](../server/auth.js), [server/index.js](../server/index.js) |
| 10.3 | Real messaging — the inbox delivers | Astra build | Member-owned threads, messages and unread notices are backed by the sandbox API. [server/inbox.js](../server/inbox.js), [src/inbox/Inbox.tsx](../src/inbox/Inbox.tsx) |
| 10.4 | Hearts, RSVPs, posts, passes — made real | Astra build | Account ownership and independent concurrent actions across object types. [server/auth.js](../server/auth.js), [server/index.js](../server/index.js), [server/passes.js](../server/passes.js) |
| 10.5 | Communities & board economies | Astra build | Server-backed club rooms and moderation are joined by member-owned artist galleries, gift claims, sales offers, gig contact threads and participant-only handoffs. [server/community.js](../server/community.js), [server/market.js](../server/market.js), [test/market.test.mjs](../test/market.test.mjs) |

### 11. The Maps, Their Own Repo

| Path | Muse leaf | Original tag | Current evidence and acceptance check |
| --- | --- | --- | --- |
| 11.1 | Mapz — the living map | Port from live | A GPU browser rendered 21 Placez pins and 34 Outzide groups using relayed basemap assets. The direct-source failure path exposed map recovery. [src/components/WorldMap.tsx](../src/components/WorldMap.tsx), [src/mapz](../src/mapz) |
| 11.2 | Outzide map sources | Port from live | The map port uses source commit 80a3886c6400402f84df7ef2890e29fd9df7f531 from zaylist-maps. Production-art source revision f52cbfe58e012eed98cc0f655ba931afb7d3f3cc is from pdx-pride-guide. [src/mapz](../src/mapz), [server/destinationArt.js](../server/destinationArt.js) |
| 11.3 | Two repos, named in every handoff | In sandbox | Application maxmackpdx-pride/zaylist-2, map source maxmackpdx-pride/zaylist-maps. [docs/astra-brief.md](../docs/astra-brief.md) |

### 12. The Design System & The Gate

| Path | Muse leaf | Original tag | Current evidence and acceptance check |
| --- | --- | --- | --- |
| 12.1 | Buttons — strict | In sandbox | Check the production pill recipe and 44px touch area. [src/tokens.css](../src/tokens.css), [CONTRACT.md](../CONTRACT.md) |
| 12.2 | Glass — strict | In sandbox | Chrome uses own-color edges and 11% transmission on the dock. [src/tokens.css](../src/tokens.css), [src/shell/keyLens.ts](../src/shell/keyLens.ts) |
| 12.3 | Token colors — strict | In sandbox | Use the contract's canonical palette. [src/tokens.css](../src/tokens.css), [docs/design-gate.md](../docs/design-gate.md) |
| 12.4 | Fonts — strict | In sandbox | Barlow Condensed, Barlow, and JetBrains Mono. [src/tokens.css](../src/tokens.css), [src/main.tsx](../src/main.tsx) |
| 12.5 | The design gate — in the repo | In sandbox | Apply the principles before each workstream. [docs/design-gate.md](../docs/design-gate.md) |
| 12.6 | Living design record | In sandbox | Write same-day changes with the state they earned. [docs/design-record.md](../docs/design-record.md) |
| 12.7 | Intuitive UI in 2026 — standing standard | In sandbox | Evaluate action clarity, feedback, recovery, and accessibility. [docs/design-gate.md](../docs/design-gate.md), [docs/design-record.md](../docs/design-record.md) |
| 12.8 | Card family — no invented sizes | In sandbox | Use the documented family and compare each heart to its permitted corner. [CONTRACT.md](../CONTRACT.md), [docs/design-record.md](../docs/design-record.md) |
| 12.9 | The new design guide | Open question | Open with Tucker and Muse; the current guide continues to govern. [docs/design-record.md](../docs/design-record.md) |

### 13. The Repo & Astra’s Handoff

| Path | Muse leaf | Original tag | Current evidence and acceptance check |
| --- | --- | --- | --- |
| 13.1 | Full source + the contract | In sandbox | Checked against the current main source and surface contract. [CONTRACT.md](../CONTRACT.md) |
| 13.2 | The brief, corrected to this repo | In sandbox | Applies to the application repo and separately named maps repo. [docs/astra-brief.md](../docs/astra-brief.md) |
| 13.3 | Vision doc & gap audit | In sandbox | Original gap inventory, independent from present verification. [docs/vision.md](../docs/vision.md), [docs/gap-audit.md](../docs/gap-audit.md) |
| 13.4 | The data as text — baked JSON | In sandbox | Static sandbox preview uses the explicitly baked catalogue. [preview-data](../preview-data), [scripts/build-preview.mjs](../scripts/build-preview.mjs) |
| 13.5 | Screenshots — 14 captures | In sandbox | Historical evidence only. Compare new builds through actual operation. [screenshots/README.md](../screenshots/README.md) |
| 13.6 | Live preview — one click left | Open question | Branch contents and Pages publication are separate. Confirm the deployed URL and matching revision. [README.md](../README.md), [docs/design-record.md](../docs/design-record.md) |

## Production ports

The A numbers are the original portable-now items in [the port list](port-list.md). Each row records which part has an identifiable destination and what still needs resolution.

| Port | Source item | Application disposition |
| --- | --- | --- |
| A1 | Mapz, the layer system, hologram cards, venue marks | Ported map layers, holograms, venue marks, board pins and clustering. A GPU browser rendered 21 Placez pins and 34 Outzide groups with relayed basemap assets. Direct-source recovery was exercised separately. |
| A2 | Needz, the curated resources directory + crisis layer (data) | One public production dataset supplies Needz, Placez and search with 95 top-level organizations, 74 nested programs, 42 location records, 11 categories and eight food pantry locations. |
| A3 | Outzide, full photo/overlay/blend/motif art for all 385 destinations | All 385 records have source art references including 143 published photos/overlays and 20 ranked glows. Fifteen supplied blend recipes run on their matching records. Silver Falls now has a local summer day print and a moonlight grade. The rest of the new screenprint batch needs owner approval. |
| A4 | Section logo family (SVG marks) | Thirteen supplied vector section marks are available under public/brand/sections. The dock retains the approved icon pack. |
| A5 | Tonight rail + Worlds rail (Home furniture) | Home keeps the ruled globe, welcome, counter and unified dock. Adding Tonight and Worlds rails requires Tucker’s placement decision. |
| A6 | Place detail presentation (the read side of PlaceModal) | Placez opens a public place detail with its available contact fields and matching venue events. Write actions belong to B7. |
| A7 | Directory dataset beyond the snapshot (businesses, logos, community marks) | Reconciled the anonymous production export to 161 active OPEN directory records. Of 155 retained records, 90 now carry a separate upstream ID to preserve sandbox links. Six entries were added and one absent entry removed. Of the 161, 153 have sourced marks, including all 22 social groups. Eight display their names as text. The 154 local SVG files include seven newly ported originals. Six venues have verified source heroes. |
| A8 | Directory subcategories | The production subcategory taxonomy is connected through the directory filter. |
| A9 | Admission taxonomy + admission filter | Normalized admission types and labels feed the event action and Flyer Wall filter. |
| A10 | Event type tags | The nine canonical event types are used by the Flyer Wall filter. |
| A11 | Countdown system | The production formatter feeds the Placez headliner and Flyer Wall using one clock per list. The map hologram keeps its original native countdown. The phone test observed both Starts in and On now. |
| A12 | Day motif art (weekday covers + posterless fallback) | All seven local weekday covers match their production Git blobs. The large-card weekday designs match the published Foundation v3 recipe. The November 30 event opened its Monday artwork under the Pages base path. |
| A13 | Outzide kind motifs (art for photo-less destinations) | Production supplies 379 per-place motifs and six shared route motifs across all 385 records. Local records expose the source motif for photo-less destinations. [server/destinationArt.js](../server/destinationArt.js) |
| A14 | Adult content gate (ZayDark) | The ZayDark content acknowledgement gates entry to the adult surfaces. |
| A15 | Profile cover + photo crop editors (You) | Phone-verified avatar and cover crops support drag, zoom, keyboard positioning, reset, cancel, removal and persisted originals for later edits. The 16 illustrated presets match production. [PhotoCrop](../src/you/PhotoCrop.tsx) |
| A16 | Add to Calendar | Event details and My Schedule share an event calendar export, with Pacific-time handling. |
| A17 | Perspective Tunnel (Home) | Parked for a product choice. The production perspective tunnel would change the approved Home composition. |
| A18 | PWA package (manifest, served icons, install card) | Manifest, service worker and local icons are present. Device installation requires a served, compatible browser. |
| A19 | Static content pages (Legal, Access & Safety, Sponsors, Contact) | Settings and About link the four official production destinations. About submissions route to the official service; no sandbox form writes to production. |

## Remaining scope from the gap audit

The [original audit](gap-audit.md) numbers are preserved below. These groupings establish an owner and a verification target for every original item. Product choices reserved in the [Astra brief](astra-brief.md) continue to apply.

| Original items | Path and disposition |
| --- | --- |
| 1.1, 1.4, 2.12 | Accounts, QR sessions, messages, private notifications and read counts are tracked in branches 5 and 10. Test across two independent sessions. |
| 1.2, 1.22, 2.13 | Map layers, field-map features, destination conditions and social actions are tracked in branches 2 and 11. A list fallback does not establish successful GPU rendering. |
| 1.3, 2.3, 3.8 | The Scenez UI stays clubs/groups-only. Membership, gated chats, scoped moderation and sourced Featured records have distinct checks. |
| 1.5, 2.9 | At phone size, opt-in, persisted device state, mute, disable and account separation were exercised. A simulated device subscription also exercised rotated keys and revoked permission. Receipt through a physical phone’s push provider remains unverified. Paid notification tiers are parked. [test/push.test.mjs](../test/push.test.mjs) |
| 1.6, 2.6, 3.9 | Both Needz entries use the curated directory. Verify the director, Placez pop-up and resource search against the same organizations. |
| 1.7, 2.7 | Two accounts exercised owner review of a housing manager, applicant publication and pausing of a unit, a co-lead roster and a household pet. The 402 px workflow used the listing’s own workspace. [tests/housing-management.test.js](../tests/housing-management.test.js), [src/worlds/HousingManagement.tsx](../src/worlds/HousingManagement.tsx) |
| 1.8, 1.9, 1.10, 1.11, 2.14, 3.4 | Glitz galleries, gift claims, sales offers, private handoffs and listings use the marketplace tests. Gig contact, board ownership and moderation have separate account-scoped handlers. [test/market.test.mjs](../test/market.test.mjs), [tests/listings.test.js](../tests/listings.test.js), [test/community.test.mjs](../test/community.test.mjs) |
| 1.12, 1.19, 2.11, 3.11 | Host and owner dashboards need object-scoped powers, filtered totals and real moderation effects. Check event operations separately from venue claims, ads and production admin parity. |
| 1.13, 2.8 | Calendar exports share Pacific-time handling. RSVP ownership, attendance visibility, scoped chat, calendar/week layout, and Stories export remain distinct checks. |
| 1.14, 1.15, 2.5 | Public place details and subcategories have 2.0 entry points. Tests cover private venue evidence, owner review and approval, approved edits and contact. Add-a-place, surveys and neighborhoods have their own source dispositions. [test/place-claims.test.mjs](../test/place-claims.test.mjs) |
| 1.16, 1.17, 1.18, 3.6 | Verified opt-in public profiles, follow/unfollow, blocking, privacy projections and opener focus restoration. The feed and post-as boundaries remain separate from the member profile. [server/members.js](../server/members.js), [test/members.test.mjs](../test/members.test.mjs) |
| 1.20, 2.1, 3.7 | Ridez at-event eligibility, two check-ins, RSVP-scoped seat matching, private pickup and direction-aware external routing were exercised with independent accounts. Destination/buddy chats, outings, saved plans and destination-specific carpool are tracked in the community suite. [tests/ride-events.test.js](../tests/ride-events.test.js), [test/community.test.mjs](../test/community.test.mjs) |
| 1.21, 3.12 | Home uses the current logo/dock composition. A5, A17, and the real rolling signup counter track the rails, tunnel and statistics separately. |
| 1.23 | Search should resolve the same IDs as the drawer and active world. Check each sourced dataset with its own read permissions. |
| 2.2, 3.10 | Mizzed is the sole flip surface. Validate chronological results, original spotted-at record and two-party consent for identity reveal. |
| 2.4 | Flyer Wall admission, type filters and time bands use real records. Ads, OCR/ingestion and the production archive each require separate acceptance. |
| 2.10 | The production About content is ported; verify the documented analytics/contact behavior around the sandbox boundary. |
| 3.1 | Unified shell operated at phone size, including its two compact states, opening/closing and fixed navigation geometry. |
| 3.2, 3.3 | ZayDark and Afterz need separate, multi-account server checks for expiry, visibility, chat, host consent and admitted-only meeting points. |
| 3.5 | Sandbox pass service covers issuance, QR and redemption. Door and bar receipts, event scope, one-time usage, and issuer-owned credentials require separate verification. |
