import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { principlesContent } from "@/content/home";
import { PrinciplesCarousel } from "./PrinciplesCarousel";

export function PrinciplesSection() {
  const content = principlesContent;

  return (
    <section id="prinsip" className="bg-paper text-forest">
      <Container className="py-20 sm:py-24 lg:py-[110px]">
        <Reveal className="max-w-[760px]">
          <Badge>{content.badge}</Badge>
          <SectionHeading className="mt-4 max-w-[580px]">{content.title}</SectionHeading>
          <p className="text-lead text-forest/70 mt-5 max-w-[580px]">{content.description}</p>
        </Reveal>

        <PrinciplesCarousel items={content.items} />
      </Container>
    </section>
  );
}
