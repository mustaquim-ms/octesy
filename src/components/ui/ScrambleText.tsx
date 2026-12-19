import React, { useState, useEffect, useCallback, useRef } from "react";

const GLYPHS =
  "OCTESYMUSTAQUIMBD2027!@#$201503MSM^%*&*&*()_+{}[]|;:,.<>?/~`-=\\";

interface ScrambleTextProps {
  text: string;
  className?: string;
  triggerOnMount?: boolean;
}

export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  className = "",
  triggerOnMount = true,
}) => {
  const [display, setDisplay] = useState(text);
  const intervalRef = useRef<number | null>(null);
  const runningRef = useRef(false);

  const runScramble = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplay(text);
      return;
    }

    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    runningRef.current = true;
    let iteration = 0;
    const step = Math.max(0.45, text.length / 28);

    intervalRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, index) => {
            if (/[\s.,?!&—·-]/.test(char)) return char;
            if (index < iteration) return text[index];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );

      iteration += step;
      if (iteration >= text.length) {
        if (intervalRef.current) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        runningRef.current = false;
        setDisplay(text);
      }
    }, 28);
  }, [text]);

  useEffect(() => {
    setDisplay(text);
  }, [text]);

  useEffect(() => {
    if (triggerOnMount) {
      const timer = window.setTimeout(runScramble, 420);
      return () => {
        window.clearTimeout(timer);
        if (intervalRef.current) window.clearInterval(intervalRef.current);
      };
    }
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [triggerOnMount, runScramble]);

  return (
    <span
      onMouseEnter={runScramble}
      onFocus={runScramble}
      className={`cursor-default ${className}`}
    >
      {display}
    </span>
  );
};
