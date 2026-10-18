"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Globe } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

// --- PERMANENT ICON FIX: INLINED SVGS (ZERO DEPENDENCY) ---
const FacebookIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const XIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 4l11.733 16h4.267l-11.733-16zm11.733 0L4 20" />
  </svg>
);

const LinkedinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const MailIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

export default function Footer() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "Asia/Dhaka",
          hour12: false,
        }),
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const glitchVariants = {
    hover: {
      x: [0, -2, 2, -1, 3, -2, 0],
      y: [0, 1, -1, 0, -1, 2, 0],
      transition: {
        duration: 0.2,
        repeat: Infinity,
        repeatType: "mirror" as const,
      },
    },
  };

  return (
    <footer className="bg-black text-white pt-40 pb-10 px-6 md:px-12 relative overflow-hidden group">
      {/* BACKGROUND TEXT DECORATION */}
      <div className="absolute -bottom-10 left-0 w-full pointer-events-none select-none opacity-[0.03] group-hover:opacity-[0.12] transition-all duration-700 flex items-end overflow-hidden">
        <motion.div className="relative w-full">
          <h2 className="text-[25vw] font-heading font-black leading-none tracking-tighter uppercase relative z-10 text-white group-hover:text-[#8CC63F] group-hover:drop-shadow-[0_0_50px_rgba(140,198,63,0.4)] transition-all duration-700">
            Octesy
          </h2>
          <motion.h2
            variants={glitchVariants}
            animate="hover"
            className="absolute inset-0 text-[25vw] font-heading font-black leading-none tracking-tighter uppercase text-[#8CC63F] opacity-0 group-hover:opacity-60 mix-blend-screen translate-x-1"
          >
            Octesy
          </motion.h2>
          <motion.h2
            variants={glitchVariants}
            animate="hover"
            transition={{ delay: 0.1 }}
            className="absolute inset-0 text-[25vw] font-heading font-black leading-none tracking-tighter uppercase text-[#FBB03B] opacity-0 group-hover:opacity-60 mix-blend-screen -translate-x-1"
          >
            Octesy
          </motion.h2>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 border-b border-white/10 pb-24">
          <div className="lg:col-span-5 space-y-12">
            <div className="flex items-center gap-6">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="relative w-40 h-40 opacity-80"
              >
                <Image
                  src="/footer.webp"
                  alt="Branding"
                  fill
                  className="object-contain"
                />
              </motion.div>
            </div>

            <h3 className="text-5xl md:text-6xl font-heading font-bold tracking-tighter max-w-md uppercase leading-[0.9]">
              WE ARCHITECT THE{" "}
              <span className="text-zinc-700">FUTURE OF DIGITAL</span>{" "}
              INTELLIGENCE.
            </h3>
          </div>

          <div className="lg:col-span-3 flex flex-col justify-end pb-2">
            <div className="p-8 border border-white/5 rounded-[40px] bg-zinc-900/20 backdrop-blur-md relative overflow-hidden group/card hover:border-[#8CC63F]/20 transition-colors">
              <div className="absolute -top-10 -right-10 w-20 h-20 bg-[#FBB03B]/10 blur-2xl group-hover/card:bg-[#8CC63F]/10 transition-colors" />
              <p className="text-zinc-500 text-[10px] font-black tracking-widest uppercase mb-4">
                Location Base / Dhaka
              </p>
              <p className="text-5xl font-heading font-black tabular-nums text-[#FBB03B] group-hover/card:text-white transition-colors">
                {time}
              </p>
              <div className="flex items-center gap-2 mt-4 text-[10px] text-zinc-400 font-black tracking-widest uppercase">
                <Globe size={14} className="text-[#8CC63F]" /> 23.8103° N,
                90.4125° E
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-10 flex flex-col justify-end">
            <div className="space-y-6">
              <p className="text-zinc-700 text-[10px] font-black tracking-[0.4em] uppercase">
                Control Hub
              </p>
              <ul className="space-y-3 font-bold text-sm uppercase tracking-tighter">
                <li>
                  <a
                    href="#services"
                    className="hover:text-[#8CC63F] transition-all flex items-center gap-2 group/link"
                  >
                    Services{" "}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="#archives"
                    className="hover:text-[#8CC63F] transition-all flex items-center gap-2 group/link"
                  >
                    Portfolio{" "}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="#team"
                    className="hover:text-[#8CC63F] transition-all flex items-center gap-2 group/link"
                  >
                    Octesy Team{" "}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all"
                    />
                  </a>
                </li>
                <li>
                  <a
                    href="#audit"
                    className="hover:text-[#8CC63F] transition-all flex items-center gap-2 group/link"
                  >
                    Audit{" "}
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all"
                    />
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-6">
              <p className="text-zinc-700 text-[10px] font-black tracking-[0.4em] uppercase">
                Neural Network
              </p>
              {/* UPDATED SOCIAL LINKS SECTION */}
              <div className="flex gap-3">
                <a
                  href="https://linkedin.com/Octesy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-2xl border border-white/5 flex items-center justify-center hover:bg-[#00D1FF] hover:text-black transition-all"
                  title="LinkedIn"
                >
                  <LinkedinIcon />
                </a>
                <a
                  href="mailto:Octesy@gmail.com"
                  className="w-12 h-12 rounded-2xl border border-white/5 flex items-center justify-center hover:bg-[#FBB03B] hover:text-black transition-all"
                  title="Email"
                >
                  <MailIcon />
                </a>
                <a
                  href="https://facebook.com/Octesy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-2xl border border-white/5 flex items-center justify-center hover:bg-[#1877F2] hover:text-black transition-all"
                  title="Facebook"
                >
                  <FacebookIcon />
                </a>
                <a
                  href="https://x.com/Octesy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-2xl border border-white/5 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                  title="X (Twitter)"
                >
                  <XIcon />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <p className="font-mono text-[9px] text-zinc-700 tracking-[0.3em] uppercase">
              © 2024 Octesy // System Build 1.0.1
            </p>
          </div>

          <div className="flex gap-10 text-[9px] font-black tracking-[0.3em] uppercase text-zinc-500">
            <span className="hover:text-[#8CC63F] cursor-pointer transition-colors">
              Privacy Protocol
            </span>
            <span className="hover:text-[#8CC63F] cursor-pointer transition-colors">
              Usage Terms
            </span>
            <span className="text-zinc-800">// Encrypted Session</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
