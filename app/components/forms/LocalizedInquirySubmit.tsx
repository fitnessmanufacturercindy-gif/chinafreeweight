"use client";

import type { ReactNode } from "react";
import { InquiryContactLine } from "./InquiryContact";
import { inquiryCopy, type InquiryLocale } from "./inquiry-copy";
import InquiryStatus from "./InquiryStatus";
import { useInquirySubmit } from "./useInquirySubmit";

export default function LocalizedInquirySubmit({
  action, method, locale, submitLabel, directContact, children
}: {
  action: string;
  method: string;
  locale: InquiryLocale;
  submitLabel: string;
  directContact: boolean;
  children: ReactNode;
}) {
  const { status, activationReason, handleInquirySubmit } = useInquirySubmit();
  return (
    <form className="quote-form" data-localized-inquiry="" action={action} method={method} onSubmit={(event) => void handleInquirySubmit(event)}>
      {children}
      <button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? inquiryCopy[locale].sending : submitLabel}
      </button>
      {directContact && <InquiryContactLine locale={locale} />}
      <InquiryStatus locale={locale} status={status} activationReason={activationReason} className={`inquiry-status ${status}`} />
    </form>
  );
}
