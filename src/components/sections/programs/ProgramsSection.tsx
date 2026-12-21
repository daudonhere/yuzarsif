import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { programsContent } from "@/content/home";
import { ProgramsCarousel } from "./ProgramsCarousel";

export function ProgramsSection() {
  const content = programsContent;

  return (
    <section id="program" className="bg-paper text-forest">
      <Container className="pb-20 sm:pb-24 lg:pb-[110px]">
        <Reveal className="max-w-[760px]">
          <Badge>{content.badge}</Badge>
          <SectionHeading className="mt-4 max-w-[640px]">{content.title}</SectionHeading>
          <p className="text-lead text-forest/70 mt-5 max-w-[580px]">{content.description}</p>
        </Reveal>

        <ProgramsCarousel items={content.items} />
      </Container>
    </section>
  );
}
