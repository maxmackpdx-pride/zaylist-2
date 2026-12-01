# New Zaylist — read-only sandbox build

The real new Zaylist app (per `~/workspace/living-docs/new-zaylist-build-spec-2026-11-29.md`),
built as a **read-only sandbox**: it reads a copy of production data and can never write
to production.

## Run it

```bash
cd ~/workspace/new-zaylist-build
npm install        # already done in this checkout
npm start          # builds the client and serves app + API on http://127.0.0.1:4173
```

Dev mode: `node server/index.js` (API on 4173) + `npm run dev` (Vite on 5173, proxies /api).

## Data — what is real, what is sandbox, what is stub

- **Production snapshot (real, read-only):** `server/snapshot.db` is a byte copy of the
  production `data.db`, opened with SQLite `readonly`. Events (425), businesses/places
  (162), gigs, housing posts, sellz posts and attendances come from it. Business
  entries carry the finished white SVG directory logos from the existing
  directory/logo treatment (`public/directory-logos/` — pre-existing finished
  work, carried in, not created by this build; the build only wires the logo
  slot to them, matched by exact normalized name): 147 of 162 businesses are in
  that set (147 of the 156 active businesses served). The remaining 15 are a
  data-carry gap — they are not in the carried-in set; no logo was created,
  converted, or fabricated for them. Destination data
  (385 places with coordinates, hooks, official sources) comes from the production
  Outzide map data (`places.json` / `details.json`, copied into `server/data/`), with
  production destination photography in `public/dest/`. Art coverage, stated
  plainly: the details data carries 152 destination records, and only 19
  destinations have art files — the rest render the contour fallback. No
  destination art was generated for this build; converted art is supplied
  separately as it is approved.
- **Sandbox store (the app's own writes):** `server/sandbox.db`. Hearts, RSVPs,
  check-ins, buddy marks, star ratings, trail-tip waypoints, Mizzed posts/replies and
  board posts persist here only. Delete the file to reset the sandbox; it reseeds on
  start. Seeded sample content (flagged `sample` in the DB and labeled in the UI where
  it appears) covers three things the snapshot genuinely lacks: Mizzed posts (the
  snapshot's `missed_connections` table is empty), destination star ratings (snapshot
  ratings are null/0), and trail-tip waypoints.
- **Honest gaps, labeled in the UI:** destination weather/wind (snapshot forecasts are
  dated Sept 2026, so conditions read "Unavailable" with the official-source link);
  ZayDark presence + city chat (no production endpoint — simulated and labeled);
  Ridez matching (simulated and labeled); Hub guest passes (simulated stubs);
  Afterz rooms (sample rooms, labeled); Outzide location chat (not wired, labeled).
- **Maps:** MapLibre on OpenFreeMap tiles — the same tile source the production
  Outzide/Mapz surface uses. No Leaflet. ZayDark's map hides all labels (presence only).

## Layout of the build

- `server/index.js` — Express API (snapshot reads + sandbox writes) and static host.
- `src/App.tsx` + `src/shell/` — shell: home/globe, worldmark, dock+slider unit, drawer
  with detents and the in-sheet Notifications tab, full-screen hubs, search.
- `src/worlds/Outzide.tsx` — the flagship: destination cards (screenprint treatment),
  open = fill the drawer, art ⇄ area-map graphic, waypoint trail tips, ratings, counters.
- `src/mizzed/` — Mizzed Connections board; `BoardPushPin.tsx` is the production React
  glitch pin ported verbatim (with its production CSS and `boardMotion`).
- `src/worlds/` — Placez+Events hybrid, Flyer Wall, Afterz, Ridez, Hoüz, ZayDark.
- `CONTRACT.md` — the interface the workstreams were built against.

Nothing in this directory writes outside it. No git push, no deploy.
