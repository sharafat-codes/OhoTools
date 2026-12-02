import { test } from "node:test";
import assert from "node:assert/strict";

import { loadTs } from "./load-ts.mjs";

const {
  classifyPress,
  summarizeButtons,
  reclassify,
  pressStats,
  buttonName,
  DEFAULT_THRESHOLD_MS,
  DOUBLE_FIRE_MS,
} = loadTs("lib/input-tests.ts");

test("first press of a button has no gap and is never suspect", () => {
  const r = classifyPress(0, 1000, undefined, DEFAULT_THRESHOLD_MS);
  assert.equal(r.gap, null);
  assert.equal(r.suspect, false);
});

test("a second press under the threshold is flagged; at or above is not", () => {
  assert.equal(classifyPress(0, 1012, 1000, 80).suspect, true); // 12 ms chatter
  assert.equal(classifyPress(0, 1079, 1000, 80).suspect, true);
  assert.equal(classifyPress(0, 1080, 1000, 80).suspect, false); // boundary: not flagged
  assert.equal(classifyPress(0, 1180, 1000, 80).suspect, false); // deliberate double click
});

test("gap is never negative, even if clock readings arrive out of order", () => {
  assert.equal(classifyPress(0, 990, 1000, 80).gap, 0);
});

test("summary counts presses, flags and shortest gap per button", () => {
  const records = [
    classifyPress(0, 0, undefined, 80),
    classifyPress(0, 300, 0, 80),
    classifyPress(0, 310, 300, 80), // 10 ms — suspect
    classifyPress(2, 500, undefined, 80),
  ];
  const s = summarizeButtons(records);
  const left = s.find((b) => b.button === 0);
  const right = s.find((b) => b.button === 2);
  const middle = s.find((b) => b.button === 1);
  assert.deepEqual(left, { button: 0, presses: 3, suspects: 1, shortestGap: 10 });
  assert.deepEqual(right, { button: 2, presses: 1, suspects: 0, shortestGap: null });
  assert.deepEqual(middle, { button: 1, presses: 0, suspects: 0, shortestGap: null });
  assert.equal(s.length, 5);
});

test("changing the threshold re-flags existing presses", () => {
  const records = [classifyPress(0, 0, undefined, 80), classifyPress(0, 60, 0, 80)];
  assert.equal(records[1].suspect, true);
  assert.equal(reclassify(records, 50)[1].suspect, false);
  assert.equal(reclassify(records, 61)[1].suspect, true);
});

test("press stats: count, per second, fastest gap, double fires", () => {
  const s = pressStats([0, 150, 300, 310, 500], 5);
  assert.equal(s.count, 5);
  assert.equal(s.perSecond, 1);
  assert.equal(s.fastestGap, 10);
  assert.equal(s.doubleFires, 1);
  assert.ok(10 < DOUBLE_FIRE_MS);
});

test("press stats handle empty, single and untimed runs", () => {
  assert.deepEqual(pressStats([], 5), { count: 0, perSecond: 0, fastestGap: null, doubleFires: 0 });
  assert.deepEqual(pressStats([42], 0), { count: 1, perSecond: 0, fastestGap: null, doubleFires: 0 });
});

test("button names", () => {
  assert.equal(buttonName(0), "Left");
  assert.equal(buttonName(4), "Forward");
  assert.equal(buttonName(7), "Button 7");
});
