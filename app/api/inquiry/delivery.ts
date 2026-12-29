import { INQUIRY_CONTACT_EMAIL as recipient } from "../../../lib/forms/inquiry-endpoint";
import { sendSmtp } from "./smtp";

export function validEmail(value: string) {
  if (!value || value.length > 254 || value.includes("..")) return false;
  const [local, domain, ...extra] = value.split("@");
  return !extra.length && local.length <= 64 && /^[a-z0-9_+%'-][a-z0-9._+%'-]*$/i.test(local) &&
    !local.endsWith(".") && !!domain?.includes(".") &&
    domain.split(".").every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
}

const canonical = "https://www.chinafreeweight.com";

export async function deliver(fields: Record<string, string>) {
  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, SMTP_HOST, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
  const subject = fields._subject || "ChinaFreeWeight inquiry";
  const text = Object.entries(fields).map(([key, value]) => key + ": " + value).join("\n");
  const options = { method: "POST", redirect: "error" } as const;
  const fromEmail = CONTACT_FROM_EMAIL?.trim() || "PowerBaseFit Website <inquiry@chinafreeweight.com>";

  if (RESEND_API_KEY) {
    const response = await fetch("https://api.resend.com/emails", {
      ...options, signal: AbortSignal.timeout(7000),
      headers: { Authorization: "Bearer " + RESEND_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ from: fromEmail, to: [recipient], reply_to: fields.email, subject, text })
    });
    if (response.ok) {
      const result = await response.json();
      return typeof result?.id === "string" && !!result.id.trim() && !result.error;
    }
    // Only explicit request rejections are safe to retry on another transport.
    if (![400, 401, 403, 422, 429].includes(response.status)) return false;
  }

  if (SMTP_HOST && SMTP_USER && SMTP_PASS) {
    const from = SMTP_FROM || SMTP_USER;
    if (!validEmail(from)) return false;
    const accepted = await sendSmtp({ host: SMTP_HOST, user: SMTP_USER, password: SMTP_PASS,
      from, recipient, reply: fields.email, subject, text });
    if (accepted) return true;
  }

  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) body.set(key, value);
  body.set("_subject", subject);
  body.set("_captcha", "false");
  body.set("_template", "table");
  body.set("_url", canonical + "/contact");
  const response = await fetch("https://formsubmit.co/ajax/" + recipient, {
    ...options, signal: AbortSignal.timeout(7000), headers: { Accept: "application/json", Origin: canonical, Referer: canonical + "/contact" }, body
  });
  if (!response.ok) return false;
  const result = await response.json();
  return result?.success === true || result?.success === "true";
}
