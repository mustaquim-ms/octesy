import React, { useState, useRef, Suspense, lazy } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Eye,
  Play,
  ShieldCheck,
  Cpu,
  Sparkles,
} from "lucide-react";
import { Magnetic } from "../ui/Magnetic";
import { ScrambleText } from "../ui/ScrambleText";
import { TECH_STACK } from "../../data/octesyData";
import { scrollToSection, scrollToContact } from "../../lib/utils";
import { downloadOctesyBrochure } from "../../lib/brochure";
import { soundscape } from "../../lib/soundscape";
import type { DisciplineKey } from "../three/OctesyCore3D";

const OctesyCore3D = lazy(() =>
  import("../three/OctesyCore3D").then((m) => ({ default: m.OctesyCore3D })),
);

interface HeroProps {
  onOpenAudit: () => void;
  onPreviewBrochure?: () => void;
}

const UNIFIED_PILLARS: {
  key: Exclude<DisciplineKey, null>;
  index: string;
  title: string;
  detail: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    key: "systems",
    index: "01",
    title: "Systems & Cloud",
    detail: "Multi-region SaaS & APIs",
    icon: Cpu,
  },
  {
    key: "security",
    index: "02",
    title: "Zero-Trust Security",
    detail: "Hardened auth & compliance",
    icon: ShieldCheck,
  },
  {
    key: "brand",
    index: "03",
    title: "Digital Experience",
    detail: "Spatial UI & flagship brand",
    icon: Sparkles,
  },
];

const TechLogoChip: React.FC<{ name: string; logo: string }> = ({
  name,
  logo,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="group flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-zinc-50 border border-zinc-200/80 hover:border-zinc-950 hover:bg-white hover:-translate-y-0.5 transition-all duration-200 shrink-0">
      {!imgFailed && (
        <img
          src={logo}
          alt={name}
          onError={() => setImgFailed(true)}
          className="w-6 h-6 object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all"
        />
      )}
      <span className="text-xs sm:text-sm font-display font-semibold tracking-wide text-zinc-500 group-hover:text-zinc-950 transition-colors whitespace-nowrap select-none">
        {name}
      </span>
    </div>
  );
};

export const Hero: React.FC<HeroProps> = ({
  onOpenAudit,
  onPreviewBrochure,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineKey>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const stageY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative bg-white text-zinc-950 pt-28 sm:pt-32 pb-10 overflow-hidden"
    >
      {/* Subtle architectural dot-grid canvas backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.42]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(24,24,27,0.14) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 35% 35%, black 35%, transparent 100%)",
        }}
      />

      <div className="relative mx-auto max-w-330 px-4 sm:px-8">
        {/* 2-Column Balanced Architectural Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <motion.div
            style={{ y: copyY }}
            className="lg:col-span-6 flex flex-col justify-between py-2 sm:py-4"
          >
            <div>
              <p className="text-xs sm:text-sm font-medium text-zinc-500 tracking-wide mb-5">
                Bangladeshi ITaaS &amp; Software Firm · Built in Dhaka for the
                Global Edge
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-zinc-950 leading-[1.06] text-balance"
                style={{ fontSize: "clamp(2rem, 3.15vw, 3.25rem)" }}
              >
                Still stitching together five different vendors for{" "}
                <ScrambleText
                  text="engineering, security, and brand?"
                  className="text-lime-brand"
                />
              </h1>

              <div className="mt-5 h-1 w-20 bg-lime-brand" />

              <p className="mt-5 text-lg sm:text-xl font-medium text-zinc-800 leading-snug max-w-xl">
                Octesy runs your systems, security, and digital experience under
                one roof.
              </p>

              {/* Unified Convergence Architecture Cards (tactile hover + live 3D focus sync) */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {UNIFIED_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  const isFocused = activeDiscipline === pillar.key;
                  return (
                    <button
                      key={pillar.key}
                      type="button"
                      onMouseEnter={() => {
                        soundscape.playClick();
                        setActiveDiscipline(pillar.key);
                      }}
                      onMouseLeave={() => setActiveDiscipline(null)}
                      onFocus={() => setActiveDiscipline(pillar.key)}
                      onBlur={() => setActiveDiscipline(null)}
                      onClick={() => {
                        soundscape.playSelect();
                        setActiveDiscipline((prev) =>
                          prev === pillar.key ? null : pillar.key,
                        );
                      }}
                      className={`group relative overflow-hidden text-left p-4 rounded-2xl border transition-all duration-300 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-brand ${
                        isFocused
                          ? "bg-zinc-950 border-zinc-950 text-white -translate-y-1.5 shadow-[0_18px_35px_-18px_rgba(140,198,63,0.45)]"
                          : "bg-zinc-50/70 border-zinc-200/90 text-zinc-950 hover:bg-zinc-950 hover:border-zinc-950 hover:text-white hover:-translate-y-1.5 hover:shadow-[0_18px_35px_-18px_rgba(140,198,63,0.45)]"
                      }`}
                    >
                      {/* Animated top lime sweep bar */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-0.5 bg-lime-brand origin-left transition-transform duration-300 ease-out ${
                          isFocused
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />

                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-mono tabular-nums tracking-wider transition-colors duration-200 ${
                            isFocused
                              ? "text-lime-brand"
                              : "text-zinc-400 group-hover:text-lime-brand"
                          }`}
                        >
                          {pillar.index}
                        </span>
                        <span
                          className={`flex items-center justify-center w-7 h-7 rounded-lg transition-all duration-300 ${
                            isFocused
                              ? "bg-lime-brand text-zinc-950 scale-105"
                              : "bg-white border border-zinc-200 text-zinc-500 group-hover:bg-lime-brand group-hover:border-lime-brand group-hover:text-zinc-950 group-hover:scale-105"
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      <div className="mt-3 text-xs sm:text-[13px] font-display font-bold leading-tight whitespace-nowrap transition-colors duration-200">
                        {pillar.title}
                      </div>
                      <div
                        className={`mt-1 text-[11px] leading-snug transition-colors duration-200 ${
                          isFocused
                            ? "text-zinc-300"
                            : "text-zinc-500 group-hover:text-zinc-300"
                        }`}
                      >
                        {pillar.detail}
                      </div>

                      <div
                        className={`mt-3 flex items-center gap-1 text-[10px] font-mono tracking-wide transition-all duration-300 ${
                          isFocused
                            ? "text-lime-brand opacity-100 translate-y-0"
                            : "text-lime-brand opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0"
                        }`}
                      >
                        <span>Focus 3D layer</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Cluster */}
            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic>
                  <button
                    type="button"
                    onClick={() => {
                      soundscape.playSelect();
                      scrollToContact();
                    }}
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-zinc-950 text-white font-semibold text-sm hover:bg-lime-brand hover:text-black transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-brand"
                  >
                    <span>Begin With Octesy</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Magnetic>

                <button
                  type="button"
                  onClick={() => {
                    soundscape.playClick();
                    scrollToSection("archives");
                  }}
                  className="inline-flex items-center gap-2 px-5 py-4 rounded-xl border border-zinc-300 text-zinc-900 font-medium text-sm hover:border-zinc-950 hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Explore Products &amp; Work</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-zinc-600">
                <button
                  type="button"
                  onClick={() => {
                    soundscape.playSuccess();
                    downloadOctesyBrochure();
                  }}
                  className="inline-flex items-center gap-2 text-zinc-700 hover:text-zinc-950 transition-colors font-mono cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-lime-brand" />
                  <span>Download Brochure (PDF)</span>
                </button>

                {onPreviewBrochure && (
                  <button
                    type="button"
                    onClick={() => {
                      soundscape.playClick();
                      onPreviewBrochure();
                    }}
                    className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-950 transition-colors font-mono cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Preview</span>
                  </button>
                )}

                <span
                  aria-hidden="true"
                  className="text-zinc-300 hidden sm:inline"
                >
                  /
                </span>

                <button
                  type="button"
                  onClick={() => {
                    soundscape.playClick();
                    onOpenAudit();
                  }}
                  className="inline-flex items-center gap-1.5 text-zinc-700 hover:text-lime-brand underline underline-offset-4 transition-colors cursor-pointer"
                >
                  <span>Request 360° Digital Health Check</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Lazy-Loaded Interactive 3D Sovereign Core */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ y: stageY }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <Suspense
              fallback={
                <div className="w-full h-125 lg:h-155 rounded-3xl bg-[#06080d] border border-zinc-800/80 flex flex-col items-center justify-center gap-3 p-6">
                  <div className="w-12 h-12 rounded-full border-2 border-lime-brand/30 border-t-lime-brand animate-spin" />
                  <span className="font-mono text-xs text-zinc-500">
                    Initializing Sovereign 3D Core
                  </span>
                </div>
              }
            >
              <OctesyCore3D
                className="w-full"
                activeDiscipline={activeDiscipline}
              />
            </Suspense>
          </motion.div>
        </div>

        {/* Full-Width Key Proof Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-zinc-200 border-t border-b border-zinc-200 py-6">
          <div className="lg:pr-6">
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-950">
              99.99%
            </div>
            <div className="mt-1 text-xs sm:text-sm text-zinc-500">
              Multi-region production availability
            </div>
          </div>
          <div className="lg:px-6">
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-950">
              -64%
            </div>
            <div className="mt-1 text-xs sm:text-sm text-zinc-500">
              Median p99 latency reduction
            </div>
          </div>
          <div className="lg:px-6">
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-950">
              24–48h
            </div>
            <div className="mt-1 text-xs sm:text-sm text-zinc-500">
              360° security &amp; SEO audit turnaround
            </div>
          </div>
          <div className="lg:pl-6">
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-950">
              18M+
            </div>
            <div className="mt-1 text-xs sm:text-sm text-zinc-500">
              Daily hardened API requests
            </div>
          </div>
        </div>
      </div>

      {/* Floating Tech Stack Logos Marquee */}
      <div className="mt-8 overflow-hidden py-4 border-b border-zinc-100">
        <div className="animate-marquee flex items-center gap-4 px-4">
          {[...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
            <TechLogoChip
              key={`${tech.name}-${idx}`}
              name={tech.name}
              logo={tech.logo}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
