import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const { features } = JSON.parse(readFileSync(new URL("../public/mapz-offline/portland.geojson", import.meta.url), "utf8"));

function insideRing([x, y], ring) {
  let inside = false;
  for (let i = 1; i < ring.length; i++) {
    const [ax, ay] = ring[i - 1];
    const [bx, by] = ring[i];
    if ((ay > y) !== (by > y) && x < ax + (bx - ax) * (y - ay) / (by - ay)) inside = !inside;
  }
  return inside;
}

test("offline map preserves the Willamette and Columbia channels and downtown land", () => {
  const water = features.filter(feature => feature.properties.kind === "water")
    .flatMap(feature => feature.geometry.coordinates);
  const isWater = point => water.some(([exterior, ...holes]) =>
    insideRing(point, exterior) && !holes.some(hole => insideRing(point, hole)));
  assert.equal(isWater([-122.6702, 45.5164]), true, "Willamette near the downtown waterfront");
  assert.equal(isWater([-122.61, 45.606]), true, "Columbia channel");
  assert.equal(isWater([-122.6784, 45.5188]), false, "downtown land");
});

test("offline geometry stays inside its published coverage", () => {
  assert.deepEqual(new Set(features.map(feature => feature.properties.kind)), new Set(["water", "highway", "arterial", "street"]));
  for (const { properties, geometry } of features) {
    const bounds = properties.kind === "street" ? [-122.71, 45.487, -122.625, 45.555] : [-122.9, 45.35, -122.38, 45.68];
    const parts = geometry.type === "MultiPolygon" ? geometry.coordinates.flat() : geometry.coordinates;
    for (const part of parts) for (const [longitude, latitude] of part) {
      assert.ok(longitude >= bounds[0] && longitude <= bounds[2] && latitude >= bounds[1] && latitude <= bounds[3]);
    }
  }
});
