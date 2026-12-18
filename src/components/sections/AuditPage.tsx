import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Server, Globe, ArrowLeft, CheckCircle2, MessageCircle } from 'lucide-react';
import { AUDIT_DELIVERABLES } from '../../data/octesyData';

interface AuditPageProps {
  onBackHome: () => void;
}

type AuditScope = 'Cyber Security' | 'Infrastructure' | 'Global SEO';

const SCOPE_OPTIONS: {
  id: AuditScope;
  title: string;
  description: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    id: 'Cyber Security',
    title: 'Cyber Security',
    description: 'Endpoint exposure, TLS posture & auth boundary testing.',
    icon: Shield,
  },
  {
    id: 'Infrastructure',
    title: 'Infrastructure',
    description: 'Edge routing, TTFB latency & cloud bottleneck diagnostics.',
    icon: Server,
  },
  {
    id: 'Global SEO',
    title: 'Global SEO',
    description: 'Core Web Vitals, schema structure & competitive index.',
    icon: Globe,
  },
];

export const AuditPage: React.FC<AuditPageProps> = ({ onBackHome }) => {
  const [selectedScopes, setSelectedScopes] = useState<AuditScope[]>(['Cyber Security']);
  const [formData, setFormData] = useState({
    fullName: '',
    designation: '',
    companyName: '',
    companyEmail: '',
    companyUrl: '',
    whatsappNumber: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleScope = (scope: AuditScope) => {
    setSelectedScopes((prev) =>
      prev.includes(scope)
        ? prev.length > 1
          ? prev.filter((s) => s !== scope)
          : prev
        : [...prev, scope]
    );
  };

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const { fullName, designation, companyName, companyEmail, companyUrl, whatsappNumber } = formData;
    if (
      !fullName.trim() ||
      !designation.trim() ||
      !companyName.trim() ||
      !companyEmail.trim() ||
      !companyUrl.trim() ||
      !whatsappNumber.trim()
    ) {
      setError('All six organization fields are required to initiate your 360° diagnostic.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(companyEmail.trim())) {
      setError('Please enter a valid company email address.');
      return;
    }

    if (!/^(https?:\/\/)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(companyUrl.trim())) {
      setError('Please enter a valid company domain or URL (e.g., https://example.com).');
      return;
    }

    if (whatsappNumber.replace(/\D/g, '').length < 8) {
      setError('Please include a valid WhatsApp number with country code.');
      return;
    }

    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Octesy, I just requested a 360° Digital Health Check for ${formData.companyName} (${formData.companyUrl}) covering: ${selectedScopes.join(', ')}.`
  );

  return (
    <section className="relative min-h-screen bg-black text-white pt-32 pb-28 overflow-hidden">
      {/* Soft Radial Ambient Glows ONLY (no background grid lines) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[620px] h-[620px] rounded-full bg-[#8CC63F]/12 blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/5 w-[520px] h-[520px] rounded-full bg-[#00D1FF]/8 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Octesy Overview</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: The Hook & Deliverables */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#8CC63F] mb-3">
                Comprehensive Digital Health Check
              </p>
              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[0.95] uppercase text-balance"
                style={{ fontSize: 'clamp(2.75rem, 5vw, 4.75rem)' }}
              >
                360° Audit
              </h1>
              <p className="mt-5 text-base text-zinc-400 leading-relaxed">
                Receive an engineering-grade security, infrastructure latency, and search visibility
                assessment of your production platform—compiled by senior Octesy specialists in
                24–48 hours.
              </p>
            </div>

            <div className="p-6 sm:p-7 rounded-3xl bg-zinc-950/90 border border-zinc-800 space-y-5">
              <h2 className="font-display text-lg font-semibold text-white">
                Audit Deliverables Included
              </h2>

              <div className="space-y-4">
                {AUDIT_DELIVERABLES.map((item) => (
                  <div
                    key={item.index}
                    className="pb-4 border-b border-zinc-800/80 last:border-b-0 last:pb-0"
                  >
                    <div className="font-display text-sm font-semibold text-white">
                      {item.index}. {item.title}
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Audit Intake Console */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-3xl bg-zinc-950/90 border border-zinc-800 shadow-2xl">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="audit-success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-10 text-center space-y-6"
                  >
                    <div className="mx-auto w-16 h-16 rounded-2xl bg-[#8CC63F]/20 border border-[#8CC63F]/40 flex items-center justify-center text-[#8CC63F]">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                        360° Audit Scheduled
                      </h2>
                      <p className="mt-3 text-sm sm:text-base text-zinc-300 max-w-lg mx-auto leading-relaxed">
                        Your diagnostic request for{' '}
                        <span className="font-semibold text-white">{formData.companyName}</span> is
                        queued across{' '}
                        <span className="text-[#8CC63F] font-medium">
                          {selectedScopes.join(', ')}
                        </span>
                        . Expect your 360° Traffic-Light PDF Report via WhatsApp within 24–48 hours.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                      <a
                        href={`https://wa.me/8801700000000?text=${whatsappText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-[#8CC63F] text-black font-semibold text-sm hover:bg-[#9ee048] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Open WhatsApp Signal</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="px-6 py-4 rounded-2xl border border-zinc-700 text-zinc-300 hover:text-white text-sm font-medium transition-colors"
                      >
                        Submit Another Domain
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="audit-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-8"
                    noValidate
                  >
                    {/* Step 1: Clickable Scope Tiles (No Dropdowns) */}
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <label className="text-sm font-semibold text-white">
                          Step 1. Select Audit Scope
                        </label>
                        <span className="text-xs text-zinc-400">Select one or more tracks</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {SCOPE_OPTIONS.map((opt) => {
                          const Icon = opt.icon;
                          const selected = selectedScopes.includes(opt.id);
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => toggleScope(opt.id)}
                              className={`text-left p-4 rounded-2xl border transition-all ${
                                selected
                                  ? 'bg-white text-black border-white'
                                  : 'bg-black/60 text-white border-zinc-800 hover:border-zinc-600'
                              }`}
                            >
                              <Icon
                                className={`w-5 h-5 mb-3 ${
                                  selected ? 'text-black' : 'text-[#8CC63F]'
                                }`}
                              />
                              <div className="font-display text-sm font-bold">{opt.title}</div>
                              <div
                                className={`mt-1 text-xs leading-relaxed ${
                                  selected ? 'text-zinc-700' : 'text-zinc-400'
                                }`}
                              >
                                {opt.description}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 2: 6 Separate Required Inputs */}
                    <div>
                      <label className="block text-sm font-semibold text-white mb-3">
                        Step 2. Organization & Delivery Details
                      </label>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="audit-fullname" className="block text-xs text-zinc-400 mb-1.5">
                            Full Name
                          </label>
                          <input
                            id="audit-fullname"
                            type="text"
                            value={formData.fullName}
                            onChange={(e) => updateField('fullName', e.target.value)}
                            placeholder="Tariq Ahmed"
                            className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-zinc-800 text-white text-base focus:outline-none focus:border-[#8CC63F]"
                            required
                          />
                        </div>

                        <div>
                          <label htmlFor="audit-designation" className="block text-xs text-zinc-400 mb-1.5">
                            Designation
                          </label>
                          <input
                            id="audit-designation"
                            type="text"
                            value={formData.designation}
                            onChange={(e) => updateField('designation', e.target.value)}
                            placeholder="CTO / Head of Engineering"
                            className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-zinc-800 text-white text-base focus:outline-none focus:border-[#8CC63F]"
                            required
                          />
                        </div>

                        <div>
                          <label htmlFor="audit-company" className="block text-xs text-zinc-400 mb-1.5">
                            Company Name
                          </label>
                          <input
                            id="audit-company"
                            type="text"
                            value={formData.companyName}
                            onChange={(e) => updateField('companyName', e.target.value)}
                            placeholder="Meridian Fintech Ltd."
                            className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-zinc-800 text-white text-base focus:outline-none focus:border-[#8CC63F]"
                            required
                          />
                        </div>

                        <div>
                          <label htmlFor="audit-email" className="block text-xs text-zinc-400 mb-1.5">
                            Company Email
                          </label>
                          <input
                            id="audit-email"
                            type="email"
                            value={formData.companyEmail}
                            onChange={(e) => updateField('companyEmail', e.target.value)}
                            placeholder="tariq@meridian.io"
                            className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-zinc-800 text-white text-base focus:outline-none focus:border-[#8CC63F]"
                            required
                          />
                        </div>

                        <div>
                          <label htmlFor="audit-url" className="block text-xs text-zinc-400 mb-1.5">
                            Company URL
                          </label>
                          <input
                            id="audit-url"
                            type="url"
                            value={formData.companyUrl}
                            onChange={(e) => updateField('companyUrl', e.target.value)}
                            placeholder="https://meridian.io"
                            className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-zinc-800 text-white text-base focus:outline-none focus:border-[#8CC63F]"
                            required
                          />
                        </div>

                        <div>
                          <label htmlFor="audit-whatsapp" className="block text-xs text-zinc-400 mb-1.5">
                            WhatsApp Number
                          </label>
                          <input
                            id="audit-whatsapp"
                            type="tel"
                            value={formData.whatsappNumber}
                            onChange={(e) => updateField('whatsappNumber', e.target.value)}
                            placeholder="+880 1700 000000"
                            className="w-full px-4 py-3.5 rounded-xl bg-black/60 border border-zinc-800 text-white text-base focus:outline-none focus:border-[#8CC63F]"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    {error && (
                      <p role="alert" className="text-sm font-medium text-red-400">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-4 rounded-2xl bg-[#8CC63F] text-black font-bold text-sm tracking-wide uppercase hover:bg-[#9ee048] transition-colors"
                    >
                      Submit Audit Request
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
