"use client";
import Reveal from "@/components/ui/Reveal";
import ScrambleText from "@/components/ui/ScrambleText";
import { motion } from "framer-motion";

export default function NeuralStats() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="bg-black rounded-[60px] p-12 md:p-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#8CC63F]/20 blur-[120px] rounded-full" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-10">
                <h3 className="text-5xl md:text-6xl font-heading font-black text-white leading-none tracking-tighter uppercase">
                  <ScrambleText text="REAL-TIME" /> <br />
                  <ScrambleText text="NEURAL DATA" /> <br />{" "}
                  <span className="text-[#8CC63F]">STREAMS.</span>
                </h3>
                <p className="text-zinc-400 text-lg max-w-md leading-relaxed">
                  Our Clinical CMS processes millions of requests with sub-50ms
                  latency. High-concurrency is our baseline, security is our
                  DNA.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "LATENCY", val: "42ms" },
                  { label: "UPTIME", val: "99.9%" },
                  { label: "TENANTS", val: "1.2k+" },
                  { label: "SECURITY", val: "RLS" },
                ].map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-zinc-900 border border-zinc-800 p-8 rounded-[30px] flex flex-col justify-between hover:border-[#8CC63F]/50 transition-colors group"
                  >
                    <span className="text-[10px] font-black tracking-widest text-zinc-500 group-hover:text-[#8CC63F] transition-colors">
                      {s.label}
                    </span>
                    <span className="text-4xl font-heading font-black text-white mt-4">
                      {s.val}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
