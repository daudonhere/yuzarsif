import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { faqContent } from "@/content/home";
import { FaqAccordion } from "./FaqAccordion";

export function FaqSection() {
  const content = faqContent;

  return (
    <section id="faq" className="bg-paper text-forest">
      <Container className="pb-20 sm:pb-24 lg:pb-[110px]">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <Reveal>
            <Badge>{content.badge}</Badge>
            <h2 className="text-subsection mt-4 max-w-[400px] font-medium text-balance">
              {content.title}
            </h2>
            <p className="text-forest/70 mt-5 max-w-[380px] text-[17px] leading-[1.45]">
              {content.description}
            </p>
            <div className="mt-6">
              <Button href={content.cta.href} variant="outline-dark">
                {content.cta.label}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <FaqAccordion items={content.items} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
