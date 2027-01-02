import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const packageJson = JSON.parse(
  await readFile(new URL("../package.json", import.meta.url), "utf8"),
);

test("standard Next.js commands bind explicitly to IPv4 loopback", () => {
  for (const scriptName of ["dev", "start"]) {
    const script = packageJson.scripts?.[scriptName];
    assert.equal(typeof script, "string", `missing npm script: ${scriptName}`);
    assert.match(
      script,
      /(?:^|\\s)--hostname\\s+127\\.0\\.0\\.1(?:\\s|$)/,
      `${scriptName} must explicitly bind to 127.0.0.1`,
    );
  }
});

test("standard commands do not bind to all network interfaces", () => {
  for (const scriptName of ["dev", "start"]) {
    const script = packageJson.scripts[scriptName];
    assert.doesNotMatch(script, /--hostname\\s+0\\.0\\.0\\.0(?:\\s|$)/);
    assert.doesNotMatch(script, /--hostname\\s+::(?:\\s|$)/);
  }
});
