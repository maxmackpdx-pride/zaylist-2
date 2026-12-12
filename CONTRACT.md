# Build contract — read before writing code

App: new Zaylist, read-only sandbox. React 19 + Vite + TS (loose). Server API already
written (server/index.js) and wrapped by src/api.ts. Foundation already written:
src/tokens.css (tokens + .glass/.btn-word/.chip/.heart-btn/.stub-note/.eyebrow/.display/.mono/.seam),
src/store.tsx (StoreProvider, useStore, Nav/WorldKey/HubName/Detent types),
src/components/MapView.tsx (MapLibre, OpenFreeMap tiles, darkened canvas, labels prop),
src/components/art.css (.art-screenprint treatment, .art-contour fallback).

## This repo is not production (Tucker, 2026-12-12)

- Live site is **https://www.zaylist.com** = `maxmackpdx-pride/pdx-pride-guide` on
  Railway `pdx-pride-guide`. This sandbox (`zaylist-2` / Demo B) is never that.
- Transfer: **copy** approved Demo B into Pride Guide. Do not "connect" production
  to this repo. Do not say Demo B is live.
- Maps in this sandbox are **fake/stub**. Production map engine on zaylist.com
  (`map-foundation` + Mapz) must be wired into the copied Demo B shell.
- Identity check: `npm run identity` or `node scripts/print-not-production.mjs`.
  See `AGENTS.md`.

## Approved reference sources (outbound, for reference)
Approved outbound traffic for reference — these two, nothing implied beyond them:
- https://zaylist.com — production, the reference of record for porting: live
  artwork, the worldmark vector, computed styles, production behavior, and the
  **real map engine**. Copies are made by moving bytes or by measuring from it,
  never by eye. Demo B does not replace that engine with sandbox stubs.
- https://zaylist-foundation-library.maxmackpdx.workers.dev/ — the Foundation
  Library, the design guide of record: tokens, card law, standards.
(Added Nov 30, 2026, on Tucker's order. Production-identity / copy-not-connect /
map-engine rules added Dec 12, 2026.)

## Hard rules (design guide as filter)
- UI CSS uses ONLY token vars from tokens.css. No raw hex in UI CSS except the token
  definitions themselves. Artwork exempt (screenprint recipe governs art).
- Tokens: blue #0066FF cyan #00FFFF magenta #FF1FA0 acid-yellow #D4FF00 violet #7B00FF
  orange #FF7B00 red #FF0000 acid-green #2BFF00 afterz #FFDD00; black #000 / #050506.
- NEW GLASS ONLY for chrome (dock, slider, buttons, scrim): .glass with --glass-edge set
  to the piece's own token color. NOT glass: paper posts, expanded cards' paper objects.
- Fonts: var(--font-display) Barlow Condensed for display, --font-body Barlow, --font-mono JetBrains.
- Targets ≥44px, gaps ≥8px. No text overlap at 402px width. Check long names.
- Hearts: filled heart = token RED when on (.heart-btn.on). Heart path SVG:
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" (viewBox 0 0 24 24).
- Spectrum seam: .seam (one continuous 2px blue→violet) — identical everywhere.
- Honesty: no invented numbers presented as real. Snapshot data is real; sandbox data is
  the app's own store; features with no production endpoint get .stub-note labels.
- prefers-reduced-motion is handled globally; keep transitions on var(--ease), 250–450ms.

## Shell architecture (owned by App.tsx)
- .phone frame. State: screen = home | world(WorldKey); overlay = hub(HubName) |
  flyerwall | search | about | null; youPage = null | YouPage (the full-screen You
  pages, see the nav contract below); detent = peek | apps | rest | full
  (the unified dock ladder, below); drawerTab = world | notifications | you.
- Behind the drawer: a MapView for the active world (ZayDark: labels=false).
- Worldmark: one element; on home it sits big over the globe; on worlds it is pinned
  top-center (rises/sticks). Tap → goHome. Hidden while a full-screen overlay is open.
  The mark itself is production's rainbow worldmark artwork —
  public/brand/family/zaylist-primary.svg, ported verbatim from production (the file
  HomeStage serves) — NOT styled text letters (supersedes the earlier per-letter text
  approximation). On home it sits in the globe's upper-center, its center ~63px above
  the sphere's center (production's offset, Tucker, Nov 29, 2026); since the counter
  bar took ~70px of globe stage, the sphere's center rides at ~38% of frame height
  and the mark's at ~31% — same offset, higher pair. The pinned top-center position
  is unchanged.
- Unified dock (bottom, ONE shell — the Map Dock package, integrated Nov 29,
  2026; src/shell/Dock.tsx + src/shell/keyLens.ts; Drawer.tsx now holds only the
  shared sheet pieces: InboxButton, YouButton, YouMenu, NotificationList).
  One glass shell carries, top to bottom: the lip (top shortcuts + handle),
  the reveal (the old drawer's content: tab bar [WORLD NAME] | [NOTIFICATIONS]
  | [YOU] + world content / NotificationList / YouMenu), the world rail, and
  the app shelf. Four positions on one ladder (402×874 frame): peek = 90px
  (apps tucked: lip + rail only), apps = 142px (+ the five app buttons; the
  START STATE everywhere, Home included), rest = 460px (drawer open), full =
  calc(100dvh - 102px) (the card-open detent, layered on the open position).
  The centered double-line handle moves ONE position per pull: drag settles
  ±1 rung (threshold = min(64px, half the rung distance); a ≥25px flick at
  >0.35px/ms counts), a tap steps down one rung from open and up one rung
  from tucked/apps, a tap on the tucked handle restores apps, and keyboard
  ArrowUp/ArrowDown on the handle step ±1. Lip shortcuts are 44px targets,
  icon-only with accessible labels: Home + Search left; Notifications bell,
  Inbox tray, glow avatar right. BOTH the bell and the tray open the sheet's
  Notifications view in place (standing build behavior); the cyan count badge
  rides the BELL (the brief's placement) with the derivation unchanged —
  count = the notifications list, cleared on open. The avatar opens the YOU
  view (raises tucked/apps to rest). Rail: the six-stop slider, unchanged
  mechanics (drag + tap + arrows, accent color-mix blending, no labels); on
  selection the world name announces briefly above the rail (650ms, held
  while swiping) in the world token. App shelf: Scenez / Mizzed / Hub /
  Needz / Glitz wired to the existing hubs/overlays, GLYPHS STAY THE BUILD'S
  ICON PACK (Tucker's ruling); the brief's press feedback is ported (aura +
  press bloom per app, Hub press-light RGB sweep, Glitz staggered glints,
  2% inward world-color glow at rest). Seam: the package's 1px rainbow seam
  (src/shell/assets/dock-seam-mask.svg, verbatim) wraps both upper corners;
  the live world color fills its inner half and blends horizontally.
  Key-lens glass: src/shell/keyLens.ts is a faithful port of the package's
  key-lens.js (shaders verbatim; WebGL first, the same ray model on a
  Canvas 2D fallback, reduced-transparency disables the ready state).
  Parameters: 11% straight-through transmission, IoR 1.5, 72-unit optical
  thickness. The lens is fed the build's ACTUAL map: App snapshots the
  MapLibre canvas inside the render callback (the documented capture
  window), bakes the canvas's own CSS filter into the snapshot, and hands
  the viewport-sized image to the lens on mount, on world change, and when
  the camera settles (moveend) — so the texture is viewport-registered and
  lags only during a camera drag. On Home (no map) the lens renders the
  smoked material over its dark fallback. When the lens is not ready, the
  shell falls back to the brief's CSS sheen over rgba(5,5,6,.89) + blur.
  The glow avatar's ring is production's flag-ring system, ported Nov 29,
  2026 (docs/you-system.md §3.3): the profile's stored avatarRing renders
  via components/UserAvatar's [data-ring] mechanism — the same renderer
  drives the You menu header, the You pages' identity blocks and Edit
  Profile (ring picker, all 18 production rings; 22 preset faces). Stored
  value or "none"; no fallback glow is invented. Tapping the avatar raises
  the sheet to rest on the YOU view: the shared YouMenu list — a profile
  header row (avatar + name + handle from GET /api/sandbox/me; the name
  reads "Tucker" until it lands, no invented handle) over rows ≥52px with
  icon-pack glyphs, word labels and chevrons: Edit Profile / My Schedule /
  My Hearts / My Posts / My Passes / Settings / About. My Passes opens the
  Hub overlay, About opens the About overlay; the other five open the
  full-screen You pages via the nav contract below. Notifications stays its
  own tab, never a row. World switch resets to the world tab; go-home
  returns to the apps position on the world tab. The same InboxButton /
  NotificationList serves the Scenez/Glitz hub headers — one shared list,
  count always = the notifications list.
  Brief-vs-ruling conflicts, flagged not silently overridden: (1) glyphs —
  the brief's pride-flag Scenez, Oregon Needz and prime-Z Hub glyphs are NOT
  used (icon-pack ruling); the brief's press colors/behavior are. Two of the
  brief's lip glyphs ARE used because the pack has none: the house (Home)
  and the bell (Notifications), drawn at the pack's 1.8 stroke. (2) Bell vs
  inbox — the brief splits them (bell = notifications, inbox = direct
  action out); both open Notifications here per the standing ruling.
  (3) Non-token colors in the brief were mapped to tokens: seam violet
  #BF6BFF → token violet #7B00FF; Scenez press royal blue #4169E1 → token
  blue #0066FF; Needz press #FF3146 → token red #FF0000; Glitz warm bloom
  #FFE1AF → afterz-yellow color-mix. (4) Height easing uses the build token
  var(--ease), not the brief's cubic-bezier(.25,.78,.25,1) (hard rule).
  (5) Heights: the brief's 390×844 positions scaled to 402×874 ≈ 93/145/460;
  implemented 90/142/460 from the shell's own rows (lip 44 + rail 44 + 2px
  borders; +52 shelf), plus the build's fourth rung (full) for card-open.
  (6) Home's top bar (HOME/ABOUT pills + its own search) coexisted with the
  lip at first; Tucker removed it later the same day — see the top-bar
  bullet below: only the logo stays at the top now. (7) The Home peek strip (HOME label / TAP TO ENTER, strip tap
  → first world) is gone: the brief's apps-visible start state and handle
  mechanics replace it; EXPLORE on Home still enters Placez. (8) The old
  production-recipe dock fill (measured Nov 29) is superseded as the shell
  background by the key-lens glass + the fallback above; the recipe still
  governs other chrome.
  SANDBOX marker: small mono chip "SANDBOX" on the right side of the phone frame,
  always — top-right corner (top: 12px); it sat at 64px only while Home's top
  bar owned that corner, and the bar is gone.
- You pages (nav contract): App owns `youPage: null | "edit-profile" | "settings" |
  "schedule" | "hearts" | "posts"`; Nav carries `openYou(page)` / `closeYou()`.
  When set, App renders `YouOverlay` from src/you/YouOverlay with props
  {page, onClose, onNavigate} — a full-screen surface (own title + close, no
  worldmark; it counts as an open overlay for chrome). onNavigate(page) switches
  between You pages. Closing a You page returns to whatever was underneath
  (world, Home, or hub).
- Notifications tab content: rows ≥56px, sandbox/sample rows labeled as such. Every row
  carries a typed target {kind, refId} and deep-links to the real object it concerns
  (pending-id pattern, same as event/business deep links); opening a row marks the
  inbox read, badge clears on open. Where each inbox item lives now:
  Mizzed reply → the Mizzed overlay opened at the seeded Rooster Rock post (id 1);
  Ride offer → Ridez's Incoming Offers strip, the standing Alex offer (Accept/Decline
  in local state, matching Ridez's simulated matching); House chat → the Sunnyside
  Hoüz listing (id 1) opened full-drawer under the card-open law; Gig reply → Placez
  SERVICES AND SHOPS with the "Site Admins Needed: Zaylist" gig (id 5) revealed and
  ringed. No row is a dead end: an unresolved id still lands on its surface.
- NO top bar (Tucker, Nov 29, 2026, later: "we don't need the things we have
  up at the top anymore, other than the logo, because it's all in the top of
  the drawer"). Home's top bar (HOME / ABOUT pills + search button, built that
  morning) is REMOVED — markup, styles and the aboutOpen plumbing gone. Only
  the logo stays at the top: the worldmark. Everything the bar held lives in
  the top of the drawer: the dock's lip carries Home, Search, the bell, the
  inbox and the avatar; About is a row in the You menu. Nothing at the top of
  the frame duplicates a lip or menu control.
- About overlay: production's About page (site-live pages/About.tsx, /about) ported
  whole — src/shell/AboutOverlay.tsx renders it the way production does (shadow
  root + verbatim roadmap stylesheet/fragment in src/shell/about/, production's
  mount runtime with two documented sandbox cuts: no analytics fetch, no auth
  redirect). Full-screen overlay law applies (own title + close, no worldmark).
  Roadmap images are served from zaylist.com (text-only payload rule); the
  fragment's /dashboard quick-nav link routes to the Hub overlay.
- Home: the real PortlandMetroGlobe (ported from production), production's rainbow
  worldmark artwork (zaylist-primary.svg, ported verbatim — see Worldmark above),
  tagline under the spectrum seam: "Not your daddies Craigslist" (production
  HomeStage's identity line, static — Tucker, Nov 29, 2026), welcome pop-up card
  (glass, cyan edge, visible 44px ✕, dismisses) FLOATING centered over the home —
  a pop-up, not a drawer: clear of the strip and dock, with the Explore pills
  peeking from behind its bottom edge and settling at its center when dismissed —
  engaging the Home sheet (raising it, or opening Notifications / You) dismisses
  the pop-up, so it never floats over the sheet's own content —
  EXPLORE button → first world (placez). The welcome pills wear production's
  active text-pill recipe (indicator fill + color-mix(78%) edge + label in the
  pill's own edge color), scoped to .home-actions .btn-word.
  Counter bar (Tucker, Nov 29, 2026) between the tagline and the Home strip,
  production's stat-strip style: hairline-divided columns on black, big Barlow
  Condensed number over a letterspaced uppercase label, both in the column token.
  Numbers are REAL snapshot counts: EVENTZ · NEXT 7 DAYS (cyan) = events starting
  within 7 days of today from api.events; PLACEZ TO BACK (acid green) = the
  businesses api.businesses serves. Production's third column, NEW USERS WITHIN
  90 DAYS (magenta), is OMITTED: it is a live analytics value, it is not baked
  into the ported About fragment, and the sandbox has no user data — never invent
  it. The bar's ~70px is funded by the globe stage (margin 9dvh, height
  min(53dvh,512px), header inset 44px; sphere stays full-bleed, center ~38%).
  Home HAS the unified dock, on by default at its apps position: the lip carries
  the bell (badge = the real notifications count) and the glow avatar; the bell
  opens the sheet's Notifications tab in place, the avatar its YOU view
  (HOME | NOTIFICATIONS | YOU), and returning to the world tab restores the apps
  position. (Tucker, Nov 29, 2026: inbox on by default on Home — this supersedes
  the earlier "Home has NO drawer" line; the approved design wins. The dock's
  start state superseded the same day's peek strip — see the unified dock
  bullet.)
- Full-screen overlays share a header: own title + 44px close ✕ ONLY (no day list, no
  worldmark). Exception (Tucker, Nov 29, 2026, same ruling): the Scenez and Glitz hub
  headers also carry the inbox disc in the top-left, opening the Notifications view
  inside the hub; the badge clears on open, same as in the drawers. Same exception,
  mirrored: those two headers carry the glow avatar in the top-right, opening the
  You view inside the hub (the shared YouMenu under the hub's own tab bar:
  HUB NAME | NOTIFICATIONS | YOU).

## File ownership
- W1 shell: src/App.tsx, src/shell/Worldmark.tsx, src/shell/Dock.tsx, src/shell/Drawer.tsx,
  src/shell/keyLens.ts, src/shell/assets/, src/shell/Home.tsx, src/shell/Search.tsx,
  src/shell/Hubs.tsx, src/shell/shell.css,
  src/shell/AboutOverlay.tsx, src/shell/about/ (ported production About page)
- W2 outzide: src/worlds/Outzide.tsx, src/worlds/outzide.css
- W3 mizzed+worlds: src/mizzed/Mizzed.tsx, src/mizzed/mizzed.css,
  src/worlds/Placez.tsx, src/worlds/FlyerWall.tsx, src/worlds/Afterz.tsx,
  src/worlds/Ridez.tsx, src/worlds/Houz.tsx, src/worlds/ZayDark.tsx, src/worlds/worlds.css

## Component signatures
- Worlds: `export default function X({ nav, active }: { nav: Nav; active: boolean })`
- Outzide also gets `{ pendingDest, clearPendingDest }` props.
- Hubs: `export default function HubOverlay({ hub, nav }: { hub: HubName; nav: Nav })` in Hubs.tsx.
- Mizzed: `export default function Mizzed({ nav }: { nav: Nav })` (rendered as overlay content by App).
- FlyerWall: `export default function FlyerWall({ nav }: { nav: Nav })`.
- Search: `export default function Search({ nav }: { nav: Nav })`.
- App imports: worlds from ./worlds/*.tsx, Mizzed from ./mizzed/Mizzed, hubs/search/flyerwall as above.

## Data notes
- Events: api.events() — real snapshot rows, date_start ISO; format with Intl in
  America/Los_Angeles. poster_image_url may be null → posterless fallback (black card,
  title in display type, day-colored tape/pin).
- Businesses: types service/bar/group/nonprofit/venue/shop/restaurant/healthcare/cafe/realestate/campground.
  Scenez directory = type 'group' (+bars/venues as scenes where sensible). Needz = nonprofit + healthcare + service.
- Destinations: api.destinations() featured (13, photos at /dest/<id>-640.webp and <id>.webp)
  + directory (385, most without photos → .art-contour fallback).
- Counters/ratings/waypoints: from api.destination(id) — sandbox store values only.
  Zero check-ins/buddies display as "—" (dash, never 0, never invented).
