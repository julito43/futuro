import test from "node:test";
import assert from "node:assert/strict";
import { safeHttpUrl } from "../lib/safe-url.mjs";

test("accepts and normalizes public HTTP and HTTPS URLs", () => {
  assert.equal(safeHttpUrl(" https://example.com/path "), "https://example.com/path");
  assert.equal(safeHttpUrl("http://example.com"), "http://example.com/");
});

test("rejects empty, non-string and malformed values", () => {
  for (const value of ["", "   ", null, 42, "not a URL"]) {
    assert.throws(() => safeHttpUrl(value));
  }
});

test("rejects non-HTTP protocols", () => {
  for (const value of ["ftp://example.com/file", "file:///etc/passwd", "javascript:alert(1)"]) {
    assert.throws(() => safeHttpUrl(value), /HTTP o HTTPS/);
  }
});

test("rejects embedded credentials", () => {
  assert.throws(() => safeHttpUrl("https://user:password@example.com"), /credenciales/);
});

test("rejects localhost and local-only hostnames", () => {
  for (const value of ["http://localhost", "http://api.localhost", "https://printer.local"]) {
    assert.throws(() => safeHttpUrl(value), /host local/);
  }
});
