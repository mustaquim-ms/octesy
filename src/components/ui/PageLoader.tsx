import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { OctesyMark } from './OctesyMark';

interface PageLoaderProps {
  onComplete?: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'loading' | 'splitting' | 'done'>('loading');
  const [progress, setProgress] = useState(0);
  const [logoAvailable, setLogoAvailable] = useState(true);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPhase('done');
      onComplete?.();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 1750;
    let rafId = 0;

    const animateProgress = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(animateProgress);
      }
    };
    rafId = requestAnimationFrame(animateProgress);

    const splitTimer = window.setTimeout(() => {
      setPhase('splitting');
    }, 1850);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      document.body.style.overflow = prevOverflow;
      onComplete?.();
    }, 2500);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(splitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setPhase('splitting');
    window.setTimeout(() => {
      setPhase('done');
      if (typeof document !== 'undefined') {
        document.body.style.overflow = '';
      }
      onComplete?.();
    }, 480);
  };

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[2000] pointer-events-auto flex items-center justify-center overflow-hidden"
        role="status"
        aria-label="Loading Octesy"
      >
        {/* Top Mechanical Shutter Panel */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: phase === 'splitting' ? '-100%' : '0%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="absolute top-0 left-0 right-0 h-1/2 bg-[#020202] border-b border-zinc-800/80"
        />

        {/* Bottom Mechanical Shutter Panel */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: phase === 'splitting' ? '100%' : '0%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#020202] border-t border-zinc-800/80"
        />

        {/* Ambient Radial Lime Pulse */}
        <motion.div
          animate={{
            opacity: phase === 'splitting' ? 0 : [0.22, 0.45, 0.25],
            scale: phase === 'splitting' ? 1.2 : [0.95, 1.08, 0.98],
          }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute w-[460px] h-[460px] rounded-full bg-[#8CC63F]/20 blur-[120px]"
        />

        {/* Horizontal Anamorphic Laser Ignition Line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{
            scaleX: phase === 'splitting' ? 1.5 : 1,
            opacity: phase === 'splitting' ? 0 : [0, 1, 0.35],
          }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-0 right-0 h-[1px] bg-[#8CC63F] shadow-[0_0_28px_#8CC63F]"
        />

        {/* Central Logo + OCTESY Animated Typography */}
        <motion.div
          animate={{
            opacity: phase === 'splitting' ? 0 : 1,
            scale: phase === 'splitting' ? 0.92 : 1,
          }}
          transition={{ duration: 0.35 }}
          className="relative z-10 flex flex-col items-center gap-6 px-6"
        >
          {/* Orbiting Ring + Logo Frame (/logo.png with seamless fallback) */}
          <div className="relative w-28 h-28 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-dashed border-[#8CC63F]/50"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-2 rounded-full border border-zinc-700/80"
            />

            <motion.div
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-16 h-16 flex items-center justify-center overflow-hidden rounded-2xl"
            >
              {logoAvailable ? (
                <img
                  src="/logo.png"
                  alt="Octesy Logo"
                  onError={() => setLogoAvailable(false)}
                  className="w-14 h-14 object-contain"
                />
              ) : (
                <OctesyMark className="w-14 h-14 text-white" accentColor="#8CC63F" />
              )}

              {/* Vertical High-Frequency Laser Sweep */}
              <motion.div
                initial={{ top: '0%' }}
                animate={{ top: ['0%', '96%', '0%'] }}
                transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-0 right-0 h-[2px] bg-[#8CC63F] shadow-[0_0_12px_#8CC63F]"
              />
            </motion.div>
          </div>

          {/* OCTESY Animated Letter-Spacing Collapse */}
          <motion.div
            initial={{ letterSpacing: '1.15em', opacity: 0, y: 8 }}
            animate={{ letterSpacing: '0.38em', opacity: 1, y: 0 }}
            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-[0.38em] pl-[0.38em]"
          >
            <span className="text-white">OCTE</span>
            <span className="text-[#8CC63F]">SY</span>
          </motion.div>

          {/* Calibrated Progress Rail */}
          <div className="w-48 flex flex-col items-center gap-2">
            <div className="w-full h-[2px] bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#8CC63F] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="w-full flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span>OCTESY</span>
              <span>{progress}%</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-600 transition-colors"
          >
            Enter Experience
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
