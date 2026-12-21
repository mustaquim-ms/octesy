import React, { useState, useMemo, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import {
  CASE_STUDIES,
  OCTESY_PRODUCTS,
  type OctesyProduct,
} from "../../data/octesyData";
import { Reveal } from "../ui/Reveal";
import { soundscape } from "../../lib/soundscape";

type ProductFilter = "All" | OctesyProduct["category"];
type ViewMode = "showcase" | "index";

interface ArchivesProps {
  onSelectProduct: (productId: string) => void;
  onSelectCase: (caseId: string) => void;
}

const FILTER_OPTIONS: ProductFilter[] = [
  "All",
  "Enterprise & SaaS",
  "Infra & Security",
  "Consumer & Civic",
];

const PreviewImage: React.FC<{
  src: string;
  fallbackSrc?: string;
  alt: string;
  isMobile?: boolean;
  className?: string;
}> = ({
  src,
  fallbackSrc,
  alt,
  isMobile = false,
  className = "w-full h-full object-cover object-top",
}) => {
  const [currentSrc, setCurrentSrc] = useState(src);

  useEffect(() => {
    setCurrentSrc(src);
  }, [src]);

  if (isMobile) {
    return (
      <div className="relative w-full h-full bg-[#09090B] flex items-center justify-center p-3 overflow-hidden">
        <img
          src={currentSrc}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => {
            if (fallbackSrc && currentSrc !== fallbackSrc)
              setCurrentSrc(fallbackSrc);
          }}
          className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-30 scale-110"
        />
        <img
          src={currentSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => {
            if (fallbackSrc && currentSrc !== fallbackSrc)
              setCurrentSrc(fallbackSrc);
          }}
          className="relative z-10 h-full w-auto max-w-full object-contain rounded-lg shadow-xl transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => {
        if (fallbackSrc && currentSrc !== fallbackSrc)
          setCurrentSrc(fallbackSrc);
      }}
      className={className}
    />
  );
};

export const Archives: React.FC<ArchivesProps> = ({
  onSelectProduct,
  onSelectCase,
}) => {
  const [filter, setFilter] = useState<ProductFilter>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("showcase");
  const [hoveredProduct, setHoveredProduct] = useState<OctesyProduct | null>(
    null,
  );

  // Smooth spring-damped cursor tracking for floating editorial preview frame (Index view)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const previewX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.4 });
  const previewY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.4 });

  const filteredProducts = useMemo(
    () =>
      filter === "All"
        ? OCTESY_PRODUCTS
        : OCTESY_PRODUCTS.filter((p) => p.category === filter),
    [filter],
  );

  // In unfiltered showcase view, feature #01 & #02 prominently on Row 1 and #03–#10 in two balanced 4-column rows
  const isDefaultAllShowcase = filter === "All" && viewMode === "showcase";
  const featuredPair = isDefaultAllShowcase ? filteredProducts.slice(0, 2) : [];
  const remainingApps = isDefaultAllShowcase
    ? filteredProducts.slice(2)
    : filteredProducts;

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    rawX.set(e.clientX + 26);
    rawY.set(e.clientY - 120);
  };

  return (
    <section
      id="archives"
      className="relative bg-[#070709] text-[#FAF9F6] py-28 sm:py-36 border-t border-[#F5F4F0]/12"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* PART 1: PRODUCT ECOSYSTEM HEADER & CONTROLS */}
        <Reveal>
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8 border-b border-[#F5F4F0]/18">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-3">
                Proprietary Software &amp; Platforms ·{" "}
                {String(OCTESY_PRODUCTS.length).padStart(2, "0")} Shipped Apps
              </p>
              <h2
                className="font-garet font-bold tracking-tight text-[#FAF9F6] leading-[1.06] text-balance"
                style={{ fontSize: "clamp(2rem, 3.8vw, 3.5rem)" }}
              >
                Product Ecosystem
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between xl:justify-end gap-6">
              {/* Clean Architectural Underline Category Filter */}
              <div className="flex flex-wrap items-center gap-5 sm:gap-6">
                {FILTER_OPTIONS.map((opt) => {
                  const isSelected = filter === opt;
                  const count =
                    opt === "All"
                      ? OCTESY_PRODUCTS.length
                      : OCTESY_PRODUCTS.filter((p) => p.category === opt)
                          .length;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        soundscape.playClick();
                        setFilter(opt);
                      }}
                      className={`relative pb-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        isSelected
                          ? "text-[#FAF9F6]"
                          : "text-[#8E8A80] hover:text-[#E8E3D5]"
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="ml-1.5 font-mono text-[10.5px] opacity-60 tabular-nums">
                        {count}
                      </span>
                      {isSelected && (
                        <motion.span
                          layoutId="archives-filter-underline"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute bottom-0 left-0 right-0 h-px bg-[#FAF9F6]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Showcase / Index View Toggle */}
              <div
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0B0B0E] border border-[#F5F4F0]/12 shrink-0"
                role="group"
                aria-label="Product view layout"
              >
                <button
                  type="button"
                  onClick={() => {
                    soundscape.playClick();
                    setViewMode("showcase");
                  }}
                  aria-pressed={viewMode === "showcase"}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === "showcase"
                      ? "bg-[#FAF9F6] text-[#070709]"
                      : "text-[#8E8A80] hover:text-[#FAF9F6]"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Showcase</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundscape.playClick();
                    setViewMode("index");
                  }}
                  aria-pressed={viewMode === "index"}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === "index"
                      ? "bg-[#FAF9F6] text-[#070709]"
                      : "text-[#8E8A80] hover:text-[#FAF9F6]"
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span>Index</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* VIEW 1: VISUAL SHOWCASE GRID (All 10 Apps Immediately Visible) */}
        {viewMode === "showcase" ? (
          <div className="mt-10 space-y-6">
            {/* Flagship Row: 01 Raudatul Quran & 02 Counted */}
            {featuredPair.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {featuredPair.map((product, idx) => (
                  <Reveal key={product.id} delay={idx * 0.06}>
                    <button
                      type="button"
                      onClick={() => {
                        soundscape.playSelect();
                        onSelectProduct(product.id);
                      }}
                      className="group h-full w-full text-left flex flex-col justify-between rounded-2xl bg-[#0B0B0E] border border-[#F5F4F0]/14 hover:border-[#E8E3D5]/55 transition-all duration-300 overflow-hidden cursor-pointer"
                    >
                      <div className="relative aspect-[16/10] w-full bg-[#111115] overflow-hidden border-b border-[#F5F4F0]/10">
                        <PreviewImage
                          src={product.image}
                          fallbackSrc={product.fallbackImage}
                          alt={product.name}
                          isMobile={product.frame === "mobile"}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#0B0B0E]/90 to-transparent" />
                      </div>

                      <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between gap-5">
                        <div>
                          <div className="flex items-center justify-between gap-3 text-[11px] font-mono text-[#8E8A80]">
                            <span className="tabular-nums">
                              {String(idx + 1).padStart(2, "0")} ·{" "}
                              {product.category}
                            </span>
                            <span className="text-[#E8E3D5]">
                              {product.latencyMetric}
                            </span>
                          </div>

                          <div className="mt-3 flex items-baseline justify-between gap-3">
                            <h3 className="font-garet font-bold text-2xl sm:text-[28px] tracking-tight text-[#FAF9F6] group-hover:text-[#E8E3D5] transition-colors">
                              {product.name}
                            </h3>
                            <span className="w-9 h-9 rounded-full border border-[#F5F4F0]/18 flex items-center justify-center text-[#FAF9F6] shrink-0 transition-all duration-300 group-hover:bg-[#FAF9F6] group-hover:text-[#070709] group-hover:border-[#FAF9F6]">
                              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </div>

                          <p className="mt-1 text-xs font-mono text-[#C9C4B8]">
                            {product.edition || product.tagline}
                          </p>
                          <p className="mt-3 text-sm text-[#8E8A80] leading-relaxed line-clamp-3">
                            {product.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#F5F4F0]/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#8E8A80]">
                          <span>{product.stack.slice(0, 4).join(" · ")}</span>
                          <span className="text-[#E8E3D5]">
                            {product.availabilityMetric}
                          </span>
                        </div>
                      </div>
                    </button>
                  </Reveal>
                ))}
              </div>
            )}

            {/* Complete Serial Row Grid: 03–10 (2 clean rows of 4 on desktop) */}
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                isDefaultAllShowcase ? "lg:grid-cols-4" : "lg:grid-cols-3"
              } gap-5`}
            >
              {remainingApps.map((product, idx) => {
                const serialNum = isDefaultAllShowcase
                  ? idx + 3
                  : OCTESY_PRODUCTS.indexOf(product) + 1;
                return (
                  <Reveal key={product.id} delay={Math.min(idx * 0.04, 0.24)}>
                    <button
                      type="button"
                      onClick={() => {
                        soundscape.playSelect();
                        onSelectProduct(product.id);
                      }}
                      className="group h-full w-full text-left flex flex-col justify-between rounded-2xl bg-[#0B0B0E] border border-[#F5F4F0]/12 hover:border-[#E8E3D5]/50 transition-all duration-300 overflow-hidden cursor-pointer"
                    >
                      <div className="relative aspect-[16/10] w-full bg-[#111115] overflow-hidden border-b border-[#F5F4F0]/10">
                        <PreviewImage
                          src={product.image}
                          fallbackSrc={product.fallbackImage}
                          alt={product.name}
                          isMobile={product.frame === "mobile"}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-[#0B0B0E]/85 to-transparent" />
                      </div>

                      <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono text-[#8E8A80]">
                            <span className="tabular-nums">
                              {String(serialNum).padStart(2, "0")} ·{" "}
                              {product.category}
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#8E8A80] group-hover:text-[#FAF9F6] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                          </div>

                          <h3 className="mt-2.5 font-garet font-bold text-lg tracking-tight text-[#FAF9F6] group-hover:text-[#E8E3D5] transition-colors leading-snug">
                            {product.name}
                          </h3>
                          <p className="mt-1.5 text-xs text-[#8E8A80] leading-relaxed line-clamp-3">
                            {product.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#F5F4F0]/10 flex items-center justify-between gap-2 text-[10.5px] font-mono">
                          <span className="text-[#C9C4B8] truncate">
                            {product.stack.slice(0, 2).join(" · ")}
                          </span>
                          <span className="text-[#E8E3D5] shrink-0">
                            {product.latencyMetric}
                          </span>
                        </div>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>
        ) : (
          /* VIEW 2: FULL-WIDTH HAIRLINE EDITORIAL INDEX WITH FLOATING PREVIEW */
          <div
            onMouseMove={handleListMouseMove}
            onMouseLeave={() => setHoveredProduct(null)}
            className="relative divide-y divide-[#F5F4F0]/12 border-b border-[#F5F4F0]/18"
          >
            {filteredProducts.map((product) => {
              const isHovered = hoveredProduct?.id === product.id;
              const serialNum = OCTESY_PRODUCTS.indexOf(product) + 1;
              return (
                <button
                  key={product.id}
                  type="button"
                  onMouseEnter={() => {
                    soundscape.playClick();
                    setHoveredProduct(product);
                  }}
                  onFocus={() => setHoveredProduct(product)}
                  onBlur={() => setHoveredProduct(null)}
                  onClick={() => {
                    soundscape.playSelect();
                    onSelectProduct(product.id);
                  }}
                  className="group w-full text-left py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-center transition-colors duration-200 hover:bg-[#F5F4F0]/[0.025] px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl cursor-pointer"
                >
                  <div className="md:col-span-5 flex items-baseline gap-4 min-w-0">
                    <span className="font-mono text-xs text-[#8E8A80] shrink-0 tabular-nums">
                      {String(serialNum).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`font-garet font-bold text-xl sm:text-2xl tracking-tight transition-all duration-300 ${
                          isHovered
                            ? "text-[#FAF9F6] translate-x-1.5"
                            : "text-[#E8E3D5] group-hover:text-[#FAF9F6] group-hover:translate-x-1.5"
                        }`}
                      >
                        {product.name}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#8E8A80] leading-snug">
                        {product.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-4 hidden md:flex flex-col gap-1">
                    <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#C9C4B8]">
                      {product.category}
                    </span>
                    <span className="text-xs font-mono text-[#8E8A80]">
                      {product.stack.slice(0, 3).join(" · ")}
                    </span>
                  </div>

                  <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-5">
                    <span className="text-xs font-mono text-[#E8E3D5]">
                      {product.latencyMetric}
                    </span>
                    <span className="w-9 h-9 rounded-full border border-[#F5F4F0]/18 flex items-center justify-center text-[#FAF9F6] transition-all duration-300 group-hover:bg-[#FAF9F6] group-hover:text-[#070709] group-hover:border-[#FAF9F6]">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <div className="md:hidden mt-2 aspect-16/9 w-full rounded-xl overflow-hidden bg-[#111115] border border-[#F5F4F0]/12">
                    <PreviewImage
                      src={product.image}
                      fallbackSrc={product.fallbackImage}
                      alt={product.name}
                      isMobile={product.frame === "mobile"}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Floating Cursor-Following Editorial Preview Frame (Index View on Desktop) */}
        <AnimatePresence>
          {viewMode === "index" && hoveredProduct && (
            <motion.div
              key={hoveredProduct.id}
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              style={{
                left: previewX,
                top: previewY,
              }}
              className="pointer-events-none fixed z-900 hidden lg:block w-80 aspect-16/10 rounded-xl overflow-hidden bg-[#111115] border border-[#F5F4F0]/28 shadow-[0_28px_70px_rgba(0,0,0,0.85)]"
            >
              <PreviewImage
                src={hoveredProduct.image}
                fallbackSrc={hoveredProduct.fallbackImage}
                alt=""
                isMobile={hoveredProduct.frame === "mobile"}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent flex items-end justify-between p-3.5">
                <span className="font-garet font-bold text-xs text-[#FAF9F6]">
                  {hoveredProduct.name}
                </span>
                <span className="font-mono text-[10px] text-[#E8E3D5]">
                  {hoveredProduct.latencyMetric}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* PART 2: SELECTED CASE STUDIES */}
        <div className="mt-24 sm:mt-28">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#F5F4F0]/18">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-3">
                  Client Architecture Studies
                </p>
                <h2
                  className="font-garet font-bold tracking-tight text-[#FAF9F6] leading-[1.06]"
                  style={{ fontSize: "clamp(1.75rem, 3vw, 2.75rem)" }}
                >
                  Selected Engineering Work
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#8E8A80] max-w-sm">
                Click any study to explore the interactive before-and-after
                architecture slider.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CASE_STUDIES.map((cs, idx) => (
              <Reveal key={cs.id} delay={idx * 0.06}>
                <button
                  type="button"
                  onClick={() => {
                    soundscape.playSelect();
                    onSelectCase(cs.id);
                  }}
                  className="group h-full w-full text-left flex flex-col justify-between gap-5 pb-6 border-b border-[#F5F4F0]/16 hover:border-[#FAF9F6] transition-colors cursor-pointer"
                >
                  <div>
                    <div className="aspect-16/10 w-full rounded-xl overflow-hidden bg-[#111115] border border-[#F5F4F0]/12">
                      <PreviewImage
                        src={cs.image}
                        alt={cs.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 grayscale-[0.25] group-hover:grayscale-0"
                      />
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 text-[10.5px] font-mono">
                      <span className="text-[#8E8A80] uppercase tracking-wider">
                        {cs.client}
                      </span>
                      <span className="text-[#E8E3D5]">{cs.impactMetric}</span>
                    </div>

                    <h3 className="mt-2 font-garet font-bold text-lg text-[#FAF9F6] leading-snug">
                      {cs.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#8E8A80] leading-relaxed">
                      {cs.summary}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E8E3D5] group-hover:text-[#FAF9F6]">
                    <span>Inspect Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
