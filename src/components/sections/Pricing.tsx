import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PRICING_TIERS } from '../../data/octesyData';
import { Reveal } from '../ui/Reveal';
import { scrollToContact } from '../../lib/utils';

type CurrencyView = 'dual' | 'bdt' | 'usd';

interface PricingProps {
  onSelectTier: (tierName: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectTier }) => {
  const [currency, setCurrency] = useState<CurrencyView>('dual');

  const handleChooseTier = (tierName: string) => {
    onSelectTier(tierName);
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
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[420px] rounded-full bg-[#8CC63F]/8 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-zinc-800">
            <div>
              <p className="text-sm font-medium text-[#8CC63F] mb-3">Transparent Engagement Tiers</p>
              <h2
                className="font-display font-bold tracking-tight text-white text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.75rem)' }}
              >
                Engineering Investment Matrix
              </h2>
            </div>

            {/* Interactive Currency Segmented Control */}
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-zinc-900 border border-zinc-800 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setCurrency('dual')}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  currency === 'dual'
                    ? 'bg-white text-black'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Dual (BDT / USD)
              </button>
              <button
                type="button"
                onClick={() => setCurrency('bdt')}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  currency === 'bdt'
                    ? 'bg-white text-black'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                BDT (৳)
              </button>
              <button
                type="button"
                onClick={() => setCurrency('usd')}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  currency === 'usd'
                    ? 'bg-white text-black'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                USD ($)
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PRICING_TIERS.map((tier, idx) => (
            <Reveal key={tier.id} delay={idx * 0.08}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className={`relative h-full p-7 sm:p-8 rounded-[32px] border flex flex-col justify-between overflow-hidden ${
                  tier.featured
                    ? 'bg-zinc-900/85 border-[#FDBA21]/50 shadow-[0_24px_80px_rgba(253,186,33,0.08)]'
                    : 'bg-zinc-900/45 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {/* Ambient bottom-right accent glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 rounded-full blur-[70px] opacity-25"
                  style={{ backgroundColor: tier.accent }}
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-white">{tier.name}</h3>
                    {tier.featured && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#FDBA21]">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Recommended</span>
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">{tier.subtitle}</p>

                  {/* Pricing Line Items */}
                  <div className="mt-7 space-y-5 border-t border-zinc-800 pt-6">
                    {tier.items.map((item) => (
                      <div key={item.label} className="pb-4 border-b border-zinc-800/70 last:border-b-0 last:pb-0">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-sm font-semibold text-zinc-100">{item.label}</span>
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-sm">
                          {(currency === 'dual' || currency === 'bdt') && (
                            <span className="font-semibold" style={{ color: tier.accent }}>
                              {item.bdt}
                            </span>
                          )}
                          {currency === 'dual' && <span className="text-zinc-600">/</span>}
                          {(currency === 'dual' || currency === 'usd') && (
                            <span className="text-zinc-200 font-medium">{item.usd}</span>
                          )}
                        </div>

                        <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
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
      </div>
    </section>
  );
};
