"use client";
import { motion } from "framer-motion";

const WORDS = [
  "CLINICAL ERP",
  "NEURAL LOGIC",
  "MOBILE APPS",
  "SAAS PLATFORMS",
  "CORPORATE HUBS",
  "WEB ECOSYSTEMS",
  "ENTERPRISE APPS",
  "RLS SECURITY",
  "DATA PRIVACY",
  "OCTESY",
];

export default function BrandedMarquee() {
  return (
    <div className="py-12 bg-black overflow-hidden flex whitespace-nowrap border-y border-zinc-800">
      <motion.div
        animate={{ x: [0, -1800] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="flex gap-20 items-center"
      >
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex gap-20 items-center">
            {WORDS.map((word) => (
              <span
                key={word}
                className="text-7xl md:text-9xl font-heading font-bold text-white/5 hover:text-[#8CC63F] transition-all duration-500 cursor-default px-4"
              >
                {word}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
