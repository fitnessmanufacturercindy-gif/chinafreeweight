import { InquiryContactLinks } from "./InquiryContact";
import { inquiryCopy, type InquiryLocale } from "./inquiry-copy";

export default function InquiryStatus({
  locale = "en", status, success, className
}: {
  locale?: InquiryLocale;
  status: "success" | "error";
  success?: string;
  className: string;
}) {
  return (
    <div className={className} role={status === "error" ? "alert" : "status"}>
      {status === "error" ? (
        <span>{inquiryCopy[locale].failure} <InquiryContactLinks locale={locale} /></span>
      ) : success ?? inquiryCopy[locale].success}
    </div>
  );
}
