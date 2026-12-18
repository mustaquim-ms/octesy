import React from 'react';
import { TEAM_COLLECTIVE } from '../../data/octesyData';
import { Reveal } from '../ui/Reveal';

export const StudioAndTeam: React.FC = () => {
  return (
    <section id="team" className="bg-[#050505] text-white py-24 sm:py-32 border-t border-zinc-900">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Studio Visual */}
            <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900 min-h-[300px]">
              <img
                src="/src/assets/images/studio_dhaka_engineering_1797576268240.jpg"
                alt="Octesy Dhaka software engineering and cybersecurity studio"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-[#8CC63F]">Dhaka · Singapore · London</p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                    Engineering Collective
                  </h3>
                </div>
                <span className="text-xs text-zinc-300">
                  Senior Systems, Security & 3D Specialists
                </span>
              </div>
            </div>

            {/* Editorial Narrative */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div>
                <p className="text-sm font-medium text-[#8CC63F] mb-3">Built in Dhaka for the Edge</p>
                <h2
                  className="font-display font-bold tracking-tight text-white text-balance"
                  style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
                >
                  Small, Senior Squads. Zero Handoff Friction.
                </h2>
                <p className="mt-5 text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Every Octesy engagement pairs you directly with principal architects, offensive
                  security auditors, and spatial frontend engineers—eliminating account-manager
                  translation layers.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 pt-6 border-t border-zinc-800">
                <div>
                  <div className="font-mono text-2xl font-semibold text-white">100%</div>
                  <div className="mt-1 text-xs text-zinc-400">Direct principal engineer access</div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-semibold text-[#8CC63F]">Zero-Trust</div>
                  <div className="mt-1 text-xs text-zinc-400">Security baked into every commit</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Team Discipline Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM_COLLECTIVE.map((member, idx) => (
            <Reveal key={member.name} delay={idx * 0.06}>
              <div className="h-full p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col justify-between gap-5">
                <div>
                  <div className="text-xs text-zinc-400">
                    {member.location} · {member.specialty}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {member.name}
                  </h3>
                  <div className="text-xs font-medium text-[#8CC63F] mt-0.5">{member.role}</div>
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">{member.focus}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
