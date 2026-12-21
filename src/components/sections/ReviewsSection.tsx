import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import {
  Quote,
  ArrowRight,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { CLIENT_REVIEWS } from "../../data/octesyData";
import { Reveal } from "../ui/Reveal";
import { soundscape } from "../../lib/soundscape";

interface ReviewsSectionProps {
  onOpenAudit: () => void;
}

const AUTO_ADVANCE_MS = 7000;

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  onOpenAudit,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  const count = CLIENT_REVIEWS.length;
  const activeReview = CLIENT_REVIEWS[activeIndex] || CLIENT_REVIEWS[0];

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const goTo = useCallback(
    (nextIndex: number, dir?: number) => {
      const normalized = ((nextIndex % count) + count) % count;
      setDirection(dir !== undefined ? dir : nextIndex >= activeIndex ? 1 : -1);
      setActiveIndex(normalized);
    },
    [activeIndex, count],
  );

  const handleNext = useCallback(() => {
    soundscape.playClick();
    goTo(activeIndex + 1, 1);
  }, [activeIndex, goTo]);

  const handlePrev = useCallback(() => {
    soundscape.playClick();
    goTo(activeIndex - 1, -1);
  }, [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused || hoverPaused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, hoverPaused, prefersReduced, count, activeIndex]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -60 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 60 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  const slideVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: prefersReduced ? 0 : dir > 0 ? 44 : -44,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: prefersReduced ? 0 : dir > 0 ? -44 : 44,
    }),
  };

  return (
    <section
      id="reviews"
      className="bg-[#0B0B0E] text-[#FAF9F6] py-24 sm:py-32 border-t border-[#F5F4F0]/12"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
    >
      <div className="mx-auto max-w-330 px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#F5F4F0]/18">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-3">
                Partner Reviews · {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")}
              </p>
              <h2
                className="font-garet font-bold tracking-tight text-[#FAF9F6] leading-[1.06] text-balance"
                style={{ fontSize: "clamp(2rem, 3.8vw, 3.5rem)" }}
              >
                Verified Engineering Outcomes
              </h2>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
              <button
                type="button"
                onClick={() => {
                  soundscape.playClick();
                  setIsPaused((prev) => !prev);
                }}
                aria-label={
                  isPaused ? "Resume auto-advance" : "Pause auto-advance"
                }
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#111115] border border-[#F5F4F0]/16 text-[#E8E3D5] hover:border-[#FAF9F6] hover:text-[#FAF9F6] transition-colors cursor-pointer"
              >
                {isPaused ? (
                  <Play className="w-4 h-4" />
                ) : (
                  <Pause className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous client testimonial"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#111115] border border-[#F5F4F0]/16 text-[#FAF9F6] hover:bg-[#FAF9F6] hover:text-[#070709] hover:border-[#FAF9F6] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next client testimonial"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#111115] border border-[#F5F4F0]/16 text-[#FAF9F6] hover:bg-[#FAF9F6] hover:text-[#070709] hover:border-[#FAF9F6] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Main Swipeable Carousel Spotlight */}
        <div
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch focus-visible:outline-none"
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials carousel"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") handleNext();
            if (e.key === "ArrowLeft") handlePrev();
          }}
        >
          <div className="lg:col-span-8 relative overflow-hidden rounded-2xl bg-[#111115] border border-[#F5F4F0]/16 p-7 sm:p-10 min-h-[340px] flex flex-col justify-between">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeReview.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                drag={prefersReduced ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={handleDragEnd}
                className="space-y-7 cursor-grab active:cursor-grabbing"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#070709] border border-[#F5F4F0]/22 flex items-center justify-center font-garet text-sm font-bold text-[#FAF9F6]">
                      {activeReview.monogram}
                    </div>
                    <Quote className="w-6 h-6 text-[#5E5B54]" />
                  </div>
                  <span className="font-mono text-sm font-semibold text-[#E8E3D5] tabular-nums">
                    {activeReview.outcomeMetric}
                  </span>
                </div>

                <blockquote className="font-garet text-xl sm:text-2xl lg:text-[26px] font-medium text-[#FAF9F6] leading-snug text-balance">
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
              </motion.div>
            </AnimatePresence>

            {/* Subtle Auto-Advance Progress Line */}
            <div className="mt-7 h-px w-full bg-[#F5F4F0]/10 overflow-hidden">
              <motion.div
                key={`${activeReview.id}-${isPaused || hoverPaused ? "paused" : "run"}`}
                className="h-full bg-[#E8E3D5] origin-left"
                initial={{
                  scaleX: isPaused || hoverPaused || prefersReduced ? 1 : 0,
                }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration:
                    isPaused || hoverPaused || prefersReduced
                      ? 0
                      : AUTO_ADVANCE_MS / 1000,
                  ease: "linear",
                }}
              />
            </div>
          </div>

          {/* Right Outcome Summary + Direct Audit CTA */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-5">
            <div className="p-6 sm:p-7 rounded-2xl bg-[#070709] border border-[#F5F4F0]/14 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80]">
                  Before → After Snapshot
                </div>
                <div className="font-mono text-sm text-[#FAF9F6] leading-relaxed">
                  {activeReview.beforeAfter}
                </div>
              </div>

              <div className="pt-5 border-t border-[#F5F4F0]/12 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-[#8E8A80]">Year</div>
                  <div className="mt-1 font-mono text-sm font-semibold text-[#FAF9F6] tabular-nums">
                    {activeReview.year}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#8E8A80]">Measured Result</div>
                  <div className="mt-1 font-mono text-sm font-semibold text-[#E8E3D5] tabular-nums">
                    {activeReview.outcomeMetric}
                  </div>
                </div>
              </div>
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

        {/* Hairline Slide Selector Strip */}
        <div
          className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-[#F5F4F0]/12"
          role="tablist"
          aria-label="Choose a client review"
        >
          {CLIENT_REVIEWS.map((review, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={review.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  soundscape.playClick();
                  goTo(idx);
                }}
                className={`group relative text-left py-4 pr-4 border-b lg:border-b-0 transition-colors cursor-pointer ${
                  isSelected
                    ? "text-[#FAF9F6] border-[#FAF9F6]"
                    : "text-[#8E8A80] border-[#F5F4F0]/10 hover:text-[#E8E3D5]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeReviewRule"
                    aria-hidden="true"
                    className="hidden lg:block absolute top-0 left-0 right-4 h-[2px] bg-[#FAF9F6]"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono">
                  <span className="tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={isSelected ? "text-[#E8E3D5]" : "text-[#5E5B54]"}
                  >
                    {review.year}
                  </span>
                </div>
                <div className="mt-1.5 font-garet text-sm font-bold truncate">
                  {review.organization}
                </div>
                <div className="text-[11px] truncate text-[#8E8A80]">
                  {review.outcomeMetric}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
