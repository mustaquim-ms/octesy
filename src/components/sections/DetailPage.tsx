import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
  Layers,
  MoveHorizontal,
  Share2,
} from "lucide-react";
import {
  OCTESY_PRODUCTS,
  CASE_STUDIES,
  type OctesyProduct,
  type CaseStudy,
  type TelemetryMetric,
} from "../../data/octesyData";
import { soundscape } from "../../lib/soundscape";

interface DetailPageProps {
  mode: "product" | "case";
  itemId: string;
  onBackToArchives: () => void;
  onDeploySimilar: (title: string) => void;
}

const ComparisonImage: React.FC<{
  src: string;
  fallbackSrc?: string;
  alt: string;
  isMobile?: boolean;
}> = ({ src, fallbackSrc, alt, isMobile }) => {
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  if (isMobile) {
    return (
      <div className="relative w-full h-full bg-[#07090d] flex items-center justify-center p-6">
        <img
          src={imgSrc}
          alt=""
          referrerPolicy="no-referrer"
          onError={() =>
            fallbackSrc && imgSrc !== fallbackSrc && setImgSrc(fallbackSrc)
          }
          className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-35 scale-110"
        />
        <img
          src={imgSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() =>
            fallbackSrc && imgSrc !== fallbackSrc && setImgSrc(fallbackSrc)
          }
          className="relative z-10 h-full max-h-115 w-auto object-contain rounded-2xl shadow-2xl"
        />
      </div>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() =>
        fallbackSrc && imgSrc !== fallbackSrc && setImgSrc(fallbackSrc)
      }
      className="w-full h-full object-cover object-top"
    />
  );
};

interface TelemetryComparisonSliderProps {
  beforeLabel: string;
  afterLabel: string;
  accent: string;
  metrics: TelemetryMetric[];
  image: string;
  fallbackImage?: string;
  alt: string;
  isMobile?: boolean;
}

const TelemetryComparisonSlider: React.FC<TelemetryComparisonSliderProps> = ({
  beforeLabel,
  afterLabel,
  accent,
  metrics,
  image,
  fallbackImage,
  alt,
  isMobile,
}) => {
  const [splitPct, setSplitPct] = useState(56);
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(
      8,
      Math.min(92, ((clientX - rect.left) / rect.width) * 100),
    );
    setSplitPct(Math.round(pct));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-mono text-[#8E8A80]">
          Interactive Benchmark Drag · Legacy vs. Hardened Architecture
        </span>
        <span className="font-mono text-[#E8E3D5]">
          {splitPct}% Hardened View
        </span>
      </div>

      {/* Interactive Split Visual Viewport */}
      <div
        ref={trackRef}
        onPointerDown={(e) => {
          draggingRef.current = true;
          soundscape.playClick();
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) {
            updateFromClientX(e.clientX);
          }
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        role="slider"
        aria-label="Compare legacy baseline and hardened Octesy architecture"
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={splitPct}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setSplitPct((p) => Math.max(8, p - 4));
          if (e.key === "ArrowRight") setSplitPct((p) => Math.min(92, p + 4));
        }}
        className="relative aspect-16/10 w-full rounded-3xl overflow-hidden border border-white/[0.1] bg-[#0B0B0E] select-none cursor-ew-resize shadow-2xl"
      >
        {/* Base Layer: Legacy Simulated Bottleneck Wireframe Overlay */}
        <div className="absolute inset-0">
          <div className="w-full h-full grayscale contrast-75 brightness-50">
            <ComparisonImage
              src={image}
              fallbackSrc={fallbackImage}
              alt={`${alt} legacy baseline`}
              isMobile={isMobile}
            />
          </div>
          <div className="absolute inset-0 bg-[#070709]/68 p-6 sm:p-8 flex flex-col justify-between">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-lg bg-[#0B0B0E]/90 border border-white/[0.12] text-xs font-mono text-[#C9C4B8]">
              <span>Before: {beforeLabel}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-3 rounded-xl bg-[#070709]/85 border border-white/[0.1] text-xs"
                >
                  <div className="text-[#8E8A80]">{m.label}</div>
                  <div className="mt-1 font-mono font-semibold text-[#C9C4B8]">
                    {m.before}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Clipped Right/Left Hardened Production Layer */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
        >
          <ComparisonImage
            src={image}
            fallbackSrc={fallbackImage}
            alt={alt}
            isMobile={isMobile}
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#070709]/90 to-transparent" />
          <div className="absolute top-6 left-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#070709]/85 border border-[#E8E3D5]/40 text-xs font-mono text-[#FAF9F6]">
            <span>After: {afterLabel}</span>
          </div>
        </div>

        {/* Drag Divider Bar */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-px bg-[#FAF9F6]/90 shadow-[0_0_16px_rgba(250,249,246,0.45)] pointer-events-none"
          style={{ left: `${splitPct}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#070709] border border-[#E8E3D5] flex items-center justify-center shadow-xl">
            <MoveHorizontal className="w-4 h-4 text-[#FAF9F6]" />
          </div>
        </div>
      </div>

      {/* Quantified Before/After Telemetry Table */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {metrics.map((m) => (
          <div
            key={m.label}
            className="p-4 rounded-2xl bg-[#0B0B0E] border border-white/[0.08] space-y-2"
          >
            <div className="text-xs text-[#8E8A80]">{m.label}</div>
            <div className="flex items-center justify-between gap-2 text-xs font-mono">
              <span className="text-[#8E8A80] line-through">{m.before}</span>
              <span className="font-semibold text-[#E8E3D5]">{m.after}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const DetailPage: React.FC<DetailPageProps> = ({
  mode,
  itemId,
  onBackToArchives,
  onDeploySimilar,
}) => {
  const [copiedUrl, setCopiedUrl] = useState(false);

  const product: OctesyProduct | undefined =
    mode === "product"
      ? OCTESY_PRODUCTS.find((p) => p.id === itemId)
      : undefined;
  const caseItem: CaseStudy | undefined =
    mode === "case" ? CASE_STUDIES.find((c) => c.id === itemId) : undefined;

  const activeItem = product || caseItem;

  const handleCopyDeepLink = () => {
    soundscape.playSelect();
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2200);
    }
  };

  if (!activeItem) {
    return (
      <section className="min-h-screen bg-[#070709] text-[#FAF9F6] pt-32 pb-24">
        <div className="mx-auto max-w-330 px-4 sm:px-8 text-center space-y-5">
          <h1 className="font-garet text-3xl font-bold">
            Architecture Record Not Found
          </h1>
          <button
            type="button"
            onClick={onBackToArchives}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FAF9F6] text-[#070709] font-semibold text-sm hover:bg-[#E8E3D5] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Archives</span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#070709] text-[#FAF9F6] pt-28 sm:pt-36 pb-24">
      <div className="mx-auto max-w-330 px-4 sm:px-8 space-y-12">
        {/* Return & Deep-Link Share Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <button
            type="button"
            onClick={() => {
              soundscape.playClick();
              onBackToArchives();
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#8E8A80] hover:text-[#FAF9F6] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Product &amp; Architecture Ecosystem</span>
          </button>

          <button
            type="button"
            onClick={handleCopyDeepLink}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0B0B0E] border border-white/[0.1] hover:border-white/[0.25] text-xs font-mono text-[#C9C4B8] transition-colors"
          >
            <Share2 className="w-3.5 h-3.5 text-[#E8E3D5]" />
            <span>
              {copiedUrl ? "Deep Link Copied" : "Copy Shareable Link"}
            </span>
          </button>
        </div>

        {/* Title & Key Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end"
        >
          <div className="lg:col-span-8 space-y-4">
            <div className="font-mono text-xs uppercase tracking-[0.16em] text-[#C9C4B8]">
              {product
                ? `${product.category} · ${product.slug}${product.edition ? ` · ${product.edition}` : ""}`
                : `${caseItem?.client} · ${caseItem?.sector} · ${caseItem?.region}`}
            </div>
            <h1
              className="font-garet font-extrabold tracking-tight text-[#FAF9F6] leading-[1.03] text-balance"
              style={{ fontSize: "clamp(2.25rem, 4.5vw, 4rem)" }}
            >
              {product ? product.name : caseItem?.title}
            </h1>
            <p className="text-base sm:text-lg text-[#C9C4B8] leading-relaxed max-w-3xl">
              {product ? product.description : caseItem?.summary}
            </p>
          </div>

          <div className="lg:col-span-4 p-6 rounded-2xl bg-[#0B0B0E] border border-white/[0.08] space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#8E8A80]">
              {product ? "Production Benchmark" : "Verified Outcome"}
            </div>
            <div className="font-mono text-2xl font-bold text-[#FAF9F6]">
              {product ? product.latencyMetric : caseItem?.impactMetric}
            </div>
            <div className="text-xs font-mono text-[#E8E3D5]">
              {product ? product.availabilityMetric : caseItem?.secondaryMetric}
            </div>
          </div>
        </motion.div>

        {/* Interactive Before/After Telemetry Slider */}
        <TelemetryComparisonSlider
          beforeLabel={activeItem.beforeLabel}
          afterLabel={activeItem.afterLabel}
          accent={activeItem.accent}
          metrics={activeItem.telemetryComparison}
          image={activeItem.image}
          fallbackImage={product?.fallbackImage}
          alt={product ? product.name : caseItem?.title || ""}
          isMobile={product?.frame === "mobile"}
        />

        {/* Deep Architectural Breakdown Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          <div className="lg:col-span-8 p-7 sm:p-9 rounded-3xl bg-[#0B0B0E] border border-white/[0.08] space-y-6">
            {product ? (
              <>
                <div>
                  <h2 className="font-garet text-xl font-bold text-[#FAF9F6] flex items-center gap-2.5">
                    <Layers className="w-5 h-5 text-[#E8E3D5]" />
                    <span>Systems Architecture &amp; Delivery Model</span>
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#C9C4B8] leading-relaxed">
                    {product.architectureSummary}
                  </p>
                </div>

                {product.modules && product.modules.length > 0 && (
                  <div className="pt-5 border-t border-white/[0.08]">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#8E8A80] mb-3">
                      What&apos;s Included
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {product.modules.map((mod) => (
                        <div
                          key={mod.title}
                          className="p-4 rounded-xl bg-[#070709] border border-white/[0.08] space-y-1"
                        >
                          <div className="font-garet text-sm font-bold text-[#FAF9F6]">
                            {mod.title}
                          </div>
                          <p className="text-xs text-[#8E8A80] leading-relaxed">
                            {mod.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-5 border-t border-white/[0.08]">
                  <div className="text-xs font-mono uppercase tracking-wider text-[#8E8A80] mb-3">
                    Core Production Capabilities
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {product.highlights.map((h) => (
                      <li
                        key={h}
                        className="p-3.5 rounded-xl bg-[#070709] border border-white/[0.08] flex items-start gap-2.5 text-sm text-[#E8E3D5]"
                      >
                        <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#FAF9F6]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              caseItem && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xs font-mono uppercase tracking-wider text-[#8E8A80]">
                      Architectural Bottleneck
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-[#C9C4B8] leading-relaxed">
                      {caseItem.challenge}
                    </p>
                  </div>
                  <div className="pt-5 border-t border-white/[0.08]">
                    <h2 className="text-xs font-mono uppercase tracking-wider text-[#E8E3D5]">
                      Octesy Engineering Solution
                    </h2>
                    <p className="mt-2 text-sm sm:text-base text-[#FAF9F6] leading-relaxed">
                      {caseItem.solution}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>

          {/* Right Stack & Deploy Similar Card */}
          <div className="lg:col-span-4 p-7 sm:p-8 rounded-3xl bg-[#111115] border border-white/[0.08] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-[#8E8A80]">
                Production Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {(product ? product.stack : caseItem?.architecture || []).map(
                  (tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-[#070709] border border-white/[0.1] font-mono text-xs text-[#E8E3D5]"
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>
              <div className="pt-3 border-t border-white/[0.08] flex items-center gap-2 text-xs text-[#8E8A80]">
                <ShieldCheck className="w-4 h-4 text-[#E8E3D5] shrink-0" />
                <span>
                  {product
                    ? product.deploymentModel
                    : `Verified Deployment (${caseItem?.year})`}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                soundscape.playSelect();
                onDeploySimilar(
                  product ? product.name : caseItem?.title || "Architecture",
                );
              }}
              className="inline-flex items-center justify-between w-full px-5 py-4 rounded-xl bg-[#FAF9F6] text-[#070709] font-bold text-sm hover:bg-[#E8E3D5] transition-colors"
            >
              <span>Deploy Similar System</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
