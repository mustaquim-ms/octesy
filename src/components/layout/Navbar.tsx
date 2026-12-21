import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  Command,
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
  onOpenCommand?: () => void;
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
  { id: "archives", label: "Platforms", route: "home", sectionId: "archives" },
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
    label: "Platforms",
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

export const Navbar: React.FC<NavbarProps> = ({
  route,
  onNavigate,
  onOpenCommand,
}) => {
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
      {/* Unified Matte Obsidian Top Glass Dock */}
      <AnimatePresence>
        {(!isScrolledHome || mobileOpen) && (
          <motion.header
            key="top-navbar-dock"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -22, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="fixed top-0 left-0 right-0 z-1000 px-4 sm:px-8 pt-4 pointer-events-none"
          >
            <div className="pointer-events-auto relative mx-auto max-w-305 flex items-center justify-between gap-4 px-5 sm:px-6 py-2.5 rounded-2xl border border-[#F5F4F0]/14 bg-[#09090B]/90 backdrop-blur-xl text-[#FAF9F6] shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
              {/* Zone 1: Brand Mark + Colorful Garet Wordmark */}
              <a
                href="#hero"
                aria-label="Octesy Home"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("home", "hero");
                }}
                className="flex items-center gap-2.5 shrink-0 py-0.5 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-octe rounded-lg"
              >
                {logoAvailable ? (
                  <img
                    src="/logo.png"
                    alt="Octesy"
                    onError={() => setLogoAvailable(false)}
                    className="h-9 sm:h-10 w-auto object-contain shrink-0"
                  />
                ) : (
                  <span className="inline-flex items-center gap-2.5">
                    <OctesyMark
                      className="w-8 h-8 shrink-0"
                      accentColor="#7ed957"
                    />
                    <span className="font-garet font-bold text-lg tracking-tight leading-none">
                      <span className="text-octe">OCTE</span>
                      <span className="text-sy">SY</span>
                    </span>
                  </span>
                )}
              </a>

              {/* Zone 2: Dark Center Capsule with Rollable Hover Text Animation */}
              <nav
                aria-label="Primary Navigation"
                className="hidden md:flex items-center gap-1 lg:gap-1.5 px-2 py-1.5 rounded-xl bg-[#111115] border border-[#F5F4F0]/10"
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
                      className={`group/item relative px-3.5 py-1.5 rounded-lg text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                        isActive ? "text-[#FAF9F6]" : "text-[#C9C4B8]"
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
                          className="absolute inset-0 rounded-lg bg-[#F5F4F0]/10"
                        />
                      )}

                      {/* Rollable Vertical Slot Text */}
                      <span className="relative z-10 block h-4.5 overflow-hidden leading-4.5">
                        <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:-translate-y-full">
                          {item.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="block text-[#FAF9F6] font-semibold transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/item:-translate-y-full"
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
                          className="absolute bottom-0.5 left-3.5 right-3.5 h-px bg-[#E8E3D5]"
                        />
                      )}
                    </a>
                  );
                })}
              </nav>

              {/* Zone 3: Command Palette Trigger + Magnetic CTA + Mobile Trigger */}
              <div className="flex items-center gap-2.5 shrink-0">
                {onOpenCommand && (
                  <button
                    type="button"
                    onClick={() => {
                      soundscape.playClick();
                      onOpenCommand();
                    }}
                    aria-label="Open command palette"
                    className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#111115] border border-[#F5F4F0]/14 text-[#8E8A80] hover:text-[#FAF9F6] hover:border-[#F5F4F0]/35 transition-colors text-[11px] font-mono cursor-pointer"
                  >
                    <Command className="w-3.5 h-3.5" />
                    <span>K</span>
                  </button>
                )}

                <Magnetic strength={0.14}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick("home", "contact")}
                    className="group/cta relative hidden sm:inline-flex items-center gap-2 overflow-hidden px-5 py-2.5 rounded-xl bg-[#FAF9F6] text-[#070709] text-xs font-bold tracking-wide whitespace-nowrap shrink-0 transition-colors hover:bg-[#E8E3D5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-octe cursor-pointer"
                  >
                    <span className="h-4 overflow-hidden leading-4">
                      <span className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:-translate-y-full">
                        Start Project
                      </span>
                      <span
                        aria-hidden="true"
                        className="block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:-translate-y-full"
                      >
                        Start Project
                      </span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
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
                  className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#F5F4F0]/18 bg-[#111115] text-[#FAF9F6]"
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

      {/* Left-Edge Hover Reveal Strip when scrolled */}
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

      {/* Scrolled Monochrome Icon Sidebar Rail */}
      <AnimatePresence>
        {showLeftSidebar && (
          <motion.aside
            key="left-middle-icon-rail"
            initial={{ opacity: 0, x: -48, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -48, scale: 0.92 }}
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
            className="fixed left-3 sm:left-5 top-1/2 -translate-y-1/2 z-1000 hidden sm:flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-[#09090B]/95 backdrop-blur-xl border border-[#F5F4F0]/14 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          >
            <button
              type="button"
              onClick={() => handleLinkClick("home", "hero")}
              title="Octesy Home"
              aria-label="Octesy Home"
              className="w-9 h-9 rounded-xl flex items-center justify-center mb-1 pb-1 border-b border-[#F5F4F0]/12 hover:scale-105 transition-transform cursor-pointer"
            >
              {logoAvailable ? (
                <img
                  src="/logo.png"
                  alt="Octesy"
                  onError={() => setLogoAvailable(false)}
                  className="w-6 h-6 object-contain"
                />
              ) : (
                <OctesyMark className="w-6 h-6" accentColor="#7ed957" />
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
                  className={`group relative w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#070709]"
                      : "text-[#8E8A80] hover:text-[#FAF9F6] hover:bg-[#F5F4F0]/8"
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
                      className="absolute inset-0 rounded-xl bg-[#FAF9F6]"
                    />
                  )}
                  <Icon className="relative z-10 w-4 h-4" />

                  <span className="pointer-events-none absolute left-12 px-2.5 py-1 rounded-lg bg-[#111115] border border-[#F5F4F0]/18 text-xs font-medium text-[#FAF9F6] whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-xl">
                    {item.label}
                  </span>
                </button>
              );
            })}

            {onOpenCommand && (
              <button
                type="button"
                onClick={() => {
                  soundscape.playClick();
                  onOpenCommand();
                }}
                aria-label="Command Palette"
                className="group relative w-9 h-9 mt-1 pt-1 border-t border-[#F5F4F0]/12 rounded-xl flex items-center justify-center text-[#8E8A80] hover:text-[#FAF9F6] transition-colors cursor-pointer"
              >
                <Command className="w-3.5 h-3.5" />
                <span className="pointer-events-none absolute left-12 px-2.5 py-1 rounded-lg bg-[#111115] border border-[#F5F4F0]/18 text-xs font-mono text-[#E8E3D5] whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shadow-xl">
                  ⌘K Search
                </span>
              </button>
            )}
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
            className="w-11 h-11 rounded-2xl bg-[#09090B]/95 border border-[#F5F4F0]/16 text-[#FAF9F6] flex items-center justify-center shadow-xl"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed top-20 left-4 right-4 z-1000 md:hidden p-5 rounded-2xl bg-[#09090B]/98 backdrop-blur-xl border border-[#F5F4F0]/14 text-[#FAF9F6] shadow-2xl">
          <div className="flex flex-col gap-1 text-sm font-medium">
            {SIDEBAR_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.route, item.sectionId)}
                className={`flex items-center gap-3 text-left py-2.5 border-b border-[#F5F4F0]/8 ${
                  effectiveActive === item.id
                    ? "text-[#FAF9F6] font-semibold"
                    : "text-[#C9C4B8]"
                }`}
              >
                <item.icon className="w-4 h-4 text-[#8E8A80]" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
};
