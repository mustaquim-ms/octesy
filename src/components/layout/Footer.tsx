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
      <ChevronRight
        aria-hidden="true"
        className="w-3.5 h-3.5 text-[#E8E3D5] -ml-4 opacity-0 -translate-x-2 group-hover/link:ml-0 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-300 ease-out shrink-0"
      />
      <span className="text-[#C9C4B8] group-hover/link:text-[#FAF9F6] transition-colors duration-200">
        {label}
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="ml-auto w-3.5 h-3.5 text-[#8E8A80] opacity-0 -translate-x-1 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-300 shrink-0"
      />
    </>
  );

  const sharedClasses =
    "group/link relative flex items-center gap-2 w-full py-2 text-sm border-b border-transparent hover:border-[#F5F4F0]/18 transition-all duration-300 cursor-pointer";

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
  const [mainLogoAvailable, setMainLogoAvailable] = useState(true);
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
    <footer className="relative bg-[#070709] text-[#FAF9F6] pt-24 pb-16 border-t border-[#F5F4F0]/12 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-330 px-4 sm:px-8">
        {/* Monumental Interactive Main Logo */}
        <div
          onMouseEnter={() => setWordmarkHovered(true)}
          onMouseLeave={() => setWordmarkHovered(false)}
          className="pb-16 border-b border-[#F5F4F0]/12 select-none cursor-default text-center"
        >
          <div
            className="flex items-center justify-center transition-all duration-500 ease-out will-change-[filter,opacity]"
            style={{
              filter: wordmarkHovered ? "blur(0px)" : "blur(10px)",
              opacity: wordmarkHovered ? 1 : 0.24,
            }}
          >
            {mainLogoAvailable ? (
              <img
                src="/logo.png"
                alt="OCTESY"
                onError={() => setMainLogoAvailable(false)}
                className="w-auto max-w-full object-contain mx-auto"
                style={{ height: "clamp(5.2rem, 17vw, 15rem)" }}
              />
            ) : (
              <div className="inline-flex items-center justify-center gap-4 sm:gap-8">
                <OctesyMark
                  className="shrink-0 w-14 h-14 sm:w-24 sm:h-24 lg:w-36 lg:h-36"
                  accentColor="#7ed957"
                />
                <div
                  className="font-garet font-bold tracking-tight uppercase leading-[0.88]"
                  style={{ fontSize: "clamp(3.6rem, 14vw, 12.5rem)" }}
                >
                  <span className="text-octe">OCTE</span>
                  <span className="text-sy">SY</span>
                </div>
              </div>
            )}
          </div>
          <p className="mt-5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#8E8A80]">
            Hover to illuminate · Dhaka HQ · Global Edge Engineering
          </p>
        </div>

        {/* 4-Column Navigation Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 items-start">
          <div>
            <h3 className="text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-4">
              Capabilities
            </h3>
            <ul className="space-y-0.5">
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
                  label="Live 360° Domain Audit"
                  onClick={() => handleNav("audit")}
                />
              </li>
              <li>
                <FooterMenuLink
                  label="Interactive Terminal"
                  onClick={() => handleNav("home", "terminal")}
                />
              </li>
              <li>
                <FooterMenuLink
                  label="Common Questions (FAQ)"
                  onClick={() => handleNav("home", "faq")}
                />
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-4">
              Company
            </h3>
            <ul className="space-y-0.5">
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
                  label="Product Ecosystem"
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
                  label="Pricing & Estimator"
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
            <h3 className="text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#8E8A80] mb-4">
              Connect
            </h3>
            <ul className="space-y-0.5">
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

          {/* Rotating Emblem Return-to-Top */}
          <div className="flex flex-col items-start md:items-end justify-between gap-6">
            <button
              type="button"
              onClick={() => handleNav("home", "hero")}
              aria-label="Return to top of Octesy"
              className="group/emblem relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-[#F5F4F0]/14 flex items-center justify-center transition-all duration-300 hover:border-[#F5F4F0]/40 hover:scale-105 cursor-pointer"
            >
              <div className="relative z-10 flex items-center justify-center animate-orbit-logo">
                {footerLogoAvailable ? (
                  <img
                    src="/footer.webp"
                    alt="Octesy Footer Logo"
                    onError={() => setFooterLogoAvailable(false)}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
                  />
                ) : (
                  <OctesyMark
                    className="w-14 h-14 sm:w-16 sm:h-16"
                    accentColor="#7ed957"
                  />
                )}
              </div>
            </button>

            <div className="md:text-right text-[11px] font-mono text-[#8E8A80]">
              © {new Date().getFullYear()} Octesy Engineering. All rights
              reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
