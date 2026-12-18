import React, { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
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

const ProductImageFrame: React.FC<{
  src: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
}> = ({ src, fallbackSrc, alt, className = "w-full h-full object-cover" }) => {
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
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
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

  const filteredProducts = useMemo(
    () =>
      filter === "All"
        ? OCTESY_PRODUCTS
        : OCTESY_PRODUCTS.filter((p) => p.category === filter),
    [filter],
  );

  return (
    <section
      id="archives"
      className="bg-zinc-950 text-white py-24 sm:py-32 border-t border-zinc-900"
    >
      <div className="mx-auto max-w-330 px-4 sm:px-8">
        {/* PART 1: OCTESY PRODUCT ECOSYSTEM */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-zinc-800/80">
            <div>
              <p className="text-sm font-medium text-lime-brand mb-3">
                Proprietary Software &amp; Client Platforms
              </p>
              <h2
                className="font-display font-bold tracking-tight text-white text-balance"
                style={{ fontSize: "clamp(2rem, 3.8vw, 3.5rem)" }}
              >
                Octesy Product Ecosystem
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
                    className={`relative pb-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                      isSelected
                        ? "text-white"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    <span>{opt}</span>
                    {isSelected && (
                      <motion.span
                        layoutId="product-filter-underline"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-lime-brand"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Museum-Grade Clean Editorial Gallery */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredProducts.map((product, idx) => {
            const globalIdx = OCTESY_PRODUCTS.findIndex(
              (p) => p.id === product.id,
            );
            const isMobile = product.frame === "mobile";

            return (
              <Reveal key={product.id} delay={idx * 0.04}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty(
                      "--mx",
                      `${e.clientX - rect.left}px`,
                    );
                    e.currentTarget.style.setProperty(
                      "--my",
                      `${e.clientY - rect.top}px`,
                    );
                  }}
                  onClick={() => {
                    soundscape.playSelect();
                    onSelectProduct(product.id);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      soundscape.playSelect();
                      onSelectProduct(product.id);
                    }
                  }}
                  data-inspect="true"
                  className="group relative h-full flex flex-col cursor-pointer"
                >
                  {/* Clean Floating UI Artwork Stage */}
                  <div className="relative aspect-16/10 w-full rounded-2xl overflow-hidden bg-[#0a0c10] ring-1 ring-white/10 group-hover:ring-white/25 transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), ${product.accent}24, transparent 65%)`,
                      }}
                    />

                    {isMobile ? (
                      <>
                        <ProductImageFrame
                          src={product.image}
                          fallbackSrc={product.fallbackImage}
                          alt=""
                          className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-35 scale-110"
                        />
                        <div className="relative z-1 w-full h-full flex items-center justify-center p-3">
                          <ProductImageFrame
                            src={product.image}
                            fallbackSrc={product.fallbackImage}
                            alt={`${product.name} — ${product.tagline}`}
                            className="h-full w-auto object-contain rounded-xl shadow-[0_16px_40px_rgba(0,0,0,0.75)] transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                        </div>
                      </>
                    ) : (
                      <ProductImageFrame
                        src={product.image}
                        fallbackSrc={product.fallbackImage}
                        alt={`${product.name} — ${product.tagline}`}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-0.5 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                      style={{ backgroundColor: product.accent }}
                    />
                  </div>

                  {/* Clean Open Editorial Typography Beneath */}
                  <div className="mt-5 flex-1 flex flex-col justify-between gap-4 px-1">
                    <div>
                      <div className="flex items-center justify-between text-xs text-zinc-500">
                        <span className="font-mono">
                          0{globalIdx + 1} · {product.category}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </div>

                      <h3 className="mt-2 font-display text-xl font-bold text-white tracking-tight group-hover:text-lime-brand transition-colors">
                        {product.name}
                      </h3>

                      <div
                        className="mt-1 text-xs font-medium"
                        style={{ color: product.accent }}
                      >
                        {product.tagline}
                      </div>

                      <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-zinc-900 flex items-center justify-between text-xs font-mono text-zinc-400">
                      <span className="truncate">{product.highlights[0]}</span>
                      <span className="text-lime-brand shrink-0 ml-2">
                        Inspect Specs →
                      </span>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>

        {/* PART 2: SELECTED ARCHITECTURE CASE STUDIES */}
        <Reveal>
          <div className="mt-28 flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-zinc-800">
            <div>
              <p className="text-sm font-medium text-amber-brand mb-3">
                Selected Case Studies
              </p>
              <h3
                className="font-display font-bold tracking-tight text-white text-balance"
                style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.75rem)" }}
              >
                Enterprise Systems in Production
              </h3>
            </div>
            <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
              Verified architecture deployments across fintech clearing,
              cryptographic fleet telemetry, and multi-tenant SaaS.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
          {CASE_STUDIES.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty(
                    "--mx",
                    `${e.clientX - rect.left}px`,
                  );
                  e.currentTarget.style.setProperty(
                    "--my",
                    `${e.clientY - rect.top}px`,
                  );
                }}
                onClick={() => {
                  soundscape.playSelect();
                  onSelectCase(item.id);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    soundscape.playSelect();
                    onSelectCase(item.id);
                  }
                }}
                data-inspect="true"
                className="group relative h-full flex flex-col rounded-3xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-600 overflow-hidden cursor-pointer transition-colors"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(140, 198, 63, 0.12), transparent 65%)",
                  }}
                />

                <div className="relative aspect-4/3 w-full overflow-hidden bg-zinc-900">
                  <img
                    src={item.image}
                    alt={`${item.client} — ${item.title}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-zinc-300">
                    <span>
                      {item.sector} · {item.region} · {item.year}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white opacity-70 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-zinc-800 flex items-center justify-between gap-2">
                    <div>
                      <div
                        className="font-mono text-base font-semibold"
                        style={{ color: item.accent }}
                      >
                        {item.impactMetric}
                      </div>
                      <div className="mt-1 text-xs text-zinc-400">
                        {item.secondaryMetric}
                      </div>
                    </div>
                    <span className="text-xs font-mono text-zinc-400 group-hover:text-lime-brand transition-colors">
                      Deep Dive →
                    </span>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
