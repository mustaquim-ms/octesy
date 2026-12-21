import React, { useState, useMemo, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  CASE_STUDIES,
  OCTESY_PRODUCTS,
  type OctesyProduct,
} from "../../data/octesyData";
import { Reveal } from "../ui/Reveal";
import { soundscape } from "../../lib/soundscape";

type ProductFilter = "All" | OctesyProduct["category"];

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
  className?: string;
}> = ({
  src,
  fallbackSrc,
  alt,
  className = "w-full h-full object-cover object-top",
}) => {
  const [currentSrc, setCurrentSrc] = useState(src);

  useEffect(() => {
    setCurrentSrc(src);
  }, [src]);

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
  const [hoveredProduct, setHoveredProduct] = useState<OctesyProduct | null>(
    null,
  );

  // Smooth spring-damped cursor tracking for floating editorial preview frame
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

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    rawX.set(e.clientX + 26);
    rawY.set(e.clientY - 120);
  };

  return (
    <section
      id="archives"
      className="relative bg-[#070709] text-[#FAF9F6] py-28 sm:py-36 border-t border-[#F5F4F0]/12"
    >
      <div className="mx-auto max-w-330 px-4 sm:px-8">
        {/* PART 1: EDITORIAL HAIRLINE PRODUCT ECOSYSTEM INDEX */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#F5F4F0]/18">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-3">
                Proprietary Software &amp; Platforms
              </p>
              <h2
                className="font-garet font-bold tracking-tight text-[#FAF9F6] leading-[1.06] text-balance"
                style={{ fontSize: "clamp(2rem, 3.8vw, 3.5rem)" }}
              >
                Product Ecosystem
              </h2>
            </div>

            {/* Clean Architectural Underline Category Filter */}
            <div className="flex flex-wrap items-center gap-6 self-start lg:self-auto">
              {FILTER_OPTIONS.map((opt) => {
                const isSelected = filter === opt;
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
          </div>
        </Reveal>

        {/* Full-Width Hairline Index with Floating Cursor Preview */}
        <div
          onMouseMove={handleListMouseMove}
          onMouseLeave={() => setHoveredProduct(null)}
          className="relative divide-y divide-[#F5F4F0]/12 border-b border-[#F5F4F0]/18"
        >
          {filteredProducts.map((product, idx) => {
            const isHovered = hoveredProduct?.id === product.id;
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
                {/* Index & Name */}
                <div className="md:col-span-5 flex items-baseline gap-4 min-w-0">
                  <span className="font-mono text-xs text-[#8E8A80] shrink-0">
                    {String(idx + 1).padStart(2, "0")}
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

                {/* Category & Stack */}
                <div className="md:col-span-4 hidden md:flex flex-col gap-1">
                  <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#C9C4B8]">
                    {product.category}
                  </span>
                  <span className="text-xs font-mono text-[#8E8A80]">
                    {product.stack.slice(0, 3).join(" · ")}
                  </span>
                </div>

                {/* Latency Metric & Arrow */}
                <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-5">
                  <span className="text-xs font-mono text-[#E8E3D5]">
                    {product.latencyMetric}
                  </span>
                  <span className="w-9 h-9 rounded-full border border-[#F5F4F0]/18 flex items-center justify-center text-[#FAF9F6] transition-all duration-300 group-hover:bg-[#FAF9F6] group-hover:text-[#070709] group-hover:border-[#FAF9F6]">
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Mobile Inline Preview Thumbnail */}
                <div className="md:hidden mt-2 aspect-16/9 w-full rounded-xl overflow-hidden bg-[#111115] border border-[#F5F4F0]/12">
                  <PreviewImage
                    src={product.image}
                    fallbackSrc={product.fallbackImage}
                    alt={product.name}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Floating Cursor-Following Editorial Preview Frame (Desktop only) */}
        <AnimatePresence>
          {hoveredProduct && (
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
