import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { expectedScore, rate } from "../index.js";

const vectors = JSON.parse(readFileSync(new URL("./vectors.json", import.meta.url), "utf8"));
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-10, `Expected ${expected}, got ${actual}`);

test("expected Elo scores match the reference vectors", () => {
  for (const {ratings, value} of vectors.expectedScore) near(expectedScore(...ratings), value);
});

for (const {name, field, k, ratings} of vectors.rate) {
  test(name, () => {
    const next = rate(field, {k});
    assert.equal(next.length, ratings.length);
    next.forEach((value, index) => near(value, ratings[index]));
    near(next.reduce((sum, value) => sum + value, 0), field.reduce((sum, entrant) => sum + entrant.rating, 0));
  });
}

test("preserves input order and accepts fields out of finishing order", () => {
  const {field, k, ratings} = vectors.rate.find(vector => vector.name === "four_mixed_ratings");
  const reversed = [...field].reverse();
  const snapshot = structuredClone(reversed);
  rate(reversed, {k}).forEach((value, index) => near(value, ratings.at(-index - 1)));
  assert.deepEqual(reversed, snapshot);
});

test("empty fields, single entrants, and zero weight leave ratings alone", () => {
  const field = [{rating: 1550, place: 1}, {rating: 1400, place: 2}];
  assert.deepEqual(rate([]), []);
  assert.deepEqual(rate(field.slice(0, 1)), [1550]);
  assert.deepEqual(rate(field, {k: 0}), [1550, 1400]);
});

test("rejects invalid ratings, places, and update sizes", () => {
  assert.throws(() => expectedScore(NaN, 1500), TypeError);
  assert.throws(() => rate([{rating: Infinity, place: 1}]), TypeError);
  assert.throws(() => rate([{rating: 1500, place: 0}]), RangeError);
  assert.throws(() => rate([], {k: -1}), RangeError);
});
