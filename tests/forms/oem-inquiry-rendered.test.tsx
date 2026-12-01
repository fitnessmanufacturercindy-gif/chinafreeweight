import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test, { before } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { INQUIRY_FORM_ACTION } from "../../lib/forms/inquiry-endpoint";

let OemLayout: typeof import("../../app/(en)/oem/layout").default;
let OemPage: typeof import("../../app/(en)/oem/page").default;
let LandingPage: typeof import("../../app/(en)/oem/[slug]/page").default;

before(async () => {
  // Match Next's JSX and CSS module handling for these server renders.
  Object.assign(globalThis, { React });
  const require = createRequire(import.meta.url);
  const previous = require.extensions[".css"];
  require.extensions[".css"] = (module) => { module.exports = {}; };
  try {
    ({ default: OemLayout } = await import("../../app/(en)/oem/layout"));
    ({ default: OemPage } = await import("../../app/(en)/oem/page"));
    ({ default: LandingPage } = await import("../../app/(en)/oem/[slug]/page"));
  } finally {
    if (previous) require.extensions[".css"] = previous;
    else delete require.extensions[".css"];
  }
});

function inquiryForm(html: string) {
  const form = html.match(/<form\b[^>]*id="oem-rfq-form"[^>]*>[\s\S]*?<\/form>/)?.[0];
  assert.ok(form, "OEM inquiry form");
  return form;
}

function input(form: string, name: string) {
  const tag = form.match(new RegExp(`<input\\b[^>]* name="${name}"[^>]*>`))?.[0];
  assert.ok(tag, name);
  return tag;
}

function assertHidden(form: string, name: string, value: string) {
  const tag = input(form, name);
  assert.match(tag, / type="hidden"/);
  assert.ok(tag.includes(` value="${value}"`), tag);
}

for (const [slug, interest] of [
  ["custom-bumper-plates", "Bumper plates"],
  ["custom-weight-plates", "Weight plates"],
  ["custom-kettlebells", "Kettlebells"]
]) {
  const path = `/oem/${slug}`;
  test(`${path} renders the shared inquiry form beside the existing quotation CTA`, async (t) => {
    t.mock.method(globalThis, "fetch", () => { throw new Error("Unexpected fetch during render"); });
    const page = await LandingPage({ params: Promise.resolve({ slug }) });
    const html = renderToStaticMarkup(<OemLayout>{page}</OemLayout>);
    const form = inquiryForm(html);

    assert.ok(form.startsWith('<form') && form.split(">")[0].includes(` action="${INQUIRY_FORM_ACTION}"`));
    assert.match(input(form, "_honey"), / aria-hidden="true"/);
    assert.match(input(form, "_honey"), / tabindex="-1"/);
    assertHidden(form, "product_interest", interest);
    assertHidden(form, "_subject", `New OEM Project Inquiry (${interest}) from ChinaFreeWeight`);
    assertHidden(form, "_next", `https://www.chinafreeweight.com${path}?inquiry=sent#oem-rfq`);
    assertHidden(form, "source", `ChinaFreeWeight OEM landing page: ${path}`);
    assert.match(html, /<section\b[^>]* id="oem-rfq"[^>]*>[\s\S]*?<\/form><\/section><a class="article-inline-cta" href="\/contact">Request OEM quotation<\/a>/);
    assert.equal((html.match(/class="whatsapp-button/g) ?? []).length, 1);
    assert.match(form, /role="status" aria-live="polite"/);
    assert.match(form, /role="alert"/);
  });
}

test("the OEM hub keeps its original hidden inquiry fields", (t) => {
  t.mock.method(globalThis, "fetch", () => { throw new Error("Unexpected fetch during render"); });
  const form = inquiryForm(renderToStaticMarkup(<OemPage />));
  assert.doesNotMatch(form, /name="product_interest"/);
  assertHidden(form, "_subject", "New OEM Project Inquiry from ChinaFreeWeight");
  assertHidden(form, "_next", "https://www.chinafreeweight.com/oem?inquiry=sent#oem-rfq");
  assertHidden(form, "source", "ChinaFreeWeight OEM and Private Label page");
});

test("the shared OEM form uses the inquiry AJAX endpoint through the submit hook", () => {
  const form = readFileSync("app/(en)/oem/OemInquiryForm.tsx", "utf8");
  const hook = readFileSync("app/components/forms/useInquirySubmit.ts", "utf8");
  const endpoint = readFileSync("lib/forms/inquiry-endpoint.ts", "utf8");

  assert.match(form, /onSubmit=\{handleSubmit\}/);
  assert.match(form, /handleInquirySubmit\s*}\s*=\s*useInquirySubmit\(\)/);
  assert.match(form, /handleInquirySubmit\(event,/);
  assert.match(hook, /import \{ submitInquiry \} from "[^"]*lib\/forms\/inquiry-endpoint"/);
  assert.match(hook, /await submitInquiry\(data\)/);
  assert.match(endpoint, /await fetchImpl\(INQUIRY_AJAX_ENDPOINT,/);
});
