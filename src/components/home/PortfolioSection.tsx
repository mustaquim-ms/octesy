"use client";
import Magnetic from "@/components/ui/Magnetic";
import Reveal from "@/components/ui/Reveal";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Fingerprint,
  Globe,
  Lock,
  Shield,
  ShieldAlert,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const PROJECTS = [
  {
    id: "helix",
    title: "Octesy | Helix EDR",
    category: "Behavioral Anomaly & Process Guard",
    image: "/helix.png",
    link: "Private Infrastructure",
    color: "#89C64E",
    tech: ["Python", "FastAPI", "React / Electron", "AES-128"],
    techIcons: [Fingerprint, Activity, Zap, ShieldAlert],
    description:
      "An advanced high-fidelity Endpoint Detection and Response (EDR) engine designed to map process DNA, monitor bandwidth anomalies, and surgically quarantine malicious binaries using behavioral logic.",
    features: [
      "Process DNA Mapping",
      "Egress Bandwidth Guard",
      "AES-128 Encrypted Vault",
      "Signed Binary Audit",
      "Admin Forensic Console",
      "Behavioral Risk Matrix",
    ],
  },
  {
    id: "quran",
    title: "Raudatul Quran",
    category: "Digital Spiritual Sanctuary",
    image: "/quran.png",
    link: "https://raudatul-quran.vercel.app/",
    color: "#FBB03B",
    tech: ["React Server", "API Logic", "Auth Hooks", "Edge Runtime"],
    techIcons: [Globe, Cpu, Zap, Code2],
    description:
      "A premium, distraction-free web application designed to bridge the gap between modern technology and timeless Islamic spirituality.",
    features: [
      "Tafakkur Engine",
      "Spiritual Pharmacy",
      "Soul Care",
      "Shukr & Sab'r Trackers",
      "Prophetic Stories",
      "Quran & Quranic Duas",
      "Glass UI",
    ],
  },
  {
    id: "octaguard",
    title: "Octesy | OctaGuard Prime",
    category: "Enterprise Endpoint Security",
    image: "/octa.webp",
    link: "Private Infrastructure",
    color: "#00d4ff",
    tech: ["Next.js", "Node.js", "Python", "Sentinel Arch"],
    techIcons: [ShieldCheck, Cpu, Lock, Activity],
    description:
      "A production-grade endpoint protection suite featuring remote USB sentinel control, automated offline lockdown protocols, and high-velocity forensic metadata logging.",
    features: [
      "Remote USB Sentinel",
      "Offline Auto-Lock",
      "DLP Metadata Logs",
      "Real-time Threat Wave",
      "RBAC Protocol",
      "Admin Audio Alerts",
    ],
  },
  {
    id: "cms",
    title: "Octesy | SaaS",
    category: "Clinical Management ERP",
    image: "/cms.webp",
    link: "https://octesy-clinic-saas.vercel.app",
    color: "#8CC63F",
    tech: ["Next.js 15", "PostgreSQL", "RLS Security", "SaaS Arch"],
    techIcons: [Code2, Database, ShieldCheck, Zap],
    description:
      "A high-performance Clinical ERP built with a Security-First philosophy using PostgreSQL Row-Level Security (RLS) and custom JWT-based middleware.",
    features: [
      "PostgreSQL RLS",
      "White label Engine",
      "Rx Management",
      "Patient Portal",
      "Medical ID Gen",
      "BI Reporting",
    ],
  },
  {
  id: "root-pulse",
  title: "Root Pulse | EDR & NAC",
  category: "Cybersecurity & IT Infrastructure",
  image: "/root-pulse.png",
  link: "https://octesy.vercel.app",
  color: "#ffb423",
  tech: ["Python / Socket.IO", "React / TypeScript", "Tailwind CSS", "Windows Win32 / WMI"],
  techIcons: [Code2, Database, ShieldCheck, Zap],
  description:
    "An enterprise-grade, real-time Endpoint Detection & Response (EDR) and Network Access Control (NAC) suite featuring live adapter telemetry, Wi-Fi credential auditing, an interactive air-space radar scanner, Nmap network mapping, and automated SOAR host containment playbooks.",
  features: [
    "Real-Time Subnet & Adapter Telemetry",
    "Stored Wi-Fi Credential & Key Audit",
    "Air-Space Nearby SSID Radar Scanner",
    "Nmap Vulnerability Port Mapping",
    "Global IP Threat Intel (IPQuery API)",
    "SQLite Persistent Audit Log Trail",
    "Interactive Host Diagnostic Shell",
    "SOAR Windows Firewall Host Isolation",
  ],
},
];

export default function PortfolioSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const project = PROJECTS.find((p) => p.id === selectedId);

  return (
    <section id="archives" className="py-40 bg-white">
      <div className="container mx-auto px-6 max-w-[1600px]">
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="max-w-3xl">
            <Reveal>
              <span className="text-[#8CC63F] font-black tracking-[0.4em] uppercase text-[10px]">
                Technical Archives
              </span>
              <h2 className="text-7xl md:text-9xl font-heading font-black mt-4 tracking-tighter uppercase leading-[0.8]">
                Featured <br />{" "}
                <span className="text-zinc-200">Engineering</span>
              </h2>
            </Reveal>
          </div>
          <Reveal>
            <p className="text-zinc-400 max-w-xs font-medium text-sm leading-relaxed border-l border-zinc-100 pl-6">
              Case studies on high-concurrency systems and secure multi-tenant
              architectures.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {PROJECTS.map((p) => (
            <motion.div
              key={p.id}
              layoutId={p.id}
              onClick={() => setSelectedId(p.id)}
              className="group cursor-pointer relative"
              initial="initial"
              whileHover="hover"
            >
              <div className="relative aspect-[16/10] rounded-[60px] overflow-hidden bg-zinc-100 shadow-2xl border border-zinc-50">
                {/* 1. THE IMAGE (Sharp & Colorful) */}
                <motion.div
                  variants={{ hover: { scale: 1.05 } }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </motion.div>

                {/* 2. SYSTEM SCAN STRIP (New Appropriate Animation) */}
                <motion.div
                  variants={{
                    initial: { x: "-100%", opacity: 0 },
                    hover: { x: 0, opacity: 1 },
                  }}
                  transition={{ duration: 0.5, ease: "circOut" }}
                  className="absolute top-10 left-0 flex items-center gap-6 bg-black/80 backdrop-blur-xl border-y border-r border-white/10 pl-10 pr-8 py-4 rounded-r-3xl z-20"
                >
                  <span className="text-[12px] font-mono text-zinc-500 tracking-widest border-r border-white/10 pr-6 mr-2">
                    TECH STACK
                  </span>
                  <div className="flex gap-6">
                    {p.techIcons.map((Icon, idx) => (
                      <motion.div
                        key={idx}
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: idx * 0.2,
                        }}
                      >
                        <Icon size={20} style={{ color: p.color }} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* 3. FROSTED INFO PANEL (Improved Visibility) */}
                <motion.div
                  variants={{
                    initial: { y: 20, opacity: 0 },
                    hover: { y: 0, opacity: 1 },
                  }}
                  transition={{ duration: 0.6 }}
                  className="absolute bottom-10 left-10 right-10 p-10 bg-zinc-950/60 backdrop-blur-3xl rounded-[40px] border border-white/10 flex justify-between items-end z-30"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-1.5 h-1.5 rounded-full animate-pulse"
                        style={{ backgroundColor: p.color }}
                      />
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50">
                        Project Metadata
                      </span>
                    </div>
                    <h3
                      className="text-4xl md:text-5xl font-heading font-black uppercase tracking-tighter leading-none"
                      style={{ color: p.color }} // CLEAR BRAND COLOR VISIBILITY
                    >
                      {p.title}
                    </h3>
                  </div>
                  <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-2xl group-hover:rotate-45 transition-transform duration-500">
                    <ArrowUpRight size={28} />
                  </div>
                </motion.div>

                {/* Slight dim overlay to pop the brand-colored text */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* CARD FOOTER LABEL */}
              <div className="mt-8 flex justify-between items-center px-6">
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#8CC63F]">
                    {p.category}
                  </p>
                  <h4 className="text-2xl font-heading font-bold uppercase tracking-tight text-zinc-900 group-hover:text-zinc-400 transition-colors">
                    {p.title}
                  </h4>
                </div>
                <div className="flex items-center gap-4 text-[9px] font-mono text-zinc-300 font-bold">
                  <span className="flex items-center gap-1.5">
                    <Globe size={10} /> GLOBAL_READY
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Shield size={10} /> SECURE_RLS
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- MODAL VIEW --- */}
        <AnimatePresence>
          {selectedId && project && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedId(null)}
                className="fixed inset-0 bg-white/95 backdrop-blur-2xl z-[2000]"
              />
              <motion.div
                layoutId={selectedId}
                className="fixed inset-4 md:inset-20 bg-zinc-950 text-white rounded-[60px] z-[2001] overflow-hidden shadow-2xl flex flex-col md:flex-row border border-white/5"
              >
                <div className="relative w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/80 to-transparent" />
                </div>
                <div className="w-full md:w-1/2 p-12 md:p-24 overflow-y-auto relative flex flex-col justify-center">
                  <button
                    onClick={() => setSelectedId(null)}
                    className="absolute top-10 right-10 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all"
                  >
                    <X size={20} />
                  </button>
                  <div className="space-y-10">
                    <div>
                      <span className="text-[#8CC63F] font-black text-[11px] tracking-[0.5em] uppercase px-4 py-2 border border-[#8CC63F]/30 rounded-full">
                        {project.category}
                      </span>
                      <h2
                        className="text-5xl md:text-7xl font-heading font-black tracking-tighter leading-none mt-10 uppercase"
                        style={{ color: project.color }}
                      >
                        {project.title}
                      </h2>
                    </div>
                    <p className="text-zinc-400 text-xl font-medium leading-relaxed max-w-xl">
                      {project.description}
                    </p>
                    <div className="grid grid-cols-2 gap-6">
                      {project.features.map((f) => (
                        <div
                          key={f}
                          className="flex items-center gap-3 text-sm font-bold text-zinc-300 uppercase tracking-tight"
                        >
                          <ShieldCheck
                            size={20}
                            style={{ color: project.color }}
                          />{" "}
                          {f}
                        </div>
                      ))}
                    </div>
                    <Magnetic>
                      <a
                        href={project.link}
                        target="_blank"
                        className="inline-flex bg-white text-black px-12 py-6 rounded-full font-heading font-black uppercase text-lg items-center gap-4 hover:bg-[#8CC63F] transition-all shadow-2xl"
                      >
                        Launch Environment <ExternalLink size={24} />
                      </a>
                    </Magnetic>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
