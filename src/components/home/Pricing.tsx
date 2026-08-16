"use client";
import Reveal from "@/components/ui/Reveal";
import { scrollToContact } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowRight, Laptop, Smartphone, Zap } from "lucide-react";
import { useState } from "react";

const PACKAGES = [
  {
    id: 0,
    title: "Web Ecosystems",
    tagline: "Portfolio & Corporate",
    icon: Laptop,
    color: "#8CC63F",
    items: [
      {
        name: "Portfolio / Landing Page",
        bdt: "BDT 10K - 20K",
        usd: "$100 - $150",
      },
      {
        name: "Startup / Business Site",
        bdt: "BDT 35K - 50K",
        usd: "$200 - $300",
      },
      {
        name: "Dynamic Corporate Hub",
        bdt: "BDT 80K - 1L",
        usd: "$500 - $900",
      },
    ],
  },
  {
    id: 1,
    title: "Engineering & SaaS",
    tagline: "High-Concurrency Apps",
    icon: Zap,
    color: "#FBB03B",
    featured: true,
    items: [
      {
        name: "Advanced E-commerce",
        bdt: "BDT 60k - 1.5L+",
        usd: "$520 - $1.3k+",
      },
      {
        name: "SaaS / Dashboard App",
        bdt: "BDT 1.5L - 5L",
        usd: "$1.3k - $4.3k",
      },
      {
        name: "Enterprise ERP System",
        bdt: "BDT 5L - 20L+",
        usd: "$4.3k - $17k+",
      },
    ],
  },
  {
    id: 2,
    title: "Mobile & Support",
    tagline: "Cross-Platform & Ops",
    icon: Smartphone,
    color: "#00D1FF",
    items: [
      {
        name: "Hybrid (Flutter/React)",
        bdt: "BDT 1L - 3L",
        usd: "$870 - $2.6k",
      },
      { name: "Complex App Systems", bdt: "BDT 4L - 7L+", usd: "$3.5k - $6k+" },
      { name: "Monthly Maintenance", bdt: "BDT 5k - 15k+", usd: "$40 - $130" },
    ],
  },
];

export default function Pricing() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="pricing"
      className="py-40 bg-black relative overflow-hidden transition-all duration-700"
    >
      {/* 1. DYNAMIC BACKGROUND BLUR TEXT */}
      <motion.div
        animate={{
          opacity: hoveredIndex !== null ? 0.02 : 0.05,
          filter: hoveredIndex !== null ? "blur(20px)" : "blur(0px)",
          scale: hoveredIndex !== null ? 0.95 : 1,
        }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 transition-all duration-700"
      >
        <h2 className="text-[25vw] font-heading font-black text-white leading-none">
          PRICING
        </h2>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PACKAGES.map((pkg, i) => (
            <div
              key={pkg.title}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="h-full"
            >
              <Reveal>
                <motion.div
                  animate={{
                    scale:
                      hoveredIndex === i
                        ? 1.02
                        : hoveredIndex !== null
                          ? 0.95
                          : 1,
                    filter:
                      hoveredIndex !== null && hoveredIndex !== i
                        ? "blur(4px)"
                        : "blur(0px)",
                    opacity:
                      hoveredIndex !== null && hoveredIndex !== i ? 0.4 : 1,
                  }}
                  className={`relative h-full flex flex-col p-10 rounded-[50px] border transition-all duration-500 backdrop-blur-3xl overflow-hidden ${
                    pkg.featured
                      ? "bg-white/10 border-[#8CC63F]/50 shadow-[0_0_60px_rgba(140,198,63,0.15)]"
                      : "bg-white/5 border-white/10 hover:border-white/30"
                  }`}
                >
                  {/* Header Section */}
                  <div className="mb-12 relative z-10">
                    <div
                      className="w-16 h-16 rounded-3xl flex items-center justify-center mb-8 border border-white/5 shadow-2xl"
                      style={{
                        backgroundColor: `${pkg.color}15`,
                        color: pkg.color,
                      }}
                    >
                      <pkg.icon size={32} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-4xl font-heading font-bold text-white uppercase tracking-tighter leading-none">
                      {pkg.title}
                    </h3>
                    <p className="text-zinc-500 font-bold text-[10px] tracking-[0.3em] uppercase mt-3">
                      {pkg.tagline}
                    </p>
                  </div>

                  {/* Pricing Rows */}
                  <div className="flex-grow space-y-8 mb-16 relative z-10">
                    {pkg.items.map((item, idx) => (
                      <div key={idx} className="group/item">
                        <div className="flex items-center gap-3 mb-3">
                          <div
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: pkg.color }}
                          />
                          <span className="text-white font-bold text-[13px] uppercase tracking-tight opacity-80 group-hover/item:opacity-100 transition-opacity">
                            {item.name}
                          </span>
                        </div>
                        <div className="flex items-end justify-between pl-4">
                          <span className="text-3xl font-heading font-black text-white leading-none tracking-tighter">
                            {item.bdt}
                          </span>
                          {/* ENHANCED USD VISIBILITY */}
                          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                            <span className="text-[10px] font-black text-[#8CC63F]">
                              USD
                            </span>
                            <span className="text-xs font-mono font-bold text-white leading-none">
                              {item.usd}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={scrollToContact}
                    className={`group relative w-full py-6 rounded-3xl font-black uppercase tracking-[0.2em] text-[10px] transition-all overflow-hidden flex items-center justify-center gap-3 ${
                      pkg.featured
                        ? "bg-[#8CC63F] text-black hover:shadow-[0_0_30px_rgba(140,198,63,0.4)]"
                        : "bg-white/5 text-white border border-white/10 hover:bg-white hover:text-black"
                    }`}
                  >
                    <span className="relative z-10">Initialize Plan</span>
                    <ArrowRight
                      size={14}
                      className="relative z-10 group-hover:translate-x-1 transition-transform"
                    />
                  </button>

                  {/* Dynamic Decorative Glow */}
                  <div
                    className="absolute -bottom-24 -right-24 w-64 h-64 blur-[100px] opacity-0 group-hover:opacity-30 transition-opacity duration-1000"
                    style={{ backgroundColor: pkg.color }}
                  />
                </motion.div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
