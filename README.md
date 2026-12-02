# Zaylist 2.0

The new Zaylist app — the real 2.0 build (Vite + React client, Express + SQLite
server), developed as a **read-only sandbox**: it reads a copy of production data
and can never write to production. This repository is the build's source home.

> Repo note: this repository started life as the card-sizes demo repo and has
> been renamed to **zaylist-2**. The old demo files that are not part of the
> new build (e.g. `fonts/`) are leftovers of that demo, not part of this app.

## Run it locally

```bash
npm ci
npm start          # builds the client and serves app + API on http://127.0.0.1:4173
```

Dev mode: `node server/index.js` (API on 4173) + `npm run dev` (Vite on 5173,
proxies /api). Use `npm run typecheck` for TypeScript and `npm run build` for the production bundle.

A clean checkout opens the published catalogue in read-only memory. To use an authorized private snapshot, set `ZAYLIST_SNAPSHOT_DB` to its SQLite file. The server opens that file read-only. Set `ZAYLIST_SANDBOX_DB` to choose the sandbox write store. The default is `server/sandbox.db`. Both databases stay outside Git. `GET /api/health` reports the source in use.

## Design gate

Everything built from this repo goes through the design principles first. The gate is binding on every builder, Astra included, and it survives the coming new design guide. Read it before designing anything: [`docs/design-gate.md`](docs/design-gate.md).

The living record of the designs — what changed, and where we're at — is [`docs/design-record.md`](docs/design-record.md), the document the new design guide will be made from.

## Live preview

The static preview of this build is published from the
**gh-pages** branch at:

**https://maxmackpdx-pride.github.io/zaylist-2/**

The preview opens on Placez. The wheel reaches twelve rooms and the sheet has four stops. Home opens the globe for visitors and Hub for a signed-in member. The preview account button opens a device-local demo profile. Shared conversations, roles and delivery run on the Express server.

The map renderer ships with the preview, pinned to [zaylist-maps at 363fb5f](https://github.com/maxmackpdx-pride/zaylist-maps/tree/363fb5fd1219fc841125f27647420b4cff74ec57). Rebuild its checked-in assets with `node scripts/maps-host/build.mjs`. The host supplies the session’s permitted map records. Outzide’s 140 phone photographs are optimized copies of the [product catalogue’s v3 source artwork](https://github.com/maxmackpdx-pride/pdx-pride-guide/tree/810927c6348e512f64b2971441224b36389e3ac6/client/public/outzide-map/assets/photos/v3).

[Browse the current product tree](https://maxmackpdx-pride.github.io/zaylist-2/tree-map/) or [open the machine-readable member interface](https://maxmackpdx-pride.github.io/zaylist-2/member-interface.json). Signed-in browser agents operate the same controls and confirmations as members. In the connected build, `GET /api/member/actions` describes the current session.

`npm run build:preview` creates the Pages export in `preview-dist/`. `npm test` exercises the connected app with isolated accounts and data.

## For Astra

Astra's brief for this build lives at `docs/astra-brief.md`. Also in `docs/`:
`docs/vision.md` (the vision of record), `docs/gap-audit.md`, and
`docs/asset-inventory/` (where every asset lives and whether it's in use).
The full baked dataset travels as text in `preview-data/` at the repo root.
The binding documents are:

- `CONTRACT.md` — the interface the build's workstreams were built against.
- `docs/you-system.md` — the You (avatar/profile/settings) system spec.
- `docs/21st-harvest.md` — 21st.dev pattern harvest for the You system.
- `docs/build-readme.md` — the sandbox build's own README, verbatim (below).

## Build and verification

The [path inventory](docs/path-verification.md) accounts for the 107 paths in the 2.0 tree, the production ports and the gap audit. The [dated design record](docs/design-record.md) tracks the current work and outstanding decisions.

- The server supports sandbox accounts, invitations, passes, messaging and member activity. Its public catalogue can use either the private SQLite snapshot or the public records shipped here.
- The GitHub Pages build reads committed demo data. Build it with `node scripts/build-preview.mjs`. The generated site is in `preview-dist/` and expects the `/zaylist-2/` base path.
- Run `npm ci`, `npm run typecheck`, `npm run build` and `npm test` to check the source. Provider credentials and a compatible camera or phone are necessary for provider-signed or device-specific verification.
- Production source repositories are [pdx-pride-guide](https://github.com/maxmackpdx-pride/pdx-pride-guide) and [zaylist-maps](https://github.com/maxmackpdx-pride/zaylist-maps).

## Layout

- `server/index.js` — Express API (snapshot reads + sandbox writes) and static host.
- `src/App.tsx` + `src/shell/` — shell: home/globe, worldmark, dock+slider unit,
  drawer with detents and the in-sheet Notifications and You tabs, full-screen
  hubs, search, the ported About overlay.
- `src/worlds/` — Placez+Events hybrid, Outzide (the flagship), Flyer Wall,
  Afterz, Ridez, Our Haüz, ZayDark.
- `src/mizzed/` — Mizzed Connections board (BoardPushPin is the production
  React glitch pin, ported verbatim).
- `src/you/` — the You system pages (Edit Profile, Settings, Schedule, Hearts,
  Posts) over the sandbox profile/settings endpoints.
- `scripts/` — preview bake/build scripts and the patched-Chromium probes.
- `CONTRACT.md` — the interface the workstreams were built against.

### Sandbox accounts and sign-in providers

Register from You → Settings in the server-backed build. Each account starts with the Guest role. An operator can assign a role to a registered handle with `node scripts/set-account-role.mjs HANDLE ROLE`. Accepted roles are `owner`, `full`, `promoter`, `staff`, `talent`, and `guest`. The command and server must point to the same `ZAYLIST_SANDBOX_DB`. Legacy sandbox activity without an identified owner stays unassigned.

The Home and Owner Desk count registrations in this sandbox. `GET /api/metrics/signups` returns its trailing 90-day count. Pass a past ISO timestamp in the `end` query parameter for a historical window. Static Pages cannot create accounts or retrieve this counter.

Password and QR sign-in run against the sandbox database. Set `SANDBOX_ORIGIN` to the public HTTPS sandbox origin behind a reverse proxy. A phone scanning the QR needs access to that same origin. A reset email provider additionally requires `SANDBOX_RESEND_API_KEY` and `SANDBOX_RESEND_FROM_EMAIL`. Google sign-in requires `SANDBOX_GOOGLE_CLIENT_ID`, `SANDBOX_GOOGLE_CLIENT_SECRET`, and the registered redirect URI `SANDBOX_ORIGIN/api/auth/google/callback`. Existing members can link Google in Settings. Configure only the providers enabled for this sandbox. Keep credentials outside the repository.

Device alerts in the server-backed sandbox require separate `SANDBOX_VAPID_PUBLIC_KEY`, `SANDBOX_VAPID_PRIVATE_KEY` and `SANDBOX_VAPID_SUBJECT` values. The subject is the sender’s HTTPS URL or mailto contact. Each signed-in device opts in from Settings. Signing out revokes that device’s registration. Device subscriptions and pending deliveries stay in the sandbox database. A push displays a generic inbox alert and opens the corresponding conversation when available.


### ZayDark image review

The connected server keeps ZayDark media in the member database and serves each photo through a permission-checked route. Connect your self-hosted image pipeline with `ZAYLIST_IMAGE_REVIEW_URL` and `ZAYLIST_IMAGE_REVIEW_TOKEN`. The server sends JPEG, PNG or WebP bytes with a bearer token and an `X-Zaylist-Area` header of `zaydark-primary`, `zaydark-secondary` or `zaydark-album`. It accepts a JSON verdict containing `pdq: "clear"`, `openmoderate: "clear"` and `nsfwjs: "sfw"`. The two secondary slots and private albums also accept `nsfwjs: "adult"`. Any other result holds the upload out of the profile. The review service operates the classifiers, hash lists and associated escalation process. Only the reviewed, re-encoded WebP is retained. Pages offers a bundled sample image.
