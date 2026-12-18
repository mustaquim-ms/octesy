import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  X,
  Copy,
  Check,
  Clock,
  ShieldCheck,
  Globe2,
} from "lucide-react";
import { Magnetic } from "../ui/Magnetic";
import { PRICING_TIERS, type ConfiguredScope } from "../../data/octesyData";
import { scrollToSection } from "../../lib/utils";
import { soundscape } from "../../lib/soundscape";

interface TransformAndContactProps {
  selectedTier: string;
  configuredScope: ConfiguredScope | null;
  onClearScope: () => void;
  onOpenAudit: () => void;
}

const TIMELINE_OPTIONS = [
  "2–4 Weeks",
  "1–2 Months",
  "3+ Months",
  "Ongoing Retainer",
] as const;

const NEXT_STEPS = [
  {
    step: "01",
    title: "Principal Review",
    detail: "Architectural feasibility & stack triage within 24 hours.",
  },
  {
    step: "02",
    title: "Risk & Scope Blueprint",
    detail: "Milestone breakdown, threat posture check, and locked pricing.",
  },
  {
    step: "03",
    title: "Dedicated Pod Kickoff",
    detail: "Staging edge live inside Week 1 with weekly sprint demos.",
  },
];

export const TransformAndContact: React.FC<TransformAndContactProps> = ({
  selectedTier,
  configuredScope,
  onClearScope,
  onOpenAudit,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [0.45, 1]);

  const [tier, setTier] = useState(selectedTier || PRICING_TIERS[1].name);
  const [timeline, setTimeline] = useState<string>("1–2 Months");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (selectedTier) {
      setTier(selectedTier);
    }
  }, [selectedTier]);

  useEffect(() => {
    if (configuredScope) {
      setTier(configuredScope.tier);
      setBrief(configuredScope.summaryText);
      setSubmitted(false);
    }
  }, [configuredScope]);

  const handleCopyEmail = () => {
    soundscape.playSelect();
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("hello@octesy.com").catch(() => {});
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !brief.trim()) {
      setError("Please complete your name, work email, and project brief.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid work email address.");
      return;
    }

    soundscape.playSuccess();
    setSubmitted(true);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--tx", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--ty", `${e.clientY - rect.top}px`);
      }}
      className="group/section relative bg-[#fafafa] text-zinc-950 py-28 sm:py-36 overflow-hidden border-t border-zinc-200"
    >
      {/* Subtle Architectural Micro-Dot Matrix & Radial Cursor Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(24,24,27,0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/section:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(620px circle at var(--tx, 50%) var(--ty, 30%), rgba(140, 198, 63, 0.14), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-330 px-4 sm:px-8">
        {/* Scroll-Linked Monumental Finale Block */}
        <motion.div
          style={{ scale, opacity }}
          className="relative flex flex-col items-center text-center pb-24 border-b border-zinc-200/90"
        >
          <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.22em] text-zinc-500 mb-6">
            <span className="w-6 h-px bg-lime-brand" />
            <span>Ready for Production Engineering</span>
            <span className="w-6 h-px bg-lime-brand" />
          </div>

          <h2
            className="font-display font-extrabold tracking-tight text-zinc-950 leading-[0.88] uppercase text-balance max-w-5xl"
            style={{ fontSize: "clamp(3.25rem, 8.2vw, 7rem)" }}
          >
            Transform Your{" "}
            <span className="relative inline-block italic text-lime-brand">
              Octesy.
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 right-0 h-1 bg-lime-brand/40 rounded-full"
              />
            </span>
          </h2>

          <p className="mt-7 text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed">
            Partner directly with our Dhaka-to-global engineering collective to
            ship hardened cloud systems, spatial web platforms, or zero-trust
            audits.
          </p>

          {/* Sculptural Magnetic Dual-Ring Orbital CTA */}
          <div className="mt-14 relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute w-72 h-72 sm:w-84 sm:h-84 rounded-full border border-dashed border-zinc-300 animate-orbit-slow pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute w-60 h-60 sm:w-68 sm:h-68 rounded-full border border-zinc-300/70 animate-orbit-reverse pointer-events-none"
            />
            <Magnetic strength={0.22}>
              <button
                type="button"
                onClick={() => {
                  soundscape.playSelect();
                  scrollToSection("contact-form-panel");
                }}
                className="group relative w-48 h-48 sm:w-52 sm:h-52 rounded-full bg-zinc-950 text-white flex flex-col items-center justify-center p-6 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime-brand"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-lime-brand scale-0 group-hover:scale-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <span className="relative z-10 font-mono text-[10px] tracking-[0.2em] uppercase text-lime-brand group-hover:text-black/70 transition-colors mb-1.5">
                  Initiate Sprint
                </span>
                <span className="relative z-10 font-display text-lg font-extrabold tracking-tight uppercase group-hover:text-black transition-colors text-center leading-tight">
                  Start Your Project
                </span>
                <ArrowUpRight className="relative z-10 mt-2.5 w-5 h-5 text-lime-brand group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </button>
            </Magnetic>
          </div>

          {/* Balanced 3-Column Readiness Strip */}
          <div className="mt-16 w-full max-w-4xl grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 border border-zinc-200 rounded-2xl bg-white/85 shadow-sm">
            <div className="px-6 py-4 flex items-center justify-center gap-3 text-left">
              <Clock className="w-4 h-4 text-lime-brand shrink-0" />
              <div>
                <div className="text-xs font-bold text-zinc-950">
                  &lt; 24h Architect Reply
                </div>
                <div className="text-[11px] text-zinc-500">
                  Direct CTO / Principal triage
                </div>
              </div>
            </div>
            <div className="px-6 py-4 flex items-center justify-center gap-3 text-left">
              <ShieldCheck className="w-4 h-4 text-amber-brand shrink-0" />
              <div>
                <div className="text-xs font-bold text-zinc-950">
                  NDA &amp; Zero-Trust Ready
                </div>
                <div className="text-[11px] text-zinc-500">
                  Strict IP protection from day one
                </div>
              </div>
            </div>
            <div className="px-6 py-4 flex items-center justify-center gap-3 text-left">
              <Globe2 className="w-4 h-4 text-cyan-brand shrink-0" />
              <div>
                <div className="text-xs font-bold text-zinc-950">
                  Dhaka · APAC · EU · US
                </div>
                <div className="text-[11px] text-zinc-500">
                  Synchronized async sprint overlaps
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact & High-Contrast Obsidian Intake Console */}
        <div id="contact" className="pt-20 sm:pt-24">
          <div
            id="contact-form-panel"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            {/* Left Editorial Desk & 3-Step Intake Roadmap */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-sm font-medium text-[#649623] mb-3">
                  Direct Engineering Intake
                </p>
                <h3
                  className="font-display font-bold tracking-tight text-zinc-950 text-balance leading-[1.05]"
                  style={{ fontSize: "clamp(2rem, 3.4vw, 3rem)" }}
                >
                  Scope Your Architecture
                </h3>
                <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed">
                  Share your product goals, target launch window, or security
                  requirements. Every brief goes straight to a principal systems
                  architect—never an automated sales queue.
                </p>
              </div>

              {/* Direct Contact & Instant Copy Desk Card */}
              <div className="p-6 rounded-3xl bg-white border border-zinc-200/90 shadow-sm space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-zinc-500">
                      Direct Engineering Desk
                    </div>
                    <div className="mt-1 font-mono text-base font-semibold text-zinc-950">
                      hello@octesy.com
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-100 hover:bg-zinc-950 hover:text-white text-xs font-mono font-medium text-zinc-800 transition-colors"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-lime-brand" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="pt-4 border-t border-zinc-100 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-600">
                  <span>Dhaka, Bangladesh · Global Remote Delivery</span>
                  <button
                    type="button"
                    onClick={() => {
                      soundscape.playClick();
                      onOpenAudit();
                    }}
                    className="font-semibold text-zinc-950 hover:text-[#649623] underline underline-offset-4 transition-colors"
                  >
                    Open 360° Audit →
                  </button>
                </div>
              </div>

              {/* What Happens Next Vertical Track */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                  Post-Submission Protocol
                </div>
                <div className="space-y-3">
                  {NEXT_STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="flex items-start gap-4 p-4 rounded-2xl bg-white/80 border border-zinc-200/80"
                    >
                      <span className="font-mono text-xs font-bold text-[#649623] pt-0.5 shrink-0">
                        {item.step}
                      </span>
                      <div>
                        <div className="text-sm font-bold text-zinc-950">
                          {item.title}
                        </div>
                        <div className="mt-0.5 text-xs text-zinc-600">
                          {item.detail}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right High-Contrast Obsidian Command Form */}
            <div className="lg:col-span-7">
              <div className="p-7 sm:p-10 rounded-4xl bg-[#0a0c10] text-white border border-zinc-800 shadow-[0_32px_90px_rgba(9,11,15,0.16)]">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="contact-success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="py-12 text-center space-y-5"
                    >
                      <div className="mx-auto w-16 h-16 rounded-2xl bg-lime-brand/20 border border-lime-brand/40 flex items-center justify-center text-lime-brand">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h4 className="font-display text-2xl sm:text-3xl font-bold text-white">
                        Project Brief Logged
                      </h4>
                      <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
                        Thank you,{" "}
                        <span className="font-semibold text-white">{name}</span>
                        . Our architects have queued your{" "}
                        <span className="font-semibold text-lime-brand">
                          {tier}
                        </span>{" "}
                        ({timeline}) brief and will respond to{" "}
                        <span className="font-mono text-white">{email}</span>{" "}
                        within one business day.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          soundscape.playClick();
                          setSubmitted(false);
                          setName("");
                          setEmail("");
                          setBrief("");
                        }}
                        className="mt-4 px-6 py-3 rounded-xl bg-white text-black text-xs font-bold hover:bg-lime-brand transition-colors"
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
                      className="space-y-6"
                      noValidate
                    >
                      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                        <span className="font-mono text-xs text-lime-brand">
                          Architecture Brief Console
                        </span>
                        <span className="font-mono text-xs text-zinc-500">
                          Encrypted Intake
                        </span>
                      </div>

                      {configuredScope && (
                        <div className="p-4 rounded-2xl bg-zinc-900/90 border border-lime-brand/40 flex items-start justify-between gap-4">
                          <div className="space-y-1">
                            <div className="text-xs font-mono text-lime-brand">
                              Attached Scope Estimate ·{" "}
                              {configuredScope.timelineWeeks}
                            </div>
                            <div className="text-xs text-zinc-200">
                              {configuredScope.modules.join(" + ")}
                            </div>
                            <div className="font-mono text-xs text-zinc-400">
                              {configuredScope.bdtRange} /{" "}
                              {configuredScope.usdRange}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              soundscape.playClick();
                              onClearScope();
                            }}
                            aria-label="Clear attached scope estimate"
                            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      {/* Engagement Tier */}
                      <div>
                        <label className="block text-xs font-semibold text-zinc-300 mb-2.5">
                          Engagement Track
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {PRICING_TIERS.map((t) => (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => {
                                soundscape.playClick();
                                setTier(t.name);
                              }}
                              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                                tier === t.name
                                  ? "bg-lime-brand text-black border-lime-brand"
                                  : "bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-600 hover:text-white"
                              }`}
                            >
                              {t.name}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Target Window Selector */}
                      <div>
                        <label className="block text-xs font-semibold text-zinc-300 mb-2.5">
                          Target Delivery Window
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {TIMELINE_OPTIONS.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                soundscape.playClick();
                                setTimeline(opt);
                              }}
                              className={`px-3 py-2 rounded-xl text-xs font-mono border transition-colors ${
                                timeline === opt
                                  ? "bg-white text-black border-white font-semibold"
                                  : "bg-zinc-900/70 text-zinc-400 border-zinc-800 hover:border-zinc-600 hover:text-white"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-semibold text-zinc-300 mb-1.5"
                          >
                            Full Name
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Amina Rahman"
                            className="w-full px-4 py-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-lime-brand transition-colors"
                            required
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-semibold text-zinc-300 mb-1.5"
                          >
                            Work Email
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="amina@company.com"
                            className="w-full px-4 py-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-lime-brand transition-colors"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-brief"
                          className="block text-xs font-semibold text-zinc-300 mb-1.5"
                        >
                          Project Scope &amp; Objectives
                        </label>
                        <textarea
                          id="contact-brief"
                          rows={4}
                          value={brief}
                          onChange={(e) => setBrief(e.target.value)}
                          placeholder="Outline your system architecture goals, existing stack, or security priorities..."
                          className="w-full px-4 py-3.5 rounded-xl bg-zinc-900/90 border border-zinc-800 text-white placeholder:text-zinc-600 text-sm focus:outline-none focus:border-lime-brand transition-colors resize-none"
                          required
                        />
                      </div>

                      {error && (
                        <p
                          role="alert"
                          className="text-xs font-medium text-red-400"
                        >
                          {error}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="group/submit relative w-full overflow-hidden py-4 px-6 rounded-xl bg-lime-brand text-black font-bold text-sm flex items-center justify-between hover:bg-[#9ee048] transition-colors"
                      >
                        <span>Send Project Brief</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/submit:translate-x-1" />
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
