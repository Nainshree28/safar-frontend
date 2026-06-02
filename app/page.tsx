import HeroSection from "@/components/sections/HeroSection";
import AIChatSection from "@/components/sections/AIChatSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import DestinationsSection from "@/components/sections/DestinationsSection";
import { CTASection, Footer } from "@/components/sections/CTAFooter";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <AIChatSection />
      <FeaturesSection />
      <DestinationsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
