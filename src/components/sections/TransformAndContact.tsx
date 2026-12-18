import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Cpu, Zap, CheckCircle2, ArrowRight } from 'lucide-react';
import { Magnetic } from '../ui/Magnetic';
import { PRICING_TIERS } from '../../data/octesyData';
import { scrollToSection } from '../../lib/utils';

interface TransformAndContactProps {
  selectedTier: string;
  onOpenAudit: () => void;
}

export const TransformAndContact: React.FC<TransformAndContactProps> = ({
  selectedTier,
  onOpenAudit,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [0.35, 1]);

  const [tier, setTier] = useState(selectedTier || PRICING_TIERS[1].name);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedTier) {
      setTier(selectedTier);
    }
  }, [selectedTier]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !brief.trim()) {
      setError('Please complete your name, work email, and project brief.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <section
      ref={containerRef}
      className="relative bg-white text-zinc-950 py-28 sm:py-36 overflow-hidden"
    >
      {/* Subtle architectural background icons */}
      <Cpu
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-20 left-12 w-24 h-24 text-zinc-200/70"
        strokeWidth={1}
      />
      <Zap
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-28 right-16 w-20 h-20 text-zinc-200/70"
        strokeWidth={1}
      />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        {/* Scroll-Linked Manifesto Block */}
        <motion.div
          style={{ scale, opacity }}
          className="flex flex-col items-center text-center pb-24 border-b border-zinc-200"
        >
          <p className="text-sm font-medium text-zinc-500 mb-5">
            Ready for Production Engineering
          </p>

          <h2
            className="font-display font-extrabold tracking-tight text-zinc-950 leading-[0.9] uppercase text-balance"
            style={{ fontSize: 'clamp(3rem, 8.5vw, 7.25rem)' }}
          >
            Transform Your{' '}
            <span className="italic text-[#8CC63F]">Octesy.</span>
          </h2>

          <p className="mt-6 text-base sm:text-lg text-zinc-600 max-w-xl leading-relaxed">
            Partner directly with our Dhaka-to-global engineering collective to ship hardened cloud
            systems, spatial web platforms, or zero-trust audits.
          </p>

          {/* Magnetic Circular Orbital CTA */}
          <div className="mt-14 relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-dashed border-zinc-300 animate-orbit-slow pointer-events-none"
            />
            <Magnetic strength={0.22}>
              <button
                type="button"
                onClick={() => scrollToSection('contact-form-panel')}
                className="group relative w-52 h-52 sm:w-56 sm:h-56 rounded-full bg-zinc-950 text-white flex flex-col items-center justify-center p-6 overflow-hidden shadow-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#8CC63F]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[#8CC63F] scale-0 group-hover:scale-100 transition-transform duration-500 ease-out"
                />
                <span className="relative z-10 font-display text-lg font-bold tracking-tight uppercase group-hover:text-black transition-colors text-center">
                  Start Your Project
                </span>
                <ArrowRight className="relative z-10 mt-2 w-5 h-5 group-hover:text-black group-hover:translate-x-1 transition-all" />
              </button>
            </Magnetic>
          </div>
        </motion.div>

        {/* Contact & Project Intake Console */}
        <div id="contact" className="pt-20">
          <div
            id="contact-form-panel"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
          >
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#8CC63F] mb-3">Direct Engineering Intake</p>
              <h3
                className="font-display font-bold tracking-tight text-zinc-950 text-balance"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                Scope Your Architecture
              </h3>
              <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
                Share your target timeline, technical scope, or security requirements. A principal
                architect responds within one business day.
              </p>

              <div className="mt-8 p-6 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-4">
                <div>
                  <div className="text-xs text-zinc-500">Direct Engineering Desk</div>
                  <div className="mt-1 font-mono text-sm font-medium text-zinc-950">
                    hello@octesy.com
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500">Origin & Edge Operations</div>
                  <div className="mt-1 text-sm font-medium text-zinc-950">
                    Dhaka, Bangladesh · Global Remote Delivery
                  </div>
                </div>
                <div className="pt-2 border-t border-zinc-200">
                  <button
                    type="button"
                    onClick={onOpenAudit}
                    className="text-xs font-semibold text-zinc-950 hover:text-[#8CC63F] underline underline-offset-4 transition-colors"
                  >
                    Need a rapid security & SEO diagnostic first? Open 360° Audit →
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-7 sm:p-10 rounded-3xl bg-zinc-50 border border-zinc-200">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="contact-success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="py-10 text-center space-y-4"
                    >
                      <div className="mx-auto w-14 h-14 rounded-2xl bg-[#8CC63F]/20 flex items-center justify-center text-[#5f8f22]">
                        <CheckCircle2 className="w-7 h-7" />
                      </div>
                      <h4 className="font-display text-2xl font-bold text-zinc-950">
                        Project Brief Received
                      </h4>
                      <p className="text-sm text-zinc-600 max-w-md mx-auto leading-relaxed">
                        Thank you, <span className="font-semibold text-zinc-950">{name}</span>. Our
                        architects have logged your <span className="font-semibold">{tier}</span>{' '}
                        inquiry and will reach out to{' '}
                        <span className="font-mono text-zinc-950">{email}</span> within 24 hours.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setEmail('');
                          setBrief('');
                        }}
                        className="mt-4 px-5 py-2.5 rounded-xl bg-zinc-950 text-white text-xs font-semibold hover:bg-zinc-800 transition-colors"
                      >
                        Send Another Inquiry
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="contact-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                      noValidate
                    >
                      {/* Tier Selector Pills (Functional Buttons) */}
                      <div>
                        <label className="block text-xs font-semibold text-zinc-700 mb-2">
                          Engagement Tier
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {PRICING_TIERS.map((t) => (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => setTier(t.name)}
                              className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors ${
                                tier === t.name
                                  ? 'bg-zinc-950 text-white border-zinc-950'
                                  : 'bg-white text-zinc-700 border-zinc-300 hover:border-zinc-950'
                              }`}
                            >
                              {t.name}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="contact-name" className="block text-xs font-semibold text-zinc-700 mb-1.5">
                            Full Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Amina Rahman"
                            className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-300 text-zinc-950 text-sm focus:outline-none focus:border-zinc-950"
                            required
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-email" className="block text-xs font-semibold text-zinc-700 mb-1.5">
                            Work Email
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="amina@company.com"
                            className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-300 text-zinc-950 text-sm focus:outline-none focus:border-zinc-950"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-brief" className="block text-xs font-semibold text-zinc-700 mb-1.5">
                          Project Scope & Objectives
                        </label>
                        <textarea
                          id="contact-brief"
                          rows={4}
                          value={brief}
                          onChange={(e) => setBrief(e.target.value)}
                          placeholder="Outline your system architecture goals, timeline, or security priorities..."
                          className="w-full px-4 py-3 rounded-xl bg-white border border-zinc-300 text-zinc-950 text-sm focus:outline-none focus:border-zinc-950 resize-none"
                          required
                        />
                      </div>

                      {error && (
                        <p role="alert" className="text-xs font-medium text-red-600">
                          {error}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="w-full py-4 rounded-xl bg-zinc-950 text-white font-semibold text-sm hover:bg-[#8CC63F] hover:text-black transition-colors"
                      >
                        Send Project Brief
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
