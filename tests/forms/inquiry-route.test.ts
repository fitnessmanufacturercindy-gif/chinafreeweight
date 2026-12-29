import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import net from "node:net";
import tls from "node:tls";
import test, { beforeEach } from "node:test";
import { POST } from "../../app/api/inquiry/route";

const origin = "https://www.chinafreeweight.com";
const recipient = "kloe@powerbasefit.com";
let sequence = 0;
function request(extra = {}, headers: Record<string, string> = {}, body?: BodyInit) {
  return POST(new Request("http://localhost:3000/api/inquiry", {
    method: "POST", headers: { origin, ...headers },
    body: body ?? new URLSearchParams({ name: "Buyer", email: "buyer" + ++sequence + "@example.org", ...extra })
  }));
}

beforeEach(t => {
  if (!("mock" in t)) throw new Error("Expected a test context");
  const env = process.env;
  process.env = { ...env, NODE_ENV: "production" };
  for (const key of Object.keys(process.env)) {
    if (/^(SMTP_|RESEND_|CONTACT_)/.test(key)) delete process.env[key];
  }
  t.after(() => { process.env = env; });
  t.mock.method(globalThis, "fetch", async () => { throw new Error("Unexpected fetch"); });
  t.mock.method(net, "connect", () => { throw new Error("Unexpected TCP"); });
  t.mock.method(tls, "connect", () => { throw new Error("Unexpected TLS"); });
});

test("rejects invalid origins, files, oversize streams, traps and invalid fields before delivery", async t => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json({ success: true }));
  for (const value of ["null", "", "http://localhost:3000", origin + ".evil.test", "https://evil.test"]) {
    assert.equal((await request({}, { origin: value, referer: origin, "x-forwarded-host": "www.chinafreeweight.com" })).status, 403);
  }
  assert.equal((await POST(new Request(origin, { method: "POST" }))).status, 403);
  for (const input of [{ name: " " }, { email: "bad" }, { email: "a@b.co,c@b.co" }, { phone: "abc" },
    { phone: "123<script>" }, { phone: "123\t456" }, { phone: "1".repeat(65) }, { _subject: "a".repeat(513) },
    { _subject: "hi\r\nBcc: bad" }, { website: "x" }, { _honey: "x" }, { message: "a".repeat(8001) }]) {
    assert.equal((await request(input)).status, 400);
  }
  const form = new FormData();
  form.set("name", "Buyer");
  form.set("email", "test@example.org");
  form.set("file", new Blob(["x"]));
  assert.equal((await request({}, {}, form)).status, 400);
  assert.equal((await request({}, {}, "{}")).status, 415);
  assert.equal((await request({}, { "content-length": "1" }, new URLSearchParams({ x: "a".repeat(65537) }))).status, 413);
  assert.equal(fetchMock.mock.callCount(), 0);
});

test("international phone values survive while automatic attribution is cleaned and capped", async t => {
  const mock = t.mock.method(globalThis, "fetch", async () => Response.json({ success: true }));
  for (const phone of ["(+49) 123456", "+٩٦٦ ٥٠ ١٢٣ ٤٥٦٧", "۰۲۱/۱۲۳۴۵۶۷۸", "+1 (555) 123-4567 ext. 123"]) {
    const long = " a\r\n\t\0b " + "x".repeat(5000);
    assert.equal((await request({ phone, source_page: long, landing_page: long, referrer: long, utm_term: long })).status, 200);
    const body = mock.mock.calls.at(-1)?.arguments[1]?.body as FormData;
    assert.equal(body.get("phone"), phone);
    for (const key of ["source_page", "landing_page", "referrer", "utm_term"]) {
      assert.equal(body.get(key), "a b " + "x".repeat(key === "utm_term" ? 508 : 4092));
    }
  }
});

test("multipart preserves all inquiry data and strips delivery overrides", async t => {
  const fields = new FormData();
  const names = "company country productCategory productDemand projectType quantity buyerType timing customization_needs product_interest product_name product_url source source_page landing_page language referrer utm_source utm_medium utm_campaign utm_term utm_content".split(" ");
  for (const name of names) fields.set(name, "Example");
  const blocked = "to recipient cc bcc _cc _next _webhook endpoint reply_to _replyto _autoresponse".split(" ");
  for (const name of [...blocked, "website_domain", "_url"]) fields.set(name, "evil@example.org");
  fields.set("name", "Buyer");
  fields.set("email", "buyer@example.org");
  fields.set("phone", "+1 555 123 4567");
  fields.set("message", "Hello\nWorld");
  const mock = t.mock.method(globalThis, "fetch", async () => Response.json({ success: "true" }));
  assert.equal((await request({}, { origin: "https://chinafreeweight.com" }, fields)).status, 200);
  const [url, options] = mock.mock.calls[0].arguments;
  assert.equal(url, "https://" + "formsubmit.co" + "/ajax/" + recipient);
  assert.equal(options?.redirect, "error");
  assert.equal(new Headers(options?.headers).get("origin"), origin);
  const body = options?.body as FormData;
  for (const name of names) assert.equal(body.get(name), "Example");
  for (const name of blocked) assert.equal(body.has(name), false);
  assert.equal(body.get("_url"), origin + "/contact");
  assert.equal(body.get("website_domain"), "chinafreeweight.com");
});

test("native redirects use safe paths and explicit provider acceptance", async t => {
  const responses = [Response.json({ success: true }), new Response("error code: 521", { status: 521 }),
    new Response("<html>"), Response.json({ success: "false" })];
  t.mock.method(globalThis, "fetch", async () => responses.shift());
  for (const [i, next] of [origin + "/ar?inquiry=sent#talab", "//evil.test", origin + "//evil.test", "/%2f/evil.test"].entries()) {
    const res = await POST(new Request("http://localhost/api/inquiry", { method: "POST",
      headers: { referer: origin + "/de/kontakt", accept: "text/html" },
      body: new URLSearchParams({ name: "Buyer", email: "native@example.org", _next: next }) }));
    assert.equal(res.status, 303);
    assert.equal(res.headers.get("location"), i ? "/de/kontakt?inquiry=error" : "/ar?inquiry=sent#talab");
  }
});

const resend = { RESEND_API_KEY: "mock", CONTACT_FROM_EMAIL: "sender@example.org" };
const smtp = { SMTP_HOST: "smtp.example.org", SMTP_USER: "sender@example.org", SMTP_PASS: "mock", SMTP_SECURE: "true" };

test("Resend requires an id and does not retry ambiguous delivery", async t => {
  Object.assign(process.env, resend, smtp);
  const responses = [Response.json({ id: "accepted" }), Response.json({}), new Response("", { status: 500 })];
  const mock = t.mock.method(globalThis, "fetch", async () => {
    const response = responses.shift();
    if (!response) throw new Error("Timeout");
    return response;
  });
  const connect = t.mock.method(tls, "connect", () => { throw new Error("Unexpected fallback"); });
  for (const status of [200, 502, 502, 502]) {
    assert.equal((await request({ email: "customer@example.org", to: "evil@example.org", _cc: "evil@example.org" })).status, status);
  }
  const [url, options] = mock.mock.calls[0].arguments;
  assert.equal(url, "https://api.resend.com/emails");
  const payload = JSON.parse(String(options?.body));
  assert.deepEqual(payload.to, [recipient]);
  assert.equal(payload.reply_to, "customer@example.org");
  assert.match(payload.text, /website_domain: chinafreeweight.com/);
  assert.equal(connect.mock.callCount(), 0);
  assert.equal(mock.mock.callCount(), 4);
});

test("Resend uses the default sender and falls back directly after rejection without SMTP", async t => {
  Object.assign(process.env, resend, { CONTACT_FROM_EMAIL: "" });
  const responses = [new Response("", { status: 422 }), Response.json({ success: true })];
  const mock = t.mock.method(globalThis, "fetch", async () => responses.shift());
  assert.equal((await request()).status, 200);
  assert.equal(JSON.parse(String(mock.mock.calls[0].arguments[1]?.body)).from,
    "PowerBaseFit Website <inquiry@chinafreeweight.com>");
  assert.equal(mock.mock.calls[1].arguments[0], "https://" + "formsubmit.co" + "/ajax/" + recipient);
});

test("SMTP preserves the subject and permits fallback only after definite rejection", async t => {
  Object.assign(process.env, resend, smtp);
  const mock = t.mock.method(globalThis, "fetch", async (url: string) =>
    url === "https://api.resend.com/emails" ? new Response("", { status: 403 }) : Response.json({ success: true }));
  const commands: string[] = [];
  let finalReply = "250 queued";
  t.mock.method(tls, "connect", () => {
    const replies = ["250-test\r\n250 AUTH PLAIN", "235 OK", "250 OK", "250 OK", "354 ready", finalReply];
    const socket = Object.assign(new EventEmitter(), {
      write(command: string) {
        commands.push(command);
        if (replies.length === 1 && !finalReply) return queueMicrotask(() => socket.emit("close"));
        queueMicrotask(() => socket.emit("data", Buffer.from(replies.shift() + "\r\n")));
      },
      destroy() {}
    });
    queueMicrotask(() => socket.emit("data", Buffer.from("220 ready\r\n")));
    return socket;
  });
  const subject = "طلب عرض سعر 🏋️ 产品".repeat(12);
  assert.equal((await request({ _subject: subject })).status, 200);
  assert.equal(commands[3], "RCPT TO:<" + recipient + ">\r\n");
  assert.match(commands[5], /Reply-To: buyer\d+@example.org/);
  const words = commands[5].split("Subject: ")[1].split("\r\nDate:")[0].split("\r\n ");
  assert.equal(words.map(word => {
    assert.match(word, /^=\?UTF-8\?B\?([A-Za-z0-9+/=]+)\?=$/);
    assert.ok(word.length <= 75);
    return Buffer.from(word.slice(10, -2), "base64").toString();
  }).join(""), subject);
  finalReply = "550 rejected";
  assert.equal((await request()).status, 200);
  assert.equal(mock.mock.calls[2].arguments[0], "https://" + "formsubmit.co" + "/ajax/" + recipient);
  finalReply = "";
  assert.equal((await request()).status, 502);
  assert.equal(mock.mock.callCount(), 4);
});

test("limits repeated deliveries", async t => {
  const mock = t.mock.method(globalThis, "fetch", async () => Response.json({ success: true }));
  for (let i = 0; i < 6; i++) assert.equal((await request({ email: "repeat@example.org" })).status, i < 5 ? 200 : 429);
  assert.equal(mock.mock.callCount(), 5);
});

test("SMTP never authenticates on a plaintext connection when STARTTLS fails", async t => {
  t.mock.method(globalThis, "fetch", async () => Response.json({ success: true }));
  Object.assign(process.env, smtp, { SMTP_SECURE: "false", SMTP_PORT: "587" });
  const commands: string[] = [];
  t.mock.method(net, "connect", () => {
    const socket = Object.assign(new EventEmitter(), {
      write(command: string) {
        commands.push(command);
        const reply = commands.length === 1 ? "250 STARTTLS" : "454 unavailable";
        queueMicrotask(() => socket.emit("data", Buffer.from(reply + "\r\n")));
      },
      destroy() {}
    });
    queueMicrotask(() => socket.emit("data", Buffer.from("220 ready\r\n")));
    return socket;
  });
  assert.equal((await request()).status, 200);
  assert.deepEqual(commands, ["EHLO chinafreeweight.com\r\n", "STARTTLS\r\n"]);
});
