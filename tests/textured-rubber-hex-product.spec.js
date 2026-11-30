import { expect, test } from "@playwright/test";

const productPath = "/products/dumbbells/textured-rubber-hex-dumbbell";

async function assertProductPage(page) {
  const consoleErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });

  await page.goto(productPath, { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1, name: "Textured Rubber Hex Dumbbell" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "What is a textured rubber hex dumbbell?" }).first()).toBeVisible();
  await expect(page.locator("video")).toBeVisible();
  await expect(page.locator("video source")).toHaveAttribute("src", /textured-rubber-hex-dumbbell-demo\.mp4$/);
  await expect(page.getByText("Can I order custom logo rubber hex dumbbells?")).toBeVisible();

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, "horizontal overflow").toBeLessThanOrEqual(1);
  expect(consoleErrors, "browser console errors").toEqual([]);
}

test("textured rubber hex dumbbell page works on desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1200 });
  await assertProductPage(page);
  await page.screenshot({
    path: "C:/Users/Kloe/.codex/visualizations/2026/09/23/01a0ced5-46e8-7281-a9b9-149ab91e882b/textured-rubber-hex-desktop.png",
    fullPage: true
  });
  await page.locator("a[data-product-quote]").first().click();
  await expect(page).toHaveURL(/#product-inquiry$/);
  await expect(page.locator("#product-inquiry-form")).toBeVisible();
});

test("textured rubber hex dumbbell page works on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await assertProductPage(page);
  await page.screenshot({
    path: "C:/Users/Kloe/.codex/visualizations/2026/09/23/01a0ced5-46e8-7281-a9b9-149ab91e882b/textured-rubber-hex-mobile.png",
    fullPage: true
  });
});

test("product quote keeps failed input and records leads only after mocked AJAX delivery", async ({ page, baseURL }) => {
  const requests = [];
  const ajaxPath = /^\/ajax\/kloe@powerbasefit\.com$/;
  await page.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.hostname === "formsubmit.co") {
      expect(url.pathname).toMatch(ajaxPath);
      expect(request.method()).toBe("POST");
      requests.push(request.postData());
      await route.fulfill({ json: { success: requests.length === 2 }, headers: { "Access-Control-Allow-Origin": "*" } });
    } else if (url.origin === new URL(baseURL).origin) {
      await route.continue();
    } else {
      await route.abort();
    }
  });
  await page.addInitScript(() => {
    window.quoteAnalytics = [];
    window.gtag = (command, event, params) => {
      if (command === "event") window.quoteAnalytics.push({ event, params });
    };
  });
  await page.goto(productPath);
  await page.locator('a[data-product-quote]').first().click();
  const form = page.locator("#product-inquiry-form");
  await form.locator('[name="name"]').fill("Test buyer");
  await form.locator('[name="email"]').fill("buyer@example.test");
  await form.locator('[name="message"]').fill("200 pairs");
  const submit = form.getByRole("button", { name: "Get a Quote" });
  await submit.click();
  const alert = page.locator("#product-inquiry").getByRole("alert");
  await expect(alert).toBeVisible();
  await expect(alert.locator('a[href^="https://wa.me/"]')).toBeVisible();
  await expect(alert.locator('a[href^="mailto:"]')).toBeVisible();
  await expect(form.locator('[name="message"]')).toHaveValue("200 pairs");
  const deliveryEvents = () => page.evaluate(() => window.quoteAnalytics.filter(({ event }) =>
    ["inquiry_delivery", "generate_lead", "contact_form_submit", "product_inquiry"].includes(event)
  ));
  expect((await deliveryEvents()).map(({ event, params }) => [event, params.status])).toEqual([["inquiry_delivery", "failed"]]);

  await submit.click();
  await expect(page.locator("#product-inquiry").getByRole("status")).toContainText("Inquiry submitted successfully");
  await expect(form.locator('[name="message"]')).toHaveValue("");
  expect(requests).toHaveLength(2);
  for (const body of requests) {
    expect(body).toContain('name="_url"');
    expect(body).toContain(`${baseURL}${productPath}#product-inquiry`);
    expect(body).toContain('name="product_name"');
    expect(body).toContain("Textured Rubber Hex Dumbbell");
    expect(body).not.toContain('name="_next"');
  }
  const delivered = await deliveryEvents();
  expect(delivered.map(({ event }) => event)).toEqual([
    "inquiry_delivery", "generate_lead", "contact_form_submit", "product_inquiry", "inquiry_delivery"
  ]);
  expect(delivered[3].params).toMatchObject({
    product_name: "Textured Rubber Hex Dumbbell",
    product_path: productPath
  });
  expect(delivered[4].params.status).toBe("success");
});
