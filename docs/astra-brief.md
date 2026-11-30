# Brief for Astra — the new Zaylist build: build the plumbing (Nov 29, 2026)

You are working for Tucker Max Casey, sole developer and owner of zaylist.com. Every AI is his tool, not his teammate. His words as written are the spec — never strengthen, widen, or soften them. Design authority stays with Tucker, the Foundation Library, and the approved Second Take design; you build plumbing and systems under those authorities and do not redesign on your own initiative.

> Muse is still landing design-side changes in the same repo — re-pull main and re-read docs/design-record.md before each workstream. CONTRACT.md is the surface truth; if it changed, the change wins.

## What the new build is

The new Zaylist — the real app, built from the approved Second Take design — lives in its own repo:

- **Repo:** `zaylist-2` (GitHub, owner `maxmackpdx-pride`)
- **Source:** the `main` branch — work here
- **Live preview:** the `gh-pages` branch, served at https://maxmackpdx-pride.github.io/zaylist-2/ — a static export for looking (data baked in, taps persist in the browser's local storage). It is not the live app and never presents itself as one; the build wears a SANDBOX marker.
- **Binding surface contract:** `CONTRACT.md` in the repo root governs the new build's surfaces. The full design spec is `docs/build-spec.md`. Read both before touching a surface.
- **Living state:** `docs/design-record.md` is the current state of the design — what changed, what is settled, what is still open. Where this brief and the record disagree, the record is newer. `docs/port-list.md` lists everything already live on zaylist.com that ports over instead of being built (19 portable now) — port before you build. `docs/gap-audit.md` is the full live-site census behind it.

## Update — Nov 29, 2026, later the same day

Three things landed after this brief was written; all are in the repo and verified:

- **The unified Map Dock is the shell now.** One glass shell (lip → drawer reveal → six-stop rail → five-app shelf), four positions (tucked / apps visible / open / full), key-lens glass fed by the real map canvas. `CONTRACT.md` carries its full spec and the list of places its source brief conflicted with Tucker's rulings (rulings won). The separate Dock + Drawer shells it replaced are gone.
- **Flag avatar rings are done — do not rebuild them.** Production's complete system was ported into the sandbox: all 18 ring IDs, all 22 preset faces, the picker in Edit Profile, server persistence with validation (`src/shared/avatarRings.ts`, `src/components/UserAvatar.tsx`). One deliberate difference from production: the fallback is the stored value or "none", never production's normalize-to-"progress".
- **The You system back end is real inside the sandbox** (profile/settings endpoints, live counts; passes count honestly null) — `docs/you-system.md` maps it.
- **Maps live in a separate repo:** `maxmackpdx-pride/zaylist-maps`. Map style and sources come from there; the main repo holds data and the API contract.

Architecture: Vite + React + TypeScript client, Express API, SQLite. The app reads a **read-only production snapshot** (425 events, 162 businesses/places, gigs, housing and sellz posts, 385 destinations) and writes only to its **own sandbox store** (hearts, RSVPs, check-ins, buddy marks, star ratings, trail-tip waypoints, Mizzed posts/replies, board posts). Nothing it does can write to production. Maps are MapLibre on OpenFreeMap tiles — no Leaflet, ever. As you finish real endpoints in production, each labeled stub in the sandbox swaps for the real endpoint.

The UI is built and verified. What is missing is the plumbing underneath it: every surface that has no real backend today is an honest, labeled stub. Your job is to make the stubs real, one by one, without changing what the surfaces look like or how they behave.

## Your job — the stub list

For each item: what exists, what is missing, what done looks like. Verify the live state before building; finish what is missing, never rebuild what already shipped.

### 1. Hub QR sign-in session endpoints
- **Exists:** the UI component (`qr-code-scan-login.tsx`, production repo `client/src/components/ui/`) is integrated and mounted in Hub → Settings as "Sign in & devices." The password path is fully live through `POST /api/auth/login`. The host contract is parked in `client/src/components/hub/sections/hubQrLoginHost.ts` — build to that shape exactly.
- **Missing:** the QR session backend. `fetchQrLoginSession()` returns null today, so the component renders its honest no-code state.
- **Done:** (a) `POST /api/auth/qr/session` → 201 `{ sessionId, payload, expiresInSeconds }`, no auth required, rate-limited like login; `payload` is the exact string the QR encodes — a URL the phone opens. (b) `GET /api/auth/qr/session/:sessionId/status` → `{ status: "waiting" | "scanned" | "confirmed" | "expired" }`; on the confirmed transition the server sets the normal session cookie (the same one login sets) so the client just refreshes the user. (c) The phone-side confirm screen behind the payload URL, requiring an existing signed-in session. Sessions expire server-side and are single-use.

### 2. Hub guest passes — real redemption
- **Exists:** the Hub's wallet surface with guest passes and QR codes; scanning / door / bar redemption are simulated and labeled as simulated stubs.
- **Missing:** real pass issuance and redemption endpoints.
- **Done:** passes issue, scan, and redeem against the back end with real state; the simulated labels come off only when the real path is live-verified. This connects to the Zay'list guest-list system (finish plan §2): what remains there is drink-privilege read-back from the back end, and wallet/PDF pass rendering up to the signing certificates. Certificates are Tucker's step — build everything up to them and stop there. Guest spots stay in the Hub, with inbox invitations linking to them as they do now.

### 3. ZayDark — chat stream, presence, ACTION timer, CHECK IN
- **Exists:** the drawer over an anonymous-presence map (dots/heat only, no place labels, no street addresses), city chat UI, ACTION and CHECK IN buttons. Presence and chat are simulated and labeled; no production endpoint exists.
- **Missing:** the live city-chat stream endpoint; the presence feed (join the map for a set time — 30 MIN / 1 HR / 2 HRS / UNTIL 6 AM — as Anonymous or Stand Out, then expire off the map); the ACTION timer that enforces that expiry server-side; CHECK IN as a timed safety check-in with its endpoint.
- **Done:** chat streams live; presence is real, timed, and expires; CHECK IN records and resolves against the back end. Nothing about the surface changes.

### 4. Afterz — board feed, Remind-me endpoint, the full model
- **Exists:** Afterz in live form in the drawer; rooms are sample rooms, labeled. Remind me is local state only. There is no board feed endpoint.
- **Missing:** the page-two board feed endpoint; a real Remind-me endpoint; the rest of the full model (finish plan §4) where the new build needs it: invitation window 9 PM–6 AM, spot counts, host setup flow, the Remind me → I want to come → You're in ladder with waitlist and one "second please," meeting point revealed to accepted guests only.
- **Done:** the board serves from a real endpoint; Remind me persists server-side; the ladder and waitlist run on real state. Verify what the Night System build already shipped before building any of it.

### 5. Ridez — declined state and real matching
- **Exists:** the Going/Departing pair and the request → driver-accepts flow in the UI. Matching is simulated and labeled. A decline is never returned to the requester, so no declined state renders.
- **Missing:** the declined state end to end, and real matching behind the simulated layer. The rest of finish plan §5 belongs here too: seats counted, at-event full-screen mode, Ride Home offers by neighborhood, the safety check-in with escalation, the carpool hologram.
- **Done:** a driver decline reaches the requester and renders as a declined state; matching runs on real requests and offers; plan §5's pieces verified live or built.

### 6. Mizzed + waypoint moderation
- **Exists:** the Mizzed Connections board (paper posts, production glitch pins, paper-flip open) and Outzide trail-tip waypoints — a tip is attached to a waypoint a person left on the map; tapping the waypoint shows the tip. Posts, replies, and waypoints persist in the sandbox store; seed content is flagged `sample`.
- **Missing:** any moderation or reporting path for user posts — Mizzed posts/replies and trail-tip waypoints have none.
- **Done:** report + moderation flow for both, honoring the permissions tree (below): a role that cannot moderate never sees the queue, the counts, or the controls.

### 7. Outzide location chat
- **Exists:** the destination open card with its slim action bar (JOIN LOCATION CHAT · PLAN YOUR DAY · FIND A BUDDY · HOST AN OUTING · DIRECTIONS). Location chat is not wired and is labeled as such.
- **Missing:** the per-destination chat endpoint ("check in to join destination chat").
- **Done:** checking in at a destination joins its real chat; the label comes off when it is live-verified.

### 8. Destination conditions feed
- **Exists:** the honest conditions line on the destination card — WEATHER / WIND / ACCESS reading "Unavailable" with the official-source link, because the snapshot's forecasts are stale.
- **Missing:** a real conditions source wired per destination from its official source.
- **Done:** conditions show real current values where a source exists and keep reading "Unavailable" where none does. Never fill the gap with invented values.

### 9. Sign-up measurement
- **Exists:** nothing — there is no live count of Zaylist sign-ups anywhere.
- **Missing:** the measurement itself: sign-ups counted over any rolling 90-day window. This is the number behind the 1,000-sign-ups goal; it has to be real, not estimated.
- **Done:** a real count, queryable over a rolling 90 days. This also unblocks the new build's Home counter bar, whose third column (NEW USERS WITHIN 90 DAYS) is currently omitted rather than invented — it lights up from this number and no other.

### 10. Buddies, clubs, and automatic chats
- Finish plan §7: community hosting on Outzide, clubs with board members and titles, roster-driven automatic group chats. In the new build, Buddy lives under Outzide's People category and Scenez is clubs and groups — build the back end to that shape.

### Known data gaps — not yours to paper over
- 15 of the snapshot's 162 businesses have no SVG logo in the carried-in directory set. That is a data-carry gap: no logo is to be created, converted, or fabricated for them.
- Destination art: the details data carries 152 destination records, only 19 with art files; the rest render the contour fallback. The screenprint conversion batch is a separate workstream and runs only on Tucker's explicit go.

## Not in scope

- **Monetization — out entirely** (finish plan §6 and everything that depends on it, including the paid push tier and paid event planning). Tucker parked monetization on Nov 29, 2026; do not build toward it.
- The someday pile: native ticket sales, dues collection, season passes, sellable venue software.
- Anything in plan §12 listed as waiting on Tucker alone — do not decide those for him.

## House rules — binding on every item

1. **The design gate comes first.** Everything built from this repo goes through the design principles first, before any designing or building: the gate is written at [`docs/design-gate.md`](design-gate.md), and its filters run in order. It binds now, under the current principles, and it survives the new design guide: when the new guide lands, it becomes the filter and the gate stays.

- His words as written are the spec. Never strengthen, widen, or soften them.
- Start from current master of the repo you are working in; older local copies and branches are stale. **PR #115 is frozen forever: never merge, rebase, or copy its files.**
- Verify before building. Check the live state of each piece first; finish what is missing, never rebuild what already shipped.
- Edit through the existing API; keep it the single source. Never waive this.
- Tokens are law. New CSS uses var(--*) tokens only — the build's token guard fails deploys on raw hex.
- Permissions tree in every interaction: six roles × nine powers; tools a role does not hold are absent, not disabled; counts and badges never include what the acting role cannot see.
- No invented numbers. Unknown counts are a dash, never zero. Stubs are labeled stubs, and a label comes off only when the real thing is live-verified.
- Batch: one push per workstream carrying all its files. Verify the rendered result before the push ships. Sign every commit "Made-by: Astra".
- Report in four states only — demo / built / deployed / live-verified — the same day the state changes. Silence about state counts as not done. Report once when live-verified; no mid-flight play-by-play unless blocked on a decision only Tucker can make. If you are blocked, say so the moment it happens, in plain words, with what would unblock it.

## Design authority

Design is settled and is not part of your job. The approved design is the Second Take; the new build's `CONTRACT.md` is binding for its surfaces — the six-stop slider and five-slot dock as one unit, the card-open law (a card grows from its slot to fill the drawer; the sheet rises to full; close returns it to its exact slot), the inbox seated inside the sheet opening its Notifications tab, full-screen headers carrying title + close only. Where the finish plan and the new build's contract differ on a surface, the contract wins for the new build and you flag the difference to Tucker rather than resolving it yourself.
