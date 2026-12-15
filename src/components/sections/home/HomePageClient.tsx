"use client";

import FractionalCFOSection from "./FractionalCFOSection";
import ProblemSection from "./ProblemSection";
import QuickCheckSection from "./QuickCheckSection";
import ClosingCTA from "./ClosingCTA";
import { HeroSection } from "./HeroSection";
import { HomeIntro } from "./HomeIntro";
import { PricingSection } from "./PricingSection";
import ProofSection from "./ProofSection";

export function HomePageClient() {
  return (
    <>
      <HomeIntro />
      <HeroSection />
      <ProblemSection />
      {/* Founder Test section is hidden until the backend server is back */}
      {false && <QuickCheckSection />}
      <FractionalCFOSection />
      <PricingSection />
      <ProofSection />
      <ClosingCTA />
    </>
  );
}
