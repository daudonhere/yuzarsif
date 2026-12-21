"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { DonationCampaign } from "@/content/types";

interface DonationCarouselProps {
  items: DonationCampaign[];
}

const ARROW_CLASS =
  "flex size-11 items-center justify-center rounded-[8px] bg-lime text-forest transition-[background-color,transform] duration-300 hover:bg-lime-soft active:scale-95";

export function DonationCarousel({ items }: DonationCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const firstCard = cardRefs.current[0];
      if (!track || !firstCard || items.length === 0) return;

      const nextIndex = ((index % items.length) + items.length) % items.length;
      const target = cardRefs.current[nextIndex];
      if (!target) return;

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({
        left: target.offsetLeft - firstCard.offsetLeft,
        behavior: prefersReduced ? "auto" : "smooth",
      });
      setActiveIndex(nextIndex);
    },
    [items.length]
  );

  const handleScroll = () => {
    const track = trackRef.current;
    const firstCard = cardRefs.current[0];
    const secondCard = cardRefs.current[1];
    if (!track || !firstCard) return;

    const step = secondCard
      ? secondCard.offsetLeft - firstCard.offsetLeft
      : firstCard.offsetWidth || 1;
    const index = Math.round(track.scrollLeft / step);
    const clamped = Math.min(Math.max(index, 0), items.length - 1);
    setActiveIndex((current) => (current === clamped ? current : clamped));
  };

  const activeCampaign = items[activeIndex] ?? items[0];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Kampanye donasi contoh"
      className="relative mt-8"
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        tabIndex={0}
        aria-label="Daftar kampanye, geser ke samping untuk melihat kampanye lain"
        className="no-scrollbar relative -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
      >
        {items.map((campaign, index) => (
          <article
            key={campaign.id}
            ref={(node) => {
              cardRefs.current[index] = node;
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} dari ${items.length}: ${campaign.title}`}
            className="border-paper/20 bg-forest rounded-card flex w-[88%] shrink-0 snap-start flex-col overflow-hidden border sm:w-[68%] lg:w-[44%]"
          >
            <figure className="bg-pine relative h-32 w-full overflow-hidden sm:h-36">
              <Image
                src={campaign.image.src}
                alt={campaign.image.alt}
                width={campaign.image.width}
                height={campaign.image.height}
                sizes="(min-width: 1024px) 340px, 88vw"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
              />
              <figcaption className="bg-forest/90 text-paper/90 absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-[4px] px-2 py-1 text-[11px] font-medium tracking-[0.08em] uppercase">
                <Icon name="rub" className="text-lime size-3" />
                Foto contoh
              </figcaption>
            </figure>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <p className="text-lime text-[12px] font-medium tracking-[0.14em] uppercase">
                  {campaign.status}
                </p>
                <span className="bg-lime/15 text-lime flex size-9 shrink-0 items-center justify-center rounded-full">
                  <Icon name="heart" className="size-4" />
                </span>
              </div>

              <h3 className="mt-4 text-[22px] leading-[1.15] font-medium tracking-[-0.03em]">
                {campaign.title}
              </h3>
              <p className="text-paper/80 mt-2 text-[15px] leading-relaxed">
                {campaign.description}
              </p>

              <dl className="border-paper/15 mt-6 grid grid-cols-2 gap-4 border-t pt-4">
                <div>
                  <dt className="text-paper/70 text-[12px] font-medium tracking-[0.1em] uppercase">
                    Target
                  </dt>
                  <dd className="mt-2 text-[15px] leading-snug font-medium">{campaign.target}</dd>
                </div>
                <div>
                  <dt className="text-paper/70 text-[12px] font-medium tracking-[0.1em] uppercase">
                    Terkumpul
                  </dt>
                  <dd className="mt-2 text-[15px] leading-snug font-medium">
                    {campaign.collected}
                  </dd>
                </div>
              </dl>

              <div className="mt-6">
                <Button href={campaign.cta.href} size="sm">
                  {campaign.cta.label}
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {activeCampaign
          ? `Kampanye ${activeIndex + 1} dari ${items.length}: ${activeCampaign.title}`
          : ""}
      </p>

      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="text-paper/80 text-[14px] font-medium tracking-[0.08em]">
          <span className="text-lime">{String(activeIndex + 1).padStart(2, "0")}</span> /{" "}
          {String(items.length).padStart(2, "0")}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Kampanye sebelumnya"
            onClick={() => goTo(activeIndex - 1)}
            className={ARROW_CLASS}
          >
            <Icon name="chevron-left" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Kampanye berikutnya"
            onClick={() => goTo(activeIndex + 1)}
            className={ARROW_CLASS}
          >
            <Icon name="chevron-right" className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
