import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { test } from "node:test";
import assert from "node:assert/strict";

const script = readFileSync(new URL("../b/gift-requests.js", import.meta.url), "utf8");
function openQueue(storage = new Map()) {
  const window = new EventTarget();
  runInNewContext(script, { window, Event, navigator: {}, localStorage: {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value),
  } });
  return window.GiftRequests;
}

test("both Giftz entry points share three ordered, unique requests across reloads", async () => {
  const storage = new Map();
  const market = openQueue(storage);
  const board = openQueue(storage);
  await Promise.all(["a", "b", "b", "c", "d"].map((actor) => market.change("g1", actor, "request")));
  assert.deepEqual([...board.read("gift-room-boxes")], ["a", "b", "c"]);
  await board.change("gift-room-boxes", "a", "withdraw");
  assert.equal(market.position(market.read("g1").indexOf("b")), "First requester");
  await board.change("gift-room-boxes", "d", "request");
  assert.deepEqual([...openQueue(storage).read("g1")], ["b", "c", "d"]);
  await market.change("g1", "c", "withdraw");
  assert.equal(board.position(board.read("gift-room-boxes").indexOf("d")), "First on the waiting list");
});

test("existing demo holds and waiters convert to requests without an expiry timer", async () => {
  const storage = new Map([["zaylist-demo-b-glitz-v2", JSON.stringify({
    states: { g1: { holdUntil: Date.now() + 10000 }, g2: { holdUntil: 1 }, g3: { queued: true } },
  })]]);
  const q = openQueue(storage);
  assert.deepEqual([...q.read("g1")], ["user"]);
  assert.deepEqual([...q.read("g2")], []);
  assert.deepEqual([...q.read("g3")], ["talent", "user"]);
  await q.change("g3", null, "clear");
  assert.deepEqual([...openQueue(storage).read("gift-room-tent")], []);
});
