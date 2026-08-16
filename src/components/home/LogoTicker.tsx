"use client";
import { motion } from "framer-motion";

const LOGOS = [
  "GOODNESS DENTAL CARE",
  "TANGAIL CITY CLINIC",
  "DENTAL ARRAY",
  "TANGAIL CITY LAB",
  "ONE HEALTHCARE",
  "OMNI PHARMA",
  "CITY DENTAL",
  "GLOBAL PHARMA",
  "DENTAL ACE",
  "CLINICARE",
  "MEDI TRUST",
  "HEALTH FIRST",
];

export default function LogoTicker() {
  return (
    <div className="py-24 bg-white overflow-hidden border-b border-zinc-50">
      <p className="text-center text-[10px] font-black tracking-[0.4em] text-zinc-400 uppercase mb-12">
        Powering Medical Ecosystems & Global Enterprise
      </p>
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: [0, -1500] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex gap-20 items-center px-10"
        >
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex gap-20 items-center">
              {LOGOS.map((logo) => (
                <span
                  key={logo}
                  className="text-4xl md:text-5xl font-heading font-black text-zinc-200 hover:text-[#8CC63F] transition-colors cursor-default"
                >
                  {logo}
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
