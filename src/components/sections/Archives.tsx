import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, ShieldCheck, Check } from "lucide-react";
import {
  CASE_STUDIES,
  OCTESY_PRODUCTS,
  type CaseStudy,
  type OctesyProduct,
} from "../../data/octesyData";
import { Reveal } from "../ui/Reveal";
import { scrollToContact } from "../../lib/utils";

type ProductFilter = "All" | OctesyProduct["category"];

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

export const Archives: React.FC = () => {
  const [filter, setFilter] = useState<ProductFilter>("All");
  const [activeProduct, setActiveProduct] = useState<OctesyProduct | null>(
    null,
  );
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);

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
                Proprietary Software & Client Platforms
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
                    onClick={() => setFilter(opt)}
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

        {/* Museum-Grade Clean Editorial Gallery (No fake browser chrome, full focus on real product UI) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredProducts.map((product, idx) => {
            const globalIdx = OCTESY_PRODUCTS.findIndex(
              (p) => p.id === product.id,
            );
            const isMobile =
              ("frame" in product &&
                (product as { frame?: string }).frame === "mobile") ||
              product.id === "thikana";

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
                  onClick={() => setActiveProduct(product)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveProduct(product);
                    }
                  }}
                  data-inspect="true"
                  className="group relative h-full flex flex-col cursor-pointer"
                >
                  {/* Clean Floating UI Artwork Stage */}
                  <div className="relative aspect-16/10 w-full rounded-2xl overflow-hidden bg-[#0a0c10] ring-1 ring-white/10 group-hover:ring-white/25 transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
                    {/* Accent Radial Backlight on Hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), ${product.accent}24, transparent 65%)`,
                      }}
                    />

                    {isMobile ? (
                      <>
                        {/* Atmospheric Blurred Backdrop for Vertical Screens like Thikana */}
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

                    {/* Subtle Bottom Specular Accent Edge */}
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

                    <div className="pt-3 border-t border-zinc-900 text-xs font-mono text-zinc-400">
                      {product.highlights.join(" · ")}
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
                onClick={() => setActiveCase(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveCase(item);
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

                  <div className="pt-4 border-t border-zinc-800">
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
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Interactive Full-Resolution Product Lightbox Modal */}
      <AnimatePresence>
        {activeProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-1500 bg-black/85 flex items-center justify-center p-4"
            onClick={() => setActiveProduct(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-[#0d0e12] border border-zinc-800 overflow-hidden shadow-2xl"
            >
              <div className="relative h-75 sm:h-95 w-full bg-[#07090d] flex items-center justify-center p-4">
                <ProductImageFrame
                  src={activeProduct.image}
                  fallbackSrc={activeProduct.fallbackImage}
                  alt={activeProduct.name}
                  className="max-w-full max-h-full object-contain rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => setActiveProduct(null)}
                  aria-label="Close product modal"
                  className="absolute top-4 right-4 z-20 w-9 h-9 rounded-xl bg-black/80 border border-zinc-700 text-white flex items-center justify-center hover:bg-zinc-800"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5 border-t border-zinc-800">
                <div>
                  <div className="text-xs font-mono text-zinc-400">
                    {activeProduct.category}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {activeProduct.name}
                  </h3>
                </div>

                <div
                  className="text-sm font-medium"
                  style={{ color: activeProduct.accent }}
                >
                  {activeProduct.tagline}
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {activeProduct.description}
                </p>
                <ul className="space-y-2 pt-3 border-t border-zinc-800">
                  {activeProduct.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2.5 text-sm text-zinc-300"
                    >
                      <Check
                        className="w-4 h-4 shrink-0"
                        style={{ color: activeProduct.accent }}
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveProduct(null);
                      scrollToContact();
                    }}
                    className="px-5 py-2.5 rounded-xl bg-lime-brand text-black text-xs font-semibold hover:bg-[#9ee048] transition-colors"
                  >
                    Request Demo or Custom Deployment
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Case Study Architectural Brief Modal */}
      <AnimatePresence>
        {activeCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-1500 bg-black/80 flex items-center justify-center p-4"
            onClick={() => setActiveCase(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-[#0d0e12] border border-zinc-700 overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-video w-full bg-zinc-900">
                <img
                  src={activeCase.image}
                  alt={activeCase.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#0d0e12] via-black/30 to-transparent" />
                <button
                  type="button"
                  onClick={() => setActiveCase(null)}
                  aria-label="Close case study details"
                  className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-black/75 border border-zinc-700 text-white flex items-center justify-center hover:bg-zinc-800"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-6 right-6">
                  <div className="text-xs text-zinc-300">
                    {activeCase.client} · {activeCase.sector} ·{" "}
                    {activeCase.region}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {activeCase.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-zinc-800">
                  <div>
                    <div className="text-xs text-zinc-400">Primary Outcome</div>
                    <div
                      className="mt-1 font-mono text-lg font-semibold"
                      style={{ color: activeCase.accent }}
                    >
                      {activeCase.impactMetric}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-400">Core Stack</div>
                    <div className="mt-1 text-sm text-zinc-200">
                      {activeCase.architecture.join(" · ")}
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Architectural Bottleneck
                  </h4>
                  <p className="mt-1.5 text-sm text-zinc-300 leading-relaxed">
                    {activeCase.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Octesy Engineering Solution
                  </h4>
                  <p className="mt-1.5 text-sm text-zinc-300 leading-relaxed">
                    {activeCase.solution}
                  </p>
                </div>

                <div className="pt-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <ShieldCheck className="w-4 h-4 text-lime-brand" />
                    <span>Verified production telemetry</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCase(null);
                      scrollToContact();
                    }}
                    className="px-5 py-2.5 rounded-xl bg-lime-brand text-black text-xs font-semibold hover:bg-[#9ee048] transition-colors"
                  >
                    Build Similar System
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
