# Zaylist 2.0

The new Zaylist app — the real 2.0 build (Vite + React client, Express + SQLite
server), developed as a **read-only sandbox**: it reads a copy of production data
and can never write to production. This repository is the build's source home.

> Repo note: this repository started life as the card-sizes demo repo and has
> been renamed to **zaylist-2**. The old demo files that are not part of the
> new build (e.g. `fonts/`) are leftovers of that demo, not part of this app.

## Run it locally

```bash
npm install
npm start          # builds the client and serves app + API on http://127.0.0.1:4173
```

Dev mode: `node server/index.js` (API on 4173) + `npm run dev` (Vite on 5173,
proxies /api). Typecheck/build only: `npm run build`.

**Data files not in this repo:** the two SQLite databases the server opens —
`server/snapshot.db` (the read-only production snapshot) and `server/sandbox.db`
(the sandbox's own write store) — are binary and cannot ride this text-only
repo. Copy them from the sandbox build / production checkout before starting
the server, or the data-backed endpoints will be empty. The destination data
that does travel as text lives in `server/data/` (`places.json`, `details.json`).

## Design gate

Everything built from this repo goes through the design principles first. The gate is binding on every builder, Astra included, and it survives the coming new design guide. Read it before designing anything: [`docs/design-gate.md`](docs/design-gate.md).

The living record of the designs — what changed, and where we're at — is [`docs/design-record.md`](docs/design-record.md), the document the new design guide will be made from.

## Live preview

The static preview of this build is published from the
**gh-pages** branch at:

**https://maxmackpdx-pride.github.io/zaylist-2/**

(The preview is a baked static export — data baked in, taps persist in the
browser's localStorage. It is not the live server.)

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

## What is real, what is sandbox, what is stub

Condensed from the build's own accounting (full text: `docs/build-readme.md`):

- **Production snapshot (real, read-only):** events (425), businesses/places
  (162), gigs, housing posts, sellz posts and attendances, served from
  `server/snapshot.db` opened SQLite-readonly. Business entries carry the
  finished white SVG directory logos in `public/directory-logos/` (pre-existing
  finished work, carried in — 147 of 162 businesses; the remaining 15 are a
  data-carry gap, no logo was fabricated). Destination data: 385 places with
  coordinates/hooks/official sources; 152 detail records; only 19 destinations
  have art files in this source — the rest render the contour fallback.
  Destination photography (`public/dest/*.webp`) is binary and is **not** in
  this repo; the preview and production serve those files from zaylist.com.
- **Sandbox store (the app's own writes):** `server/sandbox.db` — hearts,
  RSVPs, check-ins, buddy marks, star ratings, trail-tip waypoints, Mizzed
  posts/replies, board posts, and the You profile/settings. Delete the file to
  reset; it reseeds on start. Seeded sample content is flagged `sample` and
  labeled in the UI (Mizzed posts, destination star ratings, trail-tip
  waypoints — the three things the snapshot genuinely lacks).
- **Honest gaps, labeled in the UI:** destination weather/wind ("Unavailable"
  + official-source link); ZayDark presence + city chat (simulated, labeled);
  Ridez matching (simulated, labeled); Hub guest passes (simulated stubs);
  Afterz rooms (sample rooms, labeled); Outzide location chat (not wired,
  labeled); Hub passes count in the You system (null → dash, no source).
- **Maps:** MapLibre on OpenFreeMap tiles (the production tile source). No
  Leaflet. ZayDark's map hides all labels (presence only).

## Layout

- `server/index.js` — Express API (snapshot reads + sandbox writes) and static host.
- `src/App.tsx` + `src/shell/` — shell: home/globe, worldmark, dock+slider unit,
  drawer with detents and the in-sheet Notifications and You tabs, full-screen
  hubs, search, the ported About overlay.
- `src/worlds/` — Placez+Events hybrid, Outzide (the flagship), Flyer Wall,
  Afterz, Ridez, Hoüz, ZayDark.
- `src/mizzed/` — Mizzed Connections board (BoardPushPin is the production
  React glitch pin, ported verbatim).
- `src/you/` — the You system pages (Edit Profile, Settings, Schedule, Hearts,
  Posts) over the sandbox profile/settings endpoints.
- `scripts/` — preview bake/build scripts and the patched-Chromium probes.
- `CONTRACT.md` — the interface the workstreams were built against.
