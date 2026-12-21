import { CategoryStrip } from "@/components/layout/CategoryStrip";
import { AboutSection } from "@/components/sections/AboutSection";
import { ConnectCtaSection } from "@/components/sections/ConnectCtaSection";
import { FaqSection } from "@/components/sections/faq/FaqSection";
import { FocusSection } from "@/components/sections/focus/FocusSection";
import { HeroSection } from "@/components/sections/hero/HeroSection";
import { JournalSection } from "@/components/sections/JournalSection";
import { PillarsSection } from "@/components/sections/pillars/PillarsSection";
import { PrinciplesSection } from "@/components/sections/principles/PrinciplesSection";
import { ProgramsSection } from "@/components/sections/programs/ProgramsSection";
import { RolesSection } from "@/components/sections/RolesSection";
import { StoriesSection } from "@/components/sections/StoriesSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <PillarsSection />
      <FocusSection />
      <ProgramsSection />
      <StoriesSection />
      <PrinciplesSection />
      <JournalSection />
      <RolesSection />
      <FaqSection />
      <ConnectCtaSection />
      <CategoryStrip />
    </>
  );
}
