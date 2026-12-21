import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutContent } from "@/content/home";
import { ValuesStrip } from "./ValuesStrip";

export function AboutSection() {
  const content = aboutContent;

  return (
    <section id="tentang" className="bg-paper text-forest">
      <Container className="pt-20 pb-14 sm:pt-24 lg:pt-[110px] lg:pb-16">
        <Reveal className="flex flex-col items-center text-center">
          <Badge>{content.badge}</Badge>
          <SectionHeading className="mt-4 max-w-[780px]">{content.title}</SectionHeading>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:mt-16 lg:grid-cols-3 lg:gap-7">
          <Reveal className="order-1">
            <figure className="bg-pine relative aspect-[358/456] w-full overflow-hidden rounded-[16px] sm:aspect-[4/3] lg:aspect-[358/456]">
              <Image
                src={content.leftImage.src}
                alt={content.leftImage.alt}
                width={content.leftImage.width}
                height={content.leftImage.height}
                sizes="(min-width: 1024px) 358px, 100vw"
                className="h-full w-full object-cover object-[center_35%]"
              />
            </figure>
          </Reveal>

          <Reveal delay={100} className="order-2">
            <div
              role="img"
              aria-label={content.markLabel}
              className="bg-forest text-lime flex size-14 items-center justify-center rounded-full"
            >
              <BrandMark className="size-8" />
            </div>

            <div className="text-forest/70 mt-7 space-y-5 text-[18px] leading-[1.35]">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8">
              <Button href={content.cta.href}>{content.cta.label}</Button>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2" aria-label="Cakupan program">
              {content.stats.map((stat) => (
                <li
                  key={stat.label}
                  className="bg-ink text-paper flex min-h-[98px] flex-col justify-between rounded-[8px] px-5 py-5"
                >
                  <p className="text-[36px] leading-none font-medium tracking-[-0.04em]">
                    {stat.value}
                  </p>
                  <p className="text-paper/70 mt-3 text-[16px] leading-none">{stat.label}</p>
                </li>
              ))}
            </ul>
            <p className="text-forest/55 mt-3 text-[12px] leading-snug">{content.statsNote}</p>
          </Reveal>

          <Reveal delay={200} className="order-3 lg:mt-[200px] xl:mt-[220px]">
            <figure className="bg-pine relative aspect-[4/3] w-full overflow-hidden rounded-[16px] sm:aspect-[16/10] lg:aspect-[358/456]">
              <Image
                src={content.rightImage.src}
                alt={content.rightImage.alt}
                width={content.rightImage.width}
                height={content.rightImage.height}
                sizes="(min-width: 1024px) 358px, 100vw"
                className="h-full w-full object-cover object-[center_30%]"
              />
            </figure>
          </Reveal>
        </div>
      </Container>

      <ValuesStrip label={content.valuesLabel} values={content.values} />
    </section>
  );
}
