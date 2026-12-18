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
      className="bg-obsidian text-white py-24 sm:py-32 border-t border-zinc-900"
    >
      <div className="mx-auto max-w-330 px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-zinc-800">
            <div>
              <p className="text-sm font-medium text-cyan-brand mb-3">
                Partner Reviews
              </p>
              <h2
                className="font-display font-bold tracking-tight text-white text-balance"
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
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-zinc-900/60 border border-zinc-800 flex flex-col justify-between">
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
                    <div
                      className="w-10 h-10 rounded-xl bg-black border flex items-center justify-center font-display text-sm font-extrabold"
                      style={{
                        borderColor: `${activeReview.accent}55`,
                        color: activeReview.accent,
                      }}
                    >
                      {activeReview.monogram}
                    </div>
                    <Quote className="w-6 h-6 text-zinc-600" />
                  </div>
                  <span
                    className="font-mono text-sm font-semibold"
                    style={{ color: activeReview.accent }}
                  >
                    {activeReview.outcomeMetric}
                  </span>
                </div>

                <blockquote className="font-display text-xl sm:text-2xl font-medium text-zinc-100 leading-snug">
                  &ldquo;{activeReview.quote}&rdquo;
                </blockquote>

                <div className="pt-6 border-t border-zinc-800 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <div className="font-display text-lg font-bold text-white">
                      {activeReview.author}
                    </div>
                    <div className="text-sm text-zinc-400">
                      {activeReview.role} · {activeReview.organization} ·{" "}
                      {activeReview.location}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                    <ShieldCheck className="w-3.5 h-3.5 text-lime-brand shrink-0" />
                    <span>{activeReview.verifiedVia}</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-black/50 border border-zinc-800/90 text-xs sm:text-sm text-zinc-300">
                  <span className="text-zinc-500 mr-2">Transformation:</span>
                  <span className="font-mono">{activeReview.beforeAfter}</span>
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
                    className={`w-full text-left p-5 rounded-2xl border transition-all ${
                      isSelected
                        ? "bg-zinc-900 border-zinc-600"
                        : "bg-zinc-950/70 border-zinc-800/80 hover:border-zinc-700"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className="w-8 h-8 rounded-lg bg-black border border-zinc-800 flex items-center justify-center font-display text-xs font-bold"
                          style={{ color: review.accent }}
                        >
                          {review.monogram}
                        </span>
                        <span className="font-display text-base font-bold text-white">
                          {review.organization}
                        </span>
                      </div>
                      <span
                        className="font-mono text-xs font-semibold"
                        style={{ color: review.accent }}
                      >
                        {review.outcomeMetric}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2 text-xs text-zinc-400">
                      <span>
                        {review.author} · {review.role}
                      </span>
                      <span className="font-mono text-zinc-500">
                        {review.year}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800 flex items-center justify-between gap-4">
              <div>
                <div className="font-display text-base font-semibold text-white">
                  Benchmark Your Own Stack
                </div>
                <div className="mt-1 text-xs text-zinc-400">
                  Get a 360° vulnerability, latency &amp; SEO check in 24–48h.
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundscape.playSelect();
                  onOpenAudit();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-lime-brand text-black text-xs font-bold whitespace-nowrap shrink-0 hover:bg-[#9ee048] transition-colors"
              >
                <span>Request Audit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
