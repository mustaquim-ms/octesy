import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Play } from "lucide-react";
import { OctesyCore3D } from "../three/OctesyCore3D";
import { Magnetic } from "../ui/Magnetic";
import { ScrambleText } from "../ui/ScrambleText";
import { TECH_STACK } from "../../data/octesyData";
import { scrollToSection, scrollToContact } from "../../lib/utils";
import { downloadOctesyBrochure } from "../../lib/brochure";

interface HeroProps {
  onOpenAudit: () => void;
}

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

export const Hero: React.FC<HeroProps> = ({ onOpenAudit }) => {
  return (
    <section
      id="hero"
      className="relative bg-white text-zinc-950 pt-28 sm:pt-32 pb-10 overflow-hidden"
    >
      <div className="mx-auto max-w-330 px-4 sm:px-8">
        {/* 2-Column Balanced Architectural Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2 sm:py-6">
            <div>
              <p className="text-xs sm:text-sm font-medium text-zinc-500 tracking-wide mb-5">
                Bangladeshi ITaaS & Software Firm · Built in Dhaka for the
                Global Edge
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-zinc-950 leading-[0.95] text-balance"
                style={{ fontSize: "clamp(2.75rem, 4.8vw, 4.5rem)" }}
              >
                Engineering the{" "}
                <span className="inline-block text-lime-brand">
                  <ScrambleText text="Digital Frontier" />
                </span>
              </h1>

              <div className="mt-5 h-1 w-24 bg-lime-brand" />

              <p className="mt-6 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-lg">
                Octesy is a full-spectrum ITaaS and software engineering startup
                building zero-trust cloud architectures, enterprise SaaS, and
                interactive 3D digital flagships.
              </p>
            </div>

            {/* Action Cluster */}
            <div className="mt-9 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <Magnetic>
                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-zinc-950 text-white font-semibold text-sm hover:bg-lime-brand hover:text-black transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-brand"
                  >
                    <span>Begin With Octesy</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Magnetic>

                <button
                  type="button"
                  onClick={() => scrollToSection("archives")}
                  className="inline-flex items-center gap-2 px-5 py-4 rounded-xl border border-zinc-300 text-zinc-900 font-medium text-sm hover:border-zinc-950 transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Explore Products & Work</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-medium text-zinc-600">
                <button
                  type="button"
                  onClick={downloadOctesyBrochure}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-dashed border-zinc-300 hover:border-zinc-950 hover:text-zinc-950 transition-colors font-mono"
                >
                  <Download className="w-3.5 h-3.5 text-lime-brand" />
                  <span>Download Brochure (PDF)</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenAudit}
                  className="inline-flex items-center gap-1.5 text-zinc-700 hover:text-lime-brand underline underline-offset-4 transition-colors"
                >
                  <span>Request 360° Digital Health Check</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Interactive 3D Viewport */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex"
          >
            <OctesyCore3D className="w-full" />
          </motion.div>
        </div>

        {/* Full-Width Key Proof Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-b border-zinc-200 py-6">
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-950">
              99.99%
            </div>
            <div className="mt-1 text-xs sm:text-sm text-zinc-500">
              Multi-region production availability
            </div>
          </div>
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-950">
              -64%
            </div>
            <div className="mt-1 text-xs sm:text-sm text-zinc-500">
              Median p99 latency reduction
            </div>
          </div>
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-950">
              24–48h
            </div>
            <div className="mt-1 text-xs sm:text-sm text-zinc-500">
              360° security & SEO audit turnaround
            </div>
          </div>
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-950">
              18M+
            </div>
            <div className="mt-1 text-xs sm:text-sm text-zinc-500">
              Daily hardened API requests
            </div>
          </div>
        </div>
      </div>

      {/* Floating Tech Stack Logos Marquee (from /public/logos/*.svg) */}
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
