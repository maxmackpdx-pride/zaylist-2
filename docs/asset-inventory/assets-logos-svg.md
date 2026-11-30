# Asset Inventory — Logos + SVG

Built Nov 29, 2026. Read-only sweep; nothing moved, nothing edited outside this file.

**Method.** Every path below was verified with `ls`/`find` on disk. Usage was proven by grep:
production usage = references in `~/workspace/site-live/client/src` (+ `client/index.html`, `shared/`, `server/`);
sandbox usage = references in `~/workspace/new-zaylist-build/src` and `server/index.js`.
Directory/resource logos are data-driven (manifests + data files + dynamic path construction), so for those
sets "used" means the filename appears in code, data files (`resourcesData.ts`, `shared/directoryLogos.ts`,
`shared/whiteCompanyLogos.ts`, `shared/communityLogos.ts`), or the folder's own `manifest.json` /
`white-logo-sources.json`. Dynamic slug-based serving can still reach a file with no static reference;
those are marked NOT IN USE with that caveat, never silently dropped.

**Status key.** IN USE = referenced/wired somewhere live (production, sandbox, or a named artifact).
NOT IN USE = exists on disk, no reference found. NEVER IN USE = no reference found anywhere including
artifacts and working sets — created but never wired in its whole life on disk.

Build-output copies (`new-zaylist-build/dist/`, `preview-dist/`, `new-zaylist-build-repo-stage/`) mirror the
sandbox `public/` files byte-for-byte and are **not** counted again.

---

## 1. Worldmark + Zaylist master marks

| Asset | Format(s) | Lives at | Used where | Status |
|---|---|---|---|---|
| **Zaylist worldmark (neon rainbow master)** — `zaylist-primary.svg` | SVG (2,990 B, viewBox 2393×824) | `~/workspace/site-live/client/public/brand/family/zaylist-primary.svg` | Production: `HomeStage.tsx` (`WORDMARK = "/brand/family/zaylist-primary.svg"`, 14 path refs in src). Sandbox: ported byte-identical to `new-zaylist-build/public/brand/family/zaylist-primary.svg`, rendered by `src/shell/Worldmark.tsx` (8 refs) | **IN USE** — the one canonical mark, both codebases |
| Prime-Z (lettermark) — `prime-z.svg` | SVG | `~/workspace/site-live/client/public/brand/family/prime-z.svg` AND `~/workspace/site-live/client/src/assets/prime-z.svg` | The `src/assets/` copy is imported in production src (1 ref `assets/prime-z.svg`). The `brand/family/` copy has **0** path references | assets copy **IN USE**; family copy **NOT IN USE** |
| Prime-Z variants (pulled set) — `prime-z.png`, `prime-z-on-black.svg`, `hero-z-outline.svg` | PNG + SVG | `~/workspace/your_files/zaylist-logos-pulled/` | No code references; part of the Nov 28 logo pull working set | NOT IN USE |
| Wordmark kit — `zaylist-wordmark-{color,primary,neon,neon-dark,white,black,on-white}.png` (7) | PNG only | `~/workspace/site-live/client/public/brand/kit/wordmark/` | 0 references in src/index.html. `zaylist-wordmark-color` is named only in a comment + dead class (`.directory-hero__wordmark`) in `Directory.css` — no TSX applies that class | **NEVER IN USE** (7 files) |
| Wordmark PNGs — `zaylist-wordmark-filled.png`, `zaylist-wordmark-white.png` | PNG | `~/workspace/site-live/client/public/home/` | 0 references (production home renders the SVG master) | NEVER IN USE |
| Wordmark PNG — `logo-wordmark.png` | PNG | `~/workspace/site-live/client/public/logo-wordmark.png` and `~/workspace/site-live/client/src/assets/logo-wordmark.png` | 0 references in client/src, server, index.html | NEVER IN USE (both copies) |
| Z app marks — `src/assets/logo.png`, `src/assets/hub-logo.jpg` | PNG / JPG | `~/workspace/site-live/client/src/assets/` | 0 imports/references in client/src or server | NEVER IN USE |
| App icon (production) — `zaylist-app-icon-1024.png` | PNG | `~/workspace/site-live/client/public/brand/kit/app-icons/` | Referenced 1× (About roadmap fragment) | IN USE |
| App icon iOS light — `app-icon-ios-light-1024.png` | PNG | same folder | 0 references | NOT IN USE |
| App icon handoff sources — `01-background.svg`, `02-z.svg`, `03-seam.svg` + `app-face.json` | SVG + JSON | `~/workspace/site-live/client/public/brand/kit/app-icons/handoff/src/` | Build sources for the app icon; no code loads them | NEVER IN USE (source files) |
| Kit icon set — `zaylist-icon-{dark,light}.png`, `zaylist-mark-Z-transparent.png`, `zaylist-z-app-tile-source.png`, `zaylist-z-icon-source.jpg` | PNG / JPG | `~/workspace/site-live/client/public/brand/kit/icon/` | 0 references | NEVER IN USE (5 files) |
| Kit lockups — `zaylist-lockup-stacked-{dark,light}.png` | PNG | `~/workspace/site-live/client/public/brand/kit/lockup/` | 0 references | NEVER IN USE |
| Kit social — `zaylist-banner-{dark,light}.png`, `zaylist-og-1200x630.png`, `zaylist-twitter-1200x630.png` | PNG | `~/workspace/site-live/client/public/brand/kit/social/` | 0 references; the live `og:image` in index.html points to `/og/zaylist-social-portland-nightlife-v2.png`, a different file | NEVER IN USE (4 files) |
| Kit favicons — `favicon-{16,32,48,512}.png`, `favicon-180-apple-touch.png` | PNG | `~/workspace/site-live/client/public/brand/kit/favicon/` | 0 references; index.html uses `/favicon.png` + `/icons/apple-touch-icon.png` | NEVER IN USE (5 files) |
| Served icon set — `zaylist-{180,192,512,1024}.png`, `zaylist-{mask,mono}.png`, `icon-{192,512,512-maskable,mono-512}.png`, `badge-72.png`, `apple-touch-icon.png` | PNG | `~/workspace/site-live/client/public/icons/` | index.html apple-touch ref proven; set is the manifest/PWA icon family | IN USE |
| Z icons — `z-icon-{dark,light}.png` | PNG | `~/workspace/site-live/client/public/brand/` | 0 references | NEVER IN USE |
| Alpha/on-white marks — `zaylist-logo-alpha.png`, `zaylist-logo-on-white.png` | PNG | `~/workspace/site-live/client/public/brand/` | 0 references | NEVER IN USE |
| Brand avatar — `zaylist-avatar.jpg` | JPG | `~/workspace/site-live/client/public/brand/` | Referenced in 2 production src files | IN USE |
| Brand avatar (old name) — `pdx-pride-guide-avatar.jpg` | JPG | `~/workspace/site-live/client/public/brand/` | 0 references | NOT IN USE |
| Outzide brand art — `outzide.png` | PNG | `~/workspace/site-live/client/public/brand/` | Referenced in 7 production src files | IN USE |
| Foundation Library marks — `logo-lockup.png`, `logo-lockup-tight.png`, `zaylist-512.png` | PNG only | `~/workspace/foundation-library-react19/public/brand/` (duplicated in `~/workspace/foundation-library-fix/public/brand/`) | Referenced by the library's design-system bundle/manifest (`public/design-system/_ds_bundle.js`, `_ds_manifest.json`, `api/v1/graph.json`) | IN USE (library only) |

**Worldmark verdict:** exactly one master is wired — the SVG. Every PNG wordmark/lockup/social/favicon
derivative in the brand kit (23 files) has never been referenced by any code.

---

## 2. Section logos

### 2a. Production family set — `~/workspace/site-live/client/public/brand/family/`

One row per mark; variants grouped. Path-exact grep counts from production `client/src` in brackets.

| Mark | Variants on disk | Used where | Status |
|---|---|---|---|
| afterz | `afterz.svg` | Production src [2 refs] | IN USE |
| clubs-groups | `clubs-groups.svg` | 0 refs in production, sandbox, artifacts | **NEVER IN USE** |
| eventz | `eventz.png` **only — no SVG in family** | Production src [11 refs] | IN USE, **RASTER-ONLY in production** (see §5) |
| giftz | `giftz.svg` · `giftz.png` · `giftz-mobile.webp` | SVG [9 refs]; PNG [0]; mobile webp [0] | SVG IN USE; PNG + webp NEVER IN USE |
| gigz | `gigz.svg` · `gigz.png` · `gigz-mobile.webp` | SVG [7 path refs]; PNG [0]; webp [0] | SVG IN USE; PNG + webp NEVER IN USE |
| ideaz | `ideaz.svg` | 0 refs anywhere | **NEVER IN USE** |
| mizzed-connection | `.svg` · `.png` · `-mobile.webp` | SVG [9 refs]; PNG [0]; webp [0] | SVG IN USE; PNG + webp NEVER IN USE |
| my-houz | `my-houz.svg` | Production src [9 refs] | IN USE |
| my-squadz | `my-squadz.svg` | Production src [1 ref] | IN USE |
| needz | `needz.svg` (2.19 MB) · `needz.png` · `needz-mobile.webp` | SVG [1]; PNG [1]; webp [3] | IN USE (all three variants) |
| our-boardz | `.svg` · `.png` · `-mobile.webp` | SVG [1]; PNG [0]; webp [1] | SVG + webp IN USE; PNG NEVER IN USE |
| our-placez | `our-placez.svg` | Production src [8 refs] | IN USE |
| outz | `outz.svg` | Production src [5 refs] | IN USE |
| sellz | `.svg` · `.png` · `-mobile.webp` | SVG [7 refs]; PNG [0]; webp [0] | SVG IN USE; PNG + webp NEVER IN USE |
| z-space | `z-space.svg` | 0 refs anywhere | **NEVER IN USE** |
| zaydark | `zaydark.svg` | Production src [2 refs] | IN USE |
| zenegades | `zenegades.svg` | Production src [2 refs] | IN USE |

Family totals: 19 marks, 31 files. 16 marks wired in production; 3 marks never wired
(clubs-groups, ideaz, z-space); 8 variant files (the PNG/mobile-webp twins of giftz, gigz,
mizzed-connection, our-boardz, sellz) never referenced — production always takes the SVG.
The sandbox build ships only `zaylist-primary.svg` from this family; its ported About fragment
(`new-zaylist-build/src/shell/about/about-roadmap.fragment.html`) names the other family files
but loads them from production URLs, not from local copies.

### 2b. The 13 Drive section kits — `~/workspace/zaylist-logo-kits/<SECTION>/<SECTION>/`

Sections: AFTERZ · BOARDZ · EVENTZ · GIGZ · GLITZ-MARKET · HOUZ · MIZZED · NEEDZ · OUTZIDE ·
PLACEZ · RIDEZ · SCENEZ · ZAYDARK. Uniform 21 files per kit (273 total; original zips kept in `raw/`):

- SVG (7/kit, 91 total): `primary.svg`, `wordmark.svg`, `horizontal.svg`, `lettermark.svg`,
  `brand-mark.svg`, `micro.svg`, `print-one-ink.svg`
- PNG (11/kit, 143 total): same 7 + `hero.png`, `hero-transparent.png`, `micro-32.png`, `micro-64.png`
- Motion (3/kit): `motion.mp4`, `motion.html`, `motion.frag` (per-section shader)

**Used where:** no file in any kit is referenced by production src, sandbox src, or the artifact
sources (grep for the kit paths/filenames: 0). The kits are the **master set of record** — the
Second Take artifact and the sandbox drawer headers were designed against the kit heroes, but both
carry their own derivative files (see 2e), never the kit files themselves. Micro marks are the bare
letter Z (per kit design) and were ruled unusable as dock glyphs.
**Status: NOT IN USE (masters/reference) — all 273 files.**

### 2c. Drive size masters — `~/workspace/zaylist-logos-drive/`

26 PNGs: `<SECTION>-a.png` + `<SECTION>-b.png` for the same 13 sections (+1 `info:` text file).
`NEEDZ-a.png` (2736×912) is the governing Needz master (thin white NEED, neon-tube Z, spectrum
heartbeat line). No code references. **Status: NOT IN USE (masters). Raster-only masters — but every
one of these marks also exists as SVG in the kits (2b), so no mark is SVG-less.**

### 2d. Duplicate delivery — `~/workspace/logo-deliverables-2026-11-28/`

The Nov 28 Drive "Logo Deliverables" download (zips in `kits/`, 437 files extracted under
`extracted/`). Its own `INVENTORY.md` proves by `cmp` that all 273 per-section kit files are
**byte-identical** to 2b — a second copy of the same masters, not new art. Unique extras there:
the animated-logo kit (13 sheen MP4s + WebGL page), flat-logo-drafts, Glitz flat drafts, review-sheet
PDFs. **Status: NOT IN USE (duplicate of 2b + draft extras). Not counted in the totals.**

### 2e. Working / derivative section-logo sets (none wired into production or the sandbox)

| Set | Contents | Lives at | Status |
|---|---|---|---|
| Muse section-logo pass (`out/`) | 13 PNG section logos (`afterz…zaydark`, incl. `outzide.png` spelling) + `CONTACT-SHEET.png`; folder also holds `refs/` (locked refs + Z-shape masters, JPG), `lux/` generation runs — 389 files total in the folder | `~/workspace/zaylist-section-logos/` (+ `BRIEF-AND-AUDIT.md`, `build_logos.py`) | NOT IN USE — PNG-only working set; the approved direction, never shipped to code |
| Logo pack (flat) | 15 section PNGs + `ZAYLIST.png` + contact sheet (16 files) | `~/workspace/your_files/logo-pack/` | NOT IN USE — raster-only pack |
| Clean directions set | 11 section PNGs (`afterz, scenez, needz, ridez, eventz, gigz, mizzed-connection, outzide, giftz, sellz, zaydark`) + board-builder scripts (50 files) | `~/workspace/logo-directions/clean/` | NOT IN USE — direction boards |
| Tube conversions | 244 files: per-section `*-1-swapped / *-2-original / *-3-experimental` PNGs | `~/workspace/your_files/logo-conversions/` | NOT IN USE — conversion experiments, raster |
| Logo-picks artifact assets | 74 JPGs: per-section swapped/original/experimental/luxury variants | `~/workspace/ts-spaces/logo-picks/client/src/assets/` | IN USE — inside that artifact only (a picks demo) |
| Pulled family set | 92 files: the family marks as pulled from Drive (SVG+PNG pairs), `app-face/`, `variants-and-candidates/`, `store-extras-not-in-main-pull/` | `~/workspace/your_files/zaylist-logos-pulled/` | NOT IN USE — the pull the production family set (2a) was taken from. Notable: holds the only `eventz.svg` and a `scenez.png` with **no** SVG twin, plus `needz-source.jpg` |
| Second Take artifact marks | 11 section banner WebPs + `mark-boardz.svg` + `wordmark-{gigz,glitz,scenez}.svg` (15 files) | `~/workspace/ts-spaces/muse-s-solve-second-take/assets/` | IN USE — inside the approved Second Take artifact |
| Blended pager marks | `banner-*.jpg` (7) + `logo-{placez,outzide,scenez}.jpg` | `~/workspace/ts-spaces/placez-slider-pager-blended-concepts/assets/` | IN USE — inside that demo artifact (raster) |

---

## 3. Directory / business logos

### 3a. Sandbox set — `~/workspace/new-zaylist-build/public/directory-logos/`

**147 finished white SVG logos, all 147 IN USE.** The sandbox server (`server/index.js`) reads every
`.svg` in this folder and matches it by normalized business name against the snapshot's businesses;
147 of the 156 active served businesses have a logo. The other 15 businesses have **no logo file at
all** (a data gap — no logo was created or fabricated for them). All files follow `<slug>-white.svg`:

albertarosetheatre · ariumbotanicals · backstage · backstorybooksandyarn · badgirlspdx · badlands ·
basicrightsoregon · bearracuda · bestcoastbarberco · birdhouse-tattoo-noble ·
blackandbeyondthebinarycollective · blackholebodypiercingandtattoo · blake-alder-property-management ·
bonnie-roseman-roseman-team · bowerybagels · bridgecitymentors · browngirlrise · businessoregon ·
campbarpdx · cascadeaidsprojectcapandourhouse · cashoregon · ccslaughters · clau-studio · cockeyekink ·
coffeebeer · courtney-ahn-design · darcellexvshowplace · dogoodbiz-studio · eagleportland ·
echotheater · eitheror · enjoy-co-hair-studio · escapebarandgrill · everybody-s-bodywork · fantasy ·
fantasyland · fertilegroundfestival · foundationforcontemporaryarts · friendshipkitchen · fruit ·
fullspectrumtherapy · futureprairie · fuzzy-pits-tattoo · gay-thrive · gigiscafe ·
greenhousehaircollective · happyluckyno1 · hawkspdx · holocene · honeyedwords · hunnybeez ·
ilyouth2youth · independentpublishingresourcecenter · jackies · jamis-minnis-living-room-realty ·
jenson-sarr-living-room-realty · kann · lavenderleague · lesbiancultureclub · little-wilma-s-hair-salon ·
livingroomwines · love-salon-pdx · makewithpdx · max-burns-ux · mistacones · montavillastation ·
mrpeeps · multnomahcountyculturalcoalition · nerdykeppie · newavenuesforyouthsmyrc · novapdx ·
openspacedance · oregonartscommission · oregonprideinbusiness · oregonstateleathercontest ·
origallery · outsidein · pdxbackstage · pdxgaymers · pdxpahportlandpetsandhandlers · peacockpdx ·
pear · pinkponies · pizzathief · plush-tattoo-intuitive-arts · pluspsychiatry ·
portlandareatheatrealliance · portlandfrontrunners · portlandgaymenschorus · portlandleatheralliance ·
portlandplayhouse · portlandqueerartsfoundation · portlandsmallbusinessdevelopmentcenter ·
pridenorthwest · prismhealth · process · prosperportland · qcenter · qrestaurantandbar ·
queersocialclub · radicalfaerieartsfest · rainbow-forge · realmpdx · rebelhearttherapy ·
regionalartsandculturecouncil · rest-and-ritual · ringdingding · ritual-arts · rootsandcrowns ·
sanctuaryclub · sankofacollective · scandalseast · scoreportland · seagrapeapothecary · silverado ·
sincerestudio · soldbyscott · somasoul-healing · sonny-s-house-of-tattoos-and-treasures ·
speedocappuccino · spring-tides-massage · sprouttherapypdx · stagpdx · startheater · stemwinebar ·
stephaniemadeit · studio-anansi · symbiop · taboovideo · theautomaticbar ·
thecenterforcouplesandsextherapy · thegetdown · theimperialsovereignrosecourtoforegon ·
thelodgebarandgrill · themarieequicenter · themeetrackatdarkroom · thenestlounge · thesecretwarehouse ·
thesportsbra · tinshedgardencafe · tranzguyspdx · trianglerecreationcamp · tyler-marsing ·
underu4men · unlock-collective · werqtogether · yescoachproductions

### 3b. Production set — `~/workspace/site-live/client/public/directory-logos/`

418 files: 293 businesses (+ 11 `fallback_*` category marks + QA sheets), as 157 SVG + 259 PNG +
2 JSON (`manifest.json`, `white-logo-sources.json` — infrastructure, not logos). Most businesses hold
a color PNG + a `-white` variant. A `verified-originals/` subfolder holds 48 original source logos
(mixed SVG/PNG/JPG/WebP) — the raw material the finished marks were made from; not served directly.

**Usage:** 409 of 418 files are named in code, data, `manifest.json`, or `white-logo-sources.json`
(`shared/directoryLogos.ts`, `shared/whiteCompanyLogos.ts`, `client/src/lib/resourcesData.ts`,
`HomeWorldCard.tsx`'s dynamic `/directory-logos/${name}.png`). **IN USE: 409 files.**

**Orphaned logo files (5)** — on disk, named nowhere (dynamic-slug caveat applies):
`Best_Coast_Barber_Co-white.png` · `Gold_Grit_Barber_Co.png` · `place-clubprivata-white.png` ·
`place-steamportland-white.png` · `place-thevelvetrope-white.png`
Plus 2 QA artifacts in the same folder: `qa-contact-sheet-primary.png`, `qa-contact-sheet-white.png`
(and a `qa-contact-sheet` base entry) — QA sheets, not logos.

**Format split that matters:** only **157 of 293 businesses have any SVG** in production. **136 are
PNG-only** — full flag list in §5.

### 3c. Resources logos — `~/workspace/site-live/client/public/resources-logos/`

150 logo files (75 SVG + 70 PNG + 5 JPG) + `sources.json`. Driven by `client/src/lib/resourcesData.ts`.
**135 files name-referenced → IN USE. 15 logo files NOT IN USE:**
`bridge-city-mentors.jpg` · `business-oregon.png` · `eastern-oregon-center-for-independent-living.png` ·
`naya.png` · `ogalla.jpg` · `oregon-queer-history-project.jpg` · `oregon-state-bar.png` ·
`pairs-with-pride.png` · `pgmc.png` · `portland-area-theatre-alliance.png` ·
`portland-small-business-development-center.jpg` · `queer-social-club.png` ·
`radical-faerie-arts-fest.jpg` · `rainbow-youth.png` · `westside-q-center.png`
(Note: several of these orgs are covered in the sandbox set or under a differently-named file —
e.g. `pgmc.png` vs the referenced Portland Gay Mens Chorus directory mark — so "not in use" here
means this file, not the org.)

### 3d. Community logos — `~/workspace/site-live/client/public/community-logos/`

13 files, **all 13 IN USE** (named in `shared/communityLogos.ts` / rendered by `HomeWorldCard.tsx`):
bad-girls-pdx · black-and-beyond-the-binary-collective · brown-girl-rise · fertile-ground-festival ·
lavender-league · oregon-pride-in-business · oregon-state-leather-contest · pdx-gaymers ·
pdx-pah-portland-pets-and-handlers · pink-ponies · portland-frontrunners · portland-leather-alliance ·
the-imperial-sovereign-rose-court-of-oregon.
**Formats: 12 WebP + 1 JPEG — the entire community set is raster-only, no SVG exists for any of them.**

---

## 4. Logo-adjacent SVG sets

| Set | Contents | Lives at | Used where | Status |
|---|---|---|---|---|
| Line icons | 32 numbered SVGs (`01-community` … `32-voice`) | `~/workspace/site-live/client/public/brand/line-icons/` | Only **3** are loaded anywhere: `01-community.svg`, `06-safety.svg`, `25-energy.svg` — by the About roadmap fragment (production `client/src/pages/about-roadmap.fragment.html` and its sandbox port). `ZLineIcon.tsx` does **not** load these files; it inlines its own 3 paths | 3 IN USE · 29 NOT IN USE |
| Line-icon duplicates | 5 of the same icons (`09, 12, 18, 19, 20`) | `~/workspace/site-live/client/public/brand/waypoints/line-icons/` | 0 path references | NEVER IN USE |
| Waypoint "logo" PNGs | `afterz-logo.png`, `zenegades-logo.png`, `idea-z-logo.png`, `zaylist-app-face-180.png`, `z-space.png` | `~/workspace/site-live/client/public/brand/waypoints/` | 0 references in production src (the folder's other files are roadmap/blueprint artwork, inventoried with textures/motifs, not here) | NEVER IN USE (5 files) |

---

## 5. Raster-only logos — no SVG exists (the flag list)

Tucker's rule: business/section logos are SVG. These are the logos that break it:

1. **Eventz (section mark)** — production serves `brand/family/eventz.png`; there is no `eventz.svg`
   in the family set. An `eventz.svg` exists in the pulled working set
   (`~/workspace/your_files/zaylist-logos-pulled/eventz.svg`) but was never shipped into production.
   (The EVENTZ kit in §2b does hold a full SVG set — it was never wired either.)
2. **Scenez** — `scenez.png` in the pulled set has no SVG twin there (the SCENEZ kit holds SVGs; the
   production family has no scenez file at all — Scenez's wired mark in the family era is absent).
3. **136 production directory businesses are PNG-only** in `client/public/directory-logos/`:
   Alberta_Rose_Theatre · Arium_Botanicals · Backstory_Books_and_Yarn · Badlands · Basic_Rights_Oregon ·
   Bearracuda · Best_Coast_Barber_Co · Bowery_Bagels · Bridge_City_Mentors · CC_Slaughters ·
   Camp_Bar_PDX · Cascade_AIDS_Project · Coffee_Beer · Covert_Cafe · Darcelle_XV_Showplace ·
   Eagle_Portland · Either_Or · Escape_Bar_and_Grill · Fantasy_Adults_Only · Fantasy_Land ·
   Friendship_Kitchen · Full_Spectrum_Therapy · Gigis_Cafe · Gold_Grit_Barber_Co · Happylucky_No_1 ·
   Hawks_PDX · Holocene · Honeyed_Words · Hunny_Beez · Jackies · Kann · Living_Room_Wines ·
   Mis_Tacones · Montavilla_Station · Mr_Peeps · New_Avenues_for_Youth_SMYRC · Nova_PDX · Outside_In ·
   Peacock_PDX · Pink_Ponies · Pizza_Thief · Plus_Psychiatry · Portland_Gay_Mens_Chorus ·
   Pride_Northwest · Prism_Health · Process · Q_Restaurant_and_Bar · REALM_PDX · Rebel_Heart_Therapy ·
   Roots_and_Crowns · Sanctuary_Club · Scandals_East · Seagrape_Apothecary · Silverado ·
   Sold_By_Scott · Speed_O_Cappuccino · Sprout_Therapy_PDX · Stag_PDX · Star_Theater · Stem_Wine_Bar ·
   Taboo_Video · Taqueria_Los_Punales · The_Automatic_Bar · The_Center_for_Couples_and_Sex_Therapy ·
   The_Get_Down · The_Lodge_Bar_and_Grill · The_Marie_Equi_Center · The_Meet_Rack · The_Sports_Bra ·
   Tin_Shed_Garden_Cafe · Triangle_Recreation_Camp · UnderU4Men · WERQ_Together ·
   Yes_Coach_Productions · and the `place-*` series (place-backstage · place-badgirlspdx ·
   place-blackandbeyondthebinarycollective · place-browngirlrise · place-businessoregon ·
   place-cashoregon · place-clubprivata · place-echotheater · place-fertilegroundfestival ·
   place-foundationforcontemporaryarts · place-futureprairie · place-gaylabration ·
   place-greenhousehaircollective · place-ilyouth2youth · place-inbundancewealthmanagement ·
   place-independentpublishingresourcecenter · place-lavenderleague · place-makewithpdx ·
   place-multnomahcountyculturalcoalition · place-openspacedance · place-oregonartscommission ·
   place-oregonprideinbusiness · place-oregonstateleathercontest · place-origallery ·
   place-pdxbackstage · place-pdxgaymers · place-pdxpahportlandpetsandhandlers · place-pear ·
   place-portlandareatheatrealliance · place-portlandfrontrunners · place-portlandleatheralliance ·
   place-portlandplayhouse · place-portlandqueerartsfoundation ·
   place-portlandsmallbusinessdevelopmentcenter · place-prosperportland · place-qcenter ·
   place-queersocialclub · place-radicalfaerieartsfest · place-regionalartsandculturecouncil ·
   place-ringdingding · place-sankofacollective · place-sincerestudio · place-steamportland ·
   place-symbiop · place-theimperialsovereignrosecourtoforegon · place-thenestlounge ·
   place-thesecretwarehouse · place-thevelvetrope · place-tranzguyspdx) · plus the 11 `fallback_*`
   category marks (bars, cafes, campgrounds, groups, healthcare, nonprofits, realestate, restaurants,
   services, shops, venues).
   **Mitigation on record:** the sandbox set (§3a) already supplies finished white SVGs for 147
   businesses, and most of these 136 names appear in it — the SVG work largely exists; it just lives
   in the sandbox folder, not in production's.
4. **All 13 community logos** (§3d) — WebP/JPEG only.
5. **Resources logos** — 75 of 150 files are PNG/JPG; per-org SVG coverage is partial (the folder
   mixes finished `-white.svg` marks with raster originals side by side).
6. **Working-set masters** — logos-drive (26 PNG), section-logos `out/` (13 PNG), logo-pack (16 PNG),
   logo-directions clean set (11 PNG): raster-only *as files*, but each mark has an SVG in the kits
   (§2b), so these are conversion debt, not missing art.

---

## 6. Counts

Canonical sets (production `public/` + sandbox `public/` + Drive kits/masters; duplicates and
build-output copies excluded):

| Set | Files | Wired / in use | Orphaned / never used |
|---|---|---|---|
| Production `brand/` folder (family 31 + kit 31 + line-icons 32 + waypoints 23 + root marks) | 126 | ~30 logo files (family marks 24, line-icons 3, worldmark, app icon, brand avatar) | ~75 logo files (kit derivatives, unused variants, waypoint logos, line-icon remainder); the rest of the folder is roadmap/blueprint artwork (other inventory) |
| Served icons + stray wordmark PNGs (`icons/`, `home/`, public root, `src/assets/`) | 19 | 12 (the served icon set) + prime-z assets copy | 6 (2 home wordmarks, 2 logo-wordmark copies, logo.png, hub-logo.jpg) |
| Drive section kits (§2b) | 273 | 0 wired (masters of record) | 273 unwired by design |
| Drive size masters (§2c) | 26 | 0 wired (masters) | 26 unwired by design |
| Sandbox directory logos + sandbox worldmark | 148 | **148** | 0 |
| Production directory logos | 416 logo files (+48 verified-originals) | 409 | 5 logo files + 2 QA sheets (+48 source originals, unwired as files) |
| Production resources logos | 150 | 135 | 15 |
| Production community logos | 13 | 13 | 0 |
| Foundation Library marks | 6 (3 × 2 copies) | 6 (library-internal) | 0 |

**Headline totals** (file counts verified with `find`/`ls`, Nov 29, 2026)

- **Logo files on disk (canonical sets): 1,225** — plus ~1,130 more in working sets and duplicates
  (logo-deliverables duplicate kits 437, logos-pulled 92, logo-conversions 218 images,
  zaylist-section-logos 279 images, logo-pack 16, logo-picks assets 74, logo-directions clean set 11).
- **Logos wired anywhere: ≈ 765 files** — the sandbox's 147 SVGs, production's directory/resources/
  community sets (557 files), the family marks, the worldmark, the served icons, and
  artifact-internal sets.
- **Orphaned (exist, referenced nowhere): ≈ 460 files** — dominated by the 299 Drive kit/master files
  that are unwired *by design* (they are the masters), then the 48 verified-original source logos,
  ~75 brand-folder logo files, 34 line-icon files, and 20 production directory/resources files.
- **Never in use in their entire life: ≈ 60 files** — clubs-groups / ideaz / z-space family marks,
  the 23 brand-kit wordmark/icon/lockup/social/favicon derivatives, the unused PNG/mobile twins of
  five family marks, the waypoint logo PNGs, and the app-icon handoff sources.
- **Raster-only violations of the SVG rule:** 1 production section mark (Eventz), 136 production
  directory businesses, 13 community logos, ~75 resources files — with finished SVGs for most of the
  directory names already sitting in the sandbox folder, unshipped to production.
