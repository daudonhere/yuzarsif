import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { storiesContent } from "@/content/home";

export function StoriesSection() {
  const content = storiesContent;
  const featured = content.featured;

  return (
    <section id="cerita" className="bg-ink text-paper">
      <Container className="py-20 sm:py-24 lg:py-[110px]">
        <Reveal className="flex flex-col items-center text-center">
          <Badge>{content.badge}</Badge>
          <SectionHeading className="mt-4 max-w-[600px]">{content.title}</SectionHeading>
          <p className="text-lead text-paper/70 mt-5 max-w-[580px]">{content.description}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
          <Reveal className="sm:col-span-2 lg:col-span-1">
            <article className="rounded-card flex h-full min-h-[360px] flex-col border border-white/8 bg-white/[0.05] p-6">
              <figure className="bg-pine relative size-[106px] shrink-0 overflow-hidden rounded-[8px]">
                <Image
                  src={featured.image.src}
                  alt={featured.image.alt}
                  width={featured.image.width}
                  height={featured.image.height}
                  sizes="106px"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </figure>
              <h3 className="text-card-title mt-5 font-medium">{featured.title}</h3>
              <p className="text-paper/70 mt-3 max-w-[330px] text-[16px] leading-[1.45]">
                {featured.description}
              </p>
              <div className="mt-auto pt-6">
                <Button href={featured.cta.href} size="sm">
                  {featured.cta.label}
                </Button>
              </div>
            </article>
          </Reveal>

          {content.items.map((story, index) => (
            <Reveal key={story.title} delay={100 + index * 80} className="h-full">
              <article className="flex h-full flex-col">
                <Link
                  href={story.cta.href}
                  aria-label={`${story.cta.label}: ${story.title}`}
                  className="group rounded-card block"
                >
                  <figure className="rounded-card bg-pine relative aspect-[207/205] w-full overflow-hidden">
                    <Image
                      src={story.image.src}
                      alt={story.image.alt}
                      width={story.image.width}
                      height={story.image.height}
                      sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 100vw"
                      className="ease-out-soft absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </figure>
                  <h3 className="text-card-title group-hover:text-lime mt-4 font-medium transition-colors duration-300">
                    {story.title}
                  </h3>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
