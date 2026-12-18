/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from "react";
import { PageLoader } from "./components/ui/PageLoader";
import { CustomCursor } from "./components/ui/CustomCursor";
import { ScrollProgressAndTop } from "./components/ui/ScrollProgressAndTop";
import { Navbar, type AppRoute } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { AboutSection } from "./components/sections/AboutSection";
import { Capabilities } from "./components/sections/Capabilities";
import { ProcessSection } from "./components/sections/ProcessSection";
import { Archives } from "./components/sections/Archives";
import { ReviewsSection } from "./components/sections/ReviewsSection";
import { StudioAndTeam } from "./components/sections/StudioAndTeam";
import { Pricing } from "./components/sections/Pricing";
import { TransformAndContact } from "./components/sections/TransformAndContact";
import { AuditPage } from "./components/sections/AuditPage";

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => {
    if (typeof window !== "undefined" && window.location.hash === "#audit") {
      return "audit";
    }
    return "home";
  });

  const [selectedTier, setSelectedTier] =
    useState<string>("Engineering & SaaS");

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === "#audit") {
        setRoute("audit");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleNavigate = useCallback(
    (targetRoute: AppRoute, sectionId?: string) => {
      setRoute(targetRoute);
      if (targetRoute === "audit") {
        window.history.replaceState(null, "", "#audit");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        window.history.replaceState(
          null,
          "",
          sectionId ? `#${sectionId}` : "#hero",
        );
        if (!sectionId) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    },
    [],
  );

  return (
    <div className="min-h-screen bg-obsidian text-white selection:bg-lime-brand selection:text-black">
      <PageLoader />
      <CustomCursor />
      <ScrollProgressAndTop />

      <Navbar route={route} onNavigate={handleNavigate} />

      <main>
        {route === "audit" ? (
          <AuditPage onBackHome={() => handleNavigate("home", "hero")} />
        ) : (
          <>
            <Hero onOpenAudit={() => handleNavigate("audit")} />
            <AboutSection />
            <Capabilities />
            <ProcessSection />
            <Archives />
            <ReviewsSection onOpenAudit={() => handleNavigate("audit")} />
            <StudioAndTeam />
            <Pricing onSelectTier={setSelectedTier} />
            <TransformAndContact
              selectedTier={selectedTier}
              onOpenAudit={() => handleNavigate("audit")}
            />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
