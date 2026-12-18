import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { OctesyMark } from "./OctesyMark";

interface PageLoaderProps {
  onComplete?: () => void;
}

function getBootStage(progress: number): string {
  if (progress < 35) return "INITIALIZING ZERO-TRUST KERNEL";
  if (progress < 70) return "MOUNTING 3D SPATIAL ENGINE";
  if (progress < 99) return "SYNCING GLOBAL EDGE NODES";
  return "SYSTEM ONLINE";
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");
  const [progress, setProgress] = useState(0);
  const [footerLogoAvailable, setFooterLogoAvailable] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      setPhase("done");
      onComplete?.();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const start = performance.now();
    const duration = 1900;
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

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, 2000);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = prevOverflow;
      onComplete?.();
    }, 2650);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  // Animated Software / Network Constellation & Signal Wave Canvas (Zero Boxes)
  useEffect(() => {
    if (phase === "done") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    let animId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    interface NetNode {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      color: string;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let nodes: NetNode[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(
        48,
        Math.max(24, Math.floor((width * height) / 28000)),
      );
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        r: Math.random() * 1.6 + 1.1,
        color: i % 3 === 0 ? "#FFCA28" : i % 5 === 0 ? "#00D1FF" : "#84DE38",
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    let tick = 0;
    const render = () => {
      tick += 0.018;
      ctx.clearRect(0, 0, width, height);

      // Subtle Flowing Sine Data Waves (IT telemetry oscillation)
      for (let w = 0; w < 3; w++) {
        ctx.beginPath();
        const waveY = height * (0.28 + w * 0.22);
        const amp = 18 + w * 8;
        ctx.strokeStyle =
          w === 1 ? "rgba(255, 202, 40, 0.08)" : "rgba(132, 222, 56, 0.08)";
        ctx.lineWidth = 1.2;
        for (let x = 0; x <= width; x += 18) {
          const y =
            waveY + Math.sin(x * 0.005 + tick * (1.2 + w * 0.35) + w * 2) * amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Update & Connect Distributed Nodes
      const maxDist = Math.min(185, Math.max(120, width * 0.14));
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.26;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              (i + j) % 2 === 0
                ? `rgba(132, 222, 56, ${alpha})`
                : `rgba(255, 202, 40, ${alpha * 0.85})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Draw Node Dot
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = a.color;
        ctx.globalAlpha = 0.72;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [phase]);

  const handleSkip = () => {
    setProgress(100);
    setPhase("exiting");
    window.setTimeout(() => {
      setPhase("done");
      if (typeof document !== "undefined") {
        document.body.style.overflow = "";
      }
      onComplete?.();
    }, 450);
  };

  if (phase === "done") return null;

  const isExiting = phase === "exiting";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{
          opacity: isExiting ? 0 : 1,
          scale: isExiting ? 1.05 : 1,
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-2000 pointer-events-auto flex items-center justify-center overflow-hidden bg-[#020306]"
        role="status"
        aria-label="Loading Octesy"
      >
        {/* Soft Organic Dual-Color Nebula Glows (No Boxes) */}
        <motion.div
          animate={{
            scale: [0.92, 1.15, 0.92],
            opacity: [0.22, 0.42, 0.22],
          }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-32 left-1/4 w-130 h-130 rounded-full bg-[#84DE38]/16 blur-[150px]"
        />
        <motion.div
          animate={{
            scale: [1.1, 0.88, 1.1],
            opacity: [0.18, 0.36, 0.18],
          }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -bottom-32 right-1/4 w-130 h-130 rounded-full bg-[#FFCA28]/14 blur-[150px]"
        />

        {/* Real-Time Software Mesh & Signal Wave Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        />

        {/* Expanding Concentric Software Radar Pulses Behind Emblem */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {[0, 1, 2].map((ring) => (
            <motion.span
              key={ring}
              initial={{ scale: 0.45, opacity: 0.55 }}
              animate={{ scale: [0.45, 1.9], opacity: [0.45, 0] }}
              transition={{
                duration: 2.8,
                delay: ring * 0.9,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="absolute w-64 h-64 rounded-full border border-[#84DE38]/30"
            />
          ))}
        </div>

        {/* Centerpiece Stage: Enlarged Animated footer.webp + OCTESY Typography */}
        <div className="relative z-10 flex flex-col items-center gap-7 px-6 text-center">
          {/* Open Borderless Orbital Stage (No Boxes) */}
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 flex items-center justify-center">
            {/* Subtle Outer Arcs */}
            <motion.svg
              viewBox="0 0 240 240"
              animate={{ rotate: -360 }}
              transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute inset-0 w-full h-full opacity-65"
            >
              <circle
                cx="120"
                cy="120"
                r="114"
                fill="none"
                stroke="#84DE38"
                strokeWidth="1.25"
                strokeDasharray="36 28 8 28"
                strokeLinecap="round"
                strokeOpacity="0.5"
              />
              <circle
                cx="120"
                cy="120"
                r="102"
                fill="none"
                stroke="#FFCA28"
                strokeWidth="1"
                strokeDasharray="16 42"
                strokeLinecap="round"
                strokeOpacity="0.45"
              />
            </motion.svg>

            {/* Radial Glow Directly Under Logo */}
            <motion.div
              animate={{
                scale: [0.92, 1.1, 0.92],
                opacity: [0.35, 0.68, 0.35],
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute inset-8 rounded-full bg-linear-to-tr from-[#84DE38]/25 via-[#FFCA28]/20 to-transparent blur-2xl"
            />

            {/* Large Continuously Rotating footer.webp Logo */}
            <motion.div
              initial={{ scale: 0.55, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex items-center justify-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 7.5, repeat: Infinity, ease: "linear" }}
                className="flex items-center justify-center"
              >
                {footerLogoAvailable ? (
                  <img
                    src="/footer.webp"
                    alt="Octesy Emblem"
                    onError={() => setFooterLogoAvailable(false)}
                    className="w-36 h-36 sm:w-44 sm:h-44 object-contain drop-shadow-[0_0_32px_rgba(132,222,56,0.35)]"
                  />
                ) : (
                  <OctesyMark
                    className="w-32 h-32 sm:w-40 sm:h-40 text-white"
                    accentColor="#84DE38"
                  />
                )}
              </motion.div>
            </motion.div>
          </div>

          {/* OCTE (Logo Lime Green) + SY (Golden Yellow) Typography */}
          <motion.div
            initial={{ letterSpacing: "0.9em", opacity: 0, y: 12 }}
            animate={{ letterSpacing: "0.26em", opacity: 1, y: 0 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-[0.26em] pl-[0.26em] select-none"
          >
            <span
              className="bg-linear-to-b from-[#9BE842] via-[#84DE38] to-[#6BB828] bg-clip-text text-transparent"
              style={{
                filter: "drop-shadow(0 0 22px rgba(132, 222, 56, 0.45))",
              }}
            >
              OCTE
            </span>
            <span
              className="bg-linear-to-b from-[#FFCA28] via-[#FDBA21] to-[#F5930B] bg-clip-text text-transparent"
              style={{
                filter: "drop-shadow(0 0 22px rgba(255, 202, 40, 0.45))",
              }}
            >
              SY
            </span>
          </motion.div>

          {/* Clean Borderless Fiber-Optic Telemetry Stream */}
          <div className="w-64 sm:w-72 flex flex-col items-center gap-2.5">
            <div className="w-full h-0.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-[#84DE38] via-[#A4F042] to-[#FFCA28] transition-all duration-75 shadow-[0_0_14px_rgba(132,222,56,0.85)]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="w-full flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span className="tracking-wider">{getBootStage(progress)}</span>
              <span className="text-[#FFCA28] font-semibold">{progress}%</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="mt-1 text-xs font-mono tracking-widest uppercase text-zinc-500 hover:text-[#84DE38] transition-colors"
          >
            Enter Site →
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
