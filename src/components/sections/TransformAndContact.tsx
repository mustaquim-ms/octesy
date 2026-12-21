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
  Loader2,
} from "lucide-react";
import { Magnetic } from "../ui/Magnetic";
import { PRICING_TIERS, type ConfiguredScope } from "../../data/octesyData";
import { scrollToSection } from "../../lib/utils";
import { soundscape } from "../../lib/soundscape";
import { submitContactInquiry } from "../../lib/api";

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

  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [0.45, 1]);

  const [tier, setTier] = useState(selectedTier || PRICING_TIERS[1].name);
  const [timeline, setTimeline] = useState<string>("1–2 Months");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brief, setBrief] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [receiptId, setReceiptId] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (selectedTier) setTier(selectedTier);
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

  const handleSubmit = async (e: React.FormEvent) => {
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

    if (brief.trim().length < 10) {
      setError(
        "Please share at least a short sentence describing your project.",
      );
      return;
    }

    setSubmitting(true);
    try {
      const receipt = await submitContactInquiry({
        name: name.trim(),
        email: email.trim(),
        tier,
        timeline,
        brief: brief.trim(),
      });
      setReceiptId(receipt.id);
      soundscape.playSuccess();
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not reach the server. Please email hello@octesy.com directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative bg-[#070709] text-[#FAF9F6] py-28 sm:py-36 overflow-hidden border-t border-[#F5F4F0]/12"
    >
      {/* Monumental Editorial CTA */}
      <div className="relative z-10 mx-auto max-w-330 px-4 sm:px-8 text-center">
        <motion.div style={{ scale, opacity }}>
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#8E8A80] mb-5">
            Ready for Production Engineering
          </p>

          <h2
            className="font-garet font-bold tracking-tight uppercase leading-[0.94] text-[#FAF9F6] text-balance"
            style={{ fontSize: "clamp(2.5rem, 6.8vw, 6.2rem)" }}
          >
            Transform
            <br />
            Your{" "}
            <span className="inline-flex">
              <span className="text-octe">OCTE</span>
              <span className="text-sy">SY</span>
            </span>
            <span className="text-[#FAF9F6]">.</span>
          </h2>

          <p className="mt-6 text-sm sm:text-base text-[#C9C4B8] max-w-xl mx-auto leading-relaxed">
            Partner directly with our Dhaka-to-global engineering collective to
            ship hardened cloud systems, digital products, and zero-trust
            audits.
          </p>

          <div className="mt-12 flex justify-center">
            <Magnetic strength={0.22}>
              <button
                type="button"
                onClick={() => {
                  soundscape.playSelect();
                  scrollToSection("contact-form-panel");
                }}
                className="group relative w-40 h-40 sm:w-44 sm:h-44 rounded-full bg-[#FAF9F6] text-[#070709] flex flex-col items-center justify-center gap-2 font-garet font-bold text-xs tracking-wider uppercase hover:bg-[#E8E3D5] transition-colors cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-full border border-[#F5F4F0]/18 group-hover:scale-110 transition-transform duration-500"
                />
                <span>Start Your</span>
                <span>Project</span>
                <ArrowRight className="w-4 h-4 mt-1 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </Magnetic>
          </div>
        </motion.div>
      </div>

      {/* Contact Intake Console */}
      <div
        id="contact"
        className="relative z-10 mx-auto max-w-330 px-4 sm:px-8 mt-24 pt-20 border-t border-[#F5F4F0]/14"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative & Direct Contact */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-3">
                Direct Engineering Intake
              </p>
              <h3 className="font-garet text-3xl sm:text-4xl font-bold text-[#FAF9F6] tracking-tight leading-[1.08]">
                Scope Your Architecture
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#C9C4B8] leading-relaxed">
                Share your target timeline, technical scope, or security
                requirements. A principal architect responds within one business
                day.
              </p>
            </div>

            <div className="space-y-4 border-t border-[#F5F4F0]/14 pt-6">
              {NEXT_STEPS.map((ns) => (
                <div key={ns.step} className="flex items-start gap-4">
                  <span className="font-mono text-xs text-[#E8E3D5] mt-0.5">
                    {ns.step}
                  </span>
                  <div>
                    <div className="font-garet font-bold text-sm text-[#FAF9F6]">
                      {ns.title}
                    </div>
                    <p className="text-xs text-[#8E8A80] leading-relaxed mt-0.5">
                      {ns.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#111115] border border-[#F5F4F0]/16 p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-mono text-[#8E8A80] uppercase tracking-wider">
                    Direct Engineering Desk
                  </div>
                  <div className="mt-1 font-mono text-sm font-semibold text-[#FAF9F6]">
                    hello@octesy.com
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#F5F4F0]/18 text-[11px] font-mono text-[#E8E3D5] hover:bg-[#FAF9F6] hover:text-[#070709] transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedEmail ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="pt-4 border-t border-[#F5F4F0]/12 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px] text-[#C9C4B8]">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#8E8A80]" />
                  <span>&lt;24h Reply</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8E8A80]" />
                  <span>NDA Ready</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Globe2 className="w-3.5 h-3.5 text-[#8E8A80]" />
                  <span>Global Edge</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundscape.playClick();
                  onOpenAudit();
                }}
                className="w-full inline-flex items-center justify-between pt-3 border-t border-[#F5F4F0]/12 text-xs font-mono text-[#E8E3D5] hover:text-[#FAF9F6] cursor-pointer"
              >
                <span>
                  Need a live Security &amp; Speed check first? Open 360° Audit
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Form Panel */}
          <div id="contact-form-panel" className="lg:col-span-7">
            <div className="rounded-2xl bg-[#111115] border border-[#F5F4F0]/18 p-6 sm:p-9">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center space-y-5"
                  >
                    <div className="mx-auto w-14 h-14 rounded-full border border-[#F5F4F0]/28 bg-[#070709] flex items-center justify-center text-[#FAF9F6]">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-[#E8E3D5] uppercase tracking-[0.18em]">
                        Received · Ref {receiptId}
                      </div>
                      <h4 className="mt-2 font-garet text-2xl sm:text-3xl font-bold text-[#FAF9F6]">
                        Project Brief Logged
                      </h4>
                      <p className="mt-3 text-sm text-[#C9C4B8] max-w-md mx-auto leading-relaxed">
                        Thank you,{" "}
                        <span className="text-[#FAF9F6] font-semibold">
                          {name}
                        </span>
                        . A principal architect will follow up at{" "}
                        <span className="text-[#FAF9F6] font-mono">
                          {email}
                        </span>{" "}
                        within one business day.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setBrief("");
                        setReceiptId("");
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#F5F4F0]/22 text-xs font-mono text-[#E8E3D5] hover:bg-[#FAF9F6] hover:text-[#070709] transition-colors cursor-pointer"
                    >
                      Send Another Brief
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
                    {configuredScope && (
                      <div className="flex items-start justify-between gap-3 p-4 rounded-xl bg-[#070709] border border-[#F5F4F0]/18">
                        <div className="text-xs text-[#C9C4B8]">
                          <span className="font-mono text-[#E8E3D5]">
                            Scope Loaded:{" "}
                          </span>
                          {configuredScope.tier} ·{" "}
                          {configuredScope.timelineWeeks} ·{" "}
                          {configuredScope.usdRange}
                        </div>
                        <button
                          type="button"
                          onClick={onClearScope}
                          aria-label="Clear configured scope"
                          className="text-[#8E8A80] hover:text-[#FAF9F6] cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}

                    {/* Engagement Tier */}
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#8E8A80] mb-2.5">
                        Engagement Tier
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {PRICING_TIERS.map((t) => {
                          const active = tier === t.name;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => {
                                soundscape.playClick();
                                setTier(t.name);
                              }}
                              className={`px-4 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                                active
                                  ? "bg-[#FAF9F6] text-[#070709] border-[#FAF9F6]"
                                  : "bg-[#070709] text-[#C9C4B8] border-[#F5F4F0]/14 hover:border-[#F5F4F0]/35"
                              }`}
                            >
                              {t.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Timeline */}
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#8E8A80] mb-2.5">
                        Target Timeline
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {TIMELINE_OPTIONS.map((opt) => {
                          const active = timeline === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                soundscape.playClick();
                                setTimeline(opt);
                              }}
                              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
                                active
                                  ? "bg-[#E8E3D5] text-[#070709] border-[#E8E3D5] font-semibold"
                                  : "bg-[#070709] text-[#8E8A80] border-[#F5F4F0]/12 hover:text-[#FAF9F6]"
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#8E8A80] mb-2"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Amina Rahman"
                          className="w-full px-4 py-3 rounded-xl bg-[#070709] border border-[#F5F4F0]/16 text-sm text-[#FAF9F6] placeholder:text-[#5E5B54] focus:outline-none focus:border-[#FAF9F6]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#8E8A80] mb-2"
                        >
                          Work Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="amina@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-[#070709] border border-[#F5F4F0]/16 text-sm text-[#FAF9F6] placeholder:text-[#5E5B54] focus:outline-none focus:border-[#FAF9F6]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-brief"
                        className="block text-[11px] font-mono uppercase tracking-[0.14em] text-[#8E8A80] mb-2"
                      >
                        Project Scope &amp; Objectives
                      </label>
                      <textarea
                        id="contact-brief"
                        rows={4}
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        placeholder="Outline your system architecture goals, timeline, or security priorities..."
                        className="w-full px-4 py-3 rounded-xl bg-[#070709] border border-[#F5F4F0]/16 text-sm text-[#FAF9F6] placeholder:text-[#5E5B54] focus:outline-none focus:border-[#FAF9F6] resize-none"
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="text-xs font-mono text-[#E8E3D5] bg-[#070709] border border-[#F5F4F0]/25 rounded-lg px-3.5 py-2.5"
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#FAF9F6] text-[#070709] text-sm font-bold hover:bg-[#E8E3D5] disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting Brief...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Project Brief</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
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
