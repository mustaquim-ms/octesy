import React, { useState } from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { OctesyMark } from "../ui/OctesyMark";
import { scrollToSection, scrollToTop } from "../../lib/utils";
import { downloadOctesyBrochure } from "../../lib/brochure";
import { soundscape } from "../../lib/soundscape";
import type { AppRoute } from "../layout/Navbar";

interface FooterProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onPreviewBrochure?: () => void;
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
        className="pointer-events-none absolute inset-0 rounded-xl bg-linear-to-r from-zinc-900/95 via-zinc-900/60 to-transparent opacity-0 group-hover/link:opacity-100 border border-transparent group-hover/link:border-zinc-800/90 transition-all duration-300"
      />

      {/* Left Sliding Brand Chevron */}
      <ChevronRight
        aria-hidden="true"
        className="relative z-10 w-3.5 h-3.5 text-lime-brand -ml-4 opacity-0 -translate-x-2 group-hover/link:ml-0 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-300 ease-out shrink-0"
      />

      {/* Kinetic Text Shift */}
      <span className="relative z-10 text-zinc-300 group-hover/link:text-white group-hover/link:translate-x-0.5 transition-all duration-300">
        {label}
      </span>

      {/* Trailing Diagonal Action Arrow */}
      <ArrowUpRight
        aria-hidden="true"
        className="relative z-10 ml-auto w-3.5 h-3.5 text-lime-brand opacity-0 -translate-x-1.5 translate-y-1.5 group-hover/link:opacity-100 group-hover/link:translate-x-0 group-hover/link:translate-y-0 transition-all duration-300 ease-out shrink-0"
      />

      {/* Bottom Laser Underline Sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-3 right-3 h-[1.5px] bg-linear-to-r from-lime-brand via-cyan-brand to-transparent scale-x-0 origin-left group-hover/link:scale-x-100 transition-transform duration-300 ease-out"
      />
    </>
  );

  const sharedClasses =
    "group/link relative flex items-center gap-2 w-full px-3 py-2 -mx-3 rounded-xl text-sm transition-opacity duration-300 group-hover/col:opacity-45 hover:!opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-brand";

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

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onPreviewBrochure,
}) => {
  const [wordmarkHovered, setWordmarkHovered] = useState(false);
  const [footerLogoAvailable, setFooterLogoAvailable] = useState(true);

  const handleNav = (route: AppRoute, sectionId?: string) => {
    soundscape.playClick();
    onNavigate(route, sectionId);
    if (route === "home" && sectionId) {
      window.setTimeout(() => scrollToSection(sectionId), 65);
    } else {
      scrollToTop();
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

      <div className="relative z-10 mx-auto max-w-330 px-4 sm:px-8">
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
              <span className="w-3 h-0.5 bg-lime-brand" />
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
              <span className="w-3 h-0.5 bg-amber-brand" />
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
                  onClick={() => {
                    soundscape.playClick();
                    if (onPreviewBrochure) onPreviewBrochure();
                    else downloadOctesyBrochure();
                  }}
                />
              </li>
            </ul>
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-4">
              <span className="w-3 h-0.5 bg-cyan-brand" />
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

          {/* Continuously Rotating Footer Logo Return-to-Top */}
          <div className="flex flex-col items-start md:items-end justify-between gap-6">
            <button
              type="button"
              onClick={() => handleNav("home", "hero")}
              aria-label="Return to top of Octesy"
              className="group/emblem relative w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-brand"
            >
              {/* Soft Ambient Radial Glow */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-full bg-lime-brand/10 blur-xl group-hover/emblem:bg-lime-brand/25 transition-colors duration-300"
              />

              {/* Always-Rotating Center Logo (matching reference video) */}
              <div className="relative z-10 flex items-center justify-center animate-orbit-logo">
                {footerLogoAvailable ? (
                  <img
                    src="/footer.webp"
                    alt="Octesy Footer Logo"
                    onError={() => setFooterLogoAvailable(false)}
                    className="w-20 h-20 sm:w-24 sm:h-24 object-contain"
                  />
                ) : (
                  <OctesyMark
                    className="w-16 h-16 sm:w-20 sm:h-20 text-white"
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
