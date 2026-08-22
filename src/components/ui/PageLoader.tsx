"use client";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function PageLoader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 4500); // Sequence timing for maximum impact

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          exit={{ opacity: 1 }} // Keeping container for shutter logic
          onAnimationStart={() => (document.body.style.overflow = "hidden")}
          onAnimationComplete={() => (document.body.style.overflow = "unset")}
          className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-transparent"
        >
          {/* 1. MECHANICAL SHUTTER EXIT (The Darkness parting ways) */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 1.2, ease: [0.8, 0, 0.1, 1], delay: 0.2 }}
            className="absolute top-0 left-0 w-full h-1/2 bg-[#020202] z-50 border-b border-white/5"
          />
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 1.2, ease: [0.8, 0, 0.1, 1], delay: 0.2 }}
            className="absolute bottom-0 left-0 w-full h-1/2 bg-[#020202] z-50 border-t border-white/5"
          />

          {/* 2. CORE CONTENT LAYER */}
          <div className="relative z-[60] flex flex-col items-center">
            {/* ANAMORPHIC LENS FLARE (The "Ignition") */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: ["0%", "100%", "0%"], opacity: [0, 1, 0] }}
              transition={{
                duration: 2,
                times: [0, 0.5, 1],
                ease: "easeInOut",
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[1px] bg-[#8CC63F] shadow-[0_0_30px_#8CC63F] blur-[2px]"
            />

            {/* THE ARTIFACT (Logo) */}
            <motion.div
              initial={{
                scale: 0.8,
                opacity: 0,
                filter: "brightness(0) blur(10px)",
              }}
              animate={{
                scale: 1,
                opacity: 1,
                filter: "brightness(1) blur(0px)",
              }}
              exit={{
                scale: 0.9,
                opacity: 0,
                filter: "brightness(2) blur(10px)",
                transition: { duration: 0.4 },
              }}
              transition={{
                duration: 1.5,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.5,
              }}
              className="relative w-32 h-32 md:w-48 md:h-48"
            >
              <Image
                src="/footer.webp"
                alt="Octesy"
                fill
                className="object-contain"
                priority
              />

              {/* High-Frequency Scanning Line */}
              <motion.div
                animate={{ top: ["-10%", "110%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#8CC63F] to-transparent opacity-40 blur-[1px]"
              />
            </motion.div>

            {/* MONUMENTAL TYPOGRAPHY */}
            <div className="mt-12 overflow-hidden px-4">
              <motion.h1
                initial={{ letterSpacing: "1.5em", opacity: 0, y: 20 }}
                animate={{ letterSpacing: "0.4em", opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.1, transition: { duration: 0.3 } }}
                transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 1 }}
                className="text-4xl md:text-6xl font-black text-white uppercase tracking-[0.4em] flex items-center justify-center italic"
              >
                OCTE<span className="text-[#8CC63F]">SY</span>
              </motion.h1>

              {/* Spatial Status Readout */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.5] }}
                transition={{ delay: 2, duration: 1 }}
                className="text-[8px] md:text-[10px] font-mono text-zinc-500 text-center mt-4 tracking-[0.8em] uppercase"
              >
                Initializing Core Protocols
              </motion.p>
            </div>
          </div>

          {/* BACKGROUND SPATIAL DEPTH (Stars/Grains) */}
          <div className="absolute inset-0 pointer-events-none z-40">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.05 }}
              className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-100"
            />

            {/* Radial Pulse */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.05, 0.1, 0.05],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-[radial-gradient(circle_at_center,#8CC63F_0%,transparent_70%)]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
