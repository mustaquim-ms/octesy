"use client";
import Reveal from "@/components/ui/Reveal";
import { motion } from "framer-motion";
import { Box, Lock, Users } from "lucide-react";

// --- MICRO-COMPONENTS FOR CARDS ---

const AvatarGroup = () => (
  <div className="flex -space-x-4 mb-6">
    {[1, 2, 3, 4].map((i) => (
      <motion.div
        key={i}
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ delay: i * 0.1, type: "spring" }}
        className="w-12 h-12 rounded-full border-4 border-zinc-950 bg-zinc-800 flex items-center justify-center text-[#8CC63F]"
      >
        <Users size={20} />
      </motion.div>
    ))}
  </div>
);

const MiniChat = () => (
  <div className="space-y-3 w-full">
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      className="bg-zinc-800/50 p-3 rounded-2xl rounded-bl-none text-[10px] text-zinc-300 max-w-[80%]"
    >
      Hi Team! Is the RLS logic deployed?
    </motion.div>
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-[#8CC63F] p-3 rounded-2xl rounded-br-none text-[10px] text-black font-bold ml-auto max-w-[80%]"
    >
      Yes, Node 01 is fully synced.
    </motion.div>
  </div>
);

const MiniChart = () => (
  <div className="flex items-end gap-2 h-24 w-full px-4">
    {[40, 70, 45, 90, 65, 80, 50, 95].map((h, i) => (
      <motion.div
        key={i}
        initial={{ height: 0 }}
        whileInView={{ height: `${h}%` }}
        transition={{ delay: i * 0.05, duration: 0.8 }}
        className={`flex-1 rounded-t-sm ${i === 7 ? "bg-[#8CC63F]" : "bg-zinc-700"}`}
      />
    ))}
  </div>
);

const NeuralCore = () => (
  <div className="relative w-32 h-32 flex items-center justify-center">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      className="absolute inset-0 border border-zinc-800 rounded-full"
    />
    <div className="w-12 h-12 bg-[#8CC63F] rounded-xl flex items-center justify-center shadow-[0_0_30px_#8CC63F] z-10">
      <Box size={24} className="text-black" />
    </div>
    {[0, 72, 144, 216, 288].map((deg, i) => (
      <div
        key={i}
        className="absolute w-full h-full"
        style={{ transform: `rotate(${deg}deg)` }}
      >
        <div className="w-2 h-2 bg-zinc-700 rounded-full mt-2 ml-[50%] -translate-x-1/2" />
      </div>
    ))}
  </div>
);

const SecurityPulse = () => (
  <div className="relative flex items-center justify-center w-24 h-24">
    <motion.div
      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute inset-0 border-2 border-[#8CC63F] rounded-full"
    />
    <div className="relative z-10 w-12 h-12 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center">
      <Lock size={20} className="text-[#8CC63F]" />
    </div>
  </div>
);

const NodeGrid = () => (
  <div className="grid grid-cols-3 gap-2 opacity-40">
    {[...Array(9)].map((_, i) => (
      <motion.div
        key={i}
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
        className="w-4 h-4 rounded-sm bg-[#8CC63F]"
      />
    ))}
  </div>
);

export default function ValueSection() {
  return (
    <section
      id="solutions"
      className="py-40 bg-black text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 space-y-6">
          <Reveal>
            <span className="px-4 py-1.5 rounded-full border border-zinc-800 text-zinc-500 font-mono text-[10px] tracking-widest uppercase">
              Perks and Advantages
            </span>
          </Reveal>
          <Reveal>
            <h2 className="text-5xl md:text-7xl font-heading font-black tracking-tighter uppercase leading-tight">
              Why Companies <br />{" "}
              <span className="text-[#8CC63F]">Choose OCTESY</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(300px,auto)]">
          {/* CARD 1: PERSONALIZED SUPPORT (TALL) */}
          <motion.div
            whileHover={{ y: -5 }}
            className="md:row-span-2 bg-zinc-900/40 border border-white/5 rounded-[40px] p-10 flex flex-col justify-between group transition-colors hover:bg-zinc-900/60"
          >
            <div>
              <AvatarGroup />
              <h3 className="text-3xl font-heading font-bold mb-4 uppercase">
                Personalized Support
              </h3>
              <p className="text-zinc-500 font-medium leading-relaxed">
                Work with dedicated consultant specialists who understand your
                clinical and business goals from day one.
              </p>
            </div>
            <div className="mt-12 flex items-center gap-2 text-[#8CC63F] font-mono text-[10px] tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
              ESTABLISHING CONNECTION
            </div>
          </motion.div>

          {/* CARD 2: WITH YOU EVERY STEP */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-zinc-900/40 border border-white/5 rounded-[40px] p-10 flex flex-col justify-between group transition-colors hover:bg-zinc-900/60"
          >
            <div className="mb-8">
              <MiniChat />
            </div>
            <div>
              <h3 className="text-2xl font-heading font-bold mb-2 uppercase">
                With You Every Step
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                We stay with you from the first consultation through post launch
                maintenance.
              </p>
            </div>
          </motion.div>

          {/* CARD 3: MEASURABLE IMPACT */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-zinc-900/40 border border-white/5 rounded-[40px] p-10 flex flex-col justify-between group transition-colors hover:bg-zinc-900/60"
          >
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-mono text-zinc-500 uppercase font-black">
                  Uptime Trends
                </span>
                <div className="flex gap-1">
                  {["D", "W", "M"].map((t) => (
                    <span
                      key={t}
                      className={`text-[8px] px-1 border border-zinc-800 rounded font-black ${t === "M" ? "bg-[#8CC63F] text-black border-[#8CC63F]" : ""}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <MiniChart />
            </div>
            <div>
              <h3 className="text-2xl font-heading font-bold mb-2 uppercase">
                Measurable Impact
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                We track progress and show ROI at every stage to ensure lasting
                success.
              </p>
            </div>
          </motion.div>

          {/* CARD 4: FUTURE READY SOLUTIONS */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-zinc-900/40 border border-white/5 rounded-[40px] p-10 flex flex-col items-center text-center group transition-colors hover:bg-zinc-900/60"
          >
            <NeuralCore />
            <div className="mt-8">
              <h3 className="text-2xl font-heading font-bold mb-2 uppercase">
                Future Ready Solutions
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                We design scalable systems that keep you competitive in any
                market.
              </p>
            </div>
          </motion.div>

          {/* CARD 5: SECURITY FIRST (NEW) */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-zinc-900/40 border border-white/5 rounded-[40px] p-10 flex flex-col items-center text-center group transition-colors hover:bg-zinc-900/60"
          >
            <SecurityPulse />
            <div className="mt-8">
              <h3 className="text-2xl font-heading font-bold mb-2 uppercase">
                Security First
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                Absolute data isolation through military grade encryption and
                RLS logic.
              </p>
            </div>
          </motion.div>

          {/* CARD 6: TRANSPARENT PROCESS (WIDE) */}
          <motion.div
            whileHover={{ y: -5 }}
            className="md:col-span-2 bg-zinc-900/40 border border-white/5 rounded-[40px] p-10 flex flex-col md:flex-row gap-12 items-center group transition-colors hover:bg-zinc-900/60"
          >
            <div className="w-full md:w-1/2 space-y-4">
              <div className="relative h-24 w-full flex items-center">
                <div className="absolute w-full h-[2px] bg-zinc-800" />
                {[0, 33, 66, 100].map((pos, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: i * 0.2 }}
                    className="absolute w-4 h-4 bg-zinc-900 border-2 border-[#8CC63F] rounded-full shadow-[0_0_15px_#8CC63F]"
                    style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
                  />
                ))}
              </div>
              <div className="flex justify-between text-[8px] font-mono text-zinc-600 uppercase tracking-widest font-black">
                <span>Discovery</span>
                <span>Blueprint</span>
                <span>Engine</span>
                <span>Launch</span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-3xl font-heading font-bold mb-4 uppercase">
                Transparent Process
              </h3>
              <p className="text-zinc-500 font-medium leading-relaxed">
                You will always know what is happening with clear timelines and
                regular updates.
              </p>
            </div>
          </motion.div>

          {/* CARD 7: GLOBAL EDGE (NEW) */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-zinc-900/40 border border-white/5 rounded-[40px] p-10 flex flex-col items-center justify-center text-center group transition-colors hover:bg-zinc-900/60"
          >
            <NodeGrid />
            <div className="mt-8">
              <h3 className="text-2xl font-heading font-bold mb-2 uppercase">
                Global Edge
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                Sub 50ms latency powered by global server distribution nodes.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
