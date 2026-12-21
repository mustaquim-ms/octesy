import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ArrowRight, ShieldCheck } from "lucide-react";
import { CLIENT_REVIEWS } from "../../data/octesyData";
import { Reveal } from "../ui/Reveal";
import { soundscape } from "../../lib/soundscape";

interface ReviewsSectionProps {
  onOpenAudit: () => void;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  onOpenAudit,
}) => {
  const [activeReviewId, setActiveReviewId] = useState(CLIENT_REVIEWS[0].id);
  const activeReview =
    CLIENT_REVIEWS.find((r) => r.id === activeReviewId) || CLIENT_REVIEWS[0];

  return (
    <section
      id="reviews"
      className="bg-[#0B0B0E] text-[#FAF9F6] py-24 sm:py-32 border-t border-[#F5F4F0]/12"
    >
      <div className="mx-auto max-w-330 px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#F5F4F0]/18">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-3">
                Partner Reviews
              </p>
              <h2
                className="font-garet font-bold tracking-tight text-[#FAF9F6] leading-[1.06] text-balance"
                style={{ fontSize: "clamp(2rem, 3.8vw, 3.5rem)" }}
              >
                Verified Engineering Outcomes
              </h2>
            </div>
            <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
              Direct accounts from technology leaders whose production systems
              we re-architected and hardened.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Executive Quote Spotlight */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-2xl bg-[#111115] border border-[#F5F4F0]/16 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="space-y-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#070709] border border-[#F5F4F0]/22 flex items-center justify-center font-garet text-sm font-bold text-[#FAF9F6]">
                      {activeReview.monogram}
                    </div>
                    <Quote className="w-6 h-6 text-[#5E5B54]" />
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#E8E3D5]">
                    {activeReview.outcomeMetric}
                  </span>
                </div>

                <blockquote className="font-garet text-xl sm:text-2xl font-medium text-[#FAF9F6] leading-snug">
                  &ldquo;{activeReview.quote}&rdquo;
                </blockquote>

                <div className="pt-6 border-t border-[#F5F4F0]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <div className="font-garet text-lg font-bold text-[#FAF9F6]">
                      {activeReview.author}
                    </div>
                    <div className="text-sm text-[#8E8A80]">
                      {activeReview.role} · {activeReview.organization} ·{" "}
                      {activeReview.location}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#C9C4B8]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#E8E3D5] shrink-0" />
                    <span>{activeReview.verifiedVia}</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#070709] border border-[#F5F4F0]/12 text-xs sm:text-sm text-[#C9C4B8]">
                  <span className="text-[#8E8A80] mr-2">Transformation:</span>
                  <span className="font-mono text-[#FAF9F6]">
                    {activeReview.beforeAfter}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Selectable Partner List + Direct Audit CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              {CLIENT_REVIEWS.map((review) => {
                const isSelected = review.id === activeReview.id;
                return (
                  <button
                    key={review.id}
                    type="button"
                    onClick={() => {
                      soundscape.playClick();
                      setActiveReviewId(review.id);
                    }}
                    className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#FAF9F6] text-[#070709] border-[#FAF9F6]"
                        : "bg-[#111115] text-[#FAF9F6] border-[#F5F4F0]/14 hover:border-[#F5F4F0]/35"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-8 h-8 rounded-lg border flex items-center justify-center font-garet text-xs font-bold ${
                            isSelected
                              ? "bg-[#070709] text-[#FAF9F6] border-[#070709]"
                              : "bg-[#070709] text-[#E8E3D5] border-[#F5F4F0]/18"
                          }`}
                        >
                          {review.monogram}
                        </span>
                        <span className="font-garet text-base font-bold">
                          {review.organization}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isSelected ? "text-[#3F3D38]" : "text-[#E8E3D5]"
                        }`}
                      >
                        {review.outcomeMetric}
                      </span>
                    </div>
                    <div
                      className={`mt-2 flex items-center justify-between gap-2 text-xs ${
                        isSelected ? "text-[#3F3D38]" : "text-[#8E8A80]"
                      }`}
                    >
                      <span>
                        {review.author} · {review.role}
                      </span>
                      <span className="font-mono">{review.year}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-6 rounded-2xl bg-[#111115] border border-[#F5F4F0]/16 flex items-center justify-between gap-4">
              <div>
                <div className="font-garet text-base font-bold text-[#FAF9F6]">
                  Benchmark Your Own Stack
                </div>
                <div className="mt-1 text-xs text-[#8E8A80]">
                  Run a live security, latency &amp; SEO check right now.
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundscape.playSelect();
                  onOpenAudit();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FAF9F6] text-[#070709] text-xs font-bold whitespace-nowrap shrink-0 hover:bg-[#E8E3D5] transition-colors cursor-pointer"
              >
                <span>Run Live Audit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
