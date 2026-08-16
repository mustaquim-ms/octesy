"use client";
import Magnetic from "@/components/ui/Magnetic";
import Reveal from "@/components/ui/Reveal";
import ScrambleText from "@/components/ui/ScrambleText";
import { scrollToContact } from "@/lib/utils";
import { motion } from "framer-motion";
import { FileDown, Play } from "lucide-react";
import Image from "next/image";

const TECH_STACK = [
  { name: "Next.js", src: "/logos/nextjs.svg" },
  { name: "Python", src: "/logos/python.svg" },
  { name: "SQL", src: "/logos/sql-database.svg" },
  { name: "Azure", src: "/logos/azure-databricks.svg" },
  { name: "JavaScript", src: "/logos/javascript.svg" },
  { name: "React", src: "/logos/react.svg" },
  { name: "Node.js", src: "/logos/nodejs.svg" },
  { name: "Google Cloud", src: "/logos/googlecloud.svg" },
  { name: "Supabase", src: "/logos/supabase.svg" },
  { name: "Cloudflare", src: "/logos/cloudflare.svg" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-white">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT: THE MORPHING ORGANIC VIDEO */}
          <div className="relative flex justify-center lg:justify-start">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2 }}
              className="relative w-[300px] h-[400px] md:w-[400px] md:h-[550px]"
            >
              <div
                className="w-full h-full overflow-hidden relative animate-morph"
                style={{
                  borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
                }}
              >
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                >
                  <source
                    src="https://res.cloudinary.com/dqblxzzr1/video/upload/v1776892521/bg6_pkdxj4.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>

              <div className="absolute -top-4 -right-4 z-20">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-1.5 h-1.5 bg-[#8CC63F] rounded-full animate-pulse" />
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 z-20 flex items-center gap-4">
                <div className="flex -space-x-3 opacity-30">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded-full border border-white bg-zinc-200"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: TEXT CONTENT */}
          <div className="flex flex-col items-start space-y-6 max-w-xl">
            <Reveal>
              <div className="relative w-full">
                {/* ROTATING LOGO */}
                <motion.img
                  src="/footer.webp"
                  alt="Rotating Logo"
                  className="absolute -right-10 md:-right-20 -top-20 w-32 h-32 md:w-64 md:h-64 z-30 object-contain pointer-events-none"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 12,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                {/* THE OCTESY TEXT WITH VIDEO INSIDE */}
                <div className="relative overflow-hidden group">
                  <h1 className="text-7xl md:text-8xl xl:text-9xl font-black font-heading uppercase leading-[0.85] tracking-tighter relative bg-white text-black mix-blend-screen z-20">
                    Octesy
                  </h1>

                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover grayscale brightness-125 z-10"
                  >
                    <source
                      src="https://res.cloudinary.com/dqblxzzr1/video/upload/v1776892475/bg2_aphbng.mp4"
                      type="video/mp4"
                    />
                  </video>

                  {/* Decorative underline matching your brand lime */}
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="h-2 bg-[#8CC63F] mt-2 rounded-full relative z-20"
                  />
                </div>
              </div>

              <div className="space-y-4 mt-6">
                <h2 className="text-2xl md:text-4xl font-light text-zinc-400 leading-tight">
                  Engineering the Next{" "}
                  <span className="text-zinc-900 font-bold">
                    <ScrambleText text="Digital Frontier." />
                  </span>
                  <br />
                  Where Logic Defines the{" "}
                  <span className="text-[#8CC63F] italic font-black tracking-tighter">
                    Journey.
                  </span>
                </h2>

                <p className="text-zinc-500 text-lg leading-relaxed max-w-lg">
                  We architect secure, high-concurrency ecosystems designed to
                  automate and scale your enterprise logic. Originating from
                  Dhaka, built for the global edge.
                </p>

                <div className="flex flex-wrap justify-center lg:justify-start gap-6 pt-6">
                  <Magnetic>
                    <button
                      onClick={scrollToContact}
                      className="bg-black text-white px-10 py-5 rounded-full font-heading font-bold uppercase tracking-widest flex items-center gap-3 hover:scale-105 transition-transform active:scale-95 shadow-2xl"
                    >
                      BEGIN <b>Octesy</b>
                    </button>
                  </Magnetic>

                  <div className="flex items-center gap-4">
                    <Magnetic>
                      <button className="flex items-center gap-4 font-black tracking-widest text-[10px] uppercase group">
                        <div className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center group-hover:bg-zinc-50 transition-colors">
                          <Play size={14} fill="currentColor" />
                        </div>
                        SEE THE WORK
                      </button>
                    </Magnetic>

                    <Magnetic>
                      <a
                        href="/brochure.pdf"
                        download
                        className="flex items-center gap-3 px-5 py-3 rounded-xl border border-dashed border-zinc-300 hover:border-[#8CC63F] hover:bg-[#8CC63F]/5 transition-all group relative"
                      >
                        <FileDown
                          size={16}
                          className="text-zinc-400 group-hover:text-[#8CC63F] group-hover:animate-bounce"
                        />
                        <span className="font-mono text-[9px] font-black tracking-widest text-zinc-400 group-hover:text-black">
                          <b>GET_BROCHURE.PDF</b>
                        </span>
                      </a>
                    </Magnetic>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* MARQUEE LOGO SECTION */}
            <div className="w-full pt-10 overflow-hidden relative">
              <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

              <motion.div
                className="flex gap-12 items-center w-max opacity-20 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700"
                animate={{
                  x: [0, -1035],
                }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 30,
                    ease: "linear",
                  },
                }}
              >
                {[...TECH_STACK, ...TECH_STACK].map((tech, index) => (
                  <div
                    key={`${tech.name}-${index}`}
                    className="relative w-10 h-10 md:w-12 md:h-12 flex-shrink-0"
                  >
                    <Image
                      src={tech.src}
                      alt={tech.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
