"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useState } from "react";

const FAQS = [
  {
    q: "What is the Engineering Lab philosophy?",
    a: "We treat every project as a scientific experiment in performance and security. Our architecture is designed to survive the global edge through rigorous stress-testing.",
  },
  {
    q: "How does the multi-tenant architecture work?",
    a: "We implement PostgreSQL Row-Level Security (RLS) coupled with custom JWT middleware. This ensures data isolation is mathematically enforced at the database level.",
  },
  {
    q: "Do you offer white-labeling?",
    a: "Yes. Our systems are built with a dynamic CSS-in-JS variable engine, allowing for instant, zero-redeploy theme switching and brand injection for any tenant.",
  },
  {
    q: "What is the typical project timeline?",
    a: "Most engineering cycles span 3-6 months. We provide a real-time roadmap via our project portal, updated daily with deployment logs and sprint progress.",
  },
  {
    q: "How do you handle data privacy and security?",
    a: "Security is non-negotiable. We employ AES-256 encryption at rest, TLS 1.3 in transit, and conduct bi-weekly automated penetration testing on all core protocols.",
  },
  {
    q: "What support options do you offer?",
    a: "We provide 24/7 technical monitoring. Every enterprise partner is assigned a dedicated System Architect who handles everything from maintenance to rapid scaling.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-40 bg-black text-white overflow-hidden relative"
    >
      {/* 1. BACKGROUND DECORATIVE TEXT (Matches "Octesy Collective" Vibe) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none">
        <h2 className="text-[30vw] font-black tracking-tighter uppercase">
          OCTESY
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          {/* 2. VERTICAL SIDEBAR HEADER */}
          <div className="md:col-span-3 flex flex-col items-start md:items-end">
            <div className="sticky top-40">
              <div className="flex items-center gap-3 text-[#8CC63F] font-bold text-[10px] uppercase tracking-[0.4em] mb-4">
                <HelpCircle size={14} /> Knowledge Base
              </div>

              {/* Vertical Text Trick */}
              <div className="relative">
                <h2 className="text-8xl md:text-9xl font-black uppercase tracking-tighter leading-none md:[writing-mode:vertical-rl] md:rotate-180">
                  F.A.Q.
                </h2>
              </div>

              <div className="mt-8 h-20 w-[2px] bg-gradient-to-b from-[#8CC63F] to-transparent hidden md:block" />
            </div>
          </div>

          {/* 3. ACCORDION LIST */}
          <div className="md:col-span-9 space-y-6">
            {FAQS.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`group rounded-[32px] border transition-all duration-500 overflow-hidden ${
                  openIndex === i
                    ? "bg-white/10 border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                    : "bg-white/[0.02] border-white/5 hover:border-white/10"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full p-8 md:p-10 text-left flex justify-between items-center"
                >
                  <span
                    className={`text-xl md:text-2xl font-bold uppercase tracking-tight transition-colors duration-300 ${
                      openIndex === i ? "text-[#8CC63F]" : "text-zinc-200"
                    }`}
                  >
                    {faq.q}
                  </span>

                  <div
                    className={`p-2 rounded-full border transition-all duration-500 ${
                      openIndex === i
                        ? "bg-[#8CC63F] border-[#8CC63F] text-black"
                        : "bg-white/5 border-white/10 text-white"
                    }`}
                  >
                    <ChevronDown
                      className={`transition-transform duration-500 ${openIndex === i ? "rotate-180" : ""}`}
                      size={20}
                    />
                  </div>
                </button>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-10 pt-0 text-zinc-400 text-lg leading-relaxed max-w-3xl">
                        <div className="h-px w-full bg-white/10 mb-8" />
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
