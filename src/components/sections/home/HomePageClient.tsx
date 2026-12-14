"use client";

import FractionalCFOSection from "./FractionalCFOSection";
import QuickCheckSection from "./QuickCheckSection";
import ClosingCTA from "./ClosingCTA";
import { HeroSection } from "./HeroSection";
import { HomeIntro } from "./HomeIntro";
import ClaritySection from "./ClaritySection";
import { PricingSection } from "./PricingSection";
import ProofSection from "./ProofSection";

export function HomePageClient() {
  return (
    <>
      <HomeIntro />
      <HeroSection />
      <ClaritySection />
      {/* Founder Test section is hidden until the backend server is back */}
      {false && <QuickCheckSection />}
      <FractionalCFOSection />
      <PricingSection />
      <ProofSection />
      <ClosingCTA />
    </>
  );
}
