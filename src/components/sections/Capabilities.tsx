import React, { useState, Suspense, lazy } from "react";
import { Check, ArrowUpRight } from "lucide-react";
import {
  CAPABILITY_PILLARS,
  type CapabilityPillar,
} from "../../data/octesyData";
import { Reveal } from "../ui/Reveal";
import { scrollToContact } from "../../lib/utils";
import { soundscape } from "../../lib/soundscape";

const CapabilityTopology3D = lazy(() =>
  import("../three/CapabilityTopology3D").then((m) => ({
    default: m.CapabilityTopology3D,
  })),
);

export const Capabilities: React.FC = () => {
  const [selectedId, setSelectedId] =
    useState<CapabilityPillar["id"]>("security");

  const activePillar =
    CAPABILITY_PILLARS.find((p) => p.id === selectedId) ||
    CAPABILITY_PILLARS[0];

  return (
    <section
      id="capabilities"
      className="bg-[#070709] text-[#FAF9F6] py-24 sm:py-32 border-t border-[#F5F4F0]/12"
    >
      <div className="mx-auto max-w-330 px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#F5F4F0]/18 pb-10">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-3">
                Core Engineering Disciplines
              </p>
              <h2
                className="font-garet font-bold tracking-tight text-[#FAF9F6] leading-[1.06] text-balance"
                style={{ fontSize: "clamp(2rem, 3.8vw, 3.5rem)" }}
              >
                Four-Layer Systems Architecture
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#8E8A80] max-w-md leading-relaxed">
              Select an engineering discipline to inspect its live 3D structural
              blueprint and production deliverables.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Interactive Pillar Selector */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {CAPABILITY_PILLARS.map((pillar) => {
              const isSelected = pillar.id === selectedId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => {
                    soundscape.playClick();
                    setSelectedId(pillar.id);
                  }}
                  className={`text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#FAF9F6] text-[#070709] border-[#FAF9F6]"
                      : "bg-[#111115] text-[#FAF9F6] border-[#F5F4F0]/14 hover:border-[#F5F4F0]/35"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-garet text-lg font-bold">
                      {pillar.index}. {pillar.title}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        isSelected ? "bg-[#070709]" : "bg-[#5E5B54]"
                      }`}
                    />
                  </div>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isSelected ? "text-[#3F3D38]" : "text-[#8E8A80]"
                    }`}
                  >
                    {pillar.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Lazy-Loaded 3D Topology & Asymmetric Deliverables */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <Suspense
              fallback={
                <div className="w-full h-95 sm:h-110 rounded-2xl bg-[#0B0B0E] border border-[#F5F4F0]/14 flex flex-col items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full border border-[#F5F4F0]/20 border-t-[#E8E3D5] animate-spin" />
                  <span className="font-mono text-xs text-[#8E8A80]">
                    Rendering Layer Blueprint
                  </span>
                </div>
              }
            >
              <CapabilityTopology3D activePillar={selectedId} />
            </Suspense>

            {/* Bento Architectural Spec Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="md:col-span-2 p-6 rounded-2xl bg-[#111115] border border-[#F5F4F0]/14">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="font-garet text-lg font-bold text-[#FAF9F6]">
                    {activePillar.title} Deliverables
                  </h3>
                  <span className="font-mono text-xs text-[#8E8A80]">
                    {activePillar.stack.join(" · ")}
                  </span>
                </div>

                <p className="text-sm text-[#C9C4B8] mb-5 leading-relaxed">
                  {activePillar.outcome}
                </p>

                <ul className="space-y-2.5">
                  {activePillar.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#FAF9F6]"
                    >
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#E8E3D5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-[#111115] border border-[#F5F4F0]/14 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  {activePillar.topologyStats.map((stat) => (
                    <div key={stat.label}>
                      <div className="text-xs text-[#8E8A80]">{stat.label}</div>
                      <div className="mt-1 font-garet text-xl font-bold text-[#FAF9F6]">
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundscape.playSelect();
                    scrollToContact();
                  }}
                  className="inline-flex items-center justify-between w-full px-4 py-3 rounded-xl bg-[#FAF9F6] text-[#070709] text-xs font-bold hover:bg-[#E8E3D5] transition-colors cursor-pointer"
                >
                  <span>Scope This Architecture</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
