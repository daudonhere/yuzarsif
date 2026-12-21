import { AboutSection } from "@/components/sections/AboutSection";
import { ConnectCtaSection } from "@/components/sections/ConnectCtaSection";
import { DonationSection } from "@/components/sections/donation/DonationSection";
import { FaqSection } from "@/components/sections/faq/FaqSection";
import { HeroSection } from "@/components/sections/hero/HeroSection";
import { JournalSection } from "@/components/sections/JournalSection";
import { PrinciplesSection } from "@/components/sections/principles/PrinciplesSection";
import { ProgramsSection } from "@/components/sections/programs/ProgramsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <DonationSection />
      <JournalSection />
      <PrinciplesSection />
      <FaqSection />
      <ConnectCtaSection />
    </>
  );
}
