"use client";
import Navbar from "@/components/ui/Navbar";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  MessageCircle,
  MousePointer2,
  Network,
  ShieldAlert,
  Target,
} from "lucide-react";
import React, { useState } from "react";

const FOCUS_AREAS = [
  { id: "security", label: "Cyber Security", icon: ShieldAlert },
  { id: "network", label: "Infrastructure", icon: Network },
  { id: "seo", label: "Global SEO", icon: Globe },
];

export default function AuditPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedFocus, setSelectedFocus] = useState("security");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 2500);
  };

  return (
    <main className="bg-black min-h-screen text-white selection:bg-[#8CC63F] selection:text-black">
      <Navbar />

      {/* AMBIENT DEPTH GLOWS */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#8CC63F]/5 blur-[140px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/5 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 pt-44 pb-32 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-20 items-start">
            {/* LEFT: THE HOOK (2 Columns) */}
            <div className="lg:col-span-2 space-y-12">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 text-[#8CC63F] font-bold text-[10px] uppercase tracking-[0.5em]">
                  <Target size={14} /> Diagnostic genesis
                </div>
                <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8]">
                  360° <br />
                  <span className="text-[#8CC63F]">Audit</span>
                </h1>
                <p className="text-zinc-400 text-xl leading-relaxed max-w-sm">
                  Identify critical vulnerabilities in your infrastructure
                  before they become liabilities.
                </p>
              </motion.div>

              <div className="p-10 rounded-[40px] bg-white/[0.03] border border-white/10 space-y-6">
                <p className="text-white font-bold text-lg">
                  System deliverables:
                </p>
                <ul className="space-y-4">
                  {[
                    "Vulnerability Security Map",
                    "Network Latency Analysis",
                    "Competitor SEO Scorecard",
                    "Traffic-Light Action Report",
                  ].map((text, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-4 text-sm text-zinc-500 font-medium"
                    >
                      <CheckCircle2
                        size={18}
                        className="text-[#8CC63F] shrink-0"
                      />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* RIGHT: THE CONSOLE FORM (3 Columns) */}
            <div className="lg:col-span-3">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 md:p-14 rounded-[60px] bg-zinc-900/40 border border-white/10 backdrop-blur-3xl shadow-2xl"
                  >
                    <form onSubmit={handleSubmit} className="space-y-12">
                      {/* STEP 1: INTERACTIVE PROTOCOL TILES */}
                      <div className="space-y-6">
                        <label className="text-[10px] font-black uppercase text-[#8CC63F] tracking-[0.4em] flex items-center gap-2 ml-2">
                          <MousePointer2 size={12} /> Step 1: Priority Selection
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {FOCUS_AREAS.map((area) => (
                            <button
                              key={area.id}
                              type="button"
                              onClick={() => setSelectedFocus(area.id)}
                              className={`p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-4 text-center group ${
                                selectedFocus === area.id
                                  ? "bg-white text-black border-white"
                                  : "bg-white/5 border-white/5 hover:border-white/20 text-white"
                              }`}
                            >
                              <area.icon
                                size={22}
                                className={
                                  selectedFocus === area.id
                                    ? "text-black"
                                    : "text-[#8CC63F]"
                                }
                              />
                              <span className="text-[10px] font-black uppercase tracking-widest">
                                {area.label}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* STEP 2: DATA ACQUISITION (ALL 6 FIELDS) */}
                      <div className="space-y-6">
                        <label className="text-[10px] font-black uppercase text-[#8CC63F] tracking-[0.4em] ml-2">
                          Step 2: Personnel & Infrastructure Data
                        </label>
                        <div className="grid gap-5">
                          {/* Row 1 */}
                          <div className="grid md:grid-cols-2 gap-5">
                            <input
                              required
                              type="text"
                              placeholder="Full Name"
                              className="w-full bg-black/60 border border-white/10 rounded-2xl px-6 py-5 text-lg font-medium text-white focus:border-[#8CC63F] outline-none transition-all placeholder:text-zinc-700"
                            />
                            <input
                              required
                              type="text"
                              placeholder="Designation"
                              className="w-full bg-black/60 border border-white/10 rounded-2xl px-6 py-5 text-lg font-medium text-white focus:border-[#8CC63F] outline-none transition-all placeholder:text-zinc-700"
                            />
                          </div>
                          {/* Row 2 */}
                          <div className="grid md:grid-cols-2 gap-5">
                            <input
                              required
                              type="text"
                              placeholder="Company Name"
                              className="w-full bg-black/60 border border-white/10 rounded-2xl px-6 py-5 text-lg font-medium text-white focus:border-[#8CC63F] outline-none transition-all placeholder:text-zinc-700"
                            />
                            <input
                              required
                              type="email"
                              placeholder="Company Email"
                              className="w-full bg-black/60 border border-white/10 rounded-2xl px-6 py-5 text-lg font-medium text-white focus:border-[#8CC63F] outline-none transition-all placeholder:text-zinc-700"
                            />
                          </div>
                          {/* Row 3 */}
                          <div className="grid md:grid-cols-2 gap-5">
                            <input
                              required
                              type="url"
                              placeholder="Company URL (https://...)"
                              className="w-full bg-black/60 border border-white/10 rounded-2xl px-6 py-5 text-lg font-medium text-white focus:border-[#8CC63F] outline-none transition-all placeholder:text-zinc-700"
                            />
                            <input
                              required
                              type="tel"
                              placeholder="WhatsApp Number"
                              className="w-full bg-black/60 border border-white/10 rounded-2xl px-6 py-5 text-lg font-medium text-white focus:border-[#8CC63F] outline-none transition-all placeholder:text-zinc-700"
                            />
                          </div>
                        </div>
                      </div>

                      {/* ACTION BUTTON */}
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-7 rounded-3xl bg-[#8CC63F] text-black font-black uppercase tracking-[0.4em] text-xs flex items-center justify-center gap-3 hover:bg-white hover:scale-[1.01] active:scale-[0.98] transition-all shadow-[0_20px_60px_rgba(140,198,63,0.1)] disabled:opacity-50"
                      >
                        {loading
                          ? "INITIALIZING SCAN..."
                          : "INITIATE AUDIT PROTOCOL"}
                        <ArrowRight size={16} />
                      </button>
                    </form>
                  </motion.div>
                ) : (
                  /* SUCCESS STATE */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-20 rounded-[60px] bg-white/5 border border-[#8CC63F]/30 text-center backdrop-blur-3xl"
                  >
                    <div className="w-24 h-24 bg-[#8CC63F]/20 rounded-full flex items-center justify-center mx-auto mb-10">
                      <CheckCircle2 size={48} className="text-[#8CC63F]" />
                    </div>
                    <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">
                      Diagnostic Enqueued
                    </h2>
                    <p className="text-zinc-500 text-lg mb-12 max-w-sm mx-auto">
                      Lead Engineers are reviewing your infrastructure. Expect
                      the PDF diagnostic via WhatsApp within 24-48 hours.
                    </p>
                    <a
                      href="https://wa.me/YOUR_NUMBER"
                      className="flex items-center justify-center gap-4 w-full py-6 rounded-3xl bg-[#25D366] text-white font-black uppercase tracking-widest text-xs hover:scale-105 transition-transform"
                    >
                      <MessageCircle size={20} /> Establish Signal
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <footer className="py-16 border-t border-white/5 text-center">
        <p className="text-[10px] font-black text-white/10 tracking-[0.8em] uppercase">
          Octesy Security Grid Active
        </p>
      </footer>
    </main>
  );
}
