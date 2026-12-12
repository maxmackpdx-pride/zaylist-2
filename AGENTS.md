# Agent rules — zaylist-2 (sandbox)

## This repository is not production

| Claim | Truth |
|---|---|
| Live site | **No.** `https://www.zaylist.com` is **not** this repo. |
| Production GitHub | `maxmackpdx-pride/pdx-pride-guide` @ `master` |
| Production Railway | project/service `pdx-pride-guide` |
| This repo | `maxmackpdx-pride/zaylist-2` — read-only sandbox / 2.0 + Demo B source |
| Checkout | `/Users/tuckercasey/Projects/Zaylist/zaylist-2` |
| Static preview only | `https://maxmackpdx-pride.github.io/zaylist-2/` |

## Transfer rule (Tucker, binding)

Demo B and other approved 2.0 work must be **copied into** `pdx-pride-guide` and shipped from that repo.

- **Copy** UI, shell, assets, behavior, and tokens into Pride Guide.
- **Do not connect** production to this sandbox as a live dual runtime, and do not
  claim “Demo B is live.”
- Partial ports on zaylist.com are **overlays on Pride Guide**, not Demo B going live.

### Maps: fake here, real engine on zaylist.com

This sandbox’s maps are **fake / stub** (local `MapView`, demo data, incomplete engine).
Production owns the real map engine on zaylist.com:

- `pdx-pride-guide` → `client/public/map-foundation/` (shared MapLibre lifecycle,
  surface, camera, motion, pins)
- Mapz / Outzide production surfaces and live map APIs

When Demo B is copied into production, **wire that production map engine into the
copied Demo B shell**. Do not ship Demo B fake maps. Do not replace production Mapz
with sandbox stubs.

If an agent says “Demo B is live on zaylist.com,” correct them and run:

```bash
npm run identity
# or
node scripts/print-not-production.mjs
```

## What this repo is for

- Build and iterate the 2.0 / Demo B experience in isolation.
- Read production as a **reference** (measure or copy bytes from zaylist.com),
  especially the live map engine and artwork.
- Never write production data. Never deploy this tree to the production Railway service.

## Ship path for work that should go live

1. Finish and approve the Demo B piece here (or in a Demo B worktree).
2. Port a clean **copy** into `/Users/tuckercasey/Projects/Zaylist/pdx-pride-guide`.
3. Replace sandbox maps with the production map engine (`map-foundation` / Mapz).
4. Ship only from `pdx-pride-guide` `master` (GitHub → Railway). Wait for SUCCESS + `/api/health`.

Do not push this repository’s `main` and call zaylist.com updated.

## Related

- `CONTRACT.md` — build contract and design gate
- Production agents: `pdx-pride-guide/AGENTS.md`
- Identity probe from production checkout: `npm run identity:live`
