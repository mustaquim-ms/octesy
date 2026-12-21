import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { DELIVERY_PROCESS } from "../../data/octesyData";
import { Reveal } from "../ui/Reveal";
import { scrollToContact } from "../../lib/utils";
import { soundscape } from "../../lib/soundscape";

export const ProcessSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = DELIVERY_PROCESS[activeIdx];

  return (
    <section
      id="process"
      className="bg-[#09090B] text-[#FAF9F6] py-24 sm:py-32 border-t border-[#F5F4F0]/12"
    >
      <div className="mx-auto max-w-330 px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#F5F4F0]/18">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-3">
                Delivery Architecture
              </p>
              <h2
                className="font-garet font-bold tracking-tight text-[#FAF9F6] leading-[1.06] text-balance"
                style={{ fontSize: "clamp(2rem, 3.8vw, 3.5rem)" }}
              >
                From Threat Model to Global Edge
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#C9C4B8] max-w-md leading-relaxed">
              A disciplined four-stage engineering cadence designed to eliminate
              scope drift and security surprises.
            </p>
          </div>
        </Reveal>

        {/* Interactive 4-Step Stage Selector */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DELIVERY_PROCESS.map((stage, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => {
                    soundscape.playClick();
                    setActiveIdx(idx);
                  }}
                  className={`text-left p-6 rounded-2xl border transition-all duration-200 flex flex-col justify-between gap-6 cursor-pointer ${
                    isSelected
                      ? "bg-[#FAF9F6] text-[#070709] border-[#FAF9F6]"
                      : "bg-[#111115] text-[#FAF9F6] border-[#F5F4F0]/14 hover:border-[#F5F4F0]/38"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isSelected ? "text-[#5E5B54]" : "text-[#E8E3D5]"
                      }`}
                    >
                      Stage {stage.step}
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? "text-[#5E5B54]" : "text-[#8E8A80]"
                      }`}
                    >
                      {stage.duration}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-garet text-lg font-bold">
                      {stage.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                        isSelected ? "text-[#3F3D38]" : "text-[#C9C4B8]"
                      }`}
                    >
                      {stage.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Deliverable Spotlight */}
          <div className="lg:col-span-5 p-8 rounded-2xl bg-[#111115] text-[#FAF9F6] border border-[#F5F4F0]/18 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between border-b border-[#F5F4F0]/12 pb-4">
                  <span className="font-mono text-xs text-[#E8E3D5]">
                    Phase {current.step} · {current.duration}
                  </span>
                  <span className="text-[11px] font-mono text-[#8E8A80]">
                    Primary Output
                  </span>
                </div>

                <div>
                  <h3 className="font-garet text-2xl sm:text-3xl font-bold text-[#FAF9F6]">
                    {current.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-[#C9C4B8] leading-relaxed">
                    {current.summary}
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#070709] border border-[#F5F4F0]/14">
                  <div className="text-[11px] font-mono text-[#8E8A80] uppercase tracking-wider">
                    Guaranteed Stage Deliverable
                  </div>
                  <div className="mt-1.5 font-garet text-lg font-bold text-[#E8E3D5]">
                    {current.artifact}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => {
                soundscape.playSelect();
                scrollToContact();
              }}
              className="mt-8 inline-flex items-center justify-between w-full px-5 py-3.5 rounded-xl bg-[#FAF9F6] text-[#070709] text-sm font-bold hover:bg-[#E8E3D5] transition-colors cursor-pointer"
            >
              <span>Kick Off Phase 01</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
