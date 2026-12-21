import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pillarsContent } from "@/content/home";
import { PillarsTabs } from "./PillarsTabs";

export function PillarsSection() {
  const content = pillarsContent;

  return (
    <section id="pilar" className="bg-ink text-paper">
      <Container className="py-20 sm:py-24 lg:py-[110px]">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <Reveal>
            <Badge>{content.badge}</Badge>
            <SectionHeading className="mt-4 max-w-[540px]">{content.title}</SectionHeading>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-lead text-paper/72 max-w-[470px] lg:justify-self-end">
              {content.description}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 lg:mt-16">
          <PillarsTabs items={content.items} />
        </div>
      </Container>
    </section>
  );
}
