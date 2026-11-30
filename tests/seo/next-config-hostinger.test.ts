import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import nextConfig from "../../next.config.mjs";

// Hostinger imports next.config.mjs from a generated wrapper and merges `output: "standalone"`.
// A function export (e.g. `export default function config(phase)`) is not merged: all settings and
// the standalone output are lost and the deploy fails with
// "Next.js build produced no standalone server or static output" (builds 682ddbf / fdfd26f, 2026-11-29/30).
test("next.config.mjs default-exports a config object with standalone output", () => {
  assert.equal(typeof nextConfig, "object");
  assert.notEqual(nextConfig, null);
  assert.equal(nextConfig.output, "standalone");
  assert.equal(typeof nextConfig.redirects, "function");
  assert.equal(typeof nextConfig.headers, "function");
  assert.match(String(nextConfig.env?.CFW_PUBLICATION_BUILD_TIME ?? ""), /^\d+$/u);
  const source = readFileSync(join(process.cwd(), "next.config.mjs"), "utf8");
  assert.doesNotMatch(source, /export\s+default\s+(async\s+)?(function|\()/u);
  assert.doesNotMatch(source, /module\.exports\s*=\s*(async\s+)?(function|\()/u);
});

test("Hostinger-style wrapper merge keeps redirects and standalone output", async () => {
  const wrapped = { ...nextConfig, output: "standalone" as const };
  assert.ok(wrapped.redirects);
  const redirects = await wrapped.redirects();
  assert.ok(redirects.some((rule) => rule.source === "/products/dumbbells/cpu-dumbbell-lb"));
});
