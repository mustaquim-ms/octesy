"use client";
import BrandedMarquee from "@/components/home/BrandedMarquee";
import Contact from "@/components/home/Contact";
import FAQ from "@/components/home/FAQ";
import Hero from "@/components/home/Hero";
import LogoTicker from "@/components/home/LogoTicker";
import Mission from "@/components/home/Mission";
import NeuralStats from "@/components/home/NeuralStats";
import PortfolioSection from "@/components/home/PortfolioSection";
import Pricing from "@/components/home/Pricing";
import SaaSFeatures from "@/components/home/SaaSFeatures";
import Team from "@/components/home/Team";
import Testimonials from "@/components/home/Testimonials";
import ValueSection from "@/components/home/ValueSection";
import Cursor from "@/components/ui/Cursor";
import Footer from "@/components/ui/Footer";
import { scrollToContact } from "@/lib/utils";
// UI Wrappers
import LiquifyText from "@/components/ui/LiquifyText"; // NEW
import Magnetic from "@/components/ui/Magnetic";
import Reveal from "@/components/ui/Reveal";
import ScrambleText from "@/components/ui/ScrambleText";

export default function Page() {
  return (
    <main className="noise-texture relative">
      <Cursor />

      {/* SECTION ID: HERO */}
      <section id="hero">
        <Hero />
      </section>

      {/* BRANDING SEQUENCE */}
      <Reveal>
        <LogoTicker />
      </Reveal>
      <Reveal>
        <Mission />
      </Reveal>

      {/* SECTION ID: SERVICES */}
      <section id="services">
        <Reveal>
          <SaaSFeatures />
        </Reveal>
      </section>

      <BrandedMarquee />

      {/* SECTION ID: ARCHIVES (Wrapped for Cursor Inspection) */}
      <section id="archives" data-project="true">
        <Reveal>
          <PortfolioSection />
        </Reveal>
      </section>

      <Reveal>
        <ValueSection />
      </Reveal>

      {/* SECTION ID: TEAM */}
      <section id="team">
        <Reveal>
          <Team />
        </Reveal>
      </section>

      <NeuralStats />

      {/* SECTION ID: SCALING (PRICING) */}
      <section id="pricing">
        <Reveal>
          <Pricing />
        </Reveal>
      </section>

      <Reveal>
        <Testimonials />
      </Reveal>
      <Reveal>
        <FAQ />
      </Reveal>

      <Reveal>
        <Contact />
      </Reveal>

      {/* FINAL TRANSFORMATION CTA */}
      <section className="py-60 text-center relative overflow-hidden bg-white border-t border-zinc-100">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#8CC63F]/5 blur-[160px] rounded-full" />

        <Reveal>
          {/* FEATURE 5: LIQUIFY TYPOGRAPHY */}
          <LiquifyText>
            <h2 className="text-8xl md:text-[10rem] font-heading font-black mb-10 tracking-tighter leading-none uppercase">
              TRANSFORM <br /> YOUR{" "}
              <span className="text-[#8CC63F]">
                <ScrambleText text="OCTESY." />
              </span>
            </h2>
          </LiquifyText>

          <Magnetic>
            <button
              onClick={scrollToContact}
              className="bg-black text-white px-16 py-8 rounded-full ..."
            >
              Start Your Project
            </button>
          </Magnetic>
        </Reveal>
      </section>

      <Footer />
    </main>
  );
}
