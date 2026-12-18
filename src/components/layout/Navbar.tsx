import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Home,
  Building2,
  Cpu,
  GitBranch,
  FolderKanban,
  MessageSquareQuote,
  CreditCard,
  ShieldCheck,
  Send,
} from "lucide-react";
import { OctesyMark } from "../ui/OctesyMark";
import { Magnetic } from "../ui/Magnetic";
import { scrollToSection } from "../../lib/utils";

export type AppRoute = "home" | "audit";

interface NavbarProps {
  route: AppRoute;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

const TOP_NAV_ITEMS: {
  id: string;
  index: string;
  label: string;
  route: AppRoute;
  sectionId?: string;
}[] = [
  {
    id: "about",
    index: "01",
    label: "About",
    route: "home",
    sectionId: "about",
  },
  {
    id: "capabilities",
    index: "02",
    label: "Capabilities",
    route: "home",
    sectionId: "capabilities",
  },
  {
    id: "archives",
    index: "03",
    label: "Archives",
    route: "home",
    sectionId: "archives",
  },
  {
    id: "reviews",
    index: "04",
    label: "Reviews",
    route: "home",
    sectionId: "reviews",
  },
  { id: "audit", index: "05", label: "360° Audit", route: "audit" },
];

const SIDEBAR_ITEMS: {
  id: string;
  label: string;
  route: AppRoute;
  sectionId?: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: "hero", label: "Home", route: "home", sectionId: "hero", icon: Home },
  {
    id: "about",
    label: "About Octesy",
    route: "home",
    sectionId: "about",
    icon: Building2,
  },
  {
    id: "capabilities",
    label: "Capabilities",
    route: "home",
    sectionId: "capabilities",
    icon: Cpu,
  },
  {
    id: "process",
    label: "Process",
    route: "home",
    sectionId: "process",
    icon: GitBranch,
  },
  {
    id: "archives",
    label: "Archives",
    route: "home",
    sectionId: "archives",
    icon: FolderKanban,
  },
  {
    id: "reviews",
    label: "Reviews",
    route: "home",
    sectionId: "reviews",
    icon: MessageSquareQuote,
  },
  {
    id: "pricing",
    label: "Pricing",
    route: "home",
    sectionId: "pricing",
    icon: CreditCard,
  },
  { id: "audit", label: "360° Audit", route: "audit", icon: ShieldCheck },
  {
    id: "contact",
    label: "Contact",
    route: "home",
    sectionId: "contact",
    icon: Send,
  },
];

export const Navbar: React.FC<NavbarProps> = ({ route, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [railVisible, setRailVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoAvailable, setLogoAvailable] = useState(true);

  const hideTimerRef = React.useRef<number | null>(null);
  const hoveringRailRef = React.useRef(false);

  const scheduleRailHide = React.useCallback(() => {
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
    }
    hideTimerRef.current = window.setTimeout(() => {
      if (!hoveringRailRef.current) {
        setRailVisible(false);
      }
    }, 950);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 90;
      setScrolled(isScrolled);

      if (isScrolled && route === "home") {
        setRailVisible(true);
        scheduleRailHide();
      } else {
        setRailVisible(false);
        if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
      }

      if (route === "home") {
        const sectionIds = [
          "hero",
          "about",
          "capabilities",
          "process",
          "archives",
          "reviews",
          "pricing",
          "contact",
        ];
        let matched = "hero";
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= 120) {
              matched = id;
            }
          }
        }
        setActiveSection(matched);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, [route, scheduleRailHide]);

  const effectiveActive = route === "audit" ? "audit" : activeSection;
  const isScrolledHome = scrolled && route === "home";
  const showLeftSidebar = isScrolledHome && railVisible;

  const handleLinkClick = (targetRoute: AppRoute, sectionId?: string) => {
    setMobileOpen(false);
    if (sectionId) setActiveSection(sectionId);
    onNavigate(targetRoute, sectionId);
    if (targetRoute === "home" && sectionId) {
      window.setTimeout(() => scrollToSection(sectionId), 60);
    }
  };

  const isAudit = route === "audit";

  return (
    <>
      {/* TOP ARCHITECTURAL PRECISION DOCK (Visible at Hero Top & on /audit route) */}
      <AnimatePresence>
        {(!isScrolledHome || mobileOpen) && (
          <motion.header
            key="top-navbar-dock"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -28, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="fixed top-0 left-0 right-0 z-[1000] px-4 sm:px-8 pt-4 pointer-events-none"
          >
            {/* Outer Precision Gradient Chassis */}
            <div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                  "--nx",
                  `${e.clientX - rect.left}px`,
                );
                e.currentTarget.style.setProperty(
                  "--ny",
                  `${e.clientY - rect.top}px`,
                );
              }}
              className={`group/nav pointer-events-auto relative mx-auto max-w-[1160px] p-[1px] rounded-[22px] overflow-hidden transition-shadow duration-300 ${
                isAudit
                  ? "bg-gradient-to-r from-zinc-800 via-zinc-700/80 to-zinc-800 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
                  : "bg-gradient-to-r from-zinc-200 via-zinc-300/85 to-zinc-200 shadow-[0_18px_48px_rgba(9,11,15,0.08)]"
              }`}
            >
              {/* Animated Top Edge Shimmer Beam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-[1.5px] w-44 animate-beam-sweep bg-gradient-to-r from-transparent via-[#8CC63F] to-[#00D1FF] opacity-85"
              />

              {/* Cursor-Reactive Border Highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover/nav:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "radial-gradient(260px circle at var(--nx, 50%) var(--ny, 50%), rgba(140, 198, 63, 0.35), transparent 70%)",
                }}
              />

              {/* Inner Architectural Deck */}
              <div
                className={`relative flex items-center justify-between gap-4 sm:gap-6 px-4 sm:px-5 py-2.5 rounded-[21px] ${
                  isAudit
                    ? "bg-[#090b10]/96 text-white"
                    : "bg-white/95 text-zinc-950"
                }`}
              >
                {/* Zone 1: Enlarged Logo Only + Precision Hairline Divider */}
                <div className="flex items-center gap-4 shrink-0">
                  <a
                    href="#hero"
                    aria-label="Octesy Home"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick("home", "hero");
                    }}
                    className="group/logo relative flex items-center py-0.5 px-1.5 rounded-xl transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CC63F]"
                  >
                    {logoAvailable ? (
                      <img
                        src="/logo.png"
                        alt="Octesy"
                        onError={() => setLogoAvailable(false)}
                        className="h-10 sm:h-12 w-auto object-contain shrink-0"
                      />
                    ) : (
                      <OctesyMark
                        className="w-10 h-10 sm:w-11 sm:h-11 shrink-0"
                        accentColor="#8CC63F"
                      />
                    )}
                  </a>

                  <div
                    aria-hidden="true"
                    className={`hidden lg:block h-7 w-px ${
                      isAudit ? "bg-zinc-800" : "bg-zinc-200"
                    }`}
                  />
                </div>

                {/* Zone 2: Dark Obsidian Contrast Floating Rail */}
                <nav
                  aria-label="Primary Navigation"
                  className={`hidden md:flex items-center gap-1 p-1.5 rounded-2xl border shadow-inner ${
                    isAudit
                      ? "bg-zinc-900/90 border-zinc-800"
                      : "bg-zinc-950 border-zinc-800/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                  }`}
                >
                  {TOP_NAV_ITEMS.map((item) => {
                    const isActive = effectiveActive === item.id;
                    return (
                      <a
                        key={item.id}
                        href={
                          item.route === "audit"
                            ? "#audit"
                            : `#${item.sectionId}`
                        }
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(item.route, item.sectionId);
                        }}
                        className={`group/item relative flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                          isActive
                            ? "text-white"
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="top-navbar-active-pill"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-xl bg-zinc-800/95 border border-zinc-700/80 shadow-[0_2px_12px_rgba(0,0,0,0.4)]"
                          />
                        )}

                        {/* Monospaced Index Tag */}
                        <span
                          className={`relative z-10 font-mono text-[10px] transition-colors ${
                            isActive
                              ? "text-[#8CC63F]"
                              : "text-zinc-500 group-hover/item:text-[#8CC63F]"
                          }`}
                        >
                          {item.index}
                        </span>

                        {/* Dual-Layer Kinetic Text Roll on Hover */}
                        <span className="relative z-10 h-4 overflow-hidden flex flex-col">
                          <span className="leading-4 transition-transform duration-300 ease-out group-hover/item:-translate-y-4">
                            {item.label}
                          </span>
                          <span
                            aria-hidden="true"
                            className="leading-4 text-[#8CC63F] transition-transform duration-300 ease-out group-hover/item:-translate-y-4"
                          >
                            {item.label}
                          </span>
                        </span>

                        {/* Active Bottom Laser Indicator */}
                        {isActive && (
                          <motion.span
                            layoutId="top-nav-laser"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 30,
                            }}
                            className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-[#8CC63F] via-[#9ee048] to-[#00D1FF] shadow-[0_0_10px_rgba(140,198,63,0.8)]"
                          />
                        )}
                      </a>
                    );
                  })}
                </nav>

                {/* Zone 3: Magnetic Kinetic CTA + Mobile Trigger */}
                <div className="flex items-center gap-3 shrink-0">
                  <Magnetic strength={0.18}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick("home", "contact")}
                      className={`group/cta relative hidden sm:inline-flex items-center gap-2 overflow-hidden px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide whitespace-nowrap shrink-0 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8CC63F] ${
                        isAudit
                          ? "bg-white text-black shadow-[0_0_24px_rgba(140,198,63,0.2)]"
                          : "bg-zinc-950 text-white shadow-[0_8px_24px_rgba(0,0,0,0.16)]"
                      }`}
                    >
                      {/* Sweeping Brand Lime Fill */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -translate-x-full group-hover/cta:translate-x-0 bg-gradient-to-r from-[#8CC63F] to-[#9ee048] transition-transform duration-300 ease-out"
                      />

                      <span className="relative z-10 group-hover/cta:text-black transition-colors">
                        Start Project
                      </span>

                      {/* Dual-Arrow Kinetic Exchange */}
                      <span className="relative z-10 w-4 h-4 overflow-hidden flex items-center justify-center">
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/cta:translate-x-4 group-hover/cta:-translate-y-4" />
                        <ArrowUpRight className="w-3.5 h-3.5 absolute -translate-x-4 translate-y-4 text-black transition-transform duration-300 group-hover/cta:translate-x-0 group-hover/cta:translate-y-0" />
                      </span>
                    </button>
                  </Magnetic>

                  <button
                    type="button"
                    onClick={() => setMobileOpen((prev) => !prev)}
                    aria-label={
                      mobileOpen
                        ? "Close navigation menu"
                        : "Open navigation menu"
                    }
                    className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border transition-colors ${
                      isAudit
                        ? "border-zinc-800 bg-zinc-900 text-white"
                        : "border-zinc-200 bg-zinc-50 text-zinc-950"
                    }`}
                  >
                    {mobileOpen ? (
                      <X className="w-5 h-5" />
                    ) : (
                      <Menu className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Subtle Left-Edge Hover Reveal Strip while reading scrolled sections */}
      {isScrolledHome && !railVisible && (
        <div
          aria-hidden="true"
          onMouseEnter={() => {
            setRailVisible(true);
            scheduleRailHide();
          }}
          className="fixed left-0 top-1/4 bottom-1/4 w-4 z-[990] hidden sm:block"
        />
      )}

      {/* SCROLLED LEFT-MIDDLE ICON-ONLY SIDEBAR RAIL (Visible while scrolling, auto-hides while reading) */}
      <AnimatePresence>
        {showLeftSidebar && (
          <motion.aside
            key="left-middle-icon-rail"
            initial={{ opacity: 0, x: -48, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -48, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 340, damping: 28 }}
            onMouseEnter={() => {
              hoveringRailRef.current = true;
              if (hideTimerRef.current)
                window.clearTimeout(hideTimerRef.current);
            }}
            onMouseLeave={() => {
              hoveringRailRef.current = false;
              scheduleRailHide();
            }}
            aria-label="Section Quick Navigation"
            className="fixed left-3 sm:left-5 top-1/2 -translate-y-1/2 z-[1000] hidden sm:flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-[#0a0c10]/96 border border-zinc-800 shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
          >
            {/* Compact Brand Mark at Top of Rail */}
            <button
              type="button"
              onClick={() => handleLinkClick("home", "hero")}
              title="Octesy Home"
              aria-label="Octesy Home"
              className="w-9 h-9 rounded-xl flex items-center justify-center mb-1 pb-1 border-b border-zinc-800/80 hover:scale-105 transition-transform"
            >
              {logoAvailable ? (
                <img
                  src="/logo.png"
                  alt="Octesy"
                  onError={() => setLogoAvailable(false)}
                  className="w-6 h-6 object-contain"
                />
              ) : (
                <OctesyMark
                  className="w-6 h-6 text-white"
                  accentColor="#8CC63F"
                />
              )}
            </button>

            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = effectiveActive === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.route, item.sectionId)}
                  aria-label={item.label}
                  className={`group relative w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                    isActive
                      ? "text-black"
                      : "text-zinc-400 hover:text-white hover:bg-zinc-800/70"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="left-rail-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#8CC63F] shadow-[0_0_14px_rgba(140,198,63,0.45)]"
                    />
                  )}
                  <Icon className="relative z-10 w-4 h-4" />

                  {/* Hover Label Tooltip */}
                  <span className="pointer-events-none absolute left-12 px-2.5 py-1 rounded-lg bg-[#101217] border border-zinc-700 text-xs font-medium text-white whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-xl">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Mobile Compact Floating Menu Trigger when scrolled */}
      {isScrolledHome && !mobileOpen && (
        <div className="sm:hidden fixed top-4 left-4 z-[1000]">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="w-11 h-11 rounded-2xl bg-[#0a0c10]/95 border border-zinc-800 text-white flex items-center justify-center shadow-xl"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed top-20 left-4 right-4 z-[1000] md:hidden p-5 rounded-2xl bg-[#090a0d] border border-zinc-800 text-white shadow-2xl">
          <div className="flex flex-col gap-2 text-sm font-medium">
            {SIDEBAR_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.route, item.sectionId)}
                className={`flex items-center gap-3 text-left py-2 border-b border-zinc-800/70 ${
                  effectiveActive === item.id
                    ? "text-[#8CC63F] font-semibold"
                    : "text-zinc-300"
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
};
