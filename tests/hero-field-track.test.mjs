import assert from "node:assert/strict";
import { test } from "node:test";
import {
  FIELD_SHOWN,
  FIELD_TRACK,
  LABEL_FADE_SECONDS,
  ROWS_LABEL_SHOWN,
  ROWS_SHOWN,
  ROWS_TRACK,
  SPOT_SHOWN,
  STRIP_FIELD_SHOWN,
  STRIP_ROWS_SHOWN,
  fieldAt,
  hasLooped,
  opacityAt,
  rowsAt,
  spotAt,
  stripViewAt,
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

test("the planted rows are tracked for as long as they are shown", () => {
  for (const row of ROWS_TRACK) assert.equal(row.length, 8);
  assert.ok((ROWS_TRACK.length - 1) * 0.4 >= ROWS_SHOWN.until);
  assert.deepEqual(rowsAt(0.4), [...ROWS_TRACK[1]]);
});

test("only one plot is ever on screen, and none when the video loops", () => {
  for (let time = 0; time <= 10; time += 0.02) {
    assert.ok(opacityAt(time, ROWS_SHOWN) === 0 || opacityAt(time, FIELD_SHOWN) === 0, `${time}`);
  }
  for (const shown of [ROWS_SHOWN, FIELD_SHOWN]) {
    assert.equal(opacityAt(0, shown), 0);
    assert.equal(opacityAt(10, shown), 0);
  }
  assert.equal(opacityAt(2.5, ROWS_SHOWN), 1);
  assert.equal(opacityAt(8, FIELD_SHOWN), 1);
});

test("the rows are gone before their top edge slides under the menu bar", () => {
  assert.ok(rowsAt(ROWS_SHOWN.until)[1] >= 80);
});

test("the dot only appears once it is above the chat card", () => {
  assert.ok(SPOT_SHOWN.from >= FIELD_SHOWN.from);
  assert.ok(spotAt(fieldAt(SPOT_SHOWN.from))[1] <= 373);
});

test("the rows' label only appears once it is above the chat card", () => {
  // Two lines of text end 37 below the corner; the tallest card starts at about 381.
  assert.ok(rowsAt(ROWS_LABEL_SHOWN.from)[7] + 37 <= 381);
});

test("the rows' figure stays fully solid for about two seconds, long enough to read", () => {
  let solid = 0;
  for (let time = 0; time <= 5; time += 0.02) {
    const label = opacityAt(time, ROWS_LABEL_SHOWN, LABEL_FADE_SECONDS);
    if (Math.min(label, opacityAt(time, ROWS_SHOWN)) === 1) solid += 0.02;
  }
  assert.ok(solid >= 1.9, `${solid}`);
});

test("a video loop is the clock jumping back, not normal playback or a small correction", () => {
  assert.equal(hasLooped(9.9, 0.1), true);
  assert.equal(hasLooped(4, 4.25), false);
  assert.equal(hasLooped(4.25, 4.2), false);
  assert.equal(hasLooped(0, 8), false);
});

test("the dot sits between the far corner and the middle of the field", () => {
  const points = fieldAt(8);
  const [, y] = spotAt(points);
  assert.ok(y > points[1] && y < points[11]);
});

test("a tall hero crops the sides of the video, a wide one does not", () => {
  assert.equal(visibleRightEdge(1920, 940), 1280);
  assert.equal(visibleRightEdge(720, 720), 1000);
});

test("the phone strip stays inside the video and shows one plot at a time", () => {
  for (const aspect of [297 / 200, 340 / 200]) {
    for (let time = 0; time <= 10; time += 0.05) {
      const view = stripViewAt(time, aspect);
      assert.ok(view.x >= 0 && view.x + view.width <= 1280, `${time}`);
      assert.ok(view.y >= 0 && view.y + view.height <= 720, `${time}`);
      const shown = [STRIP_ROWS_SHOWN, STRIP_FIELD_SHOWN].filter((s) => opacityAt(time, s) > 0);
      assert.ok(shown.length <= 1, `${time}`);
    }
  }
});

test("the phone strip keeps the outlined plot's top corners in view", () => {
  for (let time = 0; time <= 9.9; time += 0.05) {
    const rows = opacityAt(time, STRIP_ROWS_SHOWN) > 0.5;
    if (!rows && opacityAt(time, STRIP_FIELD_SHOWN) <= 0.5) continue;
    const [x, y] = rows ? rowsAt(time) : fieldAt(time);
    const view = stripViewAt(time, 297 / 200);
    assert.ok(x > view.x && x < view.x + view.width, `${time}`);
    assert.ok(y > view.y && y < view.y + view.height / 2, `${time}`);
  }
});

test("the planted rows are outlined from the very first frame of the phone strip", () => {
  assert.equal(opacityAt(0, STRIP_ROWS_SHOWN), 1);
});
