import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ContactPage from "../../app/(en)/contact/page";
import InquiryStatus from "../../app/components/forms/InquiryStatus";
import { inquiryCopy } from "../../app/components/forms/inquiry-copy";
import { trackInquiryDelivery } from "../../app/components/forms/useInquirySubmit";
import LocalizedInquiryForm from "../../app/components/i18n/LocalizedInquiryForm";

test("all inquiry forms share the same-origin endpoint module", () => {
  const forms = [
    "app/contact/InquiryForm.tsx",
    "app/components/i18n/LocalizedInquiryForm.tsx",
    "app/(en)/oem/OemInquiryForm.tsx",
    "app/components/ProductQuoteForm.tsx"
  ];
  for (const form of forms) {
    const source = readFileSync(form, "utf8");
    assert.match(source, /action=\{INQUIRY_FORM_ACTION\}/);
    assert.match(source, /from "[^"]*lib\/forms\/inquiry-endpoint"/);
  }
  for (const directory of ["app", "lib", "scripts", "tests"]) {
    for (const entry of readdirSync(directory, { recursive: true, withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const file = join(entry.parentPath, entry.name);
      if (!/\.[cm]?[jt]sx?$/.test(file)) continue;
      if (file === "app/api/inquiry/delivery.ts") continue;
      assert.equal(readFileSync(file).includes("formsubmit.co" + "/"), false, file);
    }
  }
});

test("contact page renders direct links and retains the native POST fallback", (t) => {
  t.mock.method(globalThis, "fetch", () => { throw new Error("Unexpected real fetch"); });
  Object.assign(globalThis, { React });
  t.after(() => Reflect.deleteProperty(globalThis, "React"));

  const html = renderToStaticMarkup(<ContactPage />);
  const block = html.match(/<div class="inquiry-direct-contact">.*?<\/div>/)?.[0];
  assert.ok(block);
  assert.match(block, /class="inquiry-whatsapp-cta" href="https:\/\/wa\.me\/8618963018533\?text=[^"]+"/);
  assert.match(block, /href="mailto:kloe@powerbasefit\.com"/);
  assert.match(html, /<form[^>]*action="\/api\/inquiry"[^>]*method="POST"/);
  assert.match(html, /name="_next" value="https:\/\/www\.chinafreeweight\.com\/contact\?inquiry=sent#inquiry"/);
  assert.match(html, /class="inquiry-contact-line"/);
});

test("all supported locales render distinct failure copy and both fallback links", (t) => {
  Object.assign(globalThis, { React });
  t.after(() => Reflect.deleteProperty(globalThis, "React"));
  const locales = ["en", "pt-BR", "es", "de", "fr", "vi", "sv", "it", "ko", "id", "pl", "nl", "ar"] as const;
  assert.equal(new Set(Object.values(inquiryCopy).map(({ failure }) => failure)).size, locales.length);
  for (const locale of locales) {
    const html = renderToStaticMarkup(<InquiryStatus status="error" locale={locale} className="inquiry-status" />);
    assert.ok(html.includes(inquiryCopy[locale].failure), locale);
    assert.match(html, /role="alert" aria-live="assertive" tabindex="-1"/);
    assert.match(html, /href="https:\/\/wa\.me\/8618963018533/);
    assert.match(html, /href="mailto:kloe@powerbasefit\.com"/);
    if (locale !== "en") {
      const form = renderToStaticMarkup(<LocalizedInquiryForm locale={locale} directContact />);
      assert.ok(form.includes(inquiryCopy[locale].direct), locale);
      assert.match(form, /action="\/api\/inquiry" method="POST"/);
      assert.match(form, /name="website_domain" value="chinafreeweight.com"/);
      assert.match(form, /name="_honey"/);
    }
  }
});

test("GA tracks a delivery failure alone and records leads on confirmed success", (t) => {
  const gtag = t.mock.fn<NonNullable<Window["gtag"]>>();
  Object.defineProperty(globalThis, "window", { configurable: true, value: { gtag, location: { pathname: "/oem" } } });
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: { documentElement: { lang: "en" }, querySelector: () => ({ getAttribute: () => "Example Dumbbell" }) }
  });
  t.after(() => {
    Reflect.deleteProperty(globalThis, "window");
    Reflect.deleteProperty(globalThis, "document");
  });
  const form = { id: "oem-rfq-form", getAttribute: () => "OEM project inquiry form" } as unknown as HTMLFormElement;
  trackInquiryDelivery(form, "failed");
  assert.deepEqual(gtag.mock.calls.map(({ arguments: [, name] }) => name), ["inquiry_delivery"]);
  assert.equal(gtag.mock.calls[0].arguments[2]?.status, "failed");

  gtag.mock.resetCalls();
  trackInquiryDelivery(form, "success");
  assert.deepEqual(gtag.mock.calls.map(({ arguments: [, name] }) => name), [
    "generate_lead", "contact_form_submit", "oem_rfq_submit", "inquiry_delivery"
  ]);
  assert.deepEqual(gtag.mock.calls[3].arguments[2], {
    event_category: "lead",
    event_label: "OEM project inquiry form",
    transport_type: "beacon",
    page_path: "/oem",
    page_language: "en",
    form_id: "oem-rfq-form",
    product_name: "Example Dumbbell",
    status: "success"
  });
});

test("product lead events use the submitted product and fire only upon confirmed delivery", (t) => {
  const gtag = t.mock.fn<NonNullable<Window["gtag"]>>();
  const productPath = "/products/dumbbells/example";
  Object.defineProperty(globalThis, "window", { configurable: true, value: { gtag, location: { pathname: productPath } } });
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: { documentElement: { lang: "en" } }
  });
  t.after(() => {
    Reflect.deleteProperty(globalThis, "window");
    Reflect.deleteProperty(globalThis, "document");
  });

  const form = {
    id: "product-inquiry-form",
    getAttribute: () => null,
    elements: { namedItem: (name: string) => name === "product_name" ? { value: "Example Dumbbell" } : null }
  } as unknown as HTMLFormElement;
  trackInquiryDelivery(form, "failed");
  trackInquiryDelivery(form, "success");
  assert.deepEqual(gtag.mock.calls.map(({ arguments: [, name] }) => name), [
    "inquiry_delivery", "generate_lead", "contact_form_submit", "product_inquiry", "inquiry_delivery"
  ]);
  for (const { arguments: [, , params] } of gtag.mock.calls) {
    assert.equal(params?.product_name, "Example Dumbbell");
    assert.equal(params?.product_path, productPath);
  }
  assert.equal(gtag.mock.calls[0].arguments[2]?.status, "failed");
  assert.equal(gtag.mock.calls[4].arguments[2]?.status, "success");
});
