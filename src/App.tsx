/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PageLoader } from "./components/ui/PageLoader";
import { CustomCursor } from "./components/ui/CustomCursor";
import { ScrollProgressAndTop } from "./components/ui/ScrollProgressAndTop";
import { CommandPalette } from "./components/ui/CommandPalette";
import { Navbar, type AppRoute } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { AboutSection } from "./components/sections/AboutSection";
import { Capabilities } from "./components/sections/Capabilities";
import { InteractiveTerminal } from "./components/sections/InteractiveTerminal";
import { ProcessSection } from "./components/sections/ProcessSection";
import { Archives } from "./components/sections/Archives";
import { ReviewsSection } from "./components/sections/ReviewsSection";
import { StudioAndTeam } from "./components/sections/StudioAndTeam";
import { Pricing } from "./components/sections/Pricing";
import { FaqSection } from "./components/sections/FaqSection";
import { TransformAndContact } from "./components/sections/TransformAndContact";
import { AuditPage } from "./components/sections/AuditPage";
import { DetailPage } from "./components/sections/DetailPage";
import { BrochurePreviewModal } from "./components/ui/BrochurePreviewModal";
import { SmoothInertiaScroller } from "./lib/smoothScroll";
import { registerScroller, scrollToSection, scrollToTop } from "./lib/utils";
import type { ConfiguredScope } from "./data/octesyData";

interface RouteState {
  route: AppRoute;
  detailId: string;
}

function parseHashRoute(hash: string): RouteState {
  if (hash === "#audit") {
    return { route: "audit", detailId: "" };
  }
  if (hash.startsWith("#product/")) {
    return { route: "product", detailId: hash.replace("#product/", "").trim() };
  }
  if (hash.startsWith("#case/")) {
    return { route: "case", detailId: hash.replace("#case/", "").trim() };
  }
  return { route: "home", detailId: "" };
}

export default function App() {
  const [routeState, setRouteState] = useState<RouteState>(() => {
    if (typeof window !== "undefined") {
      return parseHashRoute(window.location.hash);
    }
    return { route: "home", detailId: "" };
  });

  const [selectedTier, setSelectedTier] =
    useState<string>("Engineering & SaaS");
  const [configuredScope, setConfiguredScope] =
    useState<ConfiguredScope | null>(null);
  const [brochureOpen, setBrochureOpen] = useState<boolean>(false);
  const [commandOpen, setCommandOpen] = useState<boolean>(false);

  // Global Zero-Dependency Smooth Inertia Scroll
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const scroller = new SmoothInertiaScroller();
    registerScroller(scroller);

    return () => {
      registerScroller(null);
      scroller.destroy();
    };
  }, []);

  // Global Cmd+K / Ctrl+K Command Palette Shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Browser Back/Forward Hash Sync
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute(window.location.hash);
      setRouteState(parsed);
      if (parsed.route !== "home") {
        scrollToTop();
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleNavigate = useCallback(
    (targetRoute: AppRoute, sectionId?: string) => {
      if (targetRoute === "audit") {
        setRouteState({ route: "audit", detailId: "" });
        window.history.replaceState(null, "", "#audit");
        scrollToTop();
        return;
      }

      if (targetRoute === "product" && sectionId) {
        setRouteState({ route: "product", detailId: sectionId });
        window.history.replaceState(null, "", `#product/${sectionId}`);
        scrollToTop();
        return;
      }

      if (targetRoute === "case" && sectionId) {
        setRouteState({ route: "case", detailId: sectionId });
        window.history.replaceState(null, "", `#case/${sectionId}`);
        scrollToTop();
        return;
      }

      setRouteState({ route: "home", detailId: "" });
      window.history.replaceState(
        null,
        "",
        sectionId ? `#${sectionId}` : "#hero",
      );
      if (!sectionId || sectionId === "hero") {
        scrollToTop();
      } else {
        window.setTimeout(() => scrollToSection(sectionId), 65);
      }
    },
    [],
  );

  const handleDeploySimilar = useCallback((systemTitle: string) => {
    setSelectedTier("Engineering & SaaS");
    setConfiguredScope({
      tier: "Engineering & SaaS",
      velocity: "standard",
      modules: [`Reference Blueprint: ${systemTitle}`],
      bdtRange: "Custom Architecture Quote",
      usdRange: "Tailored SLA Scope",
      timelineWeeks: "2–8 Weeks",
      summaryText: `Interested in architecting a production deployment modeled after "${systemTitle}". Please advise on cloud topology, security hardening, and sprint kickoff.`,
    });
    setRouteState({ route: "home", detailId: "" });
    window.history.replaceState(null, "", "#contact");
    window.setTimeout(() => scrollToSection("contact-form-panel"), 90);
  }, []);

  const routeKey = `${routeState.route}:${routeState.detailId}`;

  return (
    <div className="min-h-screen bg-[#070709] text-[#FAF9F6] selection:bg-[#E8E3D5] selection:text-[#070709]">
      <PageLoader />
      <CustomCursor />
      <ScrollProgressAndTop />

      <Navbar
        route={routeState.route}
        onNavigate={handleNavigate}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={routeKey}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {routeState.route === "audit" ? (
              <AuditPage onBackHome={() => handleNavigate("home", "hero")} />
            ) : routeState.route === "product" ||
              routeState.route === "case" ? (
              <DetailPage
                mode={routeState.route}
                itemId={routeState.detailId}
                onBackToArchives={() => handleNavigate("home", "archives")}
                onDeploySimilar={handleDeploySimilar}
              />
            ) : (
              <>
                <Hero
                  onOpenAudit={() => handleNavigate("audit")}
                  onPreviewBrochure={() => setBrochureOpen(true)}
                />
                <AboutSection />
                <Capabilities />
                <InteractiveTerminal
                  onNavigate={handleNavigate}
                  onPreviewBrochure={() => setBrochureOpen(true)}
                />
                <ProcessSection />
                <Archives
                  onSelectProduct={(id) => handleNavigate("product", id)}
                  onSelectCase={(id) => handleNavigate("case", id)}
                />
                <ReviewsSection onOpenAudit={() => handleNavigate("audit")} />
                <StudioAndTeam />
                <Pricing
                  onSelectTier={setSelectedTier}
                  onApplyConfiguredScope={(scope) => setConfiguredScope(scope)}
                />
                <FaqSection />
                <TransformAndContact
                  selectedTier={selectedTier}
                  configuredScope={configuredScope}
                  onClearScope={() => setConfiguredScope(null)}
                  onOpenAudit={() => handleNavigate("audit")}
                />
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        onNavigate={handleNavigate}
        onPreviewBrochure={() => setBrochureOpen(true)}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigate={handleNavigate}
        onPreviewBrochure={() => setBrochureOpen(true)}
      />

      <BrochurePreviewModal
        open={brochureOpen}
        onClose={() => setBrochureOpen(false)}
      />
    </div>
  );
}
