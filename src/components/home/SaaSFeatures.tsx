"use client";
import Magnetic from "@/components/ui/Magnetic";
import Reveal from "@/components/ui/Reveal";
import {
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  LayoutTemplate,
  ShieldAlert,
  Terminal,
} from "lucide-react";

const SERVICES = [
  {
    icon: Layers,
    color: "#8CC63F",
    title: "Multi-Tenant SaaS",
    desc: "Sophisticated shared-database architecture with absolute tenant isolation.",
  },
  {
    icon: Cpu,
    color: "#FBB03B",
    title: "Neural AI Logic",
    desc: "Custom ML models integrated directly into your business logic streams.",
  },
  {
    icon: ShieldAlert,
    color: "#00D1FF",
    title: "RLS Security",
    desc: "Security-first engineering using PostgreSQL Row-Level Security.",
  },
  {
    icon: Terminal,
    color: "#A855F7",
    title: "Custom Middleware",
    desc: "JWT-based authentication layers for hardened API communications.",
  },
  {
    icon: Globe,
    color: "#FF6B00",
    title: "Global Edge",
    desc: "Deployment across global nodes for sub-50ms latency everywhere.",
  },
  {
    icon: LayoutTemplate,
    color: "#EC4899",
    title: "White-Labeling",
    desc: "Dynamic CSS variable engines for instant client re-branding.",
  },
  {
    icon: Database,
    color: "#06B6D4",
    title: "BI Reporting",
    desc: "High-concurrency data visualization with PDF/Excel export logic.",
  },
  {
    icon: Code2,
    color: "#10B981",
    title: "Next.js 15 Flow",
    desc: "Utilizing React Server Components for the peak of modern performance.",
  },
];

export default function SaaSFeatures() {
  return (
    <section id="services" className="py-32 bg-[#FAFAFB] px-6">
      <div className="container mx-auto max-w-7xl">
        {/* HEADER SECTION */}
        <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12">
          <div className="max-w-3xl">
            <Reveal>
              <h2 className="text-6xl md:text-8xl font-heading font-black tracking-tighter leading-[0.85] uppercase">
                ENGINEERING THE <br />
                <span className="text-zinc-200">UNIMAGINABLE.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal>
            <p className="text-zinc-500 max-w-sm text-sm font-medium leading-relaxed border-l border-zinc-200 pl-6">
              We don't just build apps; we architect high-performance
              ecosystems. From Dhaka's labs to the global edge, our code defines
              the future of digital intelligence.
            </p>
          </Reveal>
        </div>

        {/* SERVICES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, i) => (
            <Magnetic key={i}>
              <Reveal>
                <div className="group bg-white p-8 rounded-[35px] border border-zinc-100 shadow-sm hover:shadow-2xl hover:border-zinc-200 transition-all duration-500 h-full flex flex-col relative overflow-hidden">
                  {/* ICON BOX */}
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 relative z-10"
                    style={{
                      backgroundColor: `${service.color}15`,
                      color: service.color,
                    }}
                  >
                    <service.icon size={28} strokeWidth={2.5} />
                  </div>

                  {/* CONTENT */}
                  <h3 className="text-xl font-heading font-bold uppercase tracking-tight mb-3 relative z-10 group-hover:text-black transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed relative z-10 font-medium">
                    {service.desc}
                  </p>

                  {/* BACKGROUND ACCENT GLOW */}
                  <div
                    className="absolute -bottom-10 -right-10 w-32 h-32 blur-[60px] opacity-0 group-hover:opacity-20 transition-opacity duration-700"
                    style={{ backgroundColor: service.color }}
                  />

                  {/* BOTTOM LINE INDICATOR */}
                  <div
                    className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-700"
                    style={{ backgroundColor: service.color }}
                  />
                </div>
              </Reveal>
            </Magnetic>
          ))}
        </div>
      </div>
    </section>
  );
}
