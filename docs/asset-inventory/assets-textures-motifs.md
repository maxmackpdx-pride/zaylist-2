# Asset Inventory — Textures, Motifs, Shaders, UI Material

Compiled Nov 29, 2026. Method: every path verified with `ls`; every USED claim backed by a grep hit in the named tree (file + line where practical). "NOT IN USE" means zero references found in the code trees searched — it cannot rule out an external hotlink to a public file. Statuses: **IN USE** / **NOT IN USE** / **NEVER IN USE** (no reference found anywhere, including its own home tree).

---

## 1. Production push pins (the glitch pins)

- **BoardPushPin (production)** · React glitch push pin — SVG pin whose card swings around its needle; `--pin-glitch-cycle` / `--pin-glitch-phase` CSS vars driven by `boardMotionTiming(postKey)` · `~/workspace/site-live/client/src/components/board/BoardPushPin.tsx` (+ styling in `~/workspace/site-live/client/src/components/board/punk/production.css`) · USED: production — imported by `BoardMapPicker.tsx:7`, `profile/ProfileBoardPreview.tsx:8`, `profile/ProfileWall.tsx:15`, `profile/objects/ProfilePosters.tsx:7` · **IN USE — canonical copy.**
- **BoardPushPin (sandbox port)** · verbatim port of production's component (identical code; only the `boardMotion` import path changed) with its stylesheet · `~/workspace/new-zaylist-build/src/mizzed/BoardPushPin.tsx` + `~/workspace/new-zaylist-build/src/mizzed/push-pins.css` (+ `boardMotion.ts`) · USED: sandbox build — `worlds/Placez.tsx:6,651`, `worlds/FlyerWall.tsx:4,87`, and the Mizzed board · **IN USE.**
- **BoardPushPin (demo copy)** · earlier standalone copy for the flyer-board demos · `~/workspace/eventz-placez-continuity/BoardPushPin.tsx` + `~/workspace/eventz-placez-continuity/push-pins.css` · USED: demo only (referenced by the `build_board_*.py` demo generators in the same folder) · **IN USE (demo scope only).**

## 2. Spectrum seam

- **--spectrum-seam token** · continuous 2px nine-stop spectrum gradient (blue→violet canonical order: #0066FF, #00FFFF, #2BFF00, #D4FF00, #FFDD00, #FF7B00, #FF0000, #FF1FA0, #7B00FF) · defined `~/workspace/new-zaylist-build/src/tokens.css:28`, `.seam` utility at `tokens.css:78` · USED: sandbox build shell (Home seam, overlay headers) · **IN USE.**
- **Spectrum seam (Second Take artifact)** · same seam applied in the approved design artifact · `~/workspace/ts-spaces/muse-s-solve-second-take/index.html` (3 `spectrum-seam` hits) · USED: artifact · **IN USE (artifact scope).**

## 3. Glass recipes

- **Production glass system** · the live site's glass language — `pdx-glass` / `pdx-glass-rebind` classes and per-component glass CSS across the client (e.g. `CardArtworkGlass.css` — artwork glass overlay using `--glass-artwork-blur`) · `~/workspace/site-live/client/src/components/*.css` (dozens of files; `CardArtworkGlass.css`, `AuthModal.css`, `ConfirmSheet.css` among them) · USED: production everywhere · **IN USE — canonical for production.**
- **Shared glass (sandbox)** · one recipe for all sandbox chrome: fill `rgba(5, 5, 6, 0.78)` + `backdrop-filter: blur(18px) saturate(1.3)` · `~/workspace/new-zaylist-build/src/tokens.css:72-74` · USED: sandbox build shell/dock/drawer · **IN USE.**
- **Glass standard working papers** · Tucker's landed glass reference + helpers from the Nov 19 glass work · `~/workspace/glass-standard/tucker-landed-glass-2026-11-19.md`, `~/workspace/glass-standard/helpers.md` · USED: reference documents for the glass passes; not code · **IN USE (as reference).**
- **Glass playground artifacts** · deep-glass explorations · `~/workspace/ts-spaces/beveled-deep-glass-playground/`, `~/workspace/ts-spaces/glass-physics-visual-reference/`, `~/workspace/ts-spaces/zay-list-on-deep-glass/`, `~/workspace/ts-spaces/glass-standard-guide-demo/` · USED: artifacts only, never production · **IN USE (artifact scope).**

## 4. Globe textures + hologram atlas (homepage)

- **holograms.webp** · hologram venue-logo atlas the homepage globe projects on light beams · `~/workspace/site-live/client/public/home-globe/holograms.webp` (544K) · USED: production — `src/components/ui/portland-metro-globe.tsx:232` loads `/home-globe/holograms.webp` · **IN USE.**
- **ponies-vines.webp** · vine artwork for the globe's vine renderer · `~/workspace/site-live/client/public/home-globe/ponies-vines.webp` (560K) · USED: production — `portland-metro-globe.tsx:636` · **IN USE** (ported into the build; the build's globe does not enable vines, same as production's HomeFlight).
- **portland-city-beam-density.png** · Portland-metro dot-density texture the globe's sphere is warped from · `~/workspace/site-live/client/public/home-globe/portland-city-beam-density.png` (308K) · USED: production — `portland-metro-globe.tsx:665` · **IN USE.**
- **portland-city-density.png** · sibling density texture · `~/workspace/site-live/client/public/home-globe/portland-city-density.png` (303K) · USED: nowhere — zero references in `site-live/client/src` (the globe loads only the beam-density variant); the sandbox port deliberately did not copy it · **NEVER IN USE — orphan, see §13.**
- **Globe texture copies (sandbox)** · byte-identical copies of the three used files above · `~/workspace/new-zaylist-build/public/home-globe/` · USED: sandbox — `src/components/PortlandMetroGlobe.tsx:245,649,678` via `GLOBE_ASSET_BASE` · **IN USE.**

## 5. Map textures, styles, and the waypoint system

- **Waypoint asset system** · the 3D waypoint family: GLB geometry, per-kind builders, catalog, tokens — shield-shell waypoints with activity glyphs (`placez-*`, `needz-*`, `services-*`, `family-*`, `outzide-*`, `mini-*`, `badge-*` identities) · `~/workspace/site-live/client/public/map-foundation/waypoint-assets/` (`shared/catalog.json`, `shared/geometry/*.glb`, `builders/mapz.js`, `builders/outzide.js`, `builders/shared.js`, `integration.json`, `MAPPING.md`, `VERIFICATION.md`) plus the foundation runtime (`layers.js`, `surface.js`, `motion.js`, `lifecycle.js`, `camera.js`, `location.js`) · USED: production map apps (Mapz/Outzide consume the foundation) · **IN USE.** Note the duplicate: the maps also live in their own repo (`maxmackpdx-pride/zaylist-maps`, local checkout `~/workspace/maps-launch/repo-v126`), which is the source of truth per Tucker's Nov 29 ruling — this main-repo copy is the consumed snapshot.
- **Native map pins** · standard MapLibre pin artwork, rasterized once per color — deliberately distinct from the signature waypoint buttons and from BoardPushPin · `~/workspace/site-live/client/public/map-foundation/native-pins.js` · USED: production map foundation · **IN USE.**
- **Mapz board pins** · board-pin layer for the Mapz app · `~/workspace/site-live/client/public/mapz-map/board-pins.js` (one of ~100 Mapz app modules: bridge glow, building models, event holograms, countdowns) · USED: production Mapz app · **IN USE.**
- **Outzide map app assets** · the Outzide map's own styles and art (blend-art, cascadia reveal, coastal hologram) + destination photo library · `~/workspace/site-live/client/public/outzide-map/` (`style.css`, `blend-art.css`, `assets/photos/` — per-place `.webp` + `-640.webp`, the same files production serves at `/outzide-map/assets/photos/v3/`) · USED: production Outzide map · **IN USE.**
- **Waypoint markup (sandbox port)** · production's living-map waypoint markup, incl. the shield family logic · `~/workspace/new-zaylist-build/src/components/livingMapWaypointMarkup.ts` (`"shield"` family at lines 206-250) · USED: sandbox globe port · **IN USE.**
- **Waypoint working folders** · earlier waypoint development/verification material outside both repos · `~/workspace/waypoint-assets-hybrid-rest/`, `~/workspace/waypoint-implementation-kit/`, `~/workspace/mapz-e4-hologram/` · USED: working folders only; the shipped system is the map-foundation copy above · **NOT IN USE (superseded working material).**

## 6. Section shaders — the 13 logo kits

Each kit at `~/workspace/zaylist-logo-kits/<SECTION>/<SECTION>/` carries `motion.frag` + `motion.html` + `motion.mp4` (4s render of the shader over the section's artwork). All 13 frags share one harness shape (`sampler2D art`, `phase`, `fit`) with a distinct shader body per section — concepts on record include Placez "Map pin signal and reflection" and ZayDark "Red embers in the haze".

- **AFTERZ / BOARDZ / EVENTZ / GIGZ / GLITZ-MARKET / HOUZ / MIZZED / NEEDZ / OUTZIDE / PLACEZ / RIDEZ / SCENEZ / ZAYDARK `motion.frag`** · each section's own animated shader · `~/workspace/zaylist-logo-kits/<SECTION>/<SECTION>/motion.frag` · USED: nowhere in code — `grep -r "motion.frag"` across `site-live/client/src`, `new-zaylist-build/src`, and `ts-spaces/` returns only a design comment in the Second Take artifact (`muse-s-solve-second-take/index.html` notes a surface was built "from its kit (the kit motion.html design…)"), i.e. the kits were design reference for the artifact, never wired as files · **NEVER IN USE (as code) — orphan family, see §13.** The `motion.mp4`/`motion.html` in each kit are viewable deliverables, not integrated assets.

## 7. Production WebGL shaders (in-repo)

- **WebGLShader** · the site's shared WebGL shader component (wave/beam palettes per room) · `~/workspace/site-live/client/src/components/ui/web-gl-shader.tsx` + `web-gl-shader.css` · USED: production — wrapped by `components/board/BoardShader.tsx` (NEEDZ viewport shader + veil, room-color beam palettes) and referenced across pages `Community`, `Directory`, `Events`, `Gifting`, `PrideWork`, `Resources`, `Sellz` and `components/home/TonightPanel.tsx` · **IN USE.**
- **CorkBackground (procedural cork shader)** · GLSL cork material — noise grain, pores, grazing light wash; the material stays still, only the light moves · `~/workspace/site-live/client/src/components/board/CorkBackground.tsx` (inline fragment source) · USED: production board surfaces (imported alongside BoardShader in the board components) · **IN USE — this is production's actual cork; see the unused SVG below.**
- **Circuit wallpaper shaders (production)** · the site-wide circuit wallpaper engine · `~/workspace/site-live/client/src/components/wallpaper/circuitWallpaperShaders.ts` + `circuitWallpaperEngine.ts`, mounted by `SiteWallpaper.tsx` from `App.tsx`; standalone wrapper at `~/workspace/site-live/client/public/circuit-wallpaper/index.html` · USED: production · **IN USE — canonical circuit implementation.**

## 8. Circuit cork shader project (workshop)

- **circuit-cork-shader** · the standalone shader workshop where the circuit wallpaper was developed: WebGL app (`src/App.jsx`, `gl.js`, `graph.js`), source art (`public/circuit.jpg`, `public/plate.jpg`, `public/masks.png`, `public/wordmark.svg`), and dozens of variant captures (logo / no-logo / mobile / wide per direction: comets, contained, rebuild, river, v5) plus packaging tools (`tools/package-nologo.mjs`, `tools/package-mobile.mjs`) · `~/workspace/circuit-cork-shader/` · USED: nothing in production imports it — production runs its own port (§7) · **NOT IN USE (development workshop; superseded by the in-repo port).**
- **circuit-cork-shader-v2** · second iteration of the same workshop (`assets/`, `captures/`, `src/`, `src-data/`, `tools/`) · `~/workspace/circuit-cork-shader-v2/` · USED: same as above · **NOT IN USE (workshop).**
- **circuit-shader-no-logo-solo (artifact)** · the no-logo circuit shader packaged as a shareable artifact · `~/workspace/ts-spaces/circuit-shader-no-logo-solo/` · USED: artifact scope · **IN USE (artifact scope).**

## 9. Screenprint recipe + overlay system (Outzide destination art)

- **outzide-photo-recipe.json** · the governing recipe: from each place's REAL photo — detailed screenprint/engraved illustration, Xerox photocopy effect (high-contrast black-and-cream ink, halftone grain, distressed copied-paper texture) over a near-black foundation, selective token accents only, shared overlay system (white triangulation mesh + contour lines), Rooster Rock screenprint as the shared style reference · `~/workspace/user/files/outzide-photo-recipe.json` · USED: governs all Outzide destination conversions (Nov 23 recipe; restated as the standing basis for the Nov 29 card redesign) · **IN USE (as the governing spec).**
- **art.css (sandbox implementation)** · the recipe as CSS over the real photo: engraved/Xerox filter stack, halftone dot overlay, token-color light washes (orange key / cyan water), two-layer sky parallax · `~/workspace/new-zaylist-build/src/components/art.css` · USED: sandbox — imported at `src/main.tsx:12`, classes applied by `worlds/Outzide.tsx` · **IN USE.**
- **Rooster Rock screenprint (sample of record)** · the approved print the family is measured against · `~/workspace/eventz-placez-continuity/rooster-rock-screenprint.png` with demo pages `rooster-rock-demo.html` / `rooster-rock-demo-print.html` in the same folder · USED: reference sample for conversions and demos · **IN USE (as reference).**
- **Destination photos (sandbox)** · 19 places × 2 sizes of real-photo art the treatment runs over · `~/workspace/new-zaylist-build/public/dest/` (38 `.webp` files) · USED: sandbox Outzide cards (production serves the identical photos from its own library, §5) · **IN USE.**

## 10. Outzide motifs (local library, `/motifs/outz/`)

Served from `~/workspace/site-live/client/public/motifs/outz/`. Two consumption paths in production code: `src/lib/outzKinds.ts` (deterministic per-listing motif from a fixed list of 5) and `src/pages/OutzPlace.tsx` STAY_PRESENTATION (per-stay motif).

- **ridge-loop-cyan.svg, canyon-overlook-orange.svg, alpine-lake-loop-lime.svg, waterfall-crossing-lime.svg, topographic-ridge-basin-amber.svg** · contour/topo destination motifs · USED: production — the `outzKinds.ts:36-40` rotation list; `topographic-ridge-basin-amber.svg` + `grit.svg` also layered as the Outzide world-card background in `src/components/home/HomeWorldCard.css:1003-1004` · **IN USE.**
- **grit.svg** · repeating grit texture overlay · USED: production — `HomeWorldCard.css:1004` · **IN USE.**
- **adventure-map-waterfall-route.svg, adventure-map-river-pass.svg, adventure-map-alpine-waypoints.svg, topographic-twin-summits.svg** · adventure-map style motifs · USED: production — `OutzPlace.tsx` stay presentations (waterfall-route :67, twin-summits :73, river-pass default :123; alpine-waypoints referenced in 2 src files) · **IN USE.**
- **adventure-map-twin-falls.svg** · adventure-map motif · USED: nowhere — 0 references in `site-live/client/src` (every sibling in its set is referenced) · **NOT IN USE — orphan, see §13.**
- **motifs/outz/places/ and motifs/outz/stays/** · per-place / per-stay motif subfolders · present on disk; consumption is through the same `OUTZ_MOTIF` base path in `outzKinds.ts`/`OutzPlace.tsx` · **IN USE (as folders in the served library; individual files not enumerated).**

## 11. Day motifs (tape-era day art, `/motifs/days/`)

- **Day covers** (`mon…sun.webp` in `covers/`) · per-weekday cover art · `~/workspace/site-live/client/public/motifs/days/covers/` · USED: production — `src/components/events/ThisWeekRail.tsx:113` builds `/motifs/days/covers/${code}.webp` per day · **IN USE.** (Day colors themselves are tokens — Mon #7B00FF … Sun #FF7B00 — and tape/pins take the day color.)
- **Day top/back/mid sheets** (`mon-top.webp`, `mon-back.webp`, … `wed-mid.webp` — 15 files) · front/back sheet art for a day-card treatment · `~/workspace/site-live/client/public/motifs/days/` · USED: nowhere in code — the only `motifs/days` reference in `src` is ThisWeekRail's covers; the current day-motif system is the Foundation Library's v3 set (ids like `eventz-day-mon-v3-back` in `src/lib/motifRecipes.snapshot.ts`), served remotely, not these files · **NOT IN USE — orphan set, see §13.**

## 12. Cork, tape, day flags, board materials

- **board-cork.svg** · a cork texture tile · `~/workspace/site-live/client/public/textures/board-cork.svg` (the only file under `public/textures/`) · USED: nowhere — zero references across `site-live/client/src` and the public app trees; production's cork is the procedural GLSL in CorkBackground.tsx (§7) · **NEVER IN USE — orphan, see §13.**
- **Tape (production)** · washi-tape treatment on the board's punk/zine cards · CSS in `~/workspace/site-live/client/src/components/board/punk/` (`zine-card.css`, `zine-open.css`, `outz-missed-card.css`, `style.css` all reference tape) · USED: production Boardz punk scope · **IN USE.**
- **Tape + skinny day flags (Flyer Board demo)** · the demo board's tape strips (70 hits) and day-flag pins (`dayflag` ×13), pins scoped `.fx .ab-pin` · `~/workspace/eventz-placez-continuity/build_board_v5.py` (generator for the demo boards) · USED: demo only — no day-flag implementation exists in production code (grep of production components finds none) · **IN USE (demo scope); production day flags: NOT FOUND anywhere.**
- **Paper/post materials (Boardz)** · overlapping paper-square posts, torn-paper cards, expired-post greying — implemented as component CSS in production's board/punk scope and reimplemented in the sandbox Mizzed/Placez boards · production: `~/workspace/site-live/client/src/components/board/`; sandbox: `~/workspace/new-zaylist-build/src/mizzed/` · USED: both · **IN USE.**

## 13. The motif recipe system (Foundation Library)

- **motifRecipes.snapshot.ts** · production's motif consumption layer: 477 references to the Foundation Library API (`zaylist-foundation-library…workers.dev/api/design/v1/motifs/…`) — most production motifs (Outzide activity motifs, day v3 fronts/backs, etc.) are served from the library by recipe, not from local files · `~/workspace/site-live/client/src/lib/motifRecipes.snapshot.ts` (+ `designMotifRecipes.test.ts`) · USED: production · **IN USE — canonical motif source for production; the local `/motifs/` files in §10-11 are the subset that also lives on disk.**

---

## Duplicates — same material in several places, and which is canonical

1. **Push pins ×3** — production `site-live/client/src/components/board/BoardPushPin.tsx` (**canonical**), sandbox port `new-zaylist-build/src/mizzed/BoardPushPin.tsx` (verbatim, kept in sync by hand), demo copy `eventz-placez-continuity/BoardPushPin.tsx`. Three copies of one component; only production's is the original.
2. **Globe textures ×2** — production `site-live/client/public/home-globe/` (**canonical**) and the sandbox copies in `new-zaylist-build/public/home-globe/` (byte-identical per the port record; in preview builds the sandbox points at production's URLs instead).
3. **Cork ×3** — production's procedural GLSL cork (`CorkBackground.tsx`, **canonical and the only one rendered**), the unused `public/textures/board-cork.svg`, and the circuit-cork workshop's cork/plate art.
4. **Circuit wallpaper ×3** — production `site-live/client/src/components/wallpaper/` (**canonical**), workshops `circuit-cork-shader/` + `circuit-cork-shader-v2/`, plus the `circuit-shader-no-logo-solo` artifact.
5. **Waypoint sources ×2 repos** — the maps repo (`maxmackpdx-pride/zaylist-maps`) is source of truth per Tucker's ruling; the copy inside the main repo at `site-live/client/public/map-foundation/` is what production consumes. Same system, two homes, named in both.
6. **Day motifs ×2 systems** — the Foundation Library's v3 day motifs (remote, **canonical**, what the recipe snapshot resolves) vs the local `public/motifs/days/*-top/-back` webps that nothing loads.
7. **Glass ×2 dialects** — production's distributed `pdx-glass` CSS (canonical for the live site) vs the sandbox's single shared recipe in `new-zaylist-build/src/tokens.css`. Deliberate: the sandbox is one build with one recipe; they are not interchangeable files.

## Orphans worth Tucker's eye

1. **`public/home-globe/portland-city-density.png`** (303K) — never referenced; the globe only ever loads the beam-density variant. Dead weight on every deploy.
2. **`public/textures/board-cork.svg`** — never referenced; production cork is a shader. The whole `public/textures/` folder is this one unused file.
3. **`public/motifs/outz/adventure-map-twin-falls.svg`** — the only adventure-map motif with zero references; all five of its siblings are wired into stays/listings.
4. **`public/motifs/days/` top/back/mid sheets (15 webps)** — superseded by the library's v3 day motifs; only the `covers/` set is still loaded (by ThisWeekRail).
5. **The 13 kit `motion.frag` shaders** — every section has an authored shader that has never run anywhere; they exist only as kit files plus their pre-rendered `motion.mp4`s. If section motion is ever wanted live, these are the starting point; until then they're the largest unused material family in the inventory.
6. **Waypoint working folders** (`waypoint-assets-hybrid-rest/`, `waypoint-implementation-kit/`, `mapz-e4-hologram/`) — pre-ship development material for a system that now lives in the map-foundation; candidates for archiving so the shipped copy is the only one anyone edits.
