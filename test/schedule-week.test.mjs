import assert from "node:assert/strict";
import test from "node:test";
import { eventItem, beachItem, mondayOf, shiftDay, packDay } from "../src/you/scheduleDates.ts";

test("personal week keeps Portland dates and lanes across DST and overnight events", () => {
  const event = date_start => eventItem({ id: 1, title: "Event", venue_name: "Venue", date_start, date_end: null });
  const sunday = event("2026-11-02T06:30:00Z");
  assert.equal(sunday.day, "2026-11-01");
  assert.equal(sunday.time, "10:30 PM");
  assert.equal(mondayOf(sunday.day), "2026-10-26");
  assert.equal(shiftDay(mondayOf("2026-03-08"), 7), "2026-03-09");
  assert.equal(shiftDay("2026-12-31", 1), "2027-01-01");
  const overnight = eventItem({ id: 1, title: "Overnight", date_start: "2026-11-30T23:00", date_end: "2026-12-01T02:00" });
  assert.deepEqual([overnight.start, overnight.end], [1380, 1560]);
  const early = beachItem({ id: "rooster-rock", name: "Rooster Rock", day: "2026-11-30", start: "07:00", end: "11:00" });
  assert.deepEqual([early.start, early.end], [420, 660]);
  const overlap = event("2026-11-30T09:45");
  const backToBack = event("2026-11-30T11:00");
  const layout = packDay([overnight, backToBack, overlap, early], 52);
  assert.equal(layout.lanes, 2);
  assert.deepEqual(layout.blocks.map(block => block.lane), [0, 1, 0, 0]);
});
