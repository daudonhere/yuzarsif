import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { donationContent } from "@/content/home";
import { DonationCarousel } from "./DonationCarousel";

export function DonationSection() {
  const content = donationContent;

  return (
    <section id="donasi" className="bg-pine text-paper relative overflow-hidden">
      <div
        aria-hidden="true"
        className="border-lime/10 pointer-events-none absolute -top-40 -right-40 size-[480px] rounded-full border"
      />

      <Container className="py-20 sm:py-24 lg:py-[110px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <Reveal>
            <Badge>{content.badge}</Badge>
            <SectionHeading className="mt-4 max-w-[620px]">{content.title}</SectionHeading>
          </Reveal>
          <Reveal delay={120} className="lg:max-w-[400px] lg:pb-1">
            <p className="text-lead text-paper/80">{content.description}</p>
          </Reveal>
        </div>

        <Reveal className="mt-8">
          <div className="border-lime/30 bg-forest/60 rounded-card flex flex-col gap-3 border px-4 py-4 sm:flex-row sm:items-center sm:px-5">
            <Badge className="w-fit shrink-0">Data contoh</Badge>
            <p className="text-paper/80 text-[14px] leading-relaxed">{content.notice}</p>
          </div>
        </Reveal>

        <DonationCarousel items={content.campaigns} />
      </Container>
    </section>
  );
}
