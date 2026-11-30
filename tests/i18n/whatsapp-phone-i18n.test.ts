import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import type { InternalLocale } from "../../i18n/locale-registry";
import {
  catalogWhatsAppMessage,
  localizedWhatsAppFieldPrompts,
  localizedWhatsAppMessages
} from "../../lib/whatsapp";

test("English catalog WhatsApp message stays byte-identical", () => {
  const expected = "Hello PowerBaseFit, I'm interested in X. Page: U. Target quantity: / Destination country: / Logo or packaging requirements:";
  assert.equal(catalogWhatsAppMessage("X", "U", "en"), expected);
  assert.equal(catalogWhatsAppMessage("X", "U"), expected);
});

test("every localized catalog WhatsApp opener has localized field prompts", () => {
  const url = "https://www.chinafreeweight.com/products";
  for (const locale of Object.keys(localizedWhatsAppMessages) as InternalLocale[]) {
    const prompts = localizedWhatsAppFieldPrompts[locale];
    assert.ok(prompts, locale);
    const message = catalogWhatsAppMessage("X", url, locale);
    assert.ok(message.includes(url), locale);
    assert.ok(!message.includes("Target quantity"), locale);
    for (const prompt of [prompts.page, prompts.quantity, prompts.country, prompts.branding]) {
      assert.ok(prompt && message.includes(prompt), locale);
    }
  }
});

test("every localized inquiry phone label has an optional marker", () => {
  const source = readFileSync("app/components/i18n/LocalizedInquiryForm.tsx", "utf8");
  const labels = [...source.matchAll(/\bphone:\s*"([^"]+)"/g)];
  assert.ok(labels.length > 0);
  for (const [, label] of labels) {
    assert.match(label, / \((opcional|optional|optionnel|không bắt buộc|valfritt|facoltativo|선택사항|tidak wajib|opcjonalnie|optioneel|اختياري)\)$/u);
  }
  const phoneInput = source.match(/<input\s+name="phone"[^>]*>/)?.[0];
  assert.ok(phoneInput);
  assert.doesNotMatch(phoneInput, /\brequired\b/);
});
