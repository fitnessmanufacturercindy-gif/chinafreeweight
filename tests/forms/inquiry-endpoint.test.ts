import assert from "node:assert/strict";
import test from "node:test";
import { INQUIRY_AJAX_ENDPOINT, submitInquiry } from "../../lib/forms/inquiry-endpoint";

for (const success of [true, "true"]) {
  test(`accepts success ${JSON.stringify(success)} and sends the AJAX payload`, async (t) => {
    const href = "https://www.chinafreeweight.com/products/dumbbells/example?utm_source=test";
    t.mock.method(globalThis, "fetch", () => { throw new Error("Unexpected real fetch"); });
    Object.defineProperty(globalThis, "window", { configurable: true, value: { location: { href } } });
    t.after(() => Reflect.deleteProperty(globalThis, "window"));

    const data = new FormData();
    const productUrl = "https://www.chinafreeweight.com/products/dumbbells/example";
    data.set("_next", `${productUrl}?inquiry=sent#product-inquiry`);
    data.set("product_name", "Example Dumbbell");
    data.set("product_url", productUrl);
    data.set("_subject", "Product inquiry: Example Dumbbell");
    data.set("source", "ChinaFreeWeight product page");
    data.set("name", "Test buyer");
    const fetchMock = t.mock.fn<typeof fetch>(async (url, options) => {
      assert.equal(url, INQUIRY_AJAX_ENDPOINT);
      assert.match(String(url), /^https:\/\/formsubmit\.co\/ajax\/kloe@powerbasefit\.com$/);
      assert.equal(options?.method, "POST");
      assert.deepEqual(options?.headers, { Accept: "application/json" });
      const body = options?.body;
      assert.ok(body instanceof FormData);
      assert.equal(body.has("_next"), false);
      assert.equal(body.get("_url"), href);
      assert.equal(body.get("name"), "Test buyer");
      assert.equal(body.get("product_name"), "Example Dumbbell");
      assert.equal(body.get("product_url"), productUrl);
      assert.equal(body.get("_subject"), "Product inquiry: Example Dumbbell");
      assert.equal(body.get("source"), "ChinaFreeWeight product page");
      return Response.json({ success });
    });
    assert.deepEqual(await submitInquiry(data, fetchMock), { ok: true });
    assert.equal(fetchMock.mock.callCount(), 1);
  });
}

test("rejects a FormSubmit failure message", async () => {
  const result = await submitInquiry(new FormData(), async () => Response.json({ success: "false", message: "Rejected" }));
  assert.deepEqual(result, { ok: false, reason: "Rejected", kind: "error" });
});

test("reports the activation reason for boolean and string failure responses", async () => {
  const message = "This form needs Activation. We've sent you an email containing an 'Activate Form' link.";
  for (const success of [false, "false"]) {
    const result = await submitInquiry(new FormData(), async () => Response.json({ success, message }));
    assert.deepEqual(result, { ok: false, reason: message, kind: "activation" });
  }
});

test("rejects HTTP 500 and invalid JSON", async () => {
  for (const response of [Response.json({ success: true }, { status: 500 }), new Response("<html>")]) {
    const result = await submitInquiry(new FormData(), async () => response);
    assert.equal(result.ok, false);
  }
});

test("reports a thrown fetch error", async () => {
  const result = await submitInquiry(new FormData(), async () => { throw new Error("Offline"); });
  assert.deepEqual(result, { ok: false, reason: "Offline", kind: "error" });
});

test("silently accepts honeypot submissions without calling fetch", async (t) => {
  const data = new FormData();
  data.set("_honey", "spam");
  const fetchMock = t.mock.fn<typeof fetch>(async () => { throw new Error("Unexpected request"); });
  assert.deepEqual(await submitInquiry(data, fetchMock), { ok: true });
  assert.equal(fetchMock.mock.callCount(), 0);
});
