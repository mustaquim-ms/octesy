"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Cpu, Database, Globe, Layers, Shield, Zap } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const TECH_ICONS = [
  { Icon: Code2, color: "#61DAFB", angle: 0 },
  { Icon: Database, color: "#3ECF8E", angle: 51 },
  { Icon: Globe, color: "#0070F3", angle: 102 },
  { Icon: Cpu, color: "#FBB03B", angle: 153 },
  { Icon: Shield, color: "#8CC63F", angle: 204 },
  { Icon: Zap, color: "#F59E0B", angle: 255 },
  { Icon: Layers, color: "#A855F7", angle: 306 },
];

export default function PageLoader() {
  const [stage, setStage] = useState("quantum");

  useEffect(() => {
    // Mesmerizing sequence timing
    const t1 = setTimeout(() => setStage("igniting"), 1800);
    const t2 = setTimeout(() => setStage("branding"), 2800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 5.5 }}
      onAnimationComplete={() => (document.body.style.overflow = "unset")}
      className="fixed inset-0 bg-[#020202] z-[99999] pointer-events-none flex flex-col items-center justify-center overflow-hidden"
    >
      {/* 1. SPATIAL DEPTH & SCANLINES */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[radial-gradient(#8CC63F_1px,transparent_1px)] bg-[size:30px_30px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-900/20 to-transparent pointer-events-none" />

      {/* SCANNING BAR */}
      <motion.div
        animate={{ top: ["-10%", "110%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute left-0 w-full h-[100px] bg-gradient-to-b from-transparent via-[#8CC63F]/5 to-transparent z-10"
      />

      {/* 2. ATMOSPHERIC ENGINE */}
      <motion.div
        animate={{
          scale: stage === "branding" ? [1, 1.8, 1.5] : 1,
          opacity: stage === "branding" ? 0.2 : 0.05,
        }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute w-[600px] h-[600px] md:w-[1200px] md:h-[1200px] bg-[#8CC63F] rounded-full blur-[160px]"
      />

      <div className="relative flex flex-col items-center justify-center w-full h-full">
        {/* 3. QUANTUM PARTICLES (ORBIT) */}
        <AnimatePresence>
          {stage !== "branding" && (
            <div className="absolute inset-0 flex items-center justify-center">
              {TECH_ICONS.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={
                    stage === "quantum"
                      ? {
                          opacity: 0.8,
                          scale: 1,
                          x: Math.cos((item.angle * Math.PI) / 180) * 220,
                          y: Math.sin((item.angle * Math.PI) / 180) * 220,
                          rotate: 360,
                        }
                      : {
                          x: 0,
                          y: 0,
                          opacity: 0,
                          scale: 0,
                        }
                  }
                  transition={{
                    duration: stage === "quantum" ? 1.5 : 0.8,
                    ease: [0.16, 1, 0.3, 1],
                    rotate: { duration: 15, repeat: Infinity, ease: "linear" },
                  }}
                  className="absolute"
                >
                  <item.Icon
                    size={24}
                    style={{ color: item.color }}
                    className="drop-shadow-[0_0_15px_currentColor] opacity-40"
                  />
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* 4. THE CORE IGNITION */}
        <div className="relative w-72 h-72 md:w-[600px] md:h-[600px] flex items-center justify-center">
          {/* FRAGMENTED RINGS */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ rotate: 0, scale: 0.8, opacity: 0 }}
              animate={{
                rotate: i % 2 === 0 ? 360 : -360,
                scale: stage === "branding" ? 1.2 : 1,
                opacity: stage === "igniting" || stage === "branding" ? 0.3 : 0,
              }}
              transition={{
                rotate: {
                  duration: 10 + i * 5,
                  repeat: Infinity,
                  ease: "linear",
                },
                opacity: { duration: 1 },
              }}
              className="absolute inset-0 border-[1px] border-dashed border-[#8CC63F] rounded-full"
              style={{ margin: i * 40 + "px" }}
            />
          ))}

          {/* MAIN LOGO REVEAL */}
          <motion.div
            initial={{ scale: 0, opacity: 0, filter: "blur(20px)" }}
            animate={
              stage === "branding"
                ? {
                    scale: 1,
                    opacity: 1,
                    filter: "blur(0px)",
                  }
                : { scale: 0, opacity: 0 }
            }
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 15,
              delay: 0.2,
            }}
            className="relative w-48 h-48 md:w-96 md:h-96"
          >
            <Image
              src="/footer.webp"
              alt="Octesy Logo"
              fill
              className="object-contain drop-shadow-[0_0_60px_rgba(140,198,63,0.6)]"
              priority
            />
          </motion.div>
        </div>

        {/* 5. TYPOGRAPHIC ANNOUNCEMENT */}
        <div className="mt-16 text-center z-20">
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "110%" }}
              animate={stage === "branding" ? { y: 0 } : { y: "110%" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-7xl md:text-9xl font-black tracking-[0.2em] uppercase leading-none"
            >
              <span className="text-white">OCTE</span>
              <span className="text-[#8CC63F]">SY</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={
              stage === "branding"
                ? { opacity: 1, letterSpacing: "0.6em" }
                : { opacity: 0 }
            }
            transition={{ delay: 0.8, duration: 1 }}
            className="flex items-center justify-center gap-4 mt-10"
          >
            <p className="text-[#8CC63F] font-mono text-[11px] uppercase font-black italic">
              ENGINEERING_THE_OCTESY
            </p>
          </motion.div>
        </div>
      </div>

      {/* 6. SYSTEM OVERLAYS */}
      <div className="absolute bottom-12 inset-x-12 flex justify-between items-end font-mono text-[10px] text-zinc-500 tracking-[0.3em]">
        <div className="space-y-2">
          <div className="flex gap-3 items-center">
            <motion.div
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="w-2 h-2 bg-[#8CC63F] rounded-full"
            />
            <span className="text-zinc-300">CORE_SYNC_ACTIVE</span>
          </div>
          <p className="opacity-50 text-[8px]">STATION: GLOBAL_NODE_DHAKA</p>
        </div>

        <div className="text-right space-y-1">
          <p className="text-zinc-400">ENCRYPTION: QUANTUM_ENABLED</p>
          <p className="opacity-40">© 2024 Octesy OPERATIONS</p>
        </div>
      </div>

      {/* FLASH EFFECT ON BRANDING STAGE */}
      <AnimatePresence>
        {stage === "branding" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 bg-white z-50 pointer-events-none"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
