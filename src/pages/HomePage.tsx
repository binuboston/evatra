import { AboutSection } from "@/components/sections/AboutSection";
import { DemoSection } from "@/components/sections/DemoSection";
import { ErpBridgeSection } from "@/components/sections/ErpBridgeSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ImpactSection } from "@/components/sections/ImpactSection";
import { LogoCloudSection } from "@/components/sections/LogoCloudSection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoCloudSection />
      <AboutSection />
      <FeaturesSection />
      <ErpBridgeSection />
      <ProcessSection />
      <DemoSection />
      <InsightsSection />
      <ImpactSection />
      <FinalCtaSection />
    </>
  );
}
