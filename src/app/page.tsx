import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/hero/HeroSection";
import { WorkShowcaseSection } from "@/components/sections/WorkShowcaseSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { BeyondSection } from "@/components/sections/BeyondSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative z-10 overflow-x-clip bg-[#070707]">
        <HeroSection />
        <WorkShowcaseSection />
        <AboutSection />
        <ExpertiseSection />
        <JourneySection />
        <BeyondSection />
      </main>
      <Footer />
    </>
  );
}
