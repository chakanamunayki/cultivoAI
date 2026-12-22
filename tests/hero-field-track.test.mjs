import assert from "node:assert/strict";
import { test } from "node:test";
import {
  FIELD_TRACK,
  fieldAt,
  hasLooped,
  spotAt,
  visibleRightEdge,
} from "../src/components/landing/ui/hero-field-track.ts";

test("every row has five corners and a sensor", () => {
  for (const row of FIELD_TRACK) assert.equal(row.length, 12);
});

test("the outline blends between rows and holds at both ends of the clip", () => {
  assert.deepEqual(fieldAt(0), [...FIELD_TRACK[0]]);
  assert.equal(fieldAt(0.2)[0], (FIELD_TRACK[0][0] + FIELD_TRACK[1][0]) / 2);
  assert.deepEqual(fieldAt(99), [...FIELD_TRACK.at(-1)]);
});

test("a video loop is the clock jumping back, not normal playback or a small correction", () => {
  assert.equal(hasLooped(9.9, 0.1), true);
  assert.equal(hasLooped(4, 4.25), false);
  assert.equal(hasLooped(4.25, 4.2), false);
  assert.equal(hasLooped(0, 8), false);
});

test("the north reading sits between the far corner and the middle of the field", () => {
  const points = fieldAt(8);
  assert.deepEqual(spotAt(points, "middle"), [points[10], points[11]]);
  const [, y] = spotAt(points, "north");
  assert.ok(y > points[1] && y < points[11]);
});

test("a tall hero crops the sides of the video, a wide one does not", () => {
  assert.equal(visibleRightEdge(1920, 940), 1280);
  assert.equal(visibleRightEdge(720, 720), 1000);
});
