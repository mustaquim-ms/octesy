import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

type CursorMode = 'idle' | 'action' | 'inspect';

export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('idle');
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 800, damping: 40, mass: 0.2 });
  const springY = useSpring(cursorY, { stiffness: 800, damping: 40, mass: 0.2 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isTouch =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouch || prefersReduced) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('button, a, input, select, textarea, [role="button"]')) {
        setMode('action');
      } else if (target.closest('img, canvas, [data-inspect]')) {
        setMode('inspect');
      } else {
        setMode('idle');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [cursorX, cursorY, visible]);

  if (!enabled || !visible) return null;

  const size = mode === 'inspect' ? 68 : mode === 'action' ? 48 : 30;
  const rotation = mode === 'idle' ? 45 : 0;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[9999] pointer-events-none select-none mix-blend-difference"
      style={{
        x: springX,
        y: springY,
      }}
    >
      <motion.div
        className="relative -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        animate={{
          width: size,
          height: size,
          rotate: rotation,
        }}
        transition={{ type: 'spring', stiffness: 450, damping: 28 }}
      >
        {/* 4 corner viewfinder brackets */}
        <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#8CC63F]" />
        <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#8CC63F]" />
        <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#8CC63F]" />
        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#8CC63F]" />

        {/* Center reticle dot */}
        <span className="w-1.5 h-1.5 rounded-full bg-[#8CC63F]" />
      </motion.div>

      {/* Live coordinate readout when inspecting */}
      {mode === 'inspect' && (
        <div className="absolute left-9 top-6 font-mono text-[10px] tracking-wider text-[#8CC63F] whitespace-nowrap">
          X:{String(coords.x).padStart(4, '0')} Y:{String(coords.y).padStart(4, '0')}
        </div>
      )}
    </motion.div>
  );
};
