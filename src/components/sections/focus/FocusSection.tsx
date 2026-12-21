import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { focusContent } from "@/content/home";
import { HandsLineArt } from "./HandsLineArt";

const NUMBER_CLASS = "text-[56px] leading-none font-medium tracking-[-0.05em]";
const CARD_TITLE_CLASS = "mt-3 text-card-title font-medium";
const CARD_TEXT_CLASS = "mt-2.5 max-w-[300px] text-[16px] leading-[1.4]";

export function FocusSection() {
  const content = focusContent;
  const [firstCard, secondCard, thirdCard] = content.cards;
  const [firstImage, secondImage] = content.images;

  return (
    <section id="fokus" className="bg-paper text-forest">
      <Container className="py-20 sm:py-24 lg:py-[110px]">
        <Reveal className="flex flex-col items-center text-center">
          <Badge>{content.badge}</Badge>
          <SectionHeading className="mt-4 max-w-[760px]">{content.title}</SectionHeading>
          <p className="text-lead text-forest/70 mt-5 max-w-[600px]">{content.description}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-16 lg:auto-rows-fr lg:grid-cols-3">
          <Reveal className="md:col-span-2 lg:col-span-1 lg:row-span-2">
            <article className="bg-ink text-paper relative flex h-full min-h-[480px] flex-col justify-between overflow-hidden rounded-[16px] p-7 lg:min-h-[580px]">
              <HandsLineArt className="text-paper/20 absolute right-0 bottom-4 left-0 w-full px-8" />
              <div className="relative">
                <p className={NUMBER_CLASS}>{firstCard.index}</p>
                <h3 className={CARD_TITLE_CLASS}>{firstCard.title}</h3>
              </div>
              <p className={`relative ${CARD_TEXT_CLASS} text-paper/72`}>{firstCard.description}</p>
            </article>
          </Reveal>

          <Reveal delay={80}>
            <figure className="bg-pine relative aspect-[4/3] w-full overflow-hidden rounded-[16px] md:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[240px]">
              <Image
                src={firstImage.src}
                alt={firstImage.alt}
                width={firstImage.width}
                height={firstImage.height}
                sizes="(min-width: 1024px) 370px, (min-width: 768px) 50vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
          </Reveal>

          <Reveal delay={160}>
            <article className="flex h-full min-h-[232px] flex-col justify-between rounded-[16px] bg-white p-7">
              <p className={NUMBER_CLASS}>{secondCard.index}</p>
              <div>
                <h3 className={CARD_TITLE_CLASS}>{secondCard.title}</h3>
                <p className={`${CARD_TEXT_CLASS} text-forest/70`}>{secondCard.description}</p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={220}>
            <article className="flex h-full min-h-[232px] flex-col justify-between rounded-[16px] bg-white p-7">
              <p className={NUMBER_CLASS}>{thirdCard.index}</p>
              <div>
                <h3 className={CARD_TITLE_CLASS}>{thirdCard.title}</h3>
                <p className={`${CARD_TEXT_CLASS} text-forest/70`}>{thirdCard.description}</p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={280}>
            <figure className="bg-pine relative aspect-[4/3] w-full overflow-hidden rounded-[16px] md:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[240px]">
              <Image
                src={secondImage.src}
                alt={secondImage.alt}
                width={secondImage.width}
                height={secondImage.height}
                sizes="(min-width: 1024px) 370px, (min-width: 768px) 50vw, 100vw"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
