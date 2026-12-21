import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { donationContent } from "@/content/home";

export function DonationSection() {
  const content = donationContent;
  const featured = content.featured;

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

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="h-full">
            <article className="bg-forest rounded-card border-paper/20 flex h-full flex-col overflow-hidden border">
              <figure className="bg-pine relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={featured.image.src}
                  alt={featured.image.alt}
                  width={featured.image.width}
                  height={featured.image.height}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
                />
                <figcaption className="bg-forest/90 text-paper/90 absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-[4px] px-2.5 py-1.5 text-[12px] font-medium tracking-[0.08em] uppercase">
                  <Icon name="rub" className="text-lime size-3" />
                  Foto contoh
                </figcaption>
              </figure>

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <p className="text-lime text-[12px] font-medium tracking-[0.14em] uppercase">
                    {featured.status}
                  </p>
                  <span className="bg-lime/15 text-lime flex size-10 shrink-0 items-center justify-center rounded-full">
                    <Icon name="heart" className="size-5" />
                  </span>
                </div>

                <h3 className="mt-6 max-w-[460px] text-[28px] leading-[1.1] font-medium tracking-[-0.035em] sm:text-[34px]">
                  {featured.title}
                </h3>
                <p className="text-paper/80 mt-4 max-w-[480px] text-[16px] leading-[1.5]">
                  {featured.description}
                </p>

                <dl className="border-paper/15 mt-8 grid grid-cols-1 gap-4 border-t pt-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-paper/70 text-[13px] font-medium tracking-[0.1em] uppercase">
                      Target
                    </dt>
                    <dd className="mt-2 text-[17px] leading-snug font-medium">{featured.target}</dd>
                  </div>
                  <div>
                    <dt className="text-paper/70 text-[13px] font-medium tracking-[0.1em] uppercase">
                      Terkumpul
                    </dt>
                    <dd className="mt-2 text-[17px] leading-snug font-medium">
                      {featured.collected}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7">
                  <Button href={featured.cta.href}>{featured.cta.label}</Button>
                </div>
              </div>
            </article>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {content.items.map((item, index) => (
              <Reveal key={item.id} delay={120 + index * 80} className="h-full">
                <article className="bg-ink/65 rounded-card border-paper/15 flex h-full flex-col border p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-lime text-[12px] font-medium tracking-[0.14em] uppercase">
                      {item.status}
                    </p>
                    <Icon
                      name="chevron-right"
                      aria-hidden="true"
                      focusable="false"
                      className="text-paper/70 size-5"
                    />
                  </div>
                  <h3 className="mt-4 text-[22px] leading-[1.15] font-medium tracking-[-0.03em]">
                    {item.title}
                  </h3>
                  <p className="text-paper/80 mt-2 text-[15px] leading-relaxed">
                    {item.description}
                  </p>
                  <div className="mt-auto pt-5">
                    <Button href={item.cta.href} variant="text-light" size="sm">
                      {item.cta.label}
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
