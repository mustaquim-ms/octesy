"use client";
import Magnetic from "@/components/ui/Magnetic";
import { scrollToContact } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Quote, Star, User, UserRound } from "lucide-react";
import { useEffect, useState } from "react";

const TOP_REVIEWS = [
  {
    name: "Mark Ramirez",
    role: "Director",
    org: "Goodness Dental Care",
    text: "The Octesy team elevated our clinical brand to new heights with their strategic RLS architecture.",
    rating: 5,
    gender: "male",
  },
  {
    name: "Sarah Jahan",
    role: "CEO",
    org: "Dental Array",
    text: "Engineering excellence defined. The white label engine they built is a game changer for our scaling strategy.",
    rating: 5,
    gender: "female",
  },
  {
    name: "Ibrahim Khalil",
    role: "Tech Lead",
    org: "Labaid Group",
    text: "Octesy exceeded my high technical standards. Their work is optimized for a seamless user experience.",
    rating: 5,
    gender: "male",
  },
  {
    name: "Tanvir Ahmed",
    role: "Director",
    org: "Tangail City Clinic",
    text: "flawless integration. Security was our concern, and they delivered a hardened solution.",
    rating: 4,
    gender: "male",
  },
  {
    name: "Maria Begum",
    role: "Product Lead",
    org: "Fintech Solutions",
    text: "Ability to bridge complex logic with beautiful cinematic interfaces is extremely rare.",
    rating: 5,
    gender: "female",
  },
];

const BOTTOM_REVIEWS = [
  {
    name: "Zayan Kabir",
    role: "Founder",
    org: "Neural Systems",
    text: "The most professional engineering lab we have worked with. Precise, fast, and secure.",
    rating: 5,
    gender: "male",
  },
  {
    name: "Nadia Sheikh",
    role: "Operations",
    org: "Apollo Dhaka",
    text: "They understand the unique needs of medical software. Highly recommended for complex SaaS.",
    rating: 5,
    gender: "female",
  },
  {
    name: "Ariful Islam",
    role: "CTO",
    org: "Health Cloud",
    text: "Their implementation of global edge nodes significantly reduced our latency across all systems.",
    rating: 5,
    gender: "male",
  },
  {
    name: "Sumaiya Akter",
    role: "Architect",
    org: "Digital Wellness",
    text: "A truly visionary team. They dont just build websites, they architect digital futures.",
    rating: 5,
    gender: "female",
  },
  {
    name: "Robert Ford",
    role: "Manager",
    org: "Global Enterprise",
    text: "Scaling was a nightmare until we integrated Octesy core logic. Now we scale effortlessly.",
    rating: 4,
    gender: "male",
  },
];

export default function Testimonials() {
  const [topIndex, setTopIndex] = useState(0);
  const [bottomIndex, setBottomIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTopIndex((prev) => (prev + 1) % TOP_REVIEWS.length);
      setBottomIndex((prev) => (prev + 1) % BOTTOM_REVIEWS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 bg-[#FCFCFD] px-6">
      <div className="max-w-[1500px] mx-auto">
        <div className="bg-white rounded-[60px] p-6 md:p-12 shadow-sm border border-zinc-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* LEFT: ARCHITECTURAL ANCHOR */}
            <div className="lg:col-span-5 relative h-[500px] md:h-[800px] rounded-[50px] overflow-hidden bg-zinc-950">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#8CC63F_1px,transparent_1px)] bg-[size:30px_30px]" />

              <div className="absolute top-12 left-12 z-10">
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  className="bg-white p-10 rounded-[35px] rounded-bl-none shadow-2xl border border-zinc-100 relative"
                >
                  <h2 className="text-4xl md:text-5xl font-heading font-black leading-[0.95] tracking-tighter uppercase">
                    Hear From Our <br />
                    <span className="text-[#8CC63F]">
                      Satisfied Clients
                    </span>{" "}
                    <br />
                    Have To Say
                  </h2>
                  <div className="absolute -bottom-4 left-0 w-8 h-8 bg-white [clip-path:polygon(0%_0%,100%_0%,0%_100%)]" />
                </motion.div>
              </div>

              <div className="absolute bottom-16 left-12 text-white">
                <p className="text-8xl md:text-[10rem] font-heading font-black leading-none tracking-tighter">
                  10.9K+
                </p>
                <p className="text-xs font-black uppercase tracking-[0.4em] text-[#8CC63F]">
                  Global Active Systems
                </p>
              </div>
            </div>

            {/* RIGHT: TWO ROW CAROUSEL SYSTEM */}
            <div className="lg:col-span-7 flex flex-col gap-8 justify-center">
              {/* ROW 1: TOP CAROUSEL (Slides Left) */}
              <div className="relative h-[340px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`top-${topIndex}`}
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -100, opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <div className="h-full p-10 rounded-[50px] bg-[#8CC63F] text-white border border-[#8CC63F] shadow-[0_20px_50px_rgba(140,198,63,0.2)] flex flex-col justify-between">
                      <div>
                        <div className="flex gap-1 mb-6">
                          {[...Array(TOP_REVIEWS[topIndex].rating)].map(
                            (_, i) => (
                              <Star
                                key={i}
                                size={14}
                                fill="white"
                                className="text-transparent"
                              />
                            ),
                          )}
                        </div>
                        <p className="text-xl md:text-2xl font-medium leading-relaxed italic">
                          "{TOP_REVIEWS[topIndex].text}"
                        </p>
                      </div>
                      <div className="flex items-end justify-between">
                        <div className="flex items-center gap-5">
                          <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
                            <User size={28} />
                          </div>
                          <div className="space-y-1">
                            <h4 className="font-heading text-2xl font-bold uppercase leading-none">
                              {TOP_REVIEWS[topIndex].name}
                            </h4>
                            <p className="text-[10px] font-black uppercase tracking-widest text-white/70">
                              {TOP_REVIEWS[topIndex].role} //{" "}
                              {TOP_REVIEWS[topIndex].org}
                            </p>
                          </div>
                        </div>
                        <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* ROW 2: BOTTOM CAROUSEL (Slides Right) */}
              <div className="relative h-[340px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`bottom-${bottomIndex}`}
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 100, opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <div className="h-full p-10 rounded-[50px] bg-zinc-50 border border-zinc-100 flex flex-col justify-between">
                      <div>
                        <div className="flex gap-1 mb-6">
                          {[...Array(BOTTOM_REVIEWS[bottomIndex].rating)].map(
                            (_, i) => (
                              <Star
                                key={i}
                                size={14}
                                fill="#8CC63F"
                                className="text-transparent"
                              />
                            ),
                          )}
                        </div>
                        <p className="text-xl md:text-2xl font-medium leading-relaxed text-zinc-700 italic">
                          "{BOTTOM_REVIEWS[bottomIndex].text}"
                        </p>
                      </div>
                      <div className="flex items-end justify-between">
                        <div className="flex items-center gap-5">
                          <div className="w-14 h-14 rounded-2xl bg-white border border-zinc-100 flex items-center justify-center shadow-sm">
                            {BOTTOM_REVIEWS[bottomIndex].gender === "male" ? (
                              <User size={28} className="text-[#8CC63F]" />
                            ) : (
                              <UserRound size={28} className="text-[#00D1FF]" />
                            )}
                          </div>
                          <div className="space-y-1">
                            <h4 className="font-heading text-2xl font-bold uppercase leading-none text-black">
                              {BOTTOM_REVIEWS[bottomIndex].name}
                            </h4>
                            <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                              {BOTTOM_REVIEWS[bottomIndex].role} //{" "}
                              {BOTTOM_REVIEWS[bottomIndex].org}
                            </p>
                          </div>
                        </div>
                        <div className="w-12 h-12 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-300">
                          <ArrowUpRight size={20} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* BOTTOM CTA: FIXED */}
          <div className="mt-10">
            <motion.div
              whileHover={{ scale: 0.998 }}
              className="bg-[#8CC63F] p-10 md:p-16 rounded-[50px] flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden"
            >
              <Quote className="absolute -left-6 -top-6 w-40 h-40 text-white/10 rotate-12" />
              <div className="relative z-10 text-center md:text-left">
                <h3 className="text-4xl md:text-6xl font-heading font-black text-white uppercase tracking-tighter leading-none mb-2">
                  Are you the next one?
                </h3>
                <p className="text-white/80 font-bold uppercase tracking-[0.4em] text-[10px]">
                  Strategic Partnership Active
                </p>
              </div>
              <Magnetic>
                <button
                  onClick={scrollToContact}
                  className="bg-black text-white px-14 py-6 rounded-full font-heading font-bold uppercase tracking-widest transition-transform hover:scale-105 active:scale-95 shadow-2xl z-10"
                >
                  Initialize Project
                </button>
              </Magnetic>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
