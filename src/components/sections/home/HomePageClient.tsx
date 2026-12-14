"use client";

import FractionalCFOSection from "./FractionalCFOSection";
import QuickCheckSection from "./QuickCheckSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { FinalCTA } from "./FinalCTA";
import { HeroSection } from "./HeroSection";
import { HomeIntro } from "./HomeIntro";
import ClaritySection from "./ClaritySection";
import { PricingSection } from "./PricingSection";
import GlobalTrustSection  from "./GlobalTrustSection";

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
      <GlobalTrustSection />
      <TestimonialsSection />
      <FinalCTA />
    </>
  );
}
