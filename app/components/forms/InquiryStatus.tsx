"use client";

import { useEffect, useRef } from "react";
import { InquiryContactLinks } from "./InquiryContact";
import { inquiryCopy, type InquiryLocale } from "./inquiry-copy";

export function revealInquiryStatus(
  element: Pick<HTMLElement, "focus" | "scrollIntoView">,
  reduceMotion: boolean
) {
  element.scrollIntoView({ block: "center", behavior: reduceMotion ? "instant" : "smooth" });
  element.focus({ preventScroll: true });
}

const emptyRegionStyle = { position: "absolute" } as const;

export default function InquiryStatus({
  locale = "en", status, success, className, activationReason
}: {
  locale?: InquiryLocale;
  status: "idle" | "submitting" | "success" | "error";
  success?: string;
  className: string;
  activationReason?: string;
}) {
  const messageRef = useRef<HTMLDivElement>(null);
  const succeeded = status === "success";
  const failed = status === "error";

  useEffect(() => {
    if (messageRef.current) {
      revealInquiryStatus(messageRef.current, window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  }, [status]);

  return (
    <>
      <div
        role="status"
        aria-live="polite"
        ref={succeeded ? messageRef : null}
        tabIndex={succeeded ? -1 : undefined}
        className={succeeded ? className : undefined}
        style={succeeded ? undefined : emptyRegionStyle}
      >
        {succeeded && (success ?? inquiryCopy[locale].success)}
      </div>
      <div
        role="alert"
        aria-live="assertive"
        ref={failed ? messageRef : null}
        tabIndex={failed ? -1 : undefined}
        className={failed ? className : undefined}
        style={failed ? undefined : emptyRegionStyle}
      >
        {failed && (
          <span>
            {activationReason ? <bdi>{activationReason}</bdi> : inquiryCopy[locale].failure}{" "}
            <InquiryContactLinks locale={locale} />
          </span>
        )}
      </div>
    </>
  );
}
