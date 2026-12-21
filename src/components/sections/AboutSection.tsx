import React from "react";
import { ArrowUpRight, Quote } from "lucide-react";
import {
  ABOUT_TENETS,
  COMPANY_MILESTONES,
  LEADERSHIP_VOICES,
  ITAAS_MODELS,
} from "../../data/octesyData";
import { Reveal } from "../ui/Reveal";
import { AnimatedStat } from "../ui/AnimatedStat";
import { scrollToSection } from "../../lib/utils";
import { soundscape } from "../../lib/soundscape";

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="bg-[#0B0B0E] text-[#FAF9F6] py-24 sm:py-32 border-t border-[#F5F4F0]/12"
    >
      <div className="mx-auto max-w-330 px-4 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-16 border-b border-[#F5F4F0]/14">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-3">
                Bangladeshi Startup · ITaaS &amp; Software Firm
              </p>
              <h2
                className="font-garet font-bold tracking-tight text-[#FAF9F6] leading-[1.06] text-balance"
                style={{ fontSize: "clamp(2.1rem, 3.8vw, 3.5rem)" }}
              >
                Established in Dhaka. Engineered as Your Global ITaaS Backbone.
              </h2>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-base sm:text-lg text-[#C9C4B8] leading-relaxed">
                Octesy is a next-generation Bangladeshi software firm and
                IT-as-a-Service (ITaaS) partner built for ambitious startups and
                enterprises. We replace fragmented vendor handoffs with unified
                product engineering, cloud orchestration, and offensive
                cybersecurity.
              </p>
              <p className="text-sm sm:text-base text-[#8E8A80] leading-relaxed">
                From our engineering studio in Dhaka, our squads operate as an
                extension of client teams across Singapore, London, Rotterdam,
                and North America—shipping deterministic codebases, interactive
                3D interfaces, and zero-trust infrastructure.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => {
                    soundscape.playClick();
                    scrollToSection("team");
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E8E3D5] hover:text-[#FAF9F6] transition-colors cursor-pointer"
                >
                  <span>Meet the Engineering Collective</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundscape.playClick();
                    scrollToSection("pricing");
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8E8A80] hover:text-[#FAF9F6] transition-colors cursor-pointer"
                >
                  <span>Explore ITaaS Tiers</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Company Milestones Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-10 border-b border-[#F5F4F0]/14">
          {COMPANY_MILESTONES.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 0.05}>
              <div>
                <div className="font-garet text-2xl sm:text-3xl font-bold text-[#FAF9F6]">
                  <AnimatedStat value={item.value} />
                </div>
                <div className="mt-1.5 text-xs sm:text-sm text-[#8E8A80]">
                  {item.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Exclusive Leadership Perspectives: Founder & CTO with Editorial Studio Portraits */}
        <div className="mt-16 pb-16 border-b border-[#F5F4F0]/14">
          <Reveal>
            <div className="mb-8">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-2">
                Leadership Perspectives
              </p>
              <h3 className="font-garet text-2xl sm:text-3xl font-bold text-[#FAF9F6]">
                Words from Our Founder &amp; CTO
              </h3>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {LEADERSHIP_VOICES.map((leader, idx) => {
              const accent = idx === 0 ? "#E8E3D5" : "#C9C4B8";
              return (
                <Reveal key={leader.name} delay={idx * 0.08}>
                  <div className="group h-full p-6 sm:p-8 rounded-2xl bg-[#111115] border border-[#F5F4F0]/14 hover:border-[#F5F4F0]/30 transition-colors flex flex-col justify-between gap-6">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                      <div className="sm:col-span-4 aspect-3/4 w-36 sm:w-full rounded-2xl overflow-hidden bg-[#070709] border border-[#F5F4F0]/14 shrink-0">
                        <img
                          src={leader.avatar}
                          alt={`${leader.name} — ${leader.title}`}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            if (
                              leader.fallbackAvatar &&
                              e.currentTarget.getAttribute("src") !==
                                leader.fallbackAvatar
                            ) {
                              e.currentTarget.src = leader.fallbackAvatar;
                            }
                          }}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="sm:col-span-8 space-y-4">
                        <Quote className="w-6 h-6" style={{ color: accent }} />
                        <blockquote className="text-sm sm:text-base text-[#E8E3D5] leading-relaxed font-normal">
                          &ldquo;{leader.quote}&rdquo;
                        </blockquote>
                      </div>
                    </div>

                    <div className="pt-5 border-t border-[#F5F4F0]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                      <div>
                        <div className="font-garet text-lg font-bold text-[#FAF9F6]">
                          {leader.name}
                        </div>
                        <div
                          className="text-xs font-semibold mt-0.5"
                          style={{ color: accent }}
                        >
                          {leader.title}
                        </div>
                      </div>
                      <div className="text-xs text-[#8E8A80]">
                        {leader.focus}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* ITaaS Operating Models + Founding Tenets */}
        <div className="mt-14 space-y-12">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-5">
              IT-as-a-Service (ITaaS) Operating Models
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {ITAAS_MODELS.map((model, idx) => (
                <Reveal key={model.title} delay={idx * 0.06}>
                  <div className="h-full p-6 rounded-2xl bg-[#111115] border border-[#F5F4F0]/14">
                    <h4 className="font-garet text-base font-bold text-[#FAF9F6]">
                      {model.title}
                    </h4>
                    <p className="mt-2 text-sm text-[#8E8A80] leading-relaxed">
                      {model.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ABOUT_TENETS.map((tenet, idx) => (
              <Reveal key={tenet.index} delay={idx * 0.07}>
                <div className="h-full p-7 rounded-2xl bg-[#09090B] border border-[#F5F4F0]/14 flex flex-col justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-[#E8E3D5]">
                      Tenet {tenet.index}
                    </span>
                    <h3 className="mt-2 font-garet text-xl font-bold text-[#FAF9F6]">
                      {tenet.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#C9C4B8] leading-relaxed">
                    {tenet.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
