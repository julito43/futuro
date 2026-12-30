import test from "node:test";
import assert from "node:assert/strict";
import { isJsonObject } from "../lib/json-object.mjs";

test("accepts plain JSON object values", () => {
  assert.equal(isJsonObject({ name: "source" }), true);
  assert.equal(isJsonObject({}), true);
});

test("rejects arrays, null and primitive JSON values", () => {
  for (const value of [[], [1], null, "text", 1, true]) {
    assert.equal(isJsonObject(value), false);
  }
});
