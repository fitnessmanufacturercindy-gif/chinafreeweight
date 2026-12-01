"use client";

import React, { useEffect, useRef, useState } from "react";
import { countUpValue, shouldAnimate } from "./countUpLogic";

const durationMs = 1500;

export default function CountUp({ target }: { target: number }) {
  const element = useRef<HTMLElement>(null);
  const [display, setDisplay] = useState<string | null>(null);
  const finalText = `${target}+`;

  useEffect(() => {
    const node = element.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!node || !shouldAnimate(motion.matches, typeof window.IntersectionObserver === "function")) return;

    let frame = 0;
    let start: number | undefined;

    function tick(timestamp: number) {
      start ??= timestamp;
      const progress = (timestamp - start) / durationMs;
      if (progress >= 1) {
        setDisplay(null);
        return;
      }
      setDisplay(String(countUpValue(progress, target)));
      frame = window.requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      if (motion.matches) return;
      frame = window.requestAnimationFrame(tick);
    });

    function stopForReducedMotion() {
      if (!motion.matches) return;
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      setDisplay(null);
    }

    observer.observe(node);
    motion.addEventListener("change", stopForReducedMotion);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      motion.removeEventListener("change", stopForReducedMotion);
    };
  }, [target]);

  return (
    <bdi className="trust-strip-count" dir="ltr" ref={element}>
      <span className={display === null ? undefined : "trust-strip-count-final"}>{finalText}</span>
      {display !== null && <span className="trust-strip-count-frame" aria-hidden="true">{display}</span>}
    </bdi>
  );
}
