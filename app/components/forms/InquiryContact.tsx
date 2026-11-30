import { INQUIRY_CONTACT_EMAIL, INQUIRY_WHATSAPP_URL } from "../../../lib/forms/inquiry-endpoint";
import { localizedWhatsAppMessages } from "../../../lib/whatsapp";
import { inquiryCopy, type InquiryLocale } from "./inquiry-copy";

export function InquiryContactLinks({ locale, prominent = false }: { locale: InquiryLocale; prominent?: boolean }) {
  const text = inquiryCopy[locale];
  const message = localizedWhatsAppMessages[locale] ?? "Hello, I’d like product information and a B2B quote from PowerBaseFit.";
  return (
    <span className="inquiry-contact-links">
      <a className={prominent ? "inquiry-whatsapp-cta" : undefined} href={`${INQUIRY_WHATSAPP_URL}?text=${encodeURIComponent(message)}`}>
        <bdi>{"whatsapp" in text ? text.whatsapp : "WhatsApp"}</bdi>
      </a>
      {!prominent && <span aria-hidden="true">·</span>}
      <a href={`mailto:${INQUIRY_CONTACT_EMAIL}`}>{prominent ? <bdi>{INQUIRY_CONTACT_EMAIL}</bdi> : text.email}</a>
    </span>
  );
}

export function InquiryDirectContact({ locale = "en" }: { locale?: InquiryLocale }) {
  return (
    <div className="inquiry-direct-contact">
      <strong>{inquiryCopy[locale].direct}</strong>
      <InquiryContactLinks locale={locale} prominent />
    </div>
  );
}

export function InquiryContactLine({ locale }: { locale: InquiryLocale }) {
  return <p className="inquiry-contact-line">{inquiryCopy[locale].direct} <InquiryContactLinks locale={locale} /></p>;
}
