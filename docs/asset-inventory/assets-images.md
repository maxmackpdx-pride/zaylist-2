# Asset Inventory — IMAGES: Outzide + Placez + Event Posters

Compiled Nov 29, 2026. Read-only survey; nothing moved or edited.
Method: `ls`/`find` on disk, cross-checked against `places.json` / `details.json`
(production Outzide data), the production snapshot DB (`~/workspace/site-live/data.db`,
read-only), and grep over production + sandbox code for references.
Status key: **IN USE** = referenced/served by live code or data · **NOT IN USE** =
exists but no live reference found · **NEVER IN USE** = generated/created but never
shipped anywhere. Paths are absolute under `/home/hatch/workspace/` unless shown relative
to a stated root.

---

## 1. Outzide destination photos — production (the live system)

Root: `site-live/client/public/outzide-map/`
Data: `places.json` — **385 places**; `details.json` — **152 detail records**.

### 1a. v3 photo set — IN USE
- Where: `site-live/client/public/outzide-map/assets/photos/v3/`
- What: **140 destinations × 3 sizes = 420 .webp files** (`<id>.webp` 2048px,
  `<id>-1280.webp`, `<id>-640.webp`). No stray files; every id has a full triplet.
- Treatment: every photo record in `places.json` carries `treatment: "sculpted-v3"` —
  the v3 webp is itself the treated art: "AI-assisted sculpted HDR illustration
  retaining source geography" (per the record's `modifications` field). The untreated
  original is **not stored locally**; each record names it via `sourceUrl`
  (Wikimedia Commons etc.) + `author`/`license`.
- Used by: `places.json` photo objects (`src: assets/photos/v3/<id>.webp`) rendered by
  `assets/destination-photos.js` on the Outzide map; production serves them at
  `https://www.zaylist.com/outzide-map/assets/photos/v3/<id>.webp` (+ `-640` variant).
  The sandbox preview rewrites its `/dest/…` URLs to these same production URLs.
- Coverage: **143 of 385 places have a photo record**, resolving to the 140 distinct
  files (see aliases below). **242 places have NO photo at all** — on the map/cards
  they fall back to their motif art (§1e); in the sandbox they render the contour fallback.

### 1b. SVG overlays for v3 photos — IN USE
- Where: `…/assets/photos/v3/overlays/`
- What: **440 .svg files** = the same 140 ids × 3 sizes (luminous line-work overlay
  composited over the photo by `destination-photos.js`) **+ 20 single-size
  `<id>-nodes.svg` glow overlays** (bc-golden-ears, bc-stanley, cape-disappointment,
  dayuse-or-ecola, dayuse-or-oswald-west, dayuse-or-smith-rock, forest-park,
  fort-stevens, mount-tabor, silver-falls, winter-bachelor, winter-bc-grouse,
  winter-bc-whistler-blackcomb, winter-crystal, winter-meadows, winter-timberline,
  boating-wa-deception-pass, fishing-wa-green-lake, fishing-wa-lake-chelan,
  fishing-wa-lake-washington). The nodes layer renders only for top-ranked places
  (`rank <= 20` in the renderer).
- Every v3 photo has its overlay triplet — no photo lacks an overlay, no base
  overlay lacks a photo.

### 1c. Photo aliases — files doing double duty
Four places point their `photo.src` at another destination's file (all files exist):
- `usfs-5051010324` → `badger-lake.webp`
- `usfs-6015.004901` → `badger-lake.webp`
- `usfs-5000.005631` → `usfs-5004.005631.webp`
- `boating-wa-lake-sammamish-state-park-boating` → `fishing-wa-lake-sammamish.webp`
- **badger-lake is the odd one out: a photo file with no destination of its own**
  (no `badger-lake` place exists in `places.json`), yet IN USE as the photo for the
  two USFS places above.

### 1d. Older photo generation at `photos/` root — NOT IN USE
- Where: `site-live/client/public/outzide-map/assets/photos/` (loose files beside
  the `v3/`, `overlays/`, `blend/` subdirs)
- What: **120 destination ids × 3 sizes = 360 .webp files** — an earlier generation
  of the same catalog. Its id set is a strict subset of v3 (v3 adds 20 ids it lacks,
  e.g. bc-alice, bc-east-sooke, bc-nairn, memaloose, route-8579996, route-8600563).
- Evidence: `places.json` references only `assets/photos/v3/…` (1,164 references;
  zero bare `assets/photos/<id>.webp` references). Still deployed in the public
  folder, but nothing live points at it.

### 1e. Per-place motif SVGs — IN USE (cross-note)
- Where: `site-live/client/public/outzide-map/assets/motifs/places/`
- What: **388 .svg files**. All 385 places carry an `art` field
  (`assets/motifs/places/<id>.svg`) and every one resolves to a real file.
- Exceptions: the 6 `route-*` places' art fields resolve to shared files rather than
  their own id; **9 motif files are referenced by no place** in `places.json`:
  black-rock-city, highlands-resort, the-woods-guerneville, usfs-372926010602,
  usfs-5011.004621, usfs-5023.005631, usfs-5327010357, usfs-5444010324,
  usfs-5482010324 (art for destinations that were removed or never added).
- (Deep SVG/logo inventory is the sibling agent's file; motifs are logged here
  because they are the `art` layer of every destination card.)

### 1f. Blend card art — IN USE
- Where: `site-live/client/public/outzide-map/assets/photos/blend/`
- What: **20 .webp files** — dedicated card art (not the map photos) consumed by
  `assets/blend-art.js` (`BLEND_PHOTO` map) and the React cards via
  `client/src/lib/outzBlendedArt.ts`. All 20 files are referenced.
- Places with blend art (15): bc-garibaldi (garibaldi + hero wide), silver-falls
  (falls), rooster-rock (rooster + rooster-wide), dayuse-or-smith-rock-state-park
  (smithrock), usfs-5435010324 (trillium), usfs-6485821010602 (tamolitch),
  cape-disappointment (capedis), dayuse-wa-palouse-falls (palouse + palouse-wide),
  hurricane-hill (hurricane), sol-duc-falls (solduc + solduc-wide),
  usfs-5250.005571 (proxy), usfs-7682.004621 (tumalo + tumalo-wide),
  bc-brandywine (brandywine), cape-lookout (capelookout),
  dayuse-or-latourell-falls (latourell).

### 1g. Placeholder destination art — IN USE
- `site-live/client/public/placeholders/beach-rooster-rock.svg` and
  `beach-sauvie-island.svg` — referenced by `client/src/lib/eventPoster.ts` as
  poster placeholders.

---

## 2. Outzide destination photos — sandbox copies

- Where: `new-zaylist-build/public/dest/`
- What: **19 destinations × 2 sizes = 38 .webp files** (`<id>.webp`, `<id>-640.webp`):
  bagby-hot-springs, beacon-rock, cape-lookout, forest-park, fort-stevens,
  hoyt-arboretum, memaloose, mount-tabor, powell-butte, rooster-rock,
  route-8569148, route-8579664, route-8579996, route-8580755, route-8594524,
  route-8600563, sauvie-island, silver-falls, stub-stewart.
- Status: **IN USE** (sandbox). All 19 ids exist in production's v3 set; the files
  are copies of the production photos (byte-identical to what zaylist.com serves).
  They are the sculpted-v3 photos, **not** screenprint conversions — no conversion
  has ever shipped in the sandbox. The other 366 sandbox destinations render the
  contour fallback.
- Also in the sandbox public root: `home-globe/` (holograms.webp, ponies-vines.webp,
  portland-city-beam-density.png — ported production globe assets, IN USE),
  `brand/` (worldmark assets, IN USE), `you/avatar.jpg` (IN USE).

---

## 3. The screenprint conversion workshop (Nov 23 recipe + Nov 29 rounds)

The Nov 23 engraved/Xerox screenprint recipe that the Outzide card redesign stands
on. **Nothing from this section has ever shipped** — production and the sandbox both
still show the sculpted-v3 photos. Statuses are NEVER IN USE unless noted as the
reference of record.

### 3a. Recipe + trial ground
- Recipe: `user/files/outzide-photo-recipe.json` (the uploaded recipe of record).
- `outzide-destination-art/` — `PROMPT.md` (the recipe prompt), `CHECKS.md`,
  `trial/TRIAL-NOTES.md`.
- **Reference of record:** `outzide-destination-art/trial/reference-rooster-rock-screenprint-v1.png`
  — the approved Rooster Rock screenprint that anchors the recipe family.
- Trial generations (`outzide-destination-art/trial/`, 10 .webp + JSON sidecars):
  rooster-rock ×2 rounds, silver-falls ×4 (incl. trial4-overlay),
  smith-rock ×4 (incl. trial4-overlay). Recipe trials only — NEVER IN USE.

### 3b. Generated samples in `imagine_media/` — the Nov 29 sample rounds
- **Rooster Rock — sample of record is v3.** Three sample images
  (`media-generation-rooster-rock-screenprint-sampl-0-121d59ec….webp`,
  `-0-9b7cf433….webp`, `-0-c7aad611….webp`) with sidecars
  `…-screenprint-sample-…`, `…-sample-v2-…`, `…-sample-v3-…`: black ground,
  horizontal engraved orange cloud bands, rays removed. Status: reference of
  record; NEVER IN USE in any shipped surface.
- **Beacon Rock — sample APPROVED by Tucker (Nov 29).**
  `media-generation-beacon-rock-screenprint-sample-0-b49250a9-da25-40ee-80f8-b9ecf5f9c0da.webp`
  (cream engraved rock, halftone cloud bands, mesh, cyan line-wave water).
  Reference of record; NEVER IN USE in any shipped surface.
- **Silver Falls screenprint samples:** `…-silver-falls-screenprint-sampl-0-244aeafc….webp`
  (v1 — **REJECTED** by Tucker: "too weird in the ricks"; the hard horizontal
  orange stripe sky is out), `…-screenprint-v2-0-d9da2de6….webp`,
  `…-screenprint-v3-0-afe5dd5b….webp`. No final verdict on v2/v3. NEVER IN USE.

### 3c. Silver Falls treatment-pipeline outputs (`imagine_media/` root)
The from-the-original-photo treatment work (standing method: every ask starts at
the original photo):
- Sources: `day-raw.png` + `day2-raw.png` (~7 MB each, the original-photo raws),
  `clut-night.png` (107-byte night color-LUT strip).
- Outputs: `silver-falls-DAY.png`, `silver-falls-DAY-v2.png` (30% source blend),
  `silver-falls-blend30.png`, `silver-falls-NIGHT.png`, `silver-falls-NIGHT2.png`,
  `silver-falls-NIGHT-violet.png` (night palette: navy shadows / violet light).
- Generative variants: `…-silver-falls-day-from-original-0-458c81fa….webp`,
  `…-silver-falls-day-version-0-565b3e22….webp`,
  `…-silver-falls-night-from-origin-0-40732bbf….webp`,
  `…-silver-falls-night-scene-0-5ec99fce….webp` (night v1 — "too much but better"),
  `…-silver-falls-night-scene-v2-0-e2b4ffef….webp` (restraint pass, never
  explicitly confirmed), `…-silver-falls-night-version-0-e6b74b81….webp`,
  `…-silver-falls-summer-from-origi-0-d1bababb….webp`,
  `…-silver-falls-summer-scene-0-abfd1059….webp` (chained summer v1 — disliked,
  dropped).
- Status: none has a final verdict; the approved-direction summer redo failed at
  generation (service error, Nov 29) and is still owed. All NEVER IN USE.

### 3d. The four card-design directions (Nov 29) — generated, never picked
Generated in `imagine_media/` during the Nov 29 early hours (Rooster Rock test
place): A Poster First · B Field Plate · C Trail Pass · D Data Card. The
generation cluster on disk:
`media-generation-show-me-a-generated-image-of-a-0-799a1be7….webp`,
`media-generation-show-me-a-few-design-direction-0-d479abe9….webp`,
`media-generation-show-me-the-new-design-directi-0-26fa4c9e….webp`,
`media-generation-new-design-directions-design-s-0-42964ba4….webp`,
`media-generation-try-again-and-flat-please-i-ne-0-9e7dbfe3….webp`.
(The file↔direction-letter mapping is not recoverable from filenames alone.)
**Direction pick was never made. All NEVER IN USE.**
Related earlier direction sets in the same folder: `…-card-direction-1..4-…` and
`…-buttons-direction-1..4-…` webps (blend / blend-concept / redesign / on-theme) —
also NEVER IN USE.

### 3e. Rest of `imagine_media/`
513 files total (255 images + JSON sidecars). The bulk is section-logo generation
work (Afterz moon series, Outzide compass series, hybrid concepts, etc.) — that
family belongs to the logos/motifs inventory; noted here only for the count.

---

## 4. Placez imagery

### 4a. Business imagery in production — the `image_url` field
Snapshot DB `businesses` table: **162 businesses; only 40 have an `image_url`.**
- 39 of the 40 are local logo PNGs: `/directory-logos/<Name>.png`
  (e.g. Hawks_PDX.png, Pink_Ponies.png, Yes_Coach_Productions.png) — served from
  `site-live/client/public/directory-logos/`. These double as the Placez card
  imagery in production. (The logo system itself — 147 finished white SVGs in the
  sandbox at `new-zaylist-build/public/directory-logos/` — is the sibling agent's
  inventory; cross-noted here because production's card image and the logo are
  the same asset family.)
- 1 external: `https://www.pdxgmc.org/wp-content/uploads/2017/04/PGMC-Logo.png`.
- **122 of 162 businesses have NO image at all** — their cards render without
  storefront art. There is no separate storefront-photo library on disk:
  `site-live/client/public/card-art/` holds only `motif-recipes.json` and
  `network-stacks/` (7 .webp card-stack layers: a-front/a-middle/a-back,
  b-front/…), IN USE as card decoration, not per-place art.

### 4b. Site heroes and home imagery (production public root)
- `site-live/client/public/home/festival-posters-wall.jpg` — IN USE
  (referenced by `client/src/components/AuthModal.tsx`).
- `site-live/client/public/home/flyers/certified-freak-block-party.jpg` — the home
  flyer wall's one flyer file (a second copy of the same poster also lives in
  `posters/`, where the event record points). IN USE.
- `site-live/client/public/home/zaylist-wordmark-filled.png` +
  `zaylist-wordmark-white.png`, `home/hero-loop.mp4`,
  `home/gifting/gift-boxes.jpg`, `home/hausing/room-forming.jpg` — home-page
  imagery, served from the public root.
- `site-live/client/public/gift-with-pride-hero.jpg`, `pdx-skyline-neon.jpg`,
  `tucker-yes-coach.jpg`, `tucker-yes-coach-2.jpg` — **no references found** in
  `client/src` or the Outzide HTML: NOT IN USE (still deployed).
- `og-preview.jpg` / `og-preview.png` + `og/` — social-share images at the root.

---

## 5. Event posters

Source of truth: snapshot DB `events.poster_image_url` — **425 events, 111 have a
poster** (90 local files, 21 external URLs on venue/CDN hosts — cdn.prod.web…,
velvetropepd…, holocene…). **314 events have no poster** (posterless fallback).
Every locally referenced poster file exists on disk — zero broken references.

### 5a. `site-live/client/public/posters/` — IN USE
- **63 image files** at the top level (Badlands series, Portland Pride set,
  cc-slaughters set, transocial set, darcelle-xv set…). **60 of 63 are referenced**
  by at least one event record.
- Referenced by nothing in the snapshot: `darcelle-xv-cars-rising-star.jpg`,
  `lavender-rain-pride-2026.png`, `oslc-leather-contest-2026.png` — NOT IN USE.
- Archive subdirectories (not event-referenced): `camp/` 7 files,
  `stank-slides/` 11 files, `tucker-archive/` 32 files — NOT IN USE (archive).

### 5b. `site-live/client/public/event-posters/`
- Root: `little-shop-of-ponies-2026.jpeg` — IN USE (referenced by an event).
- `approved-2026-09-28/` — **11 posters** (big-trans-comedy.jpg,
  dahlia-belle-affirmed.jpg, dapperlesque.jpg, dyke-nite.webp, fright-night.jpg,
  haunted-honey.webp, pdx-rated.webp, qdoc.jpg, shock-show-in-space.png,
  stage-fright.webp, witches-ball.webp). **6 are referenced** by event records
  (big-trans-comedy, dahlia-belle-affirmed, dapperlesque, dyke-nite, fright-night,
  pdx-rated). **5 are referenced by nothing**: haunted-honey.webp, qdoc.jpg,
  shock-show-in-space.png, stage-fright.webp, witches-ball.webp — NOT IN USE.
- `audit-2026-09-28/` — **28 files** (cc-*.png venue submissions, hawks-*.png,
  existing-78/106/108 captures, betty.jpg, dyke-0.png…). Referenced by **zero**
  event records and zero code; the only pointer is the audit record itself
  (`site-live/server/posterAudit20260928.json`). An audit workspace drop —
  NEVER IN USE on the site.

---

## 6. Artifact imagery (`ts-spaces/`)

31 artifact sources live in `ts-spaces/`; their trees carry large image counts,
but most are build/vendor/audit-screenshot bulk. The image families that matter:
- `ts-spaces/muse-s-solve-second-take/assets/` — the approved design's section
  banner artworks — 11 section banners: `banner-afterz.webp`,
  `banner-eventz.webp`, `banner-glitz.webp`, `banner-houz.webp`,
  `banner-mizzed.webp`, `banner-needz.webp`, `banner-outzide.webp`,
  `banner-placez.webp`, `banner-ridez.webp`, `banner-scenez.webp`,
  `banner-zaydark.webp`, plus `icon.webp`.
  These are the design reference the sandbox build was matched against; the
  artifact's image files themselves were **not** imported into the build
  (the build ported production code/assets). NOT IN USE by any shipped surface.
- `ts-spaces/placez-slider-pager-blended-concepts/` — the blended pager demo's
  imagery + `audits/` screenshot runs. Demo-only; NOT IN USE (its public share
  link serves an old build).
- `ts-spaces/expanded-event-card-two-blend-options/` (430 image files),
  `every-card-one-family/` (216), `five-map-drawers-three-directions/` (285),
  `outzide-in-the-otherways-template/` (111) — card/drawer demo imagery and
  audit captures. Demo-only; NOT IN USE.
- `ts-spaces/logo-picks/` (405 images across 8,977 files) — logo selection work;
  sibling inventory's territory, noted for the count.

---

## 7. Tucker's uploads that carry artwork (`user/files/`)

443 image files, nearly all UUID-named phone screenshots. The ones identified as
artwork/reference carriers (from the work record):
- The six "Things i like" production screenshots (Nov 29) — the Outzide open-card
  ingredient reference (shield pin, full-bleed art, counters on the gradient,
  torn edge): file prefixes `80C9190D`, `9D522721`, `13D76DCC`, `480F6809`,
  `DE8E8480`, `03564778`.
- Five production screenshots sent as art-direction inspiration (Nov 29, 04:43) —
  explicitly inspiration, NOT a standard.
- `07052F7B…` — production zaylist.com home on his phone (the worldmark-scale
  reference). `FA0516BD…` — the approved Second Take artifact's Home (dock form
  reference). `B8CC69BB…` + `F8A3E8B6…` — production top-bar and counter-bar/dock
  crops (style references for the restyle).
- `outzide-photo-recipe.json` — the screenprint recipe itself (see §3a).
All are reference material — NOT IN USE as shipped assets.

---

## 8. Callouts

- **Destinations with photos but no art treatment:** all 140 v3 destinations have
  the sculpted-v3 treatment + SVG overlay; **none** has a shipped screenprint
  conversion. The screenprint recipe has only ever been applied to Rooster Rock,
  Beacon Rock, Silver Falls, and Smith Rock — as trials/samples (§3), none shipped.
- **Destinations with no photo at all:** 242 of 385 places (motif art only in
  production; contour fallback in the sandbox).
- **Art with no destination:** `badger-lake.webp` (+ overlay triplet) — no
  badger-lake place exists, but the photo works as two USFS places' image (§1c);
  9 motif SVGs for places that don't exist (§1e); the older 360-file photo
  generation (§1d) — superseded, unreferenced, still deployed.
- **Approved samples of record:** Rooster Rock screenprint **v3** (print sample
  of record); Beacon Rock screenprint sample (approved); the Nov 23
  `reference-rooster-rock-screenprint-v1.png` (recipe anchor). Silver Falls v1
  rejected; day/night/summer set has no final verdict; the summer redo is owed.
- **Generated but never used:** the four Outzide card directions A–D (pick never
  made), the card/buttons direction sets, all trial rounds, all Silver Falls
  variants. Nothing in `imagine_media/` or `outzide-destination-art/` has ever
  shipped.
- **Posters orphaned:** 5 approved posters + 3 `posters/` files + 28 audit files
  referenced by nothing; 314 of 425 events have no poster at all.
- **Placez gap:** 122 of 162 businesses have no image; production's only business
  imagery is the logo family doubling as card art.

## 9. Counts

| Family | Files | Status |
|---|---|---|
| Production v3 destination photos | 420 (140 ids × 3) | IN USE |
| v3 SVG overlays (+20 nodes) | 440 | IN USE |
| Older photo generation (`photos/` root) | 360 (120 ids × 3) | NOT IN USE |
| Blend card art | 20 (15 places) | IN USE |
| Motif place SVGs | 388 (9 unreferenced) | IN USE |
| Sandbox dest copies | 38 (19 ids × 2) | IN USE (sandbox) |
| Screenprint trials (`outzide-destination-art/`) | 10 webp + 1 reference png | NEVER IN USE (reference of record) |
| Screenprint samples + Silver Falls set (`imagine_media/`) | 7 screenprint samples; 6 named SF outputs + 9 generative SF variants | NEVER IN USE (2 approved as references) |
| Card direction generations | 5 (Nov 29 cluster) + 8 earlier direction webps | NEVER IN USE |
| Event posters — `posters/` | 63 files + 50 in archive subdirs | 60 IN USE / 3 NOT IN USE / archives NOT IN USE |
| Event posters — `event-posters/` | 1 + 11 approved + 28 audit | 7 IN USE / 5 NOT IN USE / 28 NEVER IN USE |
| Events with a poster (DB) | 111 of 425 (90 local, 21 external) | IN USE |
| Businesses with an image (DB) | 40 of 162 (39 local, 1 external) | IN USE |
| `imagine_media/` total | 513 files (255 images) | workshop — see §3 |
| `user/files/` images | 443 | reference only |
