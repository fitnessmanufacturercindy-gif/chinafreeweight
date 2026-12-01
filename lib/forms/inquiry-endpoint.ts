import { company } from "../../app/site";

export const INQUIRY_CONTACT_EMAIL = "kloe@powerbasefit.com";
export const INQUIRY_FORM_ACTION = `https://formsubmit.co/${INQUIRY_CONTACT_EMAIL}`;
export const INQUIRY_FORM_METHOD = "POST";
export const INQUIRY_FORM_TEMPLATE = "table";
export const INQUIRY_FORM_CAPTCHA = "false";
export const INQUIRY_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${INQUIRY_CONTACT_EMAIL}`;
export const INQUIRY_WHATSAPP_URL = `https://wa.me/${company.whatsapp.replace(/\D/g, "")}`;

export async function submitInquiry(
  form: HTMLFormElement | FormData,
  fetchImpl = fetch
): Promise<{ ok: true } | { ok: false; reason: string; kind: "activation" | "error" }> {
  try {
    const body = form instanceof FormData ? form : new FormData(form);
    if (body.get("_honey")) return { ok: true };

    body.delete("_next");
    if (typeof window !== "undefined") body.set("_url", window.location.href);

    const response = await fetchImpl(INQUIRY_AJAX_ENDPOINT, {
      method: INQUIRY_FORM_METHOD,
      headers: { Accept: "application/json" },
      body
    });
    const result = await response.json();
    if (response.ok && (result?.success === true || result?.success === "true")) {
      return { ok: true };
    }
    const reason = typeof result?.message === "string" && result.message
      ? result.message
      : `Inquiry delivery failed (HTTP ${response.status}).`;
    const needsActivation = (result?.success === false || result?.success === "false") && /activat/i.test(reason);
    return { ok: false, reason, kind: needsActivation ? "activation" : "error" };
  } catch (error) {
    return { ok: false, kind: "error", reason: error instanceof Error ? error.message : "Inquiry delivery failed." };
  }
}
