import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export const ScrollProgressAndTop: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const [visible, setVisible] = useState(false);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      setVisible(y > 160);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setPercent(Math.min(100, Math.max(0, Math.round((y / docHeight) * 100))));
      }
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const radius = 22;
  const circumference = 2 * Math.PI * radius;

  return (
    <>
      {/* Global Top Viewport Scroll Meter Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[1200] h-[2.5px] bg-transparent pointer-events-none"
      >
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: 'left' }}
          className="h-full w-full bg-gradient-to-r from-[#8CC63F] via-[#FDBA21] to-[#00D1FF]"
        />
      </div>

      {/* Floating Bottom-Right Circular Scroll Meter + Go To Top */}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 16 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="fixed bottom-6 right-6 z-[950]"
          >
            <button
              type="button"
              onClick={scrollToTop}
              aria-label={`Scroll to top (${percent}% scrolled)`}
              className="group relative w-14 h-14 rounded-full bg-[#0c0e12]/95 border border-zinc-800 shadow-[0_12px_36px_rgba(0,0,0,0.45)] flex items-center justify-center text-white hover:border-[#8CC63F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CC63F]"
            >
              {/* SVG Circular Scroll Meter */}
              <svg
                className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                viewBox="0 0 56 56"
                aria-hidden="true"
              >
                <circle
                  cx="28"
                  cy="28"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="2.5"
                />
                <motion.circle
                  cx="28"
                  cy="28"
                  r={radius}
                  fill="none"
                  stroke="#8CC63F"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  style={{
                    pathLength: smoothProgress,
                  }}
                />
              </svg>

              {/* Center Icon swaps smoothly with Scroll Percentage on hover */}
              <span className="flex flex-col items-center justify-center">
                <ArrowUp className="w-4 h-4 text-white group-hover:-translate-y-0.5 group-hover:text-[#8CC63F] transition-all" />
                <span className="font-mono text-[9px] text-zinc-400 leading-none mt-0.5">
                  {percent}%
                </span>
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
