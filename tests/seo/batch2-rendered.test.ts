import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { runInNewContext } from "node:vm";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import RootDocument from "../../app/components/RootDocument";
import { DEFAULT_GA_MEASUREMENT_ID, GA_PRODUCTION_HOST } from "../../lib/analytics/ga";
import { contentRepository } from "../../lib/content/repository";
import { getLocaleByInternalLocale } from "../../i18n/locale-registry";

const appDir = ".next/server/app";
const readPage = (path: string) => readFileSync(join(appDir, path === "/" ? "index.html" : `${path.slice(1)}.html`), "utf8");

function analyticsScript(html: string) {
  const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .map(([, inline]) => inline)
    .find((inline) => inline.includes("const measurementId ="));
  assert.ok(script, "Expected the inline GA loader");
  return script;
}

function executeLoader(script: string, hostname: string) {
  const calls: unknown[][] = [];
  const scripts: { src: string }[] = [];
  const delays: number[] = [];
  const listeners = new Map<string, (event: unknown) => void>();
  class HTMLFormElement {
    constructor(public id: string) {}
    getAttribute() { return null; }
    elements = { namedItem: (name: string) => name === "product_name" ? { value: "Example Dumbbell" } : null };
  }
  class Element {
    constructor(private attributes: Record<string, string>) {}
    closest() { return this; }
    getAttribute(name: string) { return this.attributes[name] ?? null; }
    hasAttribute(name: string) { return this.attributes[name] !== undefined; }
  }
  runInNewContext(script, {
    window: {
      location: { hostname, pathname: "/products/dumbbells/example" },
      gtag: (...args: unknown[]) => calls.push(args),
      setTimeout: (callback: () => void, delay: number) => {
        delays.push(delay);
        callback();
      }
    },
    document: {
      documentElement: { lang: "en" },
      querySelector: () => new Element({ "data-product-name": "Example Dumbbell" }),
      addEventListener: (name: string, listener: (event: unknown) => void) => listeners.set(name, listener),
      createElement: () => ({}),
      head: { appendChild: (tag: { src: string }) => scripts.push(tag) }
    },
    Element,
    HTMLFormElement
  });
  return { calls, scripts, delays, listeners, Element, HTMLFormElement };
}

test("built GA loader configures GA after 3500 ms on www only and tracks submitted leads with beacon", () => {
  const script = analyticsScript(readPage("/"));
  const measurementId = JSON.parse(script.match(/const measurementId = ("[^"]+");/)?.[1] ?? '""');
  assert.ok(measurementId);
  for (const hostname of ["127.0.0.1", "localhost", "chinafreeweight.com", "preview.example.com"]) {
    const { calls, scripts, delays, listeners } = executeLoader(script, hostname);
    assert.equal(calls.length + scripts.length + delays.length + listeners.size, 0, hostname);
  }

  const { calls, scripts, delays, listeners, Element, HTMLFormElement } = executeLoader(script, GA_PRODUCTION_HOST);
  assert.deepEqual(delays, [3500]);
  assert.deepEqual(calls[1], ["config", measurementId]);
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`);

  const submit = listeners.get("submit");
  assert.ok(submit);
  submit({ target: new HTMLFormElement("contact-form"), defaultPrevented: true });
  assert.equal(calls.length, 2);
  submit({ target: new HTMLFormElement("oem-rfq-form"), defaultPrevented: false });
  assert.deepEqual(calls.slice(2).map(([command, event, parameters]) => [
    command, event, (parameters as Record<string, string>).transport_type
  ]), [
    ["event", "generate_lead", "beacon"],
    ["event", "contact_form_submit", "beacon"],
    ["event", "oem_rfq_submit", "beacon"]
  ]);

  const click = listeners.get("click");
  assert.ok(click);
  click({ target: new Element({ href: "https://wa.me/8618963018533" }) });
  click({ target: new Element({ href: "#product-inquiry", "data-product-quote": "Example Dumbbell" }) });
  assert.deepEqual(calls.slice(-2).map(([, event, parameters]) => [
    event, (parameters as Record<string, string>).product_name
  ]), [["whatsapp_click", "Example Dumbbell"], ["get_quote_click", "Example Dumbbell"]]);

  submit({ target: new HTMLFormElement("product-inquiry-form"), defaultPrevented: false });
  const productEvents = calls.slice(-3);
  assert.deepEqual(productEvents.map(([, event]) => event), ["generate_lead", "contact_form_submit", "product_inquiry"]);
  for (const [, , parameters] of productEvents) {
    const lead = parameters as Record<string, string>;
    assert.equal(lead.transport_type, "beacon");
    assert.equal(lead.form_id, "product-inquiry-form");
    assert.equal(lead.product_name, "Example Dumbbell");
    assert.equal(lead.product_path, "/products/dumbbells/example");
  }
});

test("rendered GA loader uses the default for blank env and trims the override", () => {
  const previousId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const previousReact = Object.getOwnPropertyDescriptor(globalThis, "React");
  Object.assign(globalThis, { React });
  try {
    for (const [value, id] of [["  ", DEFAULT_GA_MEASUREMENT_ID], [" G-TESTOVERRIDE ", "G-TESTOVERRIDE"]]) {
      process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = value;
      const html = renderToStaticMarkup(RootDocument({
        lang: "en", direction: "ltr", children: null, header: null, footer: null
      }));
      const { calls } = executeLoader(analyticsScript(html), GA_PRODUCTION_HOST);
      assert.deepEqual(calls[1], ["config", id]);
    }
  } finally {
    if (previousId === undefined) delete process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
    else process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID = previousId;
    if (previousReact) Object.defineProperty(globalThis, "React", previousReact);
    else Reflect.deleteProperty(globalThis, "React");
  }
});

test("prerendered HTML contains no Hostinger temporary hostname", () => {
  const htmlFiles = readdirSync(appDir, { recursive: true, encoding: "utf8" }).filter((file) => file.endsWith(".html"));
  assert.ok(htmlFiles.includes("index.html"));
  for (const file of htmlFiles) {
    assert.ok(!/hostingersite\.com/i.test(readFileSync(join(appDir, file), "utf8")), file);
  }
});

test("catalog WhatsApp links include the rendered heading and canonical URL", () => {
  for (const path of [
    "/products/dumbbells/twelve-sided-steel-dumbbell",
    "/products/weight-plates/cast-iron-weight-plate",
    "/products/gym-accessories/competition-kettlebell",
    "/es/productos/mancuernas/mancuerna-ajustable",
    "/products/dumbbells",
    "/es/productos/mancuernas"
  ]) {
    const html = readPage(path);
    const name = html.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1];
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    const href = html.match(/<a [^>]*data-whatsapp-catalog=""[^>]* href="([^"]+)"/)?.[1];
    assert.ok(name && canonical && href, path);
    const link = new URL(href.replaceAll("&#x27;", "'"));
    assert.equal(link.origin + link.pathname, "https://wa.me/8618963018533");
    const message = link.searchParams.get("text");
    assert.ok(message?.includes(name), path);
    assert.ok(message?.includes(canonical), path);
    assert.ok(message?.startsWith(path.startsWith("/es/") ? "Hola, " : "Hello PowerBaseFit, I'm interested in "), path);
    const prompts = path.startsWith("/es/")
      ? "Cantidad estimada: / País de destino: / Requisitos de logotipo o embalaje:"
      : "Target quantity: / Destination country: / Logo or packaging requirements:";
    assert.ok(message?.endsWith(prompts), path);
  }
});

test("contact phones are optional on the rendered locale pages and remain required on OEM RFQ", () => {
  const contactPaths = new Set(["/contact", "/ar"]);
  for (const { entity, version } of contentRepository.listPublished()) {
    if (entity.type === "contact" && getLocaleByInternalLocale(version.locale)?.public) {
      contactPaths.add(version.publicPath);
    }
  }
  for (const path of contactPaths) {
    const phone = readPage(path).match(/<input [^>]*name="phone"[^>]*>/)?.[0];
    assert.ok(phone, path);
    assert.doesNotMatch(phone, /\brequired\b/, path);
  }
  assert.match(readPage("/contact"), /Phone \/ WhatsApp \(optional\)/);
  const oem = readPage("/oem").match(/<input [^>]*name="phone"[^>]*>/)?.[0];
  assert.ok(oem);
  assert.match(oem, /\brequired\b/);
});
