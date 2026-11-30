import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { INQUIRY_FORM_ACTION } from "../../lib/forms/inquiry-endpoint";

const forms = [
  "app/contact/InquiryForm.tsx",
  "app/components/i18n/LocalizedInquiryForm.tsx",
  "app/components/ProductQuoteForm.tsx",
  "app/(en)/oem/OemInquiryForm.tsx"
];

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : /\.(tsx?|mjs|js)$/.test(name) ? [path] : [];
  });
}

test("all inquiry forms use the shared endpoint config", () => {
  assert.match(INQUIRY_FORM_ACTION, /^https:\/\/formsubmit\.co\//);
  for (const file of forms) {
    const source = readFileSync(file, "utf8");
    assert.ok(source.includes("action={INQUIRY_FORM_ACTION}"), file);
    assert.ok(source.includes("lib/forms/inquiry-endpoint"), file);
  }
});

test("no app source hardcodes the form provider URL", () => {
  const offenders = [...walk("app"), ...walk("lib")].filter(
    (file) => !file.endsWith(join("lib", "forms", "inquiry-endpoint.ts")) && readFileSync(file, "utf8").includes("formsubmit.co/")
  );
  assert.deepEqual(offenders, []);
});
