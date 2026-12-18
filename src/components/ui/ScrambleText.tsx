import React, { useState, useEffect, useCallback, useRef } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

interface ScrambleTextProps {
  text: string;
  className?: string;
  triggerOnMount?: boolean;
}

export const ScrambleText: React.FC<ScrambleTextProps> = ({
  text,
  className = '',
  triggerOnMount = true,
}) => {
  const [display, setDisplay] = useState(text);
  const intervalRef = useRef<number | null>(null);

  const runScramble = useCallback(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      return;
    }

    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
    }

    let iteration = 0;
    intervalRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) return text[index];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );

      iteration += 0.55;
      if (iteration >= text.length) {
        if (intervalRef.current) window.clearInterval(intervalRef.current);
        setDisplay(text);
      }
    }, 24);
  }, [text]);

  useEffect(() => {
    if (triggerOnMount) {
      const timer = window.setTimeout(runScramble, 450);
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
    <span onMouseEnter={runScramble} className={className}>
      {display}
    </span>
  );
};
