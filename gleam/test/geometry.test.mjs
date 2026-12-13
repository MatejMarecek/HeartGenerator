import { test } from "node:test";
import assert from "node:assert/strict";
import { path, point, shape_from_index, turns } from "../build/dev/javascript/heart_studio/heart_studio.mjs";

test("each preset starts at its expected landmark", () => {
  const expected = [
    [0, 0.9], [0, 1.7], [0, 2.4], [0, 2.4], [-0.2, 1],
    [0, 2.5], [0.5, 1.2], [0, 1], [0.5, 0.8],
  ];
  expected.forEach(([expectedX, expectedY], index) => {
    const [x, y] = point(shape_from_index(index), 0);
    assert.ok(Math.abs(x - expectedX) < 0.000001, `preset ${index} x`);
    assert.ok(Math.abs(y - expectedY) < 0.000001, `preset ${index} y`);
  });
});

test("all nine presets use their original parameter ranges", () => {
  assert.deepEqual(Array.from({ length: 9 }, (_, i) => turns(shape_from_index(i))), [1, 4, 4, 4, 2, 1, 16, 1, 1]);
});

test("paths sample every turn, close, and contain finite coordinates", () => {
  for (let i = 0; i < 9; i++) {
    const result = path(i, 12);
    assert.match(result, /^M .* Z$/);
    assert.equal(result.split(" L ").length, 12 * turns(shape_from_index(i)));
    assert.doesNotMatch(result, /NaN|Infinity/);
  }
});

test("precision is bounded before sampling", () => {
  assert.equal(path(0, 0).split(" L ").length, 12);
  assert.equal(path(0, 1000).split(" L ").length, 300);
});
