import { inquiryCopy } from "../../app/components/forms/inquiry-copy";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import test, { mock } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import InquiryStatus, { revealInquiryStatus } from "../../app/components/forms/InquiryStatus";
import LocalizedInquiryForm from "../../app/components/i18n/LocalizedInquiryForm";
import ProductQuoteForm from "../../app/components/ProductQuoteForm";
import InquiryForm from "../../app/contact/InquiryForm";

test.before(() => {
  mock.method(globalThis, "fetch", () => { throw new Error("Unexpected real fetch"); });
  Object.assign(globalThis, { React });
});

test.after(() => {
  mock.restoreAll();
  Reflect.deleteProperty(globalThis, "React");
});

test("status regions are mounted before submission and completed messages are focusable", () => {
  const idle = renderToStaticMarkup(<InquiryStatus status="idle" className="inquiry-status" />);
  assert.match(idle, /role="status" aria-live="polite"[^>]*><\/div>/);
  assert.match(idle, /role="alert" aria-live="assertive"[^>]*><\/div>/);
  assert.doesNotMatch(idle, /tabindex/);

  const success = renderToStaticMarkup(<InquiryStatus status="success" className="inquiry-status" />);
  assert.match(success, /role="status" aria-live="polite" tabindex="-1"/);

  const error = renderToStaticMarkup(
    <InquiryStatus status="error" className="inquiry-status" activationReason="Activation required <strong>here</strong>" />
  );
  assert.match(error, /role="alert" aria-live="assertive" tabindex="-1"/);
  assert.match(error, /Activation required &lt;strong&gt;here&lt;\/strong&gt;/);
  assert.match(error, /href="https:\/\/wa\.me\//);
  assert.match(error, /href="mailto:/);
  assert.ok(!error.includes(inquiryCopy.en.failure), "activation reason replaces the generic failure sentence");

  const generic = renderToStaticMarkup(<InquiryStatus status="error" className="inquiry-status" />);
  assert.ok(generic.includes(inquiryCopy.en.failure));
});

test("status scrolls to the center and takes focus without a second scroll", () => {
  for (const reduceMotion of [false, true]) {
    const calls: unknown[] = [];
    revealInquiryStatus({
      scrollIntoView: (options) => calls.push(["scroll", options]),
      focus: (options) => calls.push(["focus", options])
    }, reduceMotion);
    assert.deepEqual(calls, [
      ["scroll", { block: "center", behavior: reduceMotion ? "instant" : "smooth" }],
      ["focus", { preventScroll: true }]
    ]);
  }
});

function stubCss() {
  const require = createRequire(import.meta.url);
  const previous = require.extensions[".css"];
  require.extensions[".css"] = (module) => { module.exports = { honeypot: "honeypot" }; };
  return () => {
    if (previous) require.extensions[".css"] = previous;
    else delete require.extensions[".css"];
  };
}

test("each inquiry form hides its honeypots from assistive technology and tab navigation", async (t) => {
  t.after(stubCss());
  const { default: OemInquiryForm } = await import("../../app/(en)/oem/OemInquiryForm");
  const forms = [
    [<InquiryForm key="contact" />, "website"],
    [<LocalizedInquiryForm key="localized" locale="sv" />],
    [<OemInquiryForm key="oem" />, "website"],
    [<ProductQuoteForm key="product" name="Example Dumbbell" canonical="https://example.test/product" />]
  ] as const;

  for (const [form, extraHoneypot] of forms) {
    const html = renderToStaticMarkup(form);
    assert.match(html, /name="website_domain" value="chinafreeweight.com"/);
    assert.match(html, /action="\/api\/inquiry"/);
    for (const field of extraHoneypot ? ["_honey", extraHoneypot] : ["_honey"]) {
      const input = html.match(new RegExp(`<input[^>]* name="${field}"[^>]*>`))?.[0];
      assert.ok(input, field);
      assert.match(input, /aria-hidden="true"/);
      assert.match(input, /tabindex="-1"/);
      assert.match(input, /autoComplete="off"/i);
    }
    if (extraHoneypot) assert.match(html, /<label[^>]*aria-hidden="true"[^>]*tabindex="-1"[^>]*>\s*Website/);
  }
});

test("the Arabic inquiry redirects to the form section on the Arabic homepage", async (t) => {
  t.after(stubCss());
  const { default: LocalizedPage } = await import("../../app/[locale]/[[...segments]]/page");
  const html = renderToStaticMarkup(await LocalizedPage({ params: Promise.resolve({ locale: "ar" }) }));
  const section = html.match(/<section[^>]*id="talab"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(section);
  assert.match(section, /<form[^>]*>[\s\S]*?name="_next" value="https:\/\/www\.chinafreeweight\.com\/ar\?inquiry=sent#talab"/);
});

test("Swedish copy uses förskott across app, lib, and content", () => {
  const retiredTerm = new RegExp("hand" + "penning", "i");
  for (const directory of ["app", "lib", "content"]) {
    for (const entry of readdirSync(directory, { recursive: true, withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const path = join(entry.parentPath, entry.name);
      assert.doesNotMatch(readFileSync(path, "utf8"), retiredTerm, path);
    }
  }
});
