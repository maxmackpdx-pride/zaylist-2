# Screenshots — a visual history, not the spec

These captures show the new Zaylist build at the moments they were taken
(Nov 29, 2026, during the build). They are **history**: reference for how the
build looked and how it got here — **not** the current spec, and **not** fact
about the current state of anything. Surfaces have already moved since some
of these were taken.

The truth about the current build is:

- `CONTRACT.md` (in the build source on this branch) — the binding spec.
- The live preview on the `gh-pages` branch — the current state, running.

If a screenshot and the contract disagree, the contract wins and the
screenshot is just old.

## The captures

All 14 were taken with the build's own shoot scripts at phone size
(402×874), from the running sandbox build.

| File | What it shows | Taken (PT) |
| --- | --- | --- |
| `01-home.png` | Home — globe, rainbow worldmark, counter bar, Home strip | Nov 29, 2026, 6:08 PM |
| `02-placez.png` | The Placez+Events drawer world | Nov 29, 2026, 6:09 PM |
| `03-outzide-front.png` | An Outzide destination card, front | Nov 29, 2026, 6:10 PM |
| `04-outzide-open-art.png` | The Outzide card open in the drawer, art view | Nov 29, 2026, 6:10 PM |
| `05-outzide-open-map.png` | The Outzide card open, swiped to the area map | Nov 29, 2026, 6:10 PM |
| `06-outzide-waypoint-tip.png` | A trail tip shown from its waypoint on the map | Nov 29, 2026, 6:10 PM |
| `07-mizzed-board.png` | The Mizzed Connections board | Nov 29, 2026, 6:10 PM |
| `08-mizzed-flip.png` | A Mizzed post flipped open | Nov 29, 2026, 6:10 PM |
| `09-deeplink-destination.png` | A notification deep link landed on its destination | Nov 29, 2026, 6:10 PM |
| `10-zaydark.png` | The ZayDark drawer world over its anonymous map | Nov 29, 2026, 6:10 PM |
| `11-event-open.png` | An event card open in the drawer | Nov 29, 2026, 6:09 PM |
| `you-1-home.png` | Home with the You avatar seated on the drawer | Nov 29, 2026, 11:44 PM |
| `you-2-menu.png` | The You list open inside the drawer | Nov 29, 2026, 11:44 PM |
| `you-3-edit-profile.png` | Edit Profile, full screen | Nov 29, 2026, 11:44 PM |

## Why these are base64 text

The push route used for this repo accepts UTF-8 text only — a raw PNG is
rejected at validation (verified Nov 29, 2026). So the images live in
`b64/` as base64 text files, one per capture: `b64/<name>.png.b64`.
The encoding is byte-exact — a pushed file was read back, decoded, and its
hash matched the original PNG.

Decode one:

```sh
base64 -d screenshots/b64/01-home.png.b64 > 01-home.png
```

Decode all of them:

```sh
for f in screenshots/b64/*.png.b64; do base64 -d "$f" > "$(basename "$f" .b64)"; done
```
