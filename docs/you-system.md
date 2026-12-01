# The You system — avatar, drawer list, profile & settings

Design doc for the sandbox build (`~/workspace/new-zaylist-build`). It documents the
system as ruled and briefed; it is not a redesign. Tucker, Nov 29, 2026: the avatar
sits **on top of the drawer**; tap it and a list pops up **in the drawer**; each item
takes you to the next thing; **Edit Profile goes full screen**.

Companion docs: `README.md` (what is real / sandbox / stub), `CONTRACT.md` (shell
architecture, file ownership). This doc adds one drawer view, one shared button, five
full-screen overlays (four new surfaces, one existing), and three endpoints.

---

## 1. IA and surface map

### 1.1 The avatar button

One shared `AvatarButton` (mirroring the shared `InboxButton`), seated **fully
inside the sheet's top-right**, the mirror of the inbox disc at top-left: 40px disc
in a ≥44px target, his photo in the spectrum ring (`--spectrum-ring`) with the soft
glow, glyph fallback if the photo can't load. It carries **no badge** — the cyan
count badge belongs to the inbox alone.

| Seat | State |
|---|---|
| World drawers — sheet top-right | **New seat.** Present at every detent, rises with the sheet. |
| Home strip — sheet top-right | **New seat.** The strip is the sheet at peek; disc fully visible in the 55px strip, same as the inbox disc at its left. |
| Scenez / Glitz hub headers — top-right | **New seat.** The headers already carry the inbox disc top-left (Nov 29 exception); the avatar mirrors it. |
| Home top bar — top-right | **Removed Nov 29 (Tucker's ruling, later the same day):** the avatar's home is on top of the drawer now. The top bar keeps HOME / ABOUT + search only; the sheet's top-right seat is the one avatar. |

Tap behavior everywhere: raise/keep the sheet and swap it to the **You view** (§2).
In the hubs, tap swaps the hub body to the You view, exactly the way the inbox disc
swaps a hub body to its Notifications view today.

### 1.2 The You list (in the drawer)

The list is the drawer's third view, next to World and Notifications. Rows ≥56px,
word labels, one level deep. Order:

| # | Item | Destination | Exists / new |
|---|---|---|---|
| 0 | **Profile header** — avatar, display name, @handle, member-since line | Edit Profile (full screen) | New surface; data from `GET /api/sandbox/me` |
| 1 | **Edit Profile** | Full-screen overlay | **New** — the profile form (§3.1) |
| 2 | **My Schedule** | Full-screen overlay | **New surface, existing data** — the sandbox store's RSVPs resolved against snapshot events (the same rows `api.state()` already returns) |
| 3 | **My Hearts** | Full-screen overlay | **New surface, existing data** — the store's hearts resolved against snapshot events / businesses / destinations |
| 4 | **My Posts** | Full-screen overlay | **New surface, existing data** — the store's Mizzed posts + replies, board posts, and trail-tip waypoints. Seeded sample rows keep their `sample` label here as everywhere |
| 5 | **My Passes** | Hub overlay (guest passes) | **Exists** — passes already live in the Hub as labeled simulated stubs; this row is a door, not a new surface |
| 6 | **Settings** | Full-screen overlay | **New** — the settings form (§3.2) |
| 7 | **About** | About overlay | **Exists** — production's About page, ported whole (also on Home's ABOUT pill) |

Counts ride the rows where they are real: My Schedule shows the RSVP count, My
Hearts the heart count, My Posts the post count — all from `GET /api/sandbox/me`.
Zero is a dash, never a printed 0 (house rule).

### 1.3 Full-screen destinations

Edit Profile, Settings, My Schedule, My Hearts, and My Posts open as full-screen
overlays under the standing overlay law: own title + 44px close ✕ only, no day
list, no worldmark. Closing one returns to the sheet **still on the You view** at
the detent it had — the list is the hub of the system, every trip returns to it.
My Passes is the one exception: it opens the Hub overlay (its own surface, its own
close), because passes already live there.

---

## 2. Drawer state model

Today (CONTRACT.md): `detent = rest | full | peek`, `drawerTab = world |
notifications`. The You system changes exactly one thing in that model:

- **View state becomes three-valued:** `drawerTab = world | notifications | you`.
  The sticky tab bar renders all three segments — `[WORLD NAME] | [NOTIFICATIONS]
  | [YOU]` — active segment in the world's accent. The avatar is the primary way
  in; the YOU segment keeps the state visible and reversible, same as the inbox
  disc and the NOTIFICATIONS segment mirror each other today.
- **Opening You:** tap avatar (any seat) → if the sheet is at peek, it raises to
  **rest**; at rest or full it stays. View swaps to `you`. Nothing else moves:
  detents, handle cycle (full → rest → peek), and the sheet's scroll restore are
  unchanged.
- **Resets:** world switch resets the view to `world` and the detent to rest
  (existing rule, extended to cover `you`). Opening Notifications from the inbox
  works from any view, including `you`. Leaving You via the WORLD or NOTIFICATIONS
  segment never changes the detent.
- **Badge behavior:** unchanged. The inbox badge is always the real notifications
  count, clears when Notifications opens, and is unaffected by the You view. The
  avatar never carries a badge or count.
- **Hubs:** Scenez/Glitz hub bodies gain the same third view (their Notifications
  swap is the precedent). Hub and Needz headers are untouched — the ruling names
  Scenez/Glitz, same scope as the inbox exception.
- **Overlays:** while any full-screen overlay is open (including the five You
  destinations), the worldmark stays hidden and the sheet state is preserved
  underneath; close returns to it (§1.3).

---

## 3. Back-end system map

Everything below is **sandbox-owned**: new tables in `server/sandbox.db`, new
methods in `src/api.ts` (both `serverApi` and `previewApi`, §3.4). Nothing reads
or writes the production snapshot beyond the event/business/destination rows the
existing surfaces already resolve against. No production writes, ever.

### 3.1 Entities

**profile** — single row (the sandbox has exactly one local user).

| Field | Type | Notes |
|---|---|---|
| `displayName` | string | Shown in the profile header and as post author |
| `handle` | string | Without the `@`; UI renders `@handle` |
| `bio` | string | Free text, may be empty |
| `pronouns` | string | Free text, may be empty |
| `location` | string | Free text (neighborhood/city), may be empty |
| `links` | array of `{ label, url }` | Ordered; may be empty |
| `avatar` | string \| null | Data-URL of the user's chosen image; **null = the bundled default** (his photo, `public/you/avatar.jpg`, glyph fallback). Client downscales to ≤256px before saving |
| `memberSince` | string (ISO date) | Set once at seed; **read-only** — `PUT` ignores it |

**settings** — single row, all booleans.

| Field | Meaning in the sandbox |
|---|---|
| `notifyReplies` | Stored preference: Mizzed replies |
| `notifyRides` | Stored preference: ride offers |
| `notifyEvents` | Stored preference: event changes |
| `calmMode` | The one flag with a live local effect: stills the globe (joins the existing `prefers-reduced-motion` still driver) |
| `showPresence` | Gates the local user's presence in ZayDark's simulated presence layer (labeled simulated, as today) |
| `shareLocation` | Stored preference: location sharing for Ridez/presence surfaces |

Honest scope on the `notify*` flags: the sandbox has no push or delivery
plumbing, and its notification rows are labeled samples. The flags **persist**
and are the contract production delivery would read; in the sandbox they change
nothing visible beyond their own state. That is stated here so nobody builds a
fake effect behind them.

**counts** — computed, never stored. Derived per request from the existing
sandbox tables: `hearts` (rows in `hearts`), `rsvps` (rows in `rsvps`), `posts`
(rows in `mizzed_posts` + `board_posts` authored in the store), `checkins`
(rows in `checkins`).

### 3.2 Endpoint contract

Same house pattern as the existing `/api/sandbox/*` surface. All bodies JSON;
`PUT` accepts a partial object, merges, and returns the full updated entity.

```
GET /api/sandbox/me
→ { profile: { displayName, handle, bio, pronouns, location, links, avatar, memberSince },
    counts:  { hearts, rsvps, posts, checkins } }

GET /api/sandbox/profile   → the profile object
PUT /api/sandbox/profile   body: any subset of the editable fields → full profile
                             (memberSince in the body is ignored)

GET /api/sandbox/settings  → { notifyReplies, notifyRides, notifyEvents,
                               calmMode, showPresence, shareLocation }
PUT /api/sandbox/settings  body: any subset → full settings object
```

Client side: `api.me()`, `api.profile()`, `api.saveProfile(patch)`,
`api.settings()`, `api.saveSettings(patch)` — added to both API implementations
so the exported `api` type stays one shape.

### 3.3 Storage and seeding

- Two new single-row tables in `server/sandbox.db`: `profile` and `settings`,
  created with the same `CREATE TABLE IF NOT EXISTS` block as the existing
  tables, seeded once on first run alongside the existing seed flow.
- Seed defaults are sandbox data, editable in Edit Profile, and labeled nowhere
  as production fact: `displayName "Tucker"`, `handle "tucker"`, empty
  bio/pronouns/location/links, `avatar: null`, `memberSince` = the seed date.
  Settings seed: `notify*` on, `calmMode` off, `showPresence` on,
  `shareLocation` off.
- Deleting `sandbox.db` resets profile and settings with everything else
  (existing reset rule).

### 3.4 Preview-mode parity

The static preview (`VITE_PREVIEW=1`) implements the identical contract in
`previewApi`, following its established pattern:

- `profile` and `settings` join the localStorage store (`zaylist-preview-store-v1`)
  as two more keys, seeded from baked JSON on first run — `bake-preview.mjs` adds
  the seed profile/settings (and the `me` counts are computed from the store
  exactly as the server computes them from its tables).
- Same shapes, same merge semantics, same read-only `memberSince`.
- The bundled default avatar is a binary and is purged from the text-only Pages
  payload, so in preview the default avatar renders the glyph fallback — unless
  the user sets a data-URL avatar, which persists in localStorage (subject to
  the browser's localStorage quota; the ≤256px downscale keeps it small).

---

## 4. Honest limits — and what production would need

**The sandbox has no auth.** There is one local user; the three endpoints are
unauthenticated and trust the local server, like every `/api/sandbox/*` endpoint
today. `memberSince` is a seed artifact, not an account fact. The profile is
device-local sandbox data: it demonstrates the system end to end and proves
nothing about accounts.

Future plumbing for production — **named, not built**:

- **Real auth/session.** Production already has its auth (`AuthContext`,
  `POST /api/auth/login`) and the parked Hub QR sign-in contract; the You system
  would hang off that session, one profile per account.
- **Avatar file storage.** Production would store an uploaded image as a file/
  object and keep a URL on the profile — not a data-URL in a database row. The
  data-URL is a sandbox-only shortcut, sized for a local store.
- **Settings sync + delivery.** Per-account settings stored server-side, and
  real notification delivery behind the `notify*` flags; `calmMode` joins
  production's existing calm-mode theme handling.
- **Counts at scale.** `me` counts become per-account queries over production's
  own hearts/RSVP/post tables, under the permissions tree (counts never include
  what the acting role cannot see).
