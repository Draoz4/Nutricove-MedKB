import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { WhatWeDo } from "@/components/WhatWeDo";
import { HowItWorks } from "@/components/HowItWorks";
import { MedKBAutomator } from "@/components/MedKBAutomator";
import { WhatIsKB } from "@/components/WhatIsKB";
import { EightModules } from "@/components/EightModules";
import { Results } from "@/components/Results";
import { CostSavings } from "@/components/CostSavings";
import { MarketOpportunity } from "@/components/MarketOpportunity";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { ScrollAnimator } from "@/components/ScrollAnimator";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf6f2]">
      <Navigation />
      <Hero />
      <WhatWeDo />
      <HowItWorks />
      <MedKBAutomator />
      <WhatIsKB />
      <EightModules />
      <Results />
      <CostSavings />
      <MarketOpportunity />
      <FinalCTA />
      <Footer />
      <ScrollAnimator />
    </main>
  );
}
