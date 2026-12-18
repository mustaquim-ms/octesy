import React, { useState } from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { OctesyMark } from "../ui/OctesyMark";
import { scrollToSection } from "../../lib/utils";
import { downloadOctesyBrochure } from "../../lib/brochure";
import type { AppRoute } from "../layout/Navbar";

interface FooterProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

interface FooterMenuLinkProps {
  label: string;
  onClick?: () => void;
  href?: string;
  external?: boolean;
}

const FooterMenuLink: React.FC<FooterMenuLinkProps> = ({
  label,
  onClick,
  href,
  external,
}) => {
  const innerContent = (
    <>
      {/* Subtle Glass Highlight Backdrop */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-r from-zinc-900/95 via-zinc-900/60 to-transparent opacity-0 group-hover/link:opacity-100 border border-transparent group-hover/link:border-zinc-800/90 transition-all duration-300"
      />

      {/* Left Sliding Brand Chevron */}
      <ChevronRight
        aria-hidden="true"
        className="relative z-10 w-3.5 h-3.5 text-[#8CC63F] -ml-4 opacity-0 -translate-x-2 group-hover/link:ml-0 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-300 ease-out shrink-0"
      />

      {/* Kinetic Text Shift */}
      <span className="relative z-10 text-zinc-300 group-hover/link:text-white group-hover/link:translate-x-0.5 transition-all duration-300">
        {label}
      </span>

      {/* Trailing Diagonal Action Arrow */}
      <ArrowUpRight
        aria-hidden="true"
        className="relative z-10 ml-auto w-3.5 h-3.5 text-[#8CC63F] opacity-0 -translate-x-1.5 translate-y-1.5 group-hover/link:opacity-100 group-hover/link:translate-x-0 group-hover/link:translate-y-0 transition-all duration-300 ease-out shrink-0"
      />

      {/* Bottom Laser Underline Sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-3 right-3 h-[1.5px] bg-gradient-to-r from-[#8CC63F] via-[#00D1FF] to-transparent scale-x-0 origin-left group-hover/link:scale-x-100 transition-transform duration-300 ease-out"
      />
    </>
  );

  const sharedClasses =
    "group/link relative flex items-center gap-2 w-full px-3 py-2 -mx-3 rounded-xl text-sm transition-opacity duration-300 group-hover/col:opacity-45 hover:!opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CC63F]";

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={sharedClasses}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${sharedClasses} text-left`}
    >
      {innerContent}
    </button>
  );
};

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [wordmarkHovered, setWordmarkHovered] = useState(false);
  const [footerLogoAvailable, setFooterLogoAvailable] = useState(true);

  const handleNav = (route: AppRoute, sectionId?: string) => {
    onNavigate(route, sectionId);
    if (route === "home" && sectionId) {
      window.setTimeout(() => scrollToSection(sectionId), 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--fx", `${e.clientX - rect.left}px`);
        e.currentTarget.style.setProperty("--fy", `${e.clientY - rect.top}px`);
      }}
      className="relative bg-black text-white pt-28 pb-16 border-t border-zinc-900 overflow-hidden"
    >
      {/* Ambient Cursor-Reactive Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(520px circle at var(--fx, 50%) var(--fy, 50%), rgba(140, 198, 63, 0.06), transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8">
        {/* Interactive Blur-to-Glow Monumental Wordmark */}
        <div
          onMouseEnter={() => setWordmarkHovered(true)}
          onMouseLeave={() => setWordmarkHovered(false)}
          className="pb-16 border-b border-zinc-900 select-none cursor-default text-center"
        >
          <div
            className="font-display font-extrabold tracking-tighter uppercase leading-[0.85] transition-all duration-500"
            style={{
              fontSize: "clamp(4.5rem, 17vw, 15rem)",
              filter: wordmarkHovered ? "blur(0px)" : "blur(14px)",
              opacity: wordmarkHovered ? 1 : 0.14,
              textShadow: wordmarkHovered
                ? "0 0 80px rgba(140, 198, 63, 0.45)"
                : "none",
            }}
          >
            OCTESY
          </div>
          <p className="mt-4 text-xs text-zinc-500">
            Hover wordmark to illuminate · Bangladeshi ITaaS & Software
            Engineering Firm
          </p>
        </div>

        {/* 4-Column Navigation Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 items-start">
          <div>
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-4">
              <span className="w-3 h-[2px] bg-[#8CC63F]" />
              <span>Capabilities</span>
            </h3>
            <ul className="group/col space-y-1">
              <li>
                <FooterMenuLink
                  label="Zero-Trust Security"
                  onClick={() => handleNav("home", "capabilities")}
                />
              </li>
              <li>
                <FooterMenuLink
                  label="Cloud & Global Edge"
                  onClick={() => handleNav("home", "capabilities")}
                />
              </li>
              <li>
                <FooterMenuLink
                  label="SaaS & Enterprise ERP"
                  onClick={() => handleNav("home", "capabilities")}
                />
              </li>
              <li>
                <FooterMenuLink
                  label="360° Digital Health Check"
                  onClick={() => handleNav("audit")}
                />
              </li>
            </ul>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-4">
              <span className="w-3 h-[2px] bg-[#FDBA21]" />
              <span>Agency</span>
            </h3>
            <ul className="group/col space-y-1">
              <li>
                <FooterMenuLink
                  label="About Octesy"
                  onClick={() => handleNav("home", "about")}
                />
              </li>
              <li>
                <FooterMenuLink
                  label="Delivery Process"
                  onClick={() => handleNav("home", "process")}
                />
              </li>
              <li>
                <FooterMenuLink
                  label="Products & Archives"
                  onClick={() => handleNav("home", "archives")}
                />
              </li>
              <li>
                <FooterMenuLink
                  label="Client Reviews"
                  onClick={() => handleNav("home", "reviews")}
                />
              </li>
              <li>
                <FooterMenuLink
                  label="Pricing Matrix"
                  onClick={() => handleNav("home", "pricing")}
                />
              </li>
              <li>
                <FooterMenuLink
                  label="Capabilities Brochure"
                  onClick={downloadOctesyBrochure}
                />
              </li>
            </ul>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-4">
              <span className="w-3 h-[2px] bg-[#00D1FF]" />
              <span>Connect</span>
            </h3>
            <ul className="group/col space-y-1">
              <li>
                <FooterMenuLink
                  label="hello@octesy.com"
                  href="mailto:hello@octesy.com"
                />
              </li>
              <li>
                <FooterMenuLink
                  label="GitHub"
                  href="https://github.com"
                  external
                />
              </li>
              <li>
                <FooterMenuLink
                  label="LinkedIn"
                  href="https://linkedin.com"
                  external
                />
              </li>
              <li>
                <FooterMenuLink
                  label="X (Twitter)"
                  href="https://x.com"
                  external
                />
              </li>
            </ul>
          </div>

          {/* Continuously Rotating Orbital Emblem Return-to-Top */}
          <div className="flex flex-col items-start md:items-end justify-between gap-6">
            <button
              type="button"
              onClick={() => handleNav("home", "hero")}
              aria-label="Return to top of Octesy"
              className="group/emblem relative w-28 h-28 rounded-full bg-zinc-950 border border-zinc-800/90 flex items-center justify-center p-4 transition-all duration-500 hover:border-[#8CC63F] hover:shadow-[0_0_52px_rgba(140,198,63,0.45)]"
            >
              {/* Counter-Rotating Precision Orbital Ring */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 120"
                className="pointer-events-none absolute inset-0 w-full h-full animate-orbit-reverse opacity-70 group-hover/emblem:opacity-100 transition-opacity"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="56"
                  fill="none"
                  stroke="#8CC63F"
                  strokeWidth="1.5"
                  strokeDasharray="18 14 4 14"
                  strokeLinecap="round"
                  opacity="0.55"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  fill="none"
                  stroke="#00D1FF"
                  strokeWidth="1"
                  strokeDasharray="6 22"
                  strokeLinecap="round"
                  opacity="0.4"
                />
              </svg>

              {/* Soft Radial Backlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-[#8CC63F]/10 blur-md group-hover/emblem:bg-[#8CC63F]/25 transition-colors"
              />

              {/* Always-Rotating Center Logo */}
              <div className="relative z-10 flex items-center justify-center animate-orbit-logo group-hover/emblem:scale-110 transition-transform duration-300">
                {footerLogoAvailable ? (
                  <img
                    src="/footer.webp"
                    alt="Octesy Footer Logo"
                    onError={() => setFooterLogoAvailable(false)}
                    className="w-16 h-16 object-contain"
                  />
                ) : (
                  <OctesyMark
                    className="w-12 h-12 text-white"
                    accentColor="#8CC63F"
                  />
                )}
              </div>
            </button>

            <div className="md:text-right text-xs text-zinc-500">
              © {new Date().getFullYear()} Octesy Engineering. All rights
              reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
