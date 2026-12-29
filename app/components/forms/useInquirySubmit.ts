"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { submitInquiry } from "../../../lib/forms/inquiry-endpoint";

export function trackInquiryDelivery(form: HTMLFormElement, status: "success" | "failed") {
  const isProductInquiry = form.id === "product-inquiry-form";
  const productName = isProductInquiry
    ? (form.elements.namedItem("product_name") as HTMLInputElement | null)?.value
    : document.querySelector("[data-whatsapp-catalog]")?.getAttribute("data-product-name");
  const parameters = {
    event_category: "lead",
    event_label: form.getAttribute("aria-label") || form.id || "Contact Form",
    transport_type: "beacon",
    page_path: window.location.pathname,
    page_language: document.documentElement.lang || "en",
    ...(form.id ? { form_id: form.id } : {}),
    ...(productName ? { product_name: productName } : {}),
    ...(isProductInquiry ? { product_path: window.location.pathname } : {})
  };

  if (status === "success") {
    window.gtag?.("event", "generate_lead", parameters);
    window.gtag?.("event", "contact_form_submit", parameters);
    if (isProductInquiry) window.gtag?.("event", "product_inquiry", parameters);
    if (form.id === "oem-rfq-form") {
      window.gtag?.("event", "oem_rfq_submit", { ...parameters, source_section: "oem-rfq" });
    }
  }
  window.gtag?.("event", "inquiry_delivery", { ...parameters, status });
}

export function useInquirySubmit() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [activationReason, setActivationReason] = useState<string>();
  const pending = useRef(false);

  useEffect(() => {
    const result = new URLSearchParams(window.location.search).get("inquiry");
    if (result === "sent") setStatus("success");
    if (result === "error") setStatus("error");
  }, []);

  function clearStatus() {
    if (!pending.current) setStatus("idle");
  }

  async function handleInquirySubmit(event: FormEvent<HTMLFormElement>, onSuccess?: () => void) {
    event.preventDefault();
    if (pending.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey") || data.get("website")) return;

    pending.current = true;
    setStatus("submitting");
    try {
      const result = await submitInquiry(data);
      if (result.ok) {
        form.reset();
        onSuccess?.();
        setStatus("success");
      } else {
        setActivationReason(result.kind === "activation" ? result.reason : undefined);
        setStatus("error");
      }
      trackInquiryDelivery(form, result.ok ? "success" : "failed");
    } finally {
      pending.current = false;
    }
  }

  return { status, activationReason, clearStatus, handleInquirySubmit };
}
