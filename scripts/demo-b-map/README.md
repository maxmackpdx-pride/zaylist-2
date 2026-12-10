# Demo B map

The Demo B map and its Map Layers drawer use Zaylist Maps v1.0.40 from
upstream commit `80a3886c6400402f84df7ef2890e29fd9df7f531`. The pin matches
the map release reported by Zaylist.com's `/api/health` on December 10, 2026.

`b/map-engine.js` connects the renderer to the world slider, camera controls,
and Demo B's public catalogue. Private-world scenes receive an empty record
set. The Map Layers drawer keeps its own role and approximate-area logic.

Run `node scripts/demo-b-map/build.mjs [path-to-zaylist-maps-checkout]` to rebuild
the static renderer from the pinned upstream source and lockfile. The optional
checkout must contain that commit. When changing the upstream pin, update the
release path in `b/map-engine.js` and the cache edition in `b/demo-worker.js`.
