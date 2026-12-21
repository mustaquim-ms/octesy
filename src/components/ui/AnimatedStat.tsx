import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface AnimatedStatProps {
  value: string;
  className?: string;
}

/**
 * Animates leading/embedded numeric segments smoothly when entering viewport
 * while preserving exact prefix/suffix formatting (e.g. "99.99%", "−64%", "18M+", "25+").
 * Falls back immediately for non-numeric or range strings and prefers-reduced-motion.
 */
export const AnimatedStat: React.FC<AnimatedStatProps> = ({
  value,
  className = "",
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(value);
      return;
    }

    // Match single numeric tokens only (skip ranges like "24–48h" or "Est. 2026")
    const rangeOrYear = /[–-]\d|Est\.|APAC/i.test(value);
    const match = !rangeOrYear
      ? value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/)
      : null;
    if (!match) {
      setDisplay(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = Number(numStr);
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
    const duration = 900;
    const started = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(`${prefix}${current.toFixed(decimals)}${suffix}`);
      if (progress < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
};
