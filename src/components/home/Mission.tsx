"use client";
import { motion } from "framer-motion";

export default function Mission() {
  return (
    <section className="py-32 px-6 bg-[#FCFCFD] border-y border-zinc-100">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-heading font-black tracking-tighter leading-[0.85] uppercase"
          >
            Our core <br /> <span className="text-[#8CC63F]">Philosophy.</span>
          </motion.h2>
        </div>
        <div className="space-y-12">
          <div className="space-y-4 border-l-2 border-[#8CC63F] pl-8">
            <h3 className="text-2xl font-bold uppercase tracking-tight">
              The Mission
            </h3>
            <p className="text-zinc-500 text-lg leading-relaxed">
              To engineer high-concurrency digital ecosystems that aren't just
              tools, but extensions of human intelligence. We build the
              invisible architecture that powers the visible world.
            </p>
          </div>
          <div className="space-y-4 border-l-2 border-[#FBB03B] pl-8">
            <h3 className="text-2xl font-bold uppercase tracking-tight">
              The Vision
            </h3>
            <p className="text-zinc-500 text-lg leading-relaxed">
              Originating from Dhaka, we aim to set the global benchmark for
              secure, multi-tenant architectures, ensuring that data privacy and
              premium UX are never mutually exclusive.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
