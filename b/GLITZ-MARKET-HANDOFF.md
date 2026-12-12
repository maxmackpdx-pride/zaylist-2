# Glitz market redesign: handoff

Demo B (`maxmackpdx-pride/zaylist-2`, branch `gh-pages`, folder `b/`).
Vanilla HTML, CSS and JS. No build step, no React, no shadcn.
Prototype only. All of this is meant to be rebuilt on the live site.

## What it is

Every Glitz section is now a flip gallery marketplace, ported from the 21st.dev
flip-gallery (GSAP + Flip) to vanilla JS.

- Sections: Artitz, Giftz, Sellz, Your listings (`.world[data-world="glitz"]`, tabs `[data-seg=...]`).
- Each section has: category chips with counts, a flip gallery (one persistent layer of frames that fly between the viewer and thumbs), a deal block under the gallery, and an "Everything in ..." grid.
- The deal block changes per section:
  - Sellz: offer chips (Asking / -10% / -20%).
  - Giftz supports one first requester and two waiting-list spots. Withdrawing moves the next person up.
  - Artitz: message the maker, request a commission.
  - Your listings: stats, renew, mark sold.
- Metals per section: Artitz rose gold, Giftz gold (#d4af37 centre), Sellz platinum, Your listings gold.
- Zaylist is listing-only. Copy says "Payment is in person, never through Zaylist."

## Artitz makers (latest work)

- Meet the makers rail, with a maker profile per artist: About, stats, rows, a gallery of their pieces.
- Post your art (bottom button and rail header link) opens an inline composer.
  - Fields: title, one or more categories (first picked is primary), price, one line, photo, open to commissions.
  - Validation is inline.
- Posting promotes the member to a maker. First post creates the profile, later posts add to it.
  The profile is linked to the Zaylist profile. Name and area come from `MEMBER`, so they are not typed again.
- On promotion:
  - The piece lands in the Artitz chips, grid and gallery.
  - It lands in Your listings, under an Artitz chip.
  - The maker leads the rail with a "You" tag.
  - Zaylist's You tab gets a "Maker profile · Artitz" row (`#inbox [data-ib-pane="you"] .dm-items`).
  - The profile has a "Linked" row that opens the Zaylist You tab.
  - The profile has an About editor (280 chars).
- `window.GlitzMarket.openMaker(name)` jumps to a maker profile from anywhere.

## Files

| File | What |
|---|---|
| `b/glitz-market.js` | All logic. Data: `SECTIONS`, `ARTISTS`, `MEMBER`. `Gallery()`, `buildPane()`, maker views, composer, `addItem`. |
| `b/glitz-market.css` | All styles. Metals via `--m-*` vars on `.gm[data-gm=...]`. |
| `b/index.html` | Loads the CSS (`?v=gm-13`), `vendor/gsap.min.js`, `vendor/Flip.min.js`, `treatments.js`, then `glitz-market.js` (`?v=gm-7`). The JS must load after `treatments.js`. |
| `b/vendor/` | gsap 3.15.1 and Flip. |
| `b/glitz-photos/items/*.webp` | 15 listing photos (12 sliced from `demo-items-atlas.png`, 3 copied from `/sellz/demo/`). |

The old Glitz cards are kept but hidden (`.gm-legacy`), and the old stacked `.glitz-solo` card is hidden.
Tab gradients in `world-tabs.css` are unchanged. Rings were not recolored to the metals.

## Placeholders and known gaps

- `MEMBER = { name: "Tucker Casey", area: "Portland", bio: "" }` is a placeholder. Real data comes from the signed-in profile.
- Posts are in memory only. They reset on reload. The photo is a blob URL.
- The seeded maker bios, areas and "since" years are placeholder copy. Line Cook and Riso Room have one piece each.
- Demo B has no profile data model. "Zaylist profile" here means the You tab opened by `#avatarBtn`.
- The art images from `cdn.21st.dev` (Prism, Orbit, Bloom, Ember, Wave, Afterlight, Loop, Hush) were not visible in the sandbox, so they were never checked visually. They fall back to a metal placeholder if they fail.
- Safari was not tested here. Check on a real iPhone:
  - The metal text uses `background-clip:text` with a drop-shadow, which can render blank in Safari. Fallback: a plain `text-shadow`.
  - The conic glint needs Safari 16.4+. It degrades without it.
  - `prefers-reduced-motion` turns off all motion.
- Messaging and commission buttons reuse the demo's global `[data-form]` handler. Nothing is sent anywhere.

## Getting it live

Nothing was pushed. This session could not reach the repo (git proxy 403).

- Patch: `Glitz market redesign.patch` (10 commits on top of `gh-pages`).
  `git am "Glitz market redesign.patch"` from the repo root, then `git push origin gh-pages`.
- Or add `maxmackpdx-pride/zaylist-2` to the Claude session's repos and ask for the push.
- After the push, bump or confirm the `?v=` strings in `b/index.html`.
- Test locally: `python3 -m http.server 8765` at the repo root, open `/b/`, tap Glitz, then each tab.

## Commits (oldest first)

1. Flip Gallery market.
2. Neon metals (rose gold / gold / platinum).
3. Subtler pills.
4. Metal bars.
5. JOIN bloom, no brushed lines.
6. Refract bloom and rims.
7. Seven upgrades: finish tiers, stamped lettering, press, glint, tinted blacks, light shift.
8. Artitz maker profiles.
9. Posting creates a maker profile linked to Zaylist.
10. Pick more than one category when posting.
