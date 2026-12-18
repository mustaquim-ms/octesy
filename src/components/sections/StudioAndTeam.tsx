import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TEAM_COLLECTIVE, type TeamMember } from "../../data/octesyData";
import { Reveal } from "../ui/Reveal";
import { soundscape } from "../../lib/soundscape";

const ACCENT_PALETTE = ["#8CC63F", "#FDBA21", "#00D1FF", "#93D64C"] as const;

const MemberCard: React.FC<{ member: TeamMember; index: number }> = ({
  member,
  index,
}) => {
  const accent = ACCENT_PALETTE[index % ACCENT_PALETTE.length];
  const [imgSrc, setImgSrc] = useState(member.image);
  const [imgBroken, setImgBroken] = useState(false);

  const initials = member.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Reveal delay={index * 0.07}>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--mx",
            `${e.clientX - rect.left}px`,
          );
          e.currentTarget.style.setProperty(
            "--my",
            `${e.clientY - rect.top}px`,
          );
        }}
        onMouseEnter={() => soundscape.playClick()}
        className="group relative h-full rounded-3xl bg-[#0a0c10] border border-zinc-800/90 hover:border-zinc-600 overflow-hidden flex flex-col justify-between transition-colors shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
      >
        {/* Cursor-Reactive Backlight Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(280px circle at var(--mx, 50%) var(--my, 30%), ${accent}1f, transparent 65%)`,
          }}
        />

        {/* Editorial Full-Width Portrait Stage */}
        <div className="relative aspect-4/5 w-full overflow-hidden bg-zinc-900">
          {!imgBroken ? (
            <img
              src={imgSrc}
              alt={`${member.name} — ${member.role}`}
              referrerPolicy="no-referrer"
              onError={() => {
                if (member.fallbackImage && imgSrc !== member.fallbackImage) {
                  setImgSrc(member.fallbackImage);
                } else {
                  setImgBroken(true);
                }
              }}
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-linear-to-br from-zinc-900 via-[#0d1016] to-black">
              <span
                className="font-display text-5xl font-extrabold tracking-tighter"
                style={{ color: accent }}
              >
                {initials}
              </span>
              <span className="mt-2 font-mono text-[11px] text-zinc-500">
                Octesy Collective
              </span>
            </div>
          )}

          {/* Smooth Dark Vignette Seamless Transition */}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0a0c10] via-[#0a0c10]/25 to-transparent" />

          {/* Clean Top Specular Line on Hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
            style={{ backgroundColor: accent }}
          />

          {/* Bottom-Left Index & Origin Location Readout */}
          <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between gap-2 text-[11px] font-mono">
            <span className="text-zinc-300">{member.location}</span>
            <ArrowUpRight
              className="w-4 h-4 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300"
              style={{ color: accent }}
            />
          </div>
        </div>

        {/* Uncropped High-Contrast Typography & Bio */}
        <div className="relative z-10 p-6 pt-3 flex-1 flex flex-col justify-between gap-5">
          <div>
            <h3 className="font-display text-xl font-bold text-white tracking-tight leading-snug group-hover:text-lime-brand transition-colors">
              {member.name}
            </h3>
            <p
              className="mt-1.5 text-xs sm:text-[13px] font-semibold leading-snug"
              style={{ color: accent }}
            >
              {member.role}
            </p>
            <p className="mt-3 text-xs font-mono text-zinc-400 leading-relaxed">
              {member.specialty}
            </p>
          </div>

          <p className="pt-4 border-t border-zinc-800/80 text-sm text-zinc-300 leading-relaxed">
            {member.focus}
          </p>
        </div>
      </motion.article>
    </Reveal>
  );
};

export const StudioAndTeam: React.FC = () => {
  const studioRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: studioRef,
    offset: ["start end", "end start"],
  });
  const studioImgY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      id="team"
      ref={studioRef}
      className="bg-obsidian text-white py-24 sm:py-32 border-t border-zinc-900 overflow-hidden"
    >
      <div className="mx-auto max-w-330 px-4 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Parallax Studio Visual */}
            <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900 min-h-75">
              <motion.img
                style={{ y: studioImgY, scale: 1.06 }}
                src="/src/assets/images/studio_dhaka_engineering_1797576268240.jpg"
                alt="Octesy Dhaka software engineering and cybersecurity studio"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-lime-brand">
                    Dhaka · Singapore · London
                  </p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                    Engineering Collective
                  </h3>
                </div>
                <span className="text-xs text-zinc-300">
                  Senior Systems, Security &amp; 3D Specialists
                </span>
              </div>
            </div>

            {/* Editorial Narrative */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div>
                <p className="text-sm font-medium text-lime-brand mb-3">
                  Built in Dhaka for the Edge
                </p>
                <h2
                  className="font-display font-bold tracking-tight text-white text-balance"
                  style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.75rem)" }}
                >
                  Small, Senior Squads. Zero Handoff Friction.
                </h2>
                <p className="mt-5 text-sm sm:text-base text-zinc-400 leading-relaxed">
                  Every Octesy engagement pairs you directly with principal
                  architects, offensive security auditors, and spatial frontend
                  engineers—eliminating account-manager translation layers.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 pt-6 border-t border-zinc-800">
                <div>
                  <div className="font-mono text-2xl font-semibold text-white">
                    100%
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">
                    Direct principal engineer access
                  </div>
                </div>
                <div>
                  <div className="font-mono text-2xl font-semibold text-lime-brand">
                    Zero-Trust
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">
                    Security baked into every commit
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Editorial Portrait Collective Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {TEAM_COLLECTIVE.map((member, idx) => (
            <MemberCard key={member.name} member={member} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
