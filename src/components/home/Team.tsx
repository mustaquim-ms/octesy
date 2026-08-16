"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Globe, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

// --- PERMANENT ICON FIX (INLINED SVGS) ---
const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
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
    width="20"
    height="20"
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

const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Mustaquim Ahmad",
    role: "Founder, CEO & Lead Architect",
    bio: "Architecting the core logic of Octesy. Mustaquim bridges the gap between complex neural digital realities and high-performance SaaS strategy, specializing in secure multi-tenant frameworks that scale to the global edge.",
    img: "/1.webp",
    color: "#8CC63F",
  },
  {
    id: 2,
    name: "Sabrina Sarah",
    role: "Co-Founder & CTO",
    bio: "The guardian of the engine. Sabrina spearheads our technical roadmap, optimizing shared-database architectures with Row-Level Security (RLS) and ensuring zero-latency performance across our entire Octesy infrastructure.",
    img: "/2.webp",
    color: "#FBB03B",
  },
  {
    id: 3,
    name: "Safin Rabbani",
    role: "Head of Marketing",
    bio: "Narrative architect. Safin engineers the global reach of Octesy Lab, utilizing data-driven growth strategies and narrative storytelling to position our cinematic ecosystems in front of the world's most innovative enterprises.",
    img: "/3.webp",
    color: "#00D1FF",
  },
  {
    id: 4,
    name: "Tanvir Rahman",
    role: "Head of Corporate Branding",
    bio: "Visual alchemist. Tanvir defines the aesthetic soul of Octesy. He blends cinematic visuals with high-fidelity brand architecture to create immersive digital identities that resonate across every touchpoint.",
    img: "/4.webp",
    color: "#FF6B00",
  },
  {
    id: 6,
    name: "Raffat Esha",
    role: "Lead of Projects & Logic",
    bio: "Logic specialist. Raffat focuses on core Octesy algorithms and custom JWT-based middleware, ensuring that every layer of our neural realities remains isolated, encrypted, and mathematically sound.",
    img: "/6.webp",
    color: "#EC4899",
  },
];

export default function Team() {
  const [selected, setSelected] = useState<(typeof TEAM_MEMBERS)[0] | null>(
    null,
  );

  return (
    <section className="py-40 bg-zinc-950 px-6 relative overflow-hidden">
      {/* Decorative Background Text: Octesy */}
      <div className="absolute top-20 left-0 opacity-[0.03] pointer-events-none select-none text-white">
        <h2 className="text-[25vw] font-heading font-black leading-none">
          OCTESY
        </h2>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-8">
          <div className="max-w-2xl">
            <span className="text-[#8CC63F] font-black tracking-[0.5em] uppercase text-[10px]">
              Neural Intellect
            </span>
            <h2 className="text-6xl md:text-8xl font-heading font-black mt-4 tracking-tighter uppercase leading-[0.85] text-white">
              Octesy <br /> <span className="text-zinc-800">COLLECTIVE.</span>
            </h2>
          </div>
          <p className="text-zinc-500 max-w-xs font-medium text-sm leading-relaxed border-l border-zinc-800 pl-6 italic">
            Engineered by cross-disciplinary specialists sharing a unified
            mission: architecting digital monuments.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <motion.div
              key={member.id}
              layoutId={`team-${member.id}`}
              onClick={() => setSelected(member)}
              className="cursor-pointer group relative"
              whileHover={{ y: -10 }}
            >
              {/* Monumental Card Style */}
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-zinc-900 border border-white/5 transition-all duration-500 group-hover:border-[#8CC63F]/50 shadow-2xl">
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />

                {/* Scanned Overlay Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />

                <div className="absolute inset-x-0 bottom-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform">
                  <div className="w-8 h-[1px] bg-[#8CC63F] mb-4 group-hover:w-full transition-all duration-500" />
                  <h4 className="text-white font-heading text-xl font-bold uppercase tracking-tight">
                    {member.name.split(" ")[0]}
                  </h4>
                  <p className="text-[#8CC63F] font-black text-[8px] uppercase tracking-[0.2em] mt-1">
                    View Dossier
                  </p>
                </div>
              </div>

              <div className="mt-6 px-1">
                <p className="text-zinc-600 font-bold text-[9px] uppercase tracking-[0.3em]">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Cinematic Modal */}
        <AnimatePresence>
          {selected && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelected(null)}
                className="fixed inset-0 bg-zinc-950/95 backdrop-blur-3xl z-[200]"
              />
              <motion.div
                layoutId={`team-${selected.id}`}
                className="fixed inset-4 md:inset-auto md:w-[900px] md:h-[550px] md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 bg-zinc-900 text-white rounded-[40px] z-[201] overflow-hidden flex flex-col md:flex-row shadow-2xl border border-white/5"
              >
                {/* Visual Section */}
                <div className="w-full md:w-1/2 relative h-64 md:h-auto">
                  <Image
                    src={selected.img}
                    alt={selected.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 via-transparent to-transparent" />
                </div>

                {/* Information Section */}
                <div className="flex-1 p-8 md:p-16 relative flex flex-col justify-center">
                  <button
                    onClick={() => setSelected(null)}
                    className="absolute top-8 right-8 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#8CC63F] hover:text-black transition-all"
                  >
                    <X size={18} />
                  </button>

                  <div className="space-y-6">
                    <div>
                      <span className="text-[#8CC63F] text-[9px] font-black uppercase tracking-[0.4em] block mb-4">
                        Core Intellect // {selected.id}
                      </span>
                      <h3 className="text-4xl md:text-5xl font-heading font-black uppercase tracking-tighter leading-none">
                        {selected.name}
                      </h3>
                      <p className="text-zinc-500 font-bold text-[10px] uppercase tracking-[0.2em] mt-4 border-l-2 border-[#8CC63F] pl-4">
                        {selected.role}
                      </p>
                    </div>

                    <p className="text-zinc-400 text-md leading-relaxed font-medium">
                      {selected.bio}
                    </p>

                    <div className="flex gap-3 pt-4">
                      {[
                        { icon: <GithubIcon />, label: "GH" },
                        { icon: <LinkedinIcon />, label: "LI" },
                        { icon: <MailIcon />, label: "ML" },
                        { icon: <Globe size={18} />, label: "WB" },
                      ].map((item, i) => (
                        <motion.button
                          key={i}
                          whileHover={{
                            y: -4,
                            backgroundColor: "#8CC63F",
                            color: "#000",
                          }}
                          className="w-12 h-12 rounded-xl border border-white/5 flex items-center justify-center transition-all bg-zinc-800 text-zinc-400"
                        >
                          {item.icon}
                        </motion.button>
                      ))}
                    </div>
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
