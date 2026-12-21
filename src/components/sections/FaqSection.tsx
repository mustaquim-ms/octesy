import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { ENGINEERING_FAQ } from "../../data/octesyData";
import { Reveal } from "../ui/Reveal";
import { soundscape } from "../../lib/soundscape";

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>(ENGINEERING_FAQ[0].id);

  return (
    <section
      id="faq"
      className="bg-[#0B0B0E] text-[#FAF9F6] py-24 sm:py-28 border-t border-[#F5F4F0]/12"
    >
      <div className="mx-auto max-w-330 px-4 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80]">
                Common Questions
              </p>
              <h2
                className="font-garet font-bold tracking-tight text-[#FAF9F6] leading-[1.08] text-balance"
                style={{ fontSize: "clamp(1.85rem, 3vw, 2.75rem)" }}
              >
                Before We Start Your Build
              </h2>
              <p className="text-sm text-[#8E8A80] leading-relaxed">
                Straightforward answers on code ownership, security reviews,
                timezone overlap, and post-launch support.
              </p>
            </div>

            <div className="lg:col-span-8 border-t border-[#F5F4F0]/14">
              {ENGINEERING_FAQ.map((item, idx) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="border-b border-[#F5F4F0]/14">
                    <button
                      type="button"
                      onClick={() => {
                        soundscape.playClick();
                        setOpenId(isOpen ? "" : item.id);
                      }}
                      aria-expanded={isOpen}
                      className="w-full py-6 flex items-start justify-between gap-6 text-left cursor-pointer group"
                    >
                      <div className="space-y-1.5">
                        <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#8E8A80]">
                          {String(idx + 1).padStart(2, "0")} · {item.topic}
                        </div>
                        <h3 className="font-garet text-base sm:text-lg font-bold text-[#FAF9F6] group-hover:text-[#E8E3D5] transition-colors">
                          {item.question}
                        </h3>
                      </div>

                      <span className="mt-1 flex items-center justify-center w-8 h-8 rounded-lg border border-[#F5F4F0]/14 text-[#E8E3D5] shrink-0 group-hover:border-[#FAF9F6] transition-colors">
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: 0.24,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-10 text-sm sm:text-[15px] text-[#C9C4B8] leading-relaxed max-w-2xl">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
