import assert from "node:assert/strict";
import { test } from "node:test";
import { FIELD_TRACK, fieldAt } from "../src/components/landing/ui/hero-field-track.ts";

test("every row has five corners and a sensor", () => {
  for (const row of FIELD_TRACK) assert.equal(row.length, 12);
});

test("the outline blends between rows and holds at both ends of the clip", () => {
  assert.deepEqual(fieldAt(0), [...FIELD_TRACK[0]]);
  assert.equal(fieldAt(0.2)[0], (FIELD_TRACK[0][0] + FIELD_TRACK[1][0]) / 2);
  assert.deepEqual(fieldAt(99), [...FIELD_TRACK.at(-1)]);
});
