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
    <section id="process" className="bg-white text-zinc-950 py-24 sm:py-32">
      <div className="mx-auto max-w-330 px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-zinc-200">
            <div>
              <p className="text-sm font-medium text-[#649623] mb-3">
                Delivery Architecture
              </p>
              <h2
                className="font-display font-bold tracking-tight text-zinc-950 text-balance"
                style={{ fontSize: "clamp(2rem, 3.8vw, 3.5rem)" }}
              >
                From Threat Model to Global Edge
              </h2>
            </div>
            <p className="text-sm sm:text-base text-zinc-600 max-w-md leading-relaxed">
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
                  className={`text-left p-6 rounded-3xl border transition-all duration-200 flex flex-col justify-between gap-5 ${
                    isSelected
                      ? "bg-zinc-950 text-white border-zinc-950 shadow-xl"
                      : "bg-zinc-50 text-zinc-950 border-zinc-200 hover:border-zinc-400"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isSelected ? "text-lime-brand" : "text-zinc-500"
                      }`}
                    >
                      Stage {stage.step}
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? "text-zinc-300" : "text-zinc-500"
                      }`}
                    >
                      {stage.duration}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold">
                      {stage.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                        isSelected ? "text-zinc-300" : "text-zinc-600"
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
          <div className="lg:col-span-5 p-8 rounded-3xl bg-zinc-950 text-white border border-zinc-800 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <span className="font-mono text-xs text-lime-brand">
                    Phase {current.step} · {current.duration}
                  </span>
                  <span className="text-xs text-zinc-400">Primary Output</span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {current.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {current.summary}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
                  <div className="text-xs text-zinc-400">
                    Guaranteed Stage Deliverable
                  </div>
                  <div className="mt-1.5 font-display text-lg font-semibold text-lime-brand">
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
              className="mt-8 inline-flex items-center justify-between w-full px-5 py-3.5 rounded-2xl bg-lime-brand text-black text-sm font-bold hover:bg-[#9ee048] transition-colors"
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
