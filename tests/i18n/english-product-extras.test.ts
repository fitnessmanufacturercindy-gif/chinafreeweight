import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import DumbbellPage, { generateStaticParams as dumbbellParams } from "../../app/(en)/products/dumbbells/[slug]/page";
import PlatePage, { generateStaticParams as plateParams } from "../../app/(en)/products/weight-plates/[slug]/page";
import AccessoryPage, { generateStaticParams as accessoryParams } from "../../app/(en)/products/gym-accessories/[slug]/page";
import { dumbbellProducts } from "../../app/products/dumbbells/productData";
import { gymAccessoryProducts } from "../../app/products/gym-accessories/productData";
import { weightPlateProducts } from "../../app/products/weight-plates/productData";
import type { ProductExtras } from "../../app/products/types";
import baseline from "./fixtures/english-product-markup.json";

const routes = [
  [DumbbellPage, dumbbellParams, dumbbellProducts],
  [PlatePage, plateParams, weightPlateProducts],
  [AccessoryPage, accessoryParams, gymAccessoryProducts]
] as const;

const texturedSlug = "textured-rubber-hex-dumbbell";

async function renderPage(page: typeof DumbbellPage, slug: string) {
  // tsx uses classic JSX with the app's Next.js tsconfig.
  const previousReact = Object.getOwnPropertyDescriptor(globalThis, "React");
  Object.assign(globalThis, { React });
  try {
    return renderToStaticMarkup(await page({ params: Promise.resolve({ slug }) }));
  } finally {
    if (previousReact) Object.defineProperty(globalThis, "React", previousReact);
    else Reflect.deleteProperty(globalThis, "React");
  }
}

function fingerprint(markup: string) {
  // The catalog WhatsApp link is checked against the rendered heading and canonical in batch2-rendered.test.ts.
  const catalogLink = /<a class="whatsapp-button" data-whatsapp-catalog=""[^>]*>[\s\S]*?<\/a>/g;
  assert.equal([...markup.matchAll(catalogLink)].length, 1);
  const dock = /<div class="contact-dock" dir="ltr">[\s\S]*?<\/div>/g;
  assert.equal([...markup.matchAll(dock)].length, 1);
  return createHash("sha256").update(markup.replace(dock, "")).digest("hex");
}

test("English product pages match the static markup snapshots (including the trust strip and inline quote form)", async () => {
  const snapshots = new Map(Object.entries(baseline));

  for (const [page, params] of routes) {
    for (const { slug } of params()) {
      let markup = await renderPage(page, slug);
      if (slug === texturedSlug) {
        const updated = '<h2 id="quick-answer-title">What should buyers know about the Textured Rubber Hex Dumbbell?</h2>';
        assert.ok(markup.includes(updated));
        markup = markup.replace(updated, '<h2 id="quick-answer-title">What should buyers know about this rubber hex dumbbell?</h2>');
      }
      assert.equal(fingerprint(markup), snapshots.get(slug), slug);
    }
  }
});

const fixture = {
  specs: {
    rows: [
      { label: "LB range", value: "fixture value", note: "fixture note" },
      { label: "missing row A", value: " " },
      { label: "missing row B", value: "TBC" },
      { label: "missing row C", value: "N/A" }
    ],
    sizeTable: {
      caption: "fixture size caption",
      columns: ["fixture column A", "fixture column B"],
      rows: [["fixture cell A", "fixture cell B"], ["missing size row", ""]]
    },
    packaging: [{ label: "fixture packaging label", value: "fixture packaging value" }]
  },
  gallery: [
    { src: "/fixture-detail.webp", caption: "fixture image caption" },
    "/fixture-legacy.webp",
    { src: "/fixture-no-caption.webp" }
  ],
  quickAnswer: "fixture quick answer",
  differentiators: ["fixture differentiator A", "fixture differentiator B"],
  faqs: ["A", "B", "C"].map((letter) => ({ question: `Fixture question ${letter}?`, answer: `Fixture answer ${letter}.` })),
  video: "/fixture-video.mp4",
  videoPoster: "/fixture-poster.webp"
} satisfies ProductExtras;

test("English product routes render supplied extras and omit missing values", async () => {
  for (const [page, , products] of routes) {
    const index = page === DumbbellPage ? products.findIndex(({ slug }) => slug === texturedSlug) : 0;
    assert.ok(index >= 0);
    const original = products[index];
    const sibling = products.find(({ slug }) => slug !== original.slug)!;
    const data = {
      ...original,
      ...fixture,
      compareWith: [
        { slug: sibling.slug, difference: "fixture difference" },
        { slug: "missing-sibling", difference: "missing comparison" }
      ]
    };
    products[index] = data;
    let markup: string;
    try {
      markup = await renderPage(page, data.slug);
    } finally {
      products[index] = original;
    }

    assert.equal(markup.match(/<table>/gu)?.length, 1);
    assert.match(markup, /<\/section><ul class="trust-strip">[^]*?<\/ul><section class="products-section"><div class="localized-table-wrap"><table><caption>Specifications<\/caption>/u);
    assert.match(markup, /<th scope="row">LB range<\/th><td colSpan="1">fixture value<br\/><small>fixture note<\/small>/u);
    assert.match(markup, /<th scope="col">fixture column A<\/th>/u);
    assert.match(markup, /<th scope="row">fixture packaging label<\/th>/u);
    assert.doesNotMatch(markup, /missing row|missing size row|missing comparison/u);
    assert.ok(markup.includes(`alt="${data.name} – fixture image caption"`));
    assert.ok(markup.includes(`alt="${data.name} product detail 2"`));
    assert.ok(markup.includes(`alt="${data.name} product detail 3"`));
    assert.match(markup, /poster="\/fixture-poster.webp"/u);
    assert.match(markup, /<p>fixture quick answer<\/p>/u);
    assert.match(markup, /<li>fixture differentiator A<\/li>/u);
    assert.ok(markup.includes(`/${sibling.slug}">${sibling.name}</a> – fixture difference`));

    const schemas = Array.from(markup.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/gu), ([, json]) => JSON.parse(json));
    assert.equal(schemas[0]["@type"], "WebPage");
    assert.equal(schemas[0].mainEntity["@type"], "Thing");
    assert.doesNotMatch(JSON.stringify(schemas), /"@type":"(?:Product|Offer|Review|AggregateRating)"|"additionalProperty"/u);
    const faqSchema = schemas.find((schema) => schema["@type"] === "FAQPage");
    assert.deepEqual(faqSchema.mainEntity.map((item: { name: string; acceptedAnswer: { text: string } }) => ({
      question: item.name,
      answer: item.acceptedAnswer.text
    })), fixture.faqs);
    for (const { question, answer } of fixture.faqs) {
      assert.ok(markup.includes(`<h3>${question}</h3><p>${answer}</p>`));
    }
    assert.doesNotMatch(markup, /<h3>What is the MOQ for|<h3>What is a textured rubber hex dumbbell\?/u);
    if (page === DumbbellPage) {
      assert.equal(fingerprint(markup), "6060d6992af924a0bc013a5b77285007524cebbbea618efd00a50965f4e37496");
    }
  }
});
