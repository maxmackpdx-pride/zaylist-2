# Build contract — read before writing code

App: new Zaylist, read-only sandbox. React 19 + Vite + TS (loose). Server API already
written (server/index.js) and wrapped by src/api.ts. Foundation already written:
src/tokens.css (tokens + .glass/.btn-word/.chip/.heart-btn/.stub-note/.eyebrow/.display/.mono/.seam),
src/store.tsx (StoreProvider, useStore, Nav/WorldKey/HubName/Detent types),
src/components/MapView.tsx (MapLibre, OpenFreeMap tiles, darkened canvas, labels prop),
src/components/art.css (.art-screenprint treatment, .art-contour fallback).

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
  pages, see the nav contract below); detent = rest | full | peek;
  drawerTab = world | notifications | you.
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
- Dock unit (bottom, one unit): slider row on top (6 stops, no labels, drag +
  tap; thumb + track edge in active world token), icon row: Scenez(red) Mizzed(magenta)
  HUB(cyan, center) Needz(acid green) Glitz(acid yellow). Whole unit's --glass-edge and
  accent follow the active world token (home = white; hub open = that hub's token).
  Visual recipe = production's LIVE mobile dock, measured on zaylist.com at 402x874
  (Nov 29, 2026): container 28px radius, fill rgba(5,5,6,.88) under production's teal
  glass tint gradient, 1px accent edge, shadow set = 2px rgba(5,5,6,.82) outer ring +
  inset 0 1px 0 rgba(255,255,255,.51) + accent glow 10px@5% / inset 8px@4.5%. The five
  destination pills are production's soft dock tabs (165deg gradient
  rgba(15,22,29,.29)→rgba(0,2,6,.43), transparent border, measured shadow stack,
  glyphs in --prod-chrome #AEB7C4); the open hub's pill and the slider thumb take
  production's selected-indicator recipe (sky radial + accent-tinted gradient,
  color-mix(78%) accent edge, inset highlights, glyph in the accent). GLYPHS STAY
  THE BUILD'S ICON PACK (Tucker's ruling) — production's container/button recipe
  only; production's website nav icons are NOT used.
  SANDBOX marker: small mono chip "SANDBOX" on the right side of the phone frame,
  always — seated just below the top chrome row (top: 64px) since Home's top bar
  owns the top-right corner.
- Drawer: all-black sheet, lip on top edge (6px raised rim, top highlight, faint accent
  edge light), handle tap cycles full → rest → peek. Heights: rest = min(56%, 540px),
  full = calc(100% - 118px), peek = 148px. Inbox disc (34px visual in a 44px target,
  dark disc, white tray glyph, cyan count badge with the REAL notifications count) seated
  FULLY INSIDE the sheet top-left, below the top border. The glow avatar (YouButton:
  40px spectrum-ringed disc in a 44px target, his photo with glyph fallback, badge-free)
  is seated FULLY INSIDE the sheet top-RIGHT, mirroring the inbox disc — the avatar
  sits ON TOP OF THE DRAWER (Tucker, Nov 29, 2026; it lived in Home's top bar earlier
  that day and moved). It rides the sheet in every state (Home peek strip included).
  Tab bar is first in scroll flow, sticky under the handle:
  [WORLD NAME] | [NOTIFICATIONS] | [YOU]. Opening inbox = switch to Notifications tab
  in place. Tapping the avatar raises the sheet to rest detent on the YOU view: the
  shared YouMenu list — a profile header row (avatar + name + handle from
  GET /api/sandbox/me; the name reads "Tucker" until it lands, no invented handle)
  over rows ≥52px with icon-pack glyphs, word labels and chevrons: Edit Profile /
  My Schedule / My Hearts / My Posts / My Passes / Settings / About. My Passes opens
  the Hub overlay, About opens the About overlay; the other five open the full-screen
  You pages via the nav contract below. Notifications stays its own tab, never a row.
  World switch and go-home reset to world tab (and rest/peek detent) as they do for
  Notifications. The same disc + badge is on by default on Home (peek strip) and in
  the Scenez/Glitz hubs — one shared InboxButton/NotificationList, count always =
  the notifications list.
- You pages (nav contract): App owns `youPage: null | "edit-profile" | "settings" |
  "schedule" | "hearts" | "posts"`; Nav carries `openYou(page)` / `closeYou()`.
  When set, App renders `YouOverlay` from src/you/YouOverlay with props
  {page, onClose, onNavigate} — a full-screen surface (own title + close, no
  worldmark; it counts as an open overlay for chrome). onNavigate(page) switches
  between You pages. Closing a You page returns to whatever was underneath
  (world, Home, or hub).
- Notifications tab content: rows ≥56px (Mizzed reply, ride offer, house chat, gig reply —
  sandbox/sample rows labeled as such), deep-links: Mizzed→hub mizzed, ride→ridez world,
  house→houz world, gig→placez world. Badge clears on open.
- Home top bar (Tucker, Nov 29, 2026: "On top Glow avatar over on right. Home and
  about top left."): one row at the very top of the frame, Home only. Left: HOME /
  ABOUT glass pills (Barlow Condensed uppercase, 44px) — HOME active (tap = goHome);
  ABOUT opens the About overlay and carries the active state while it is open.
  Pill recipe = production's live znav-control glass (measured Nov 29, 2026):
  resting = 165deg gradient rgba(15,22,29,.29)→rgba(0,2,6,.43), 1px
  rgba(172,207,231,.16) edge, measured inset shadow stack, text --prod-chrome;
  active = ACID-YELLOW text, color-mix(78%) acid edge, indicator fill (sky radial +
  --panel-cyan-tinted gradient), inset highlight stack; radius 22px. Right: the
  search button (in the bar on Home; App renders it top-left on world screens)
  in production's utility-pill recipe (same resting glass, glyph in --panel-cyan).
  The glow avatar opened this bar's right cluster and moved onto the drawer
  sheet later the same day (see the Drawer bullet) — the bar's right side is
  the search button alone now.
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
  Home HAS the drawer sheet, on by default at its peek strip: inbox disc seated fully
  inside the strip's top-left, HOME label, TAP TO ENTER, and the glow avatar seated
  fully inside the strip's top-right; strip tap enters the first world, disc tap
  raises the sheet to its Notifications tab, avatar tap raises it to its YOU view
  (HOME | NOTIFICATIONS | YOU), returning restores the strip. (Tucker, Nov 29, 2026:
  inbox on by default on Home — this supersedes the earlier "Home has NO drawer"
  line; the approved design wins.)
- Full-screen overlays share a header: own title + 44px close ✕ ONLY (no day list, no
  worldmark). Exception (Tucker, Nov 29, 2026, same ruling): the Scenez and Glitz hub
  headers also carry the inbox disc in the top-left, opening the Notifications view
  inside the hub; the badge clears on open, same as in the drawers. Same exception,
  mirrored: those two headers carry the glow avatar in the top-right, opening the
  You view inside the hub (the shared YouMenu under the hub's own tab bar:
  HUB NAME | NOTIFICATIONS | YOU).

## File ownership
- W1 shell: src/App.tsx, src/shell/Worldmark.tsx, src/shell/Dock.tsx, src/shell/Drawer.tsx,
  src/shell/Home.tsx, src/shell/Search.tsx, src/shell/Hubs.tsx, src/shell/shell.css,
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
