"use client";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function PageLoader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 4200); // Sequence duration

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.8, delay: 0.5 },
          }}
          onAnimationStart={() => (document.body.style.overflow = "hidden")}
          onAnimationComplete={() => (document.body.style.overflow = "unset")}
          className="fixed inset-0 bg-[#020202] z-[99999] flex flex-col items-center justify-center overflow-hidden"
        >
          <div className="relative flex flex-col items-center justify-center">
            {/* 1. MINIMAL CIRCULATING RING (Disappears before zoom) */}
            <svg
              className="absolute w-64 h-64 md:w-80 md:h-80"
              viewBox="0 0 100 100"
            >
              <motion.circle
                cx="50"
                cy="50"
                r="45"
                stroke="#8CC63F"
                strokeWidth="0.5"
                fill="none"
                initial={{ pathLength: 0, rotate: -90, opacity: 0 }}
                animate={{
                  pathLength: [0, 1, 1],
                  opacity: [0, 1, 0],
                  rotate: 270,
                }}
                transition={{
                  duration: 3,
                  ease: "easeInOut",
                  times: [0, 0.8, 1],
                }}
              />
            </svg>

            {/* 2. LOGO WITH PORTAL ZOOM EXIT */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0, filter: "blur(10px)" }}
              animate={{
                scale: 1,
                opacity: 1,
                filter: "blur(0px)",
              }}
              exit={{
                scale: 25,
                opacity: 0,
                filter: "blur(20px)",
                transition: { duration: 1, ease: [0.7, 0, 0.3, 1] },
              }}
              transition={{
                duration: 1.5,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.2,
              }}
              className="relative w-32 h-32 md:w-40 md:h-40 mb-12"
            >
              <Image
                src="/footer.webp"
                alt="Octesy Logo"
                fill
                className="object-contain"
                priority
              />

              {/* Subtle Breathing Glow */}
              <motion.div
                animate={{ opacity: [0.2, 0.4, 0.2] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0 bg-[#8CC63F] rounded-full blur-[50px] z-[-1]"
              />
            </motion.div>

            {/* 3. TYPOGRAPHY (Disappears during zoom) */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{
                  opacity: 0,
                  y: 20,
                  transition: { duration: 0.4, ease: "easeIn" },
                }}
                transition={{
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.8,
                }}
                className="text-5xl md:text-7xl font-black tracking-tighter flex items-center"
              >
                <span className="text-white">OCTE</span>
                <span className="text-[#8CC63F]">SY</span>
              </motion.h1>
            </div>

            {/* 5. MINIMAL PROGRESS ACCENT */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 0.3 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 2, ease: "easeInOut", delay: 1.2 }}
              className="h-[1px] w-48 bg-gradient-to-r from-transparent via-[#8CC63F] to-transparent mt-6"
            />
          </div>

          {/* BACKGROUND DEPTH */}
          <div className="absolute inset-0 pointer-events-none z-[-1]">
            <motion.div
              animate={{
                opacity: [0.03, 0.08, 0.03],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,#8CC63F_0%,transparent_70%)]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
