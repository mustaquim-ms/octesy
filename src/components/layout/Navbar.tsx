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
import { scrollToSection, scrollToTop } from "../../lib/utils";
import { soundscape } from "../../lib/soundscape";

export type AppRoute = "home" | "audit" | "product" | "case";

interface NavbarProps {
  route: AppRoute;
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

const TOP_NAV_ITEMS: {
  id: string;
  label: string;
  route: AppRoute;
  sectionId?: string;
}[] = [
  { id: "about", label: "About", route: "home", sectionId: "about" },
  {
    id: "capabilities",
    label: "Capabilities",
    route: "home",
    sectionId: "capabilities",
  },
  { id: "archives", label: "Archives", route: "home", sectionId: "archives" },
  { id: "reviews", label: "Reviews", route: "home", sectionId: "reviews" },
  { id: "audit", label: "360° Audit", route: "audit" },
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

  const effectiveActive =
    route === "audit"
      ? "audit"
      : route === "product" || route === "case"
        ? "archives"
        : activeSection;
  const isScrolledHome = scrolled && route === "home";
  const showLeftSidebar = isScrolledHome && railVisible;
  const isDarkHeader = route !== "home";

  const handleLinkClick = (targetRoute: AppRoute, sectionId?: string) => {
    soundscape.playClick();
    setMobileOpen(false);
    if (sectionId) setActiveSection(sectionId);
    onNavigate(targetRoute, sectionId);
    if (targetRoute === "home" && sectionId) {
      window.setTimeout(() => scrollToSection(sectionId), 65);
    } else if (targetRoute !== "home") {
      window.setTimeout(() => scrollToTop(), 30);
    }
  };

  return (
    <>
      {/* TOP ARCHITECTURAL GLASS DOCK (Clean Open Links with Vertical Roll Hover Animation) */}
      <AnimatePresence>
        {(!isScrolledHome || mobileOpen) && (
          <motion.header
            key="top-navbar-dock"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="fixed top-0 left-0 right-0 z-1000 px-4 sm:px-8 pt-4 pointer-events-none"
          >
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
              className={`group/nav pointer-events-auto relative mx-auto max-w-305 flex items-center justify-between gap-6 px-5 sm:px-7 py-2.5 rounded-2xl border overflow-hidden transition-colors duration-300 ${
                isDarkHeader
                  ? "bg-[#090b10]/94 border-zinc-800 text-white shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
                  : "bg-white/95 border-zinc-200/90 text-zinc-950 shadow-[0_12px_36px_rgba(9,11,15,0.06)]"
              }`}
            >
              {/* Subtle Cursor-Reactive Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover/nav:opacity-100 transition-opacity duration-300"
                style={{
                  background: isDarkHeader
                    ? "radial-gradient(280px circle at var(--nx, 50%) var(--ny, 50%), rgba(140, 198, 63, 0.12), transparent 70%)"
                    : "radial-gradient(280px circle at var(--nx, 50%) var(--ny, 50%), rgba(140, 198, 63, 0.1), transparent 70%)",
                }}
              />

              {/* Zone 1: Logo */}
              <a
                href="#hero"
                aria-label="Octesy Home"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("home", "hero");
                }}
                className="relative z-10 flex items-center shrink-0 py-0.5 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-brand rounded-lg"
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

              {/* Zone 2: Dark Center Capsule with Rollable Text Hover Animation */}
              <nav
                aria-label="Primary Navigation"
                className="relative z-10 hidden md:flex items-center gap-1 lg:gap-2 px-2.5 py-1.5 rounded-xl bg-[#101114] border border-zinc-800/90 shadow-inner"
              >
                {TOP_NAV_ITEMS.map((item) => {
                  const isActive = effectiveActive === item.id;
                  return (
                    <a
                      key={item.id}
                      href={
                        item.route === "audit" ? "#audit" : `#${item.sectionId}`
                      }
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.route, item.sectionId);
                      }}
                      className={`group/item relative px-3.5 py-1.5 rounded-lg text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors ${
                        isActive ? "text-white" : "text-zinc-300"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="top-navbar-active-bg"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-lg bg-white/10"
                        />
                      )}

                      {/* Rollable Vertical Slot Text */}
                      <span className="relative z-10 block h-4.5 overflow-hidden leading-4.5">
                        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:-translate-y-full">
                          {item.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="block text-lime-brand font-bold transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:-translate-y-full"
                        >
                          {item.label}
                        </span>
                      </span>

                      {isActive && (
                        <motion.span
                          layoutId="top-nav-laser"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 30,
                          }}
                          className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-lime-brand"
                        />
                      )}
                    </a>
                  );
                })}
              </nav>

              {/* Zone 3: Magnetic Kinetic Wipe CTA + Mobile Trigger */}
              <div className="relative z-10 flex items-center gap-3 shrink-0">
                <Magnetic strength={0.16}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick("home", "contact")}
                    className={`group/cta relative hidden sm:inline-flex items-center gap-2 overflow-hidden px-5 py-2.5 rounded-xl text-xs font-bold tracking-wide whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-brand ${
                      isDarkHeader
                        ? "bg-white text-black"
                        : "bg-zinc-950 text-white"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -translate-x-full group-hover/cta:translate-x-0 bg-lime-brand transition-transform duration-300 ease-out"
                    />
                    <span className="relative z-10 h-4 overflow-hidden leading-4">
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:-translate-y-full">
                        Start Project
                      </span>
                      <span
                        aria-hidden="true"
                        className="block text-black transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:-translate-y-full"
                      >
                        Start Project
                      </span>
                    </span>
                    <span className="relative z-10 w-3.5 h-3.5 overflow-hidden flex items-center justify-center">
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/cta:translate-x-4 group-hover/cta:-translate-y-4" />
                      <ArrowUpRight className="w-3.5 h-3.5 absolute -translate-x-4 translate-y-4 text-black transition-transform duration-300 group-hover/cta:translate-x-0 group-hover/cta:translate-y-0" />
                    </span>
                  </button>
                </Magnetic>

                <button
                  type="button"
                  onClick={() => {
                    soundscape.playClick();
                    setMobileOpen((prev) => !prev);
                  }}
                  aria-label={
                    mobileOpen
                      ? "Close navigation menu"
                      : "Open navigation menu"
                  }
                  className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border transition-colors ${
                    isDarkHeader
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
          className="fixed left-0 top-1/4 bottom-1/4 w-4 z-990 hidden sm:block"
        />
      )}

      {/* SCROLLED LEFT-MIDDLE ICON-ONLY SIDEBAR RAIL */}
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
            className="fixed left-3 sm:left-5 top-1/2 -translate-y-1/2 z-1000 hidden sm:flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-[#0a0c10]/96 border border-zinc-800 shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
          >
            {/* Compact Brand Mark */}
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
                      className="absolute inset-0 rounded-xl bg-lime-brand shadow-[0_0_14px_rgba(140,198,63,0.45)]"
                    />
                  )}
                  <Icon className="relative z-10 w-4 h-4" />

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
        <div className="sm:hidden fixed top-4 left-4 z-1000">
          <button
            type="button"
            onClick={() => {
              soundscape.playClick();
              setMobileOpen(true);
            }}
            aria-label="Open navigation menu"
            className="w-11 h-11 rounded-2xl bg-[#0a0c10]/95 border border-zinc-800 text-white flex items-center justify-center shadow-xl"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed top-20 left-4 right-4 z-1000 md:hidden p-5 rounded-2xl bg-[#090a0d] border border-zinc-800 text-white shadow-2xl">
          <div className="flex flex-col gap-2 text-sm font-medium">
            {SIDEBAR_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.route, item.sectionId)}
                className={`flex items-center gap-3 text-left py-2 border-b border-zinc-800/70 ${
                  effectiveActive === item.id
                    ? "text-lime-brand font-semibold"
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
