# Asset Inventory — Avatars + Avatar Rings (incl. Flag Rings)

Compiled Nov 29, 2026. Read-only sweep of: `~/workspace/site-live` (production),
`~/workspace/new-zaylist-build` (2.0 sandbox), `~/workspace/ts-spaces/`,
`~/workspace/zaylist-logo-kits/`, `~/workspace/user/files/`, `~/workspace/imagine_media/`,
`~/workspace/profile-images/`, `~/workspace/avatars/`. Searched by filename and by
content grep (`avatar`, `ring`, `flag`, `avatarRing`, `data-ring`) across source trees.

Status key — **IN USE**: a live reference was found. **NOT IN USE**: the asset exists
but no reference was found in production src/server/shared, sandbox src, or artifacts
after grepping. **NEVER IN USE**: no reference found anywhere and the asset lives
outside every app/public tree.

---

## 1. The ring system (core records)

| Name | What it is | Where it lives | Where it is USED | Status |
|---|---|---|---|---|
| `avatarRings.ts` — `AVATAR_RING_OPTIONS` + `AVATAR_EMOJI_OPTIONS` + `normalizeAvatarRing()` | The single source of truth: 18 ring IDs (none + 16 flag variants + chain) and 22 avatar choices. Unknown/unset ring values normalize to `"progress"` | `~/workspace/site-live/shared/avatarRings.ts` | Imported by AvatarEditor, PrideGlowNudge, UserAvatar, DashboardProfileEditor, server `ogCards.ts`, `outzFeed.ts`, housing store | IN USE |
| `UserAvatar.tsx` | The renderer: photo → illustrated avatar → initial fallback; sets `data-ring`, glow shimmer, chain padlock badge | `~/workspace/site-live/client/src/components/UserAvatar.tsx` | Everywhere avatars render: Nav, AttendanceCluster, EventChatPanel, EventModal, IdentityPeek, ThreadAvatar, HouseholdStack, HubProfile, board cards, admin | IN USE |
| Ring CSS recipe (`.user-avatar[data-ring]::before`) | Conic-gradient ring + `pdxaShimmer` sweep + `avatar-glow-breathe`; stills under reduced-motion and `html.calm-mode` (HubSettings note: "Flag rings stay" in calm mode) | `~/workspace/site-live/client/src/index.css` lines ~5394, 5525–5568 | All `UserAvatar` renders site-wide | IN USE |
| `AvatarEditor.tsx` | Ring picker + photo crop editor; renders every `AVATAR_RING_OPTIONS` entry as a selectable ring button ("SAVE RING" / "SAVE CROPPED AVATAR") | `~/workspace/site-live/client/src/components/AvatarEditor.tsx` | Mounted by `DashboardProfileEditor.tsx` (dashboard profile editing) | IN USE |
| `PrideGlowNudge.tsx` | One-time nudge prompting members who haven't picked a glow ring / avatar; contains a second full ring picker | `~/workspace/site-live/client/src/components/PrideGlowNudge.tsx` | Production app shell (member onboarding nudge) | IN USE |
| DB fields `avatar_ring` (default `"none"`), `avatar_choice` (default 1) | Per-user storage for ring + avatar choice | `~/workspace/site-live/shared/schema.ts` lines 403–404; read/written via server storage + `server/housing/store.ts` | Production API/profile payloads everywhere | IN USE |
| OG/profile-share ring renderer | Server-side recipe: renders the member's flag ring glowing around the outer edge of their profile share image (sharp) | `~/workspace/site-live/server/ogCards.ts` (`renderPublicProfileArtwork`, imports `normalizeAvatarRing`) | Production profile share/OG cards | IN USE |
| `ThreadAvatar.tsx` | Inbox wrapper: passes the party's ring (or a thread override ring) into `UserAvatar`; anonymous/masked threads forced to ring `none` | `~/workspace/site-live/client/src/components/inbox/ThreadAvatar.tsx` | InboxOverlay thread list | IN USE |
| Household flag-ring rule | Code rule, not an asset: household members render with their flag ring; off-platform housemates get `avatarRing: "none"` ("no account, so no flag ring") | `~/workspace/site-live/client/src/components/ds/HouseholdStack.tsx` line ~73 | Hoüz household stacks | IN USE |
| Flag color tokens | `--flag-red/orange/yellow/green/blue/violet`, `--flag-trans-blue/pink/white`, `--flag-brown/black`; `--grad-flag` feeds the rainbow seam (ds Divider) | `~/workspace/site-live/client/src/components/ds/tokens/colors.css` lines 65–81; `resources.css` | Design-system tokens, seam/divider | IN USE |
| `avatarRings.d.ts` (×2) | Compiled type output of the registry | `~/workspace/site-live/dist/public/profile-objects/v1/types/shared/` and `~/workspace/site-live/dist/profile-objects/v1/types/shared/` | Build artifacts of the row above | IN USE (generated) |

---

## 2. FLAG RINGS — every variant that exists

All 16 flag variants are **code-only**: each is one conic-gradient line in
`~/workspace/site-live/client/src/index.css` (lines 5525–5542), keyed by the ring ID in
`shared/avatarRings.ts`. There are **no flag-ring image files** anywhere. Every variant
below is selectable in both pickers (AvatarEditor, PrideGlowNudge) and renders anywhere
`UserAvatar` appears — status IN USE applies to all 16 unless noted. Conic stops are
quoted exactly as written in the CSS; several are stylized blends of the flag's colors
rather than the flag's exact stripe set (noted per row).

| Ring ID | Label (picker) | Conic stops (index.css) | Fidelity note |
|---|---|---|---|
| rainbow | Rainbow Pride | #E40303, #FF8C00, #FFED00, #008026, #24408E, #732982 | 6-stripe pride colors (blue/violet are darker house shades) |
| progress | Progress Pride | #E40303, #FF8C00, #FFED00, #008026, #24408E, #FFFFFF, #F6A9B8, #55CDFC, #784F17 | Rainbow + white/pink/blue/brown chevron colors folded into the ring. **Also the system default**: `normalizeAvatarRing` falls back to `progress` for any unset/unknown value |
| lesbian | Lesbian | #D52D00, #FF9A56, #FFFFFF, #D362A4, #A30262 | Exact 5-stripe sunset flag colors |
| gay-men | Gay Men | #078D70, #26CEAA, #FFFFFF, #98E8C1, #5BCEFA | Blend of the green/white/blue gay-men flag |
| bisexual | Bisexual | #D60270, #9B4F96, #0038A8 (weighted 2-1-2) | Exact bi flag colors + proportions |
| transgender | Transgender | #5BCEFA, #F5A9B8, #FFFFFF (mirrored) | Exact trans flag colors |
| nonbinary | Nonbinary | #FCF434, #FFFFFF, #9C59D1, #333333 | Exact NB flag colors |
| pansexual | Pansexual | #FF218C, #FFD800, #21B1FF | Exact pan flag colors |
| genderfluid | Genderfluid | #FF76A4, #FFFFFF, #C011D7, #333333, #2F3CBE | Exact genderfluid flag colors |
| genderqueer | Genderqueer | #B57EDC, #FFFFFF, #4A8123 | Exact genderqueer flag colors |
| intersex | Intersex | #FFD800 with #79007F band | Yellow + purple (the flag's ring motif flattened into stops) |
| asexual | Asexual | #A3A3A3, #FFFFFF, #810081, #C060C0 | Deviates: no black stripe; adds a pink (#C060C0) the ace flag doesn't have. CSS comment groups it under "dark flags" leaning on the bright band |
| aromantic | Aromantic | #3DA542, #FFFFFF, #ABABAB, #5ecf66 | Deviates: no black stripe; green order differs from the canonical aro flag |
| agender | Agender | #BABABA, #FFFFFF, #B4F8C8 | Grey/white/green of the agender flag (center-weighted) |
| leather | Leather Pride | #444444, #FFFFFF, #0000FF, #6688ff | Stylized nod only — canonical leather flag is 9 black/blue/white stripes + red heart; ring is a grey/white/blue blend |
| bear | Bear | #623818, #FEEF9C, #a06030 | Stylized blend — canonical bear flag has 7 stripes (brown→black) |
| chain | Chain & Padlock (not a flag) | conic metallic #8a919c, #dfe5ee, #5f6670, #c8d0dc + a LockKeyhole padlock badge rendered by `UserAvatar` | Metal chain ring; the only variant with an extra glyph |

Plus `none` — "No Glow", the DB default and the forced value for anonymous/off-platform faces.

**Does any code render them today?** Yes — production. `UserAvatar` is rendered with a
user's stored `avatarRing` across nav, events, chat, inbox, hub, housing, board, and
admin surfaces (call sites verified in Nav.tsx, AttendanceCluster.tsx,
EventChatPanel.tsx, EventModal.tsx, IdentityPeek.tsx, HubPersonRow/HubProfile,
AdminUserIdentity.tsx, GiftListingCard/SellzListingCard, HousingCards/HousingWell).
The 2.0 sandbox renders **none** of them (see §4).

---

## 3. Avatar faces (choices + photos)

| Name | What it is | Where it lives | Where it is USED | Status |
|---|---|---|---|---|
| Avatar choices 1–6 (Cyan Cat, Magenta Butterfly, Neon Snake, Violet Moon, Orange Flame, White Lightning) | Icon avatars: token bg color + lucide glyph (Cat, Bug, Worm, Moon, Flame, Zap via `AvatarChoiceIcon.tsx`) | Defined in `shared/avatarRings.ts` (`AVATAR_EMOJI_OPTIONS` ids 1–6); icons in `~/workspace/site-live/client/src/components/AvatarChoiceIcon.tsx` | `UserAvatar` fallback face when no photo/illustrated choice | IN USE |
| Illustrated avatars 7–22 (16 files): rose, bridge, coffee, beaver, mthood, bigfoot, sasquatch, yeti, biker, witch, cat, pentacle, skate, derby, rugby, rugbyball | Illustrated avatar face images (`.webp`), served at `/avatars/*.webp` | `~/workspace/site-live/client/public/avatars/` (all 16 files present, matching ids 7–22 in the registry) | `UserAvatar` (choice image), `AvatarEditor`/`PrideGlowNudge` pickers, server `outzFeed.ts` avatar resolution, MapzMapDemo fallback chain | IN USE |
| `zaylist-avatar.jpg` | House/brand avatar (Zaylist's own face) | `~/workspace/site-live/client/public/brand/zaylist-avatar.jpg` | Guide/admin identity: `server/storage.ts` (`GUIDE_ADMIN_PHOTO_URL`, seed author photo), `server/hubSectionActivity.ts`, inbox guide threads (`useAdminGuideThreads.ts`), MapzMapDemo signed-out fallback | IN USE |
| `pdx-pride-guide-avatar.jpg` | Legacy brand avatar from the PDX Pride Guide name era | `~/workspace/site-live/client/public/brand/pdx-pride-guide-avatar.jpg` | None found — no reference in production src, server, shared, or client HTML after grepping | NOT IN USE |
| `profile-placeholder.svg` | Punk-style placeholder face for Boardz specimens/demo data | `~/workspace/site-live/client/public/boardz/punk/profile-placeholder.svg` | `BoardzComponentSpecimen.tsx`, `ProfileObjectSpecimen.tsx`, `board/punk/houz-model.js` (specimen/demo surfaces) | IN USE (demo surfaces only) |
| `user-profile-reference.jpg` | Tucker's own profile photo (identity reference) | `~/workspace/profile-images/user-profile-reference.jpg` | Source file for the sandbox avatar (byte-identical copy, md5 4863e3b5…) | IN USE |
| JB dance set: `JB_cupid_916.mp4`, `JB_training_916.mp4`, `JB_babydoll_916.mp4`, `JB_mi_chico_916.mp4`, `JB_million_dollar_baby_916.mp4` + 5 thumbnails | Avatar dance-animation videos (9:16) + `.thumbnails/*.jpg` | `~/workspace/avatars/default_dances/jb_optimized_v1/` | None found — no reference in production src, production server, or sandbox src after grepping (`default_dances`, `JB_cupid`, `jb_optimized`) | NEVER IN USE |

---

## 4. The 2.0 sandbox (new-zaylist-build) — its own, separate avatar

| Name | What it is | Where it lives | Where it is USED | Status |
|---|---|---|---|---|
| `--spectrum-ring` | The sandbox's ONLY ring: one conic spectrum gradient token (canonical order, from 210deg) | `~/workspace/new-zaylist-build/src/tokens.css` line 30 | `.glow-avatar-ring` in `src/shell/shell.css` (YouButton in `src/shell/Drawer.tsx`), `.you-avatar-ring` in `src/you/you.css` | IN USE (sandbox) |
| `public/you/avatar.jpg` | Tucker's photo as the sandbox You avatar (byte-identical to `~/workspace/profile-images/user-profile-reference.jpg`) | `~/workspace/new-zaylist-build/public/you/avatar.jpg` | Drawer YouButton face; `src/you/shared.tsx` AvatarFace fallback (custom data-URL → this file → glyph) | IN USE (sandbox) |
| The 16 production flag rings | — | — | **Not ported**: no flag-ring IDs, picker, or per-user ring setting exists anywhere in the sandbox src (grep for the production ring IDs returns nothing) | NOT IN USE (absent from 2.0) |

---

## 5. Flag imagery that is NOT avatar rings (found in the hunt, logged to avoid confusion)

| Name | What it is | Where it lives | Where it is USED | Status |
|---|---|---|---|---|
| `trans-flag.webp` | Trans flag photo/illustration for the Boardz punk object set | `~/workspace/site-live/client/public/boardz/punk/punk-objects/trans-flag.webp` | The `trans-flag` punk object exists in `PunkArtwork.jsx` (group "Flags"), but it resolves through the Foundation Library motif (`boardz-trans-flag` in `lib/motifRecipes.snapshot.ts` → foundation-library CDN URL). No code references this local file by path | NOT IN USE |
| `progress-flag.jpg` | Progress Pride flag photo in the motifs photo set | `~/workspace/site-live/client/public/motifs/progress-flag.jpg` | None found — no reference in production src, server, shared, or client HTML after grepping | NOT IN USE |
| `footer-banner-lgbtqia.png` | LGBTQIA banner artwork in the same motifs set | `~/workspace/site-live/client/public/motifs/footer-banner-lgbtqia.png` | Not individually verified in this sweep (motif set member; not an avatar/ring asset) | — |
| `gift-flags.jpg` | Hausing demo photo (gift flags, decor) | `~/workspace/site-live/client/public/hausing/demo/gift-flags.jpg` | Housing demo imagery; not an identity flag or ring asset | — |
| `zaydark-profile-eggplant.png` | ZayDark profile/waypoint brand icon (eggplant) | `~/workspace/site-live/client/public/brand/waypoints/zaydark-profile-eggplant.png` | None found — no reference in production src or server after grepping | NOT IN USE |
| `09-profile.svg` (×2) | Profile line icon | `~/workspace/site-live/client/public/brand/line-icons/09-profile.svg` and `.../brand/waypoints/line-icons/09-profile.svg` | None found by name — no reference in production src or server after grepping (icon sets may load by directory convention; no loader reference was found either) | NOT IN USE |

**Empty trees:** `~/workspace/ts-spaces/`, `~/workspace/user/files/`,
`~/workspace/imagine_media/`, and `~/workspace/zaylist-logo-kits/` contain **no**
avatar, ring, or flag assets at all (filename sweep, node_modules excluded). The only
"ring" hits there are Ring Ding Ding venue logos — a business name, not avatar rings.

---

## 6. Gaps — variants Tucker would expect that do NOT exist anywhere

- **Demisexual / demiromantic rings** — no ring ID, no gradient, nothing in any tree.
- **Polyamory ring** — absent entirely.
- **Twink ring** — absent, despite the scene being core to the product.
- **Pup play ring** — absent (notable next to leather + bear + chain, which exist).
- **Ally ring** — absent.
- **Queer chevron / Gilbert Baker 9-stripe ring** — absent; `rainbow` is the 6-stripe version only.
- **Philadelphia People-of-Color flag as its own ring** — absent; its black/brown exist only folded into `progress`.
- **Any flag rings in the 2.0 sandbox** — the new build has exactly one ring (the spectrum ring on the You avatar). None of the 16 production flag variants, no picker, and no per-user ring setting were carried over.
- **Exact-stripe fidelity on three variants** — asexual (adds pink, drops black), aromantic (drops black), leather and bear (loose blends) do not match their canonical flags; if Tucker expects flag-exact rings, those four are the off ones.
- **One behavioral wrinkle worth knowing**: the DB/picker default is `none` ("No Glow"), but `normalizeAvatarRing()` silently falls back to `progress` for any unset or unrecognized stored value — so a user whose stored value is ever blank renders Progress Pride, not no-glow.
