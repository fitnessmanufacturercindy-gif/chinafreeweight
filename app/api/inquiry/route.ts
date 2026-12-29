import { deliver, validEmail } from "./delivery";

export const runtime = "nodejs";

const canonical = "https://www.chinafreeweight.com";
const maxBytes = 64 * 1024;
const limits = new Map(Object.entries({
  name: 160, email: 254, phone: 64, company: 256, country: 160, message: 8000,
  productDemand: 2000, productCategory: 256, quantity: 256, projectType: 256,
  buyerType: 256, timing: 256, customization_needs: 1024, product_interest: 512,
  product_name: 512, product_url: 2048, source: 512, _subject: 512,
  source_page: 4096, landing_page: 4096, referrer: 4096, language: 32,
  utm_source: 512, utm_medium: 512, utm_campaign: 512, utm_term: 512, utm_content: 512
}));

function allowed(origin: string) {
  return origin === canonical || origin === "https://chinafreeweight.com" ||
    (process.env.NODE_ENV !== "production" && /^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?$/.test(origin));
}

function parseUrl(value: string, base?: string) {
  try { return new URL(value, base); } catch { return null; }
}

function returnPath(value: unknown) {
  if (typeof value !== "string") return;
  const url = parseUrl(value, canonical);
  if (url && allowed(url.origin) && /^\/[a-z0-9_-]+(?:\/[a-z0-9_-]+)*\/?$/i.test(url.pathname)) {
    return url.pathname + (/^#[\w-]+$/.test(url.hash) ? url.hash : "");
  }
}

// A global ceiling also bounds the map if proxy headers are missing or spoofed.
const counts = new Map<string, number>();
let expires = 0;
function limited(key: string, max: number) {
  if (Date.now() >= expires) {
    counts.clear();
    expires = Date.now() + 60000;
  }
  const count = counts.get(key) ?? 0;
  if (count >= max) return true;
  counts.set(key, count + 1);
  return false;
}

async function readForm(request: Request, type: string) {
  if (Number(request.headers.get("content-length")) > maxBytes) return;
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Empty body");
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      void reader.cancel().catch(() => {});
      return;
    }
    chunks.push(value);
  }
  return new Response(Buffer.concat(chunks), { headers: { "Content-Type": type } }).formData();
}

export async function POST(request: Request) {
  const headers = request.headers;
  const referer = headers.get("referer");
  const origin = headers.get("origin") ?? (referer && parseUrl(referer)?.origin);
  if (!origin || !allowed(origin)) return Response.json({ success: false }, { status: 403 });

  let target = returnPath(referer) ?? "/contact#inquiry";
  function respond(status: number) {
    const success = status === 200;
    if (headers.get("accept")?.includes("text/html") && !headers.get("accept")?.includes("application/json")) {
      const [path, hash] = target.split("#");
      const location = path + "?inquiry=" + (success ? "sent" : "error") + (hash ? "#" + hash : "");
      return new Response(null, { status: 303, headers: { Location: location, "Cache-Control": "no-store" } });
    }
    return Response.json({ success }, { status });
  }

  const type = headers.get("content-type") ?? "";
  if (!/^(multipart\/form-data|application\/x-www-form-urlencoded)\s*(;|$)/i.test(type)) return respond(415);
  const ip = headers.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  if (limited("global", 120) || (ip && limited("ip:" + ip.slice(0, 64), 15))) return respond(429);

  let form;
  try {
    form = await readForm(request, type);
  } catch {
    return respond(400);
  }
  if (!form) return respond(413);
  target = returnPath(form.get("_next")) ?? target;
  const fields: Record<string, string> = { website_domain: "chinafreeweight.com" };
  for (const [key, value] of form) {
    if (typeof value !== "string") return respond(400);
    if ((key === "_honey" || key === "website") && value) return respond(400);
    const limit = limits.get(key);
    if (!limit) continue;
    if (key.startsWith("utm_") || ["source_page", "landing_page", "referrer"].includes(key)) {
      fields[key] = value.replace(/[\s\p{Cc}\p{Cf}<>]+/gu, " ").trim()
        .slice(0, limit).replace(/[\uD800-\uDBFF]$/, "").trimEnd();
      continue;
    }
    if (key in fields || value.length > limit || value.includes("\0") ||
        (key !== "message" && /[\p{Cc}\p{Zl}\p{Zp}]/u.test(value))) return respond(400);
    fields[key] = value.trim();
  }
  if (!fields.name || !validEmail(fields.email) ||
      (fields.phone && (!/^[\p{Nd}\p{L}\p{Zs}\p{Pd}+()./#:]+$/u.test(fields.phone) || !/\p{Nd}/u.test(fields.phone)))) {
    return respond(400);
  }
  if (limited("email:" + fields.email.toLowerCase(), 5)) return respond(429);
  try {
    return respond(await deliver(fields) ? 200 : 502);
  } catch {
    // A disconnect or timeout may occur after acceptance. Never retry blindly.
    return respond(502);
  }
}
