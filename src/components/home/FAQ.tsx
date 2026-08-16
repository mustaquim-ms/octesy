"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const FAQS = [
  {
    q: "What is the Engineering Lab philosophy?",
    a: "We treat every project as a scientific experiment in performance and security. Our architecture is designed to survive the global edge.",
  },
  {
    q: "How does the multi-tenant architecture work?",
    a: "We use PostgreSQL Row-Level Security (RLS) and custom JWT middleware to ensure that even on a shared database, data isolation is 100% air-tight.",
  },
  {
    q: "Do you offer white-labeling?",
    a: "Yes. Our systems include a dynamic CSS variable engine that allows for instant theme switching for any tenant.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-32 bg-[#FAFAFB] px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-6xl font-heading font-black mb-16 uppercase tracking-tighter">
          F.A.Q.
        </h2>
        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl border border-zinc-100 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-8 text-left flex justify-between items-center group"
              >
                <span className="text-xl font-bold uppercase tracking-tight group-hover:text-[#8CC63F] transition-colors">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`transition-transform duration-500 ${openIndex === i ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-8 pt-0 text-zinc-500 leading-relaxed border-t border-zinc-50">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
