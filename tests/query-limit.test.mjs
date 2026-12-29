import test from "node:test";
import assert from "node:assert/strict";
import { parseArticleLimit } from "../lib/query-limit.mjs";

test("uses the default limit when the query parameter is absent", () => {
  assert.equal(parseArticleLimit(null), 50);
});

test("accepts integer limits within the documented range", () => {
  for (const [raw, expected] of [["1", 1], ["50", 50], ["200", 200]]) {
    assert.equal(parseArticleLimit(raw), expected);
  }
});

test("rejects empty, fractional, exponent, signed and non-numeric limits", () => {
  for (const raw of ["", "0", "-1", "+1", "1.5", "1e2", "abc", " 5", "201", "999999999999999999999"]) {
    assert.throws(() => parseArticleLimit(raw), Error, raw);
  }
});
