import { BenefitsSection } from "@/components/landing/BenefitsSection";
import { FinalCTASection } from "@/components/landing/FinalCTASection";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { PainPointsSection } from "@/components/landing/PainPointsSection";
import { SocialProofSection } from "@/components/landing/SocialProofSection";
import { StickyMobileCTA } from "@/components/landing/StickyMobileCTA";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <PainPointsSection />
      <BenefitsSection />
      <HowItWorksSection />
      <SocialProofSection />
      <FinalCTASection />
      <StickyMobileCTA />
    </main>
  );
}
