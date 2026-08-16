"use client";
import { motion } from "framer-motion";

const STEPS = [
  {
    no: "01",
    title: "Neural Mapping",
    desc: "We map the digital DNA of your project, identifying every data node and user flow.",
  },
  {
    no: "02",
    title: "Architectural Hardening",
    desc: "Implementing PostgreSQL RLS and JWT-layer security to ensure absolute isolation.",
  },
  {
    no: "03",
    title: "Cinematic Rendering",
    desc: "Building the interface with high-fidelity glassmorphism and organic motion logic.",
  },
  {
    no: "04",
    title: "Edge Deployment",
    desc: "Deploying to global edge nodes for sub-50ms latency across all continents.",
  },
];

export default function Process() {
  return (
    <section className="py-40 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-4 sticky top-40 h-fit">
            <span className="text-[#8CC63F] font-black tracking-[0.4em] uppercase text-[10px]">
              Workflow
            </span>
            <h2 className="text-7xl font-heading font-black tracking-tighter uppercase mt-4">
              The <br /> Logic <br />{" "}
              <span className="text-zinc-200">Cycle.</span>
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-32">
            {STEPS.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="group flex gap-12 border-b border-zinc-100 pb-20"
              >
                <span className="text-5xl font-heading font-black text-zinc-100 group-hover:text-[#8CC63F] transition-colors">
                  {step.no}
                </span>
                <div className="space-y-4">
                  <h3 className="text-4xl font-heading font-bold uppercase tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-zinc-500 text-xl max-w-lg leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
