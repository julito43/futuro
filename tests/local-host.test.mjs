import test from "node:test";
import assert from "node:assert/strict";
import { isLoopbackHostHeader } from "../lib/local-host.mjs";

test("accepts explicit IPv4 and hostname loopback authorities", () => {
  for (const host of ["localhost", "LOCALHOST:3000", "127.0.0.1", "127.0.0.1:8080", "localhost:65535"]) {
    assert.equal(isLoopbackHostHeader(host), true, host);
  }
});

test("accepts bracketed IPv6 loopback with optional port", () => {
  assert.equal(isLoopbackHostHeader("[::1]"), true);
  assert.equal(isLoopbackHostHeader("[::1]:3000"), true);
});

test("rejects non-loopback, malformed and ambiguous authorities", () => {
  for (const host of ["example.com", "localhost.evil.test", "127.0.0.2", "::1", "[::2]", "localhost:99999", "localhost:0", "localhost:", "127.0.0.1:65536", "[::1]:99999", "", "localhost/path", "localhost@evil.test"]) {
    assert.equal(isLoopbackHostHeader(host), false, host);
  }
  assert.equal(isLoopbackHostHeader(null), false);
});
