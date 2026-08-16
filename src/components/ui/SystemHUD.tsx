"use client";
import { motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";

export default function SystemHUD() {
  const { scrollYProgress } = useScroll();
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    return scrollYProgress.onChange((v) => setPercent(Math.round(v * 100)));
  }, [scrollYProgress]);

  return (
    <div className="fixed right-8 bottom-32 z-[100] hidden lg:flex flex-col items-center gap-12">
      {/* Scroll Metric */}
      <div className="flex flex-col items-center gap-4">
        <span className="font-mono text-[9px] text-zinc-400 [writing-mode:vertical-rl] rotate-180 tracking-[0.3em] uppercase">
          System_Load
        </span>
        <div className="h-40 w-[1px] bg-zinc-200 relative overflow-hidden">
          <motion.div
            style={{ height: `${percent}%` }}
            className="absolute top-0 left-0 w-full bg-[#8CC63F]"
          />
        </div>
        <span className="font-mono text-[12px] font-black text-black">
          {percent}%
        </span>
      </div>

      {/* Lab Coordinates */}
      <div className="flex flex-col items-center gap-4">
        <div className="w-1 h-1 rounded-full bg-[#8CC63F] animate-ping" />
        <span className="font-mono text-[8px] text-zinc-500 [writing-mode:vertical-rl] rotate-180 uppercase tracking-widest font-black">
          NODE_DHAKA_23.8N
        </span>
      </div>
    </div>
  );
}
