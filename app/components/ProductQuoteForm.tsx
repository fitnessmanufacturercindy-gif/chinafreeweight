"use client";

import React from "react";
import type { InternalLocale } from "../../i18n/locale-registry";
import { localizedInquiryCopy } from "./i18n/LocalizedInquiryForm";
import LeadAttributionFields from "./LeadAttributionFields";
import InquiryStatus from "./forms/InquiryStatus";
import { inquiryCopy } from "./forms/inquiry-copy";
import { useInquirySubmit } from "./forms/useInquirySubmit";
import ProductLeadTime from "./ProductLeadTime";
import { INQUIRY_FORM_ACTION, INQUIRY_FORM_METHOD, INQUIRY_FORM_TEMPLATE, INQUIRY_FORM_CAPTCHA } from "../../lib/forms/inquiry-endpoint";

const englishCopy = {
  name: "Name",
  email: "Business Email",
  company: "Company",
  country: "Country",
  quantity: "Quantity / needs",
  message: "Message",
  phone: "Phone / WhatsApp (optional)",
  submit: "Get a Quote"
};

const quantityRequirements = {
  "pt-BR": "necessidades",
  es: "requisitos",
  de: "Anforderungen",
  fr: "besoins",
  vi: "yêu cầu",
  sv: "behov",
  it: "esigenze",
  nl: "wensen",
  ar: "المتطلبات",
  ko: "요구 사항",
  id: "kebutuhan",
  pl: "wymagania"
};

const successCopy = {
  en: "Inquiry submitted successfully.",
  "pt-BR": "Solicitação enviada com sucesso.",
  es: "Solicitud enviada correctamente.",
  de: "Ihre Anfrage wurde erfolgreich gesendet.",
  fr: "Votre demande a bien été envoyée.",
  vi: "Yêu cầu của quý công ty đã được gửi thành công.",
  sv: "Din förfrågan har skickats.",
  it: "La richiesta è stata inviata correttamente.",
  nl: "Uw aanvraag is verzonden.",
  ar: "تم إرسال طلبك بنجاح.",
  ko: "문의가 정상적으로 접수되었습니다.",
  id: "Permintaan Anda berhasil dikirim.",
  pl: "Zapytanie zostało wysłane."
};

function quoteCopy(locale: InternalLocale) {
  if (locale === "en" || locale === "ja" || locale === "ru") return englishCopy;
  const copy = localizedInquiryCopy[locale];
  return { ...copy, quantity: `${copy.quantity} / ${quantityRequirements[locale]}` };
}

const inquiryId = "product-inquiry";

export function ProductQuoteLink({
  name, locale = "en", className = "primary-button", showLeadTime = false
}: {
  name: string;
  locale?: InternalLocale;
  className?: string;
  showLeadTime?: boolean;
}) {
  const link = <a className={className} href={`#${inquiryId}`} data-product-quote={name}>{quoteCopy(locale).submit}</a>;
  return showLeadTime ? <div className="product-quote-cta">{link}<ProductLeadTime locale={locale} /></div> : link;
}

export default function ProductQuoteForm({
  name, canonical, locale = "en", headingLevel = "h2"
}: {
  name: string;
  canonical: string;
  headingLevel?: "h2" | "h3";
  locale?: InternalLocale;
}) {
  const copy = quoteCopy(locale);
  const Heading = headingLevel;
  const formLocale = locale === "ja" || locale === "ru" ? "en" : locale;
  const { status, activationReason, clearStatus, handleInquirySubmit } = useInquirySubmit();

  return (
    <section className="product-inquiry" id={inquiryId} tabIndex={-1} aria-labelledby="product-inquiry-title">
      <Heading id="product-inquiry-title">{copy.submit}</Heading>
      <InquiryStatus
        locale={formLocale}
        status={status}
        activationReason={activationReason}
        success={successCopy[formLocale]}
        className={status === "success" ? "inquiry-status product-inquiry-success" : "inquiry-status error"}
      />
      <form className="quote-form" id="product-inquiry-form" aria-labelledby="product-inquiry-title" action={INQUIRY_FORM_ACTION} method={INQUIRY_FORM_METHOD} onSubmit={(event) => void handleInquirySubmit(event)} onChange={clearStatus}>
        <input type="hidden" name="_subject" value={`Product inquiry: ${name}`} />
        <input type="hidden" name="_template" value={INQUIRY_FORM_TEMPLATE} />
        <input type="hidden" name="_captcha" value={INQUIRY_FORM_CAPTCHA} />
        <input type="hidden" name="_next" value={`${canonical}?inquiry=sent#${inquiryId}`} />
        <input type="hidden" name="product_name" value={name} />
        <input type="hidden" name="product_url" value={canonical} />
        <input type="hidden" name="source" value="ChinaFreeWeight product page" />
        <LeadAttributionFields language={locale} />
        <input type="text" name="_honey" aria-hidden="true" className="spam-field" tabIndex={-1} autoComplete="off" />
        <label>{copy.name} <span className="required-mark">*</span><input name="name" autoComplete="name" pattern={String.raw`.*\S.*`} required /></label>
        <label>{copy.email} <span className="required-mark">*</span><input name="email" type="email" autoComplete="email" pattern={String.raw`[^\s@]+@[^\s@]+\.[^\s@]+`} required /></label>
        <label>{copy.company}<input name="company" autoComplete="organization" /></label>
        <label>{copy.country}<input name="country" autoComplete="country-name" /></label>
        <label>{copy.quantity}<input name="quantity" /></label>
        <label>{copy.phone}<input name="phone" type="tel" autoComplete="tel" /></label>
        <label className="full">{copy.message}<textarea name="message" /></label>
        <div className="full product-quote-cta">
          <button type="submit" disabled={status === "submitting"}>{status === "submitting" ? inquiryCopy[formLocale].sending : copy.submit}</button>
          <ProductLeadTime locale={locale} />
        </div>
      </form>
    </section>
  );
}
