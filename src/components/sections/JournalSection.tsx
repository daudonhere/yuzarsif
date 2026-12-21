import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { journalContent } from "@/content/home";

export function JournalSection() {
  const content = journalContent;
  const featured = content.featured;

  return (
    <section id="kabar" className="bg-ink text-paper">
      <Container className="py-20 sm:py-24 lg:py-[110px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <Reveal>
            <Badge>{content.badge}</Badge>
            <SectionHeading className="mt-4 max-w-[560px]">{content.title}</SectionHeading>
          </Reveal>
          <Reveal delay={120} className="lg:pb-1">
            <p className="text-lead text-paper/70 max-w-[390px]">{content.description}</p>
            <div className="mt-5">
              <Button href={content.allCta.href} variant="outline-light" size="sm">
                {content.allCta.label}
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-12 lg:mt-14">
          <article className="rounded-card grid overflow-hidden border border-white/8 bg-white/[0.04] lg:min-h-[490px] lg:grid-cols-[46%_1fr]">
            <figure className="bg-pine relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:h-full">
              <Image
                src={featured.image.src}
                alt={featured.image.alt}
                width={featured.image.width}
                height={featured.image.height}
                sizes="(min-width: 1024px) 520px, 100vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>

            <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:p-10">
              <div>
                <p className="text-lime/85 text-[12px] font-medium tracking-[0.12em] uppercase">
                  {featured.tag}
                </p>
                <h3 className="mt-4 max-w-[460px] text-[28px] leading-[1.1] font-medium tracking-[-0.035em] sm:text-[32px] lg:text-[36px]">
                  {featured.title}
                </h3>
                <p className="text-paper/72 mt-5 max-w-[430px] text-[16px] leading-[1.5]">
                  {featured.description}
                </p>
              </div>
              <div>
                <Button href={featured.cta.href}>{featured.cta.label}</Button>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {content.items.map((article, index) => (
            <Reveal key={article.title} delay={80 + index * 80} className="h-full">
              <article className="rounded-card flex h-full flex-col border border-white/8 bg-white/[0.04] p-4">
                <figure className="bg-pine relative aspect-[16/10] w-full overflow-hidden rounded-[8px]">
                  <Image
                    src={article.image.src}
                    alt={article.image.alt}
                    width={article.image.width}
                    height={article.image.height}
                    sizes="(min-width: 768px) 340px, 100vw"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </figure>
                <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
                  <p className="text-paper/60 text-[12px] font-medium tracking-[0.1em] uppercase">
                    {article.tag}
                  </p>
                  <h3 className="mt-2 text-[21px] leading-[1.15] font-medium tracking-[-0.03em]">
                    {article.title}
                  </h3>
                  <div className="mt-auto pt-5">
                    <Button href={article.cta.href} variant="text-light" size="sm">
                      {article.cta.label}
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
