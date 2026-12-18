import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Check,
  SlidersHorizontal,
  Zap,
} from "lucide-react";
import {
  PRICING_TIERS,
  ESTIMATOR_MODULES,
  type ConfiguredScope,
} from "../../data/octesyData";
import { Reveal } from "../ui/Reveal";
import { scrollToContact } from "../../lib/utils";
import { soundscape } from "../../lib/soundscape";

type CurrencyView = "dual" | "bdt" | "usd";

interface PricingProps {
  onSelectTier: (tierName: string) => void;
  onApplyConfiguredScope: (scope: ConfiguredScope) => void;
}

function formatBdt(amount: number): string {
  if (amount >= 100000) {
    return `৳${(amount / 100000).toFixed(amount % 100000 === 0 ? 0 : 1)}L`;
  }
  return `৳${Math.round(amount / 1000)}K`;
}

function formatUsd(amount: number): string {
  if (amount >= 1000) {
    return `$${(amount / 1000).toFixed(amount % 1000 === 0 ? 0 : 1)}K`;
  }
  return `$${amount}`;
}

export const Pricing: React.FC<PricingProps> = ({
  onSelectTier,
  onApplyConfiguredScope,
}) => {
  const [currency, setCurrency] = useState<CurrencyView>("dual");
  const [selectedModuleIds, setSelectedModuleIds] = useState<string[]>([
    "saas-core",
    "security-audit",
  ]);
  const [velocity, setVelocity] = useState<"standard" | "accelerated">(
    "standard",
  );

  const handleChooseTier = (tierName: string) => {
    soundscape.playSelect();
    onSelectTier(tierName);
    scrollToContact();
  };

  const toggleModule = (id: string) => {
    soundscape.playClick();
    setSelectedModuleIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const computedEstimate = useMemo(() => {
    const picked = ESTIMATOR_MODULES.filter((m) =>
      selectedModuleIds.includes(m.id),
    );
    const speedMultiplier = velocity === "accelerated" ? 1.25 : 1;
    const timelineMultiplier = velocity === "accelerated" ? 0.72 : 1;

    const rawBdtMin =
      picked.reduce((acc, m) => acc + m.bdtMin, 0) * speedMultiplier;
    const rawBdtMax =
      picked.reduce((acc, m) => acc + m.bdtMax, 0) * speedMultiplier;
    const rawUsdMin =
      picked.reduce((acc, m) => acc + m.usdMin, 0) * speedMultiplier;
    const rawUsdMax =
      picked.reduce((acc, m) => acc + m.usdMax, 0) * speedMultiplier;
    const baseWeeks = Math.max(
      2,
      Math.round(
        picked.reduce((acc, m) => acc + m.weeks, 0) * timelineMultiplier,
      ),
    );

    const recommendedTier = picked.some(
      (m) => m.recommendedTier === "Engineering & SaaS",
    )
      ? "Engineering & SaaS"
      : picked.some((m) => m.recommendedTier === "Mobile & Dedicated Ops")
        ? "Mobile & Dedicated Ops"
        : "Web Ecosystems";

    return {
      picked,
      bdtRange: `${formatBdt(rawBdtMin)} – ${formatBdt(rawBdtMax)}`,
      usdRange: `${formatUsd(rawUsdMin)} – ${formatUsd(rawUsdMax)}`,
      timelineWeeks: `${baseWeeks}–${baseWeeks + 2} Weeks`,
      recommendedTier,
    };
  }, [selectedModuleIds, velocity]);

  const handleLockScope = () => {
    soundscape.playSuccess();
    const modules = computedEstimate.picked.map((m) => m.name);
    const scope: ConfiguredScope = {
      tier: computedEstimate.recommendedTier,
      velocity,
      modules,
      bdtRange: computedEstimate.bdtRange,
      usdRange: computedEstimate.usdRange,
      timelineWeeks: computedEstimate.timelineWeeks,
      summaryText: `Configured Scope (${velocity === "accelerated" ? "Accelerated Pod" : "Standard Cadence"}): ${modules.join(", ")}. Estimated investment: ${computedEstimate.bdtRange} / ${computedEstimate.usdRange} over ${computedEstimate.timelineWeeks}.`,
    };
    onApplyConfiguredScope(scope);
    scrollToContact();
  };

  return (
    <section
      id="pricing"
      className="relative bg-black text-white py-28 sm:py-36 border-t border-zinc-900 overflow-hidden"
    >
      {/* Ambient Radial Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-180 h-105 rounded-full bg-lime-brand/8 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-330 px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-zinc-800">
            <div>
              <p className="text-sm font-medium text-lime-brand mb-3">
                Transparent Engagement Tiers
              </p>
              <h2
                className="font-display font-bold tracking-tight text-white text-balance"
                style={{ fontSize: "clamp(2.25rem, 4vw, 3.75rem)" }}
              >
                Engineering Investment Matrix
              </h2>
            </div>

            {/* Interactive Currency Segmented Control */}
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-900 border border-zinc-800 self-start md:self-auto">
              <button
                type="button"
                onClick={() => {
                  soundscape.playClick();
                  setCurrency("dual");
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  currency === "dual"
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Dual (BDT / USD)
              </button>
              <button
                type="button"
                onClick={() => {
                  soundscape.playClick();
                  setCurrency("bdt");
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  currency === "bdt"
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                BDT (৳)
              </button>
              <button
                type="button"
                onClick={() => {
                  soundscape.playClick();
                  setCurrency("usd");
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  currency === "usd"
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                USD ($)
              </button>
            </div>
          </div>
        </Reveal>

        {/* Tier Cards Matrix */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PRICING_TIERS.map((tier, idx) => (
            <Reveal key={tier.id} delay={idx * 0.08}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className={`relative h-full p-7 sm:p-8 rounded-4xl border flex flex-col justify-between overflow-hidden ${
                  tier.featured
                    ? "bg-zinc-900/85 border-amber-brand/50 shadow-[0_24px_80px_rgba(253,186,33,0.08)]"
                    : "bg-zinc-900/45 border-zinc-800 hover:border-zinc-700"
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 rounded-full blur-[70px] opacity-25"
                  style={{ backgroundColor: tier.accent }}
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-white">
                      {tier.name}
                    </h3>
                    {tier.featured && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-brand">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Recommended</span>
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                    {tier.subtitle}
                  </p>

                  <div className="mt-7 space-y-5 border-t border-zinc-800 pt-6">
                    {tier.items.map((item) => (
                      <div
                        key={item.label}
                        className="pb-4 border-b border-zinc-800/70 last:border-b-0 last:pb-0"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-sm font-semibold text-zinc-100">
                            {item.label}
                          </span>
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-sm">
                          {(currency === "dual" || currency === "bdt") && (
                            <span
                              className="font-semibold"
                              style={{ color: tier.accent }}
                            >
                              {item.bdt}
                            </span>
                          )}
                          {currency === "dual" && (
                            <span className="text-zinc-600">/</span>
                          )}
                          {(currency === "dual" || currency === "usd") && (
                            <span className="text-zinc-200 font-medium">
                              {item.usd}
                            </span>
                          )}
                        </div>

                        <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 relative z-10">
                  <button
                    type="button"
                    onClick={() => handleChooseTier(tier.name)}
                    className="group relative w-full overflow-hidden flex items-center justify-between px-5 py-3.5 rounded-2xl font-semibold text-sm text-black transition-transform active:scale-[0.99]"
                    style={{ backgroundColor: tier.accent }}
                  >
                    <span>Select {tier.name}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Interactive Project Scope & Budget Configurator */}
        <Reveal delay={0.12}>
          <div className="mt-16 p-7 sm:p-10 rounded-4xl bg-zinc-900/65 border border-zinc-800">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-zinc-800">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-brand mb-2">
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Interactive Scope &amp; Budget Configurator</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Assemble Your Custom Engineering Scope
                </h3>
                <p className="mt-2 text-sm text-zinc-400 max-w-2xl">
                  Toggle the architectural modules you need, pick your sprint
                  velocity, and push a structured estimate directly into your
                  inquiry brief.
                </p>
              </div>

              {/* Velocity Toggle */}
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-black border border-zinc-800 self-start lg:self-auto">
                <button
                  type="button"
                  onClick={() => {
                    soundscape.playClick();
                    setVelocity("standard");
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    velocity === "standard"
                      ? "bg-white text-black"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Standard Cadence
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundscape.playSelect();
                    setVelocity("accelerated");
                  }}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    velocity === "accelerated"
                      ? "bg-lime-brand text-black"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>Accelerated Pod</span>
                </button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Selectable Engineering Modules */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ESTIMATOR_MODULES.map((mod) => {
                  const active = selectedModuleIds.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => toggleModule(mod.id)}
                      className={`text-left p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between gap-4 ${
                        active
                          ? "bg-zinc-950 border-lime-brand/80 shadow-[0_0_24px_rgba(140,198,63,0.12)]"
                          : "bg-black/40 border-zinc-800/80 hover:border-zinc-700"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                            {mod.category}
                          </div>
                          <div className="mt-1 font-display text-base font-bold text-white">
                            {mod.name}
                          </div>
                        </div>

                        <span
                          className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                            active
                              ? "bg-lime-brand border-lime-brand text-black"
                              : "border-zinc-700 text-transparent"
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </span>
                      </div>

                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {mod.deliverable}
                      </p>

                      <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono">
                        <span className="text-lime-brand">
                          {(currency === "dual" || currency === "bdt") &&
                            `${formatBdt(mod.bdtMin)}–${formatBdt(mod.bdtMax)}`}
                          {currency === "dual" && " · "}
                          {(currency === "dual" || currency === "usd") &&
                            `${formatUsd(mod.usdMin)}–${formatUsd(mod.usdMax)}`}
                        </span>
                        <span className="text-zinc-500">+{mod.weeks}w</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Live Output Summary Panel */}
              <div className="lg:col-span-4 p-6 sm:p-7 rounded-3xl bg-black border border-zinc-800 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                    <span className="text-xs font-mono text-zinc-400">
                      Live Telemetry Estimate
                    </span>
                    <span className="text-xs font-semibold text-amber-brand">
                      {computedEstimate.picked.length} Module
                      {computedEstimate.picked.length > 1 ? "s" : ""}
                    </span>
                  </div>

                  <div>
                    <div className="text-xs text-zinc-500">
                      Estimated Investment Range
                    </div>
                    {(currency === "dual" || currency === "bdt") && (
                      <div className="mt-1 font-mono text-2xl font-bold text-lime-brand">
                        {computedEstimate.bdtRange} BDT
                      </div>
                    )}
                    {(currency === "dual" || currency === "usd") && (
                      <div className="mt-1 font-mono text-xl font-semibold text-white">
                        {computedEstimate.usdRange} USD
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800">
                    <div>
                      <div className="text-xs text-zinc-500">
                        Target Timeline
                      </div>
                      <div className="mt-1 font-mono text-sm font-semibold text-cyan-brand">
                        {computedEstimate.timelineWeeks}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-zinc-500">Matched Track</div>
                      <div className="mt-1 text-sm font-semibold text-white">
                        {computedEstimate.recommendedTier}
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleLockScope}
                  className="inline-flex items-center justify-between w-full px-5 py-4 rounded-2xl bg-lime-brand text-black font-bold text-sm hover:bg-[#9ee048] transition-colors"
                >
                  <span>Lock Scope &amp; Send Brief</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
