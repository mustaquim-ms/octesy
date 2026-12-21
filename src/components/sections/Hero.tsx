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
import { AnimatedStat } from "../ui/AnimatedStat";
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
    <div className="group flex items-center gap-3 px-4 py-2 rounded-lg bg-[#0B0B0E] border border-[#F5F4F0]/10 hover:border-[#F5F4F0]/35 transition-colors duration-200 shrink-0">
      {!imgFailed && (
        <img
          src={logo}
          alt={name}
          onError={() => setImgFailed(true)}
          className="w-5 h-5 object-contain grayscale brightness-125 opacity-60 group-hover:opacity-100 transition-opacity"
        />
      )}
      <span className="text-xs font-mono tracking-wide text-[#8E8A80] group-hover:text-[#FAF9F6] transition-colors whitespace-nowrap select-none">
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

  // Scroll-choreographed depth & scale transition into AboutSection
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative bg-[#070709] text-[#FAF9F6] pt-28 sm:pt-32 pb-10 overflow-hidden"
    >
      {/* Subtle architectural horizon hairline glow (no dot grid) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-1/4 w-[620px] h-[420px] rounded-full bg-[#E8E3D5]/[0.035] blur-[140px]"
      />

      <div className="relative mx-auto max-w-[1640px] px-4 sm:px-8 lg:px-10 xl:px-14">
        {/* 2-Column Editorial Split — generous right stage for 3D model */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <motion.div
            style={{ y: copyY, opacity: copyOpacity }}
            className="lg:col-span-6 xl:col-span-5 flex flex-col justify-between py-2 sm:py-4"
          >
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-6">
                Dhaka HQ · Global Edge · Systems &amp; Security
              </p>

              <h1
                className="font-garet font-bold tracking-tight text-[#FAF9F6] leading-[1.06] text-balance"
                style={{ fontSize: "clamp(2.1rem, 3.35vw, 3.35rem)" }}
              >
                Still stitching together five different vendors for{" "}
                <ScrambleText
                  text="engineering, security, and brand?"
                  className="text-octe"
                />
              </h1>

              <div className="mt-6 h-px w-24 bg-[#E8E3D5]/60" />

              <p className="mt-6 text-lg sm:text-xl font-normal text-[#C9C4B8] leading-snug max-w-xl">
                <span className="font-garet font-bold">
                  <span className="text-octe">OCTE</span>
                  <span className="text-sy">SY</span>
                </span>{" "}
                runs your systems, security, and digital experience under one
                roof.
              </p>

              {/* Unified Discipline Cards — quiet monochrome obsidian inverting to cream on hover */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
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
                      className={`group relative overflow-hidden text-left p-4 rounded-xl border transition-all duration-300 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-octe ${
                        isFocused
                          ? "bg-[#FAF9F6] border-[#FAF9F6] text-[#070709] -translate-y-1 shadow-[0_20px_40px_-20px_rgba(250,249,246,0.22)]"
                          : "bg-[#111115] border-[#F5F4F0]/14 text-[#FAF9F6] hover:bg-[#FAF9F6] hover:border-[#FAF9F6] hover:text-[#070709] hover:-translate-y-1"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[10.5px] font-mono tracking-wider transition-colors duration-200 ${
                            isFocused
                              ? "text-[#5E5B54]"
                              : "text-[#8E8A80] group-hover:text-[#5E5B54]"
                          }`}
                        >
                          {pillar.index}
                        </span>
                        <span
                          className={`flex items-center justify-center w-7 h-7 rounded-lg border transition-colors duration-300 ${
                            isFocused
                              ? "bg-[#070709] border-[#070709] text-[#FAF9F6]"
                              : "bg-[#070709] border-[#F5F4F0]/14 text-[#E8E3D5] group-hover:bg-[#070709] group-hover:border-[#070709] group-hover:text-[#FAF9F6]"
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      <div className="mt-3 text-[13px] font-garet font-bold leading-tight">
                        {pillar.title}
                      </div>
                      <div
                        className={`mt-1 text-[11px] leading-snug transition-colors duration-200 ${
                          isFocused
                            ? "text-[#3F3D38]"
                            : "text-[#8E8A80] group-hover:text-[#3F3D38]"
                        }`}
                      >
                        {pillar.detail}
                      </div>

                      <div
                        className={`mt-3 flex items-center gap-1 text-[10px] font-mono tracking-wide transition-all duration-300 ${
                          isFocused
                            ? "text-[#070709] opacity-100 translate-y-0"
                            : "text-[#070709] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0"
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
            <div className="mt-9 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic>
                  <button
                    type="button"
                    onClick={() => {
                      soundscape.playSelect();
                      scrollToContact();
                    }}
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#FAF9F6] text-[#070709] font-semibold text-sm hover:bg-[#E8E3D5] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-octe"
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
                  className="inline-flex items-center gap-2 px-5 py-4 rounded-xl border border-[#F5F4F0]/22 text-[#FAF9F6] font-medium text-sm hover:border-[#FAF9F6] hover:bg-[#F5F4F0]/6 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Explore Platforms</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-mono text-[#8E8A80]">
                <button
                  type="button"
                  onClick={() => {
                    soundscape.playSuccess();
                    downloadOctesyBrochure();
                  }}
                  className="inline-flex items-center gap-2 text-[#E8E3D5] hover:text-[#FAF9F6] transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Brochure (PDF)</span>
                </button>

                {onPreviewBrochure && (
                  <button
                    type="button"
                    onClick={() => {
                      soundscape.playClick();
                      onPreviewBrochure();
                    }}
                    className="inline-flex items-center gap-1.5 text-[#8E8A80] hover:text-[#FAF9F6] transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>
                )}

                <span
                  aria-hidden="true"
                  className="text-[#F5F4F0]/20 hidden sm:inline"
                >
                  /
                </span>

                <button
                  type="button"
                  onClick={() => {
                    soundscape.playClick();
                    onOpenAudit();
                  }}
                  className="inline-flex items-center gap-1.5 text-[#C9C4B8] hover:text-[#FAF9F6] underline underline-offset-4 decoration-[#F5F4F0]/30 transition-colors cursor-pointer"
                >
                  <span>Live 360° Security &amp; Speed Audit</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Scroll-Choreographed 3D Sovereign Core */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ y: stageY, scale: stageScale }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-7 flex min-w-0"
          >
            <Suspense
              fallback={
                <div className="w-full h-[480px] sm:h-[560px] lg:h-[620px] xl:h-[650px] rounded-2xl bg-[#0B0B0E] border border-[#F5F4F0]/14 flex flex-col items-center justify-center gap-3 p-6">
                  <div className="w-10 h-10 rounded-full border border-[#F5F4F0]/20 border-t-[#E8E3D5] animate-spin" />
                  <span className="font-mono text-xs text-[#8E8A80]">
                    Initializing 3D Core Architecture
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

        {/* Full-Width Monochrome Hairline Proof Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-[#F5F4F0]/12 border-t border-b border-[#F5F4F0]/14 py-7">
          <div className="lg:pr-6">
            <div className="font-garet text-2xl sm:text-3xl font-bold text-[#FAF9F6]">
              <AnimatedStat value="99.99%" />
            </div>
            <div className="mt-1 text-xs text-[#8E8A80]">
              Multi-region production availability
            </div>
          </div>
          <div className="lg:px-6">
            <div className="font-garet text-2xl sm:text-3xl font-bold text-[#E8E3D5]">
              <AnimatedStat value="−64%" />
            </div>
            <div className="mt-1 text-xs text-[#8E8A80]">
              Median p99 latency reduction
            </div>
          </div>
          <div className="lg:px-6">
            <div className="font-garet text-2xl sm:text-3xl font-bold text-[#FAF9F6]">
              <AnimatedStat value="24–48h" />
            </div>
            <div className="mt-1 text-xs text-[#8E8A80]">
              360° security &amp; SEO audit turnaround
            </div>
          </div>
          <div className="lg:pl-6">
            <div className="font-garet text-2xl sm:text-3xl font-bold text-[#E8E3D5]">
              <AnimatedStat value="18M+" />
            </div>
            <div className="mt-1 text-xs text-[#8E8A80]">
              Daily hardened API requests
            </div>
          </div>
        </div>
      </div>

      {/* Restrained Monochrome Tech Stack Marquee */}
      <div className="mt-8 overflow-hidden py-4 border-b border-[#F5F4F0]/10">
        <div className="animate-marquee flex items-center gap-3 px-4">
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
