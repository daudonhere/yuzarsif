"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { Program } from "@/content/types";
import { cn } from "@/lib/utils";

interface ProgramsCarouselProps {
  items: Program[];
}

const ARROW_CLASS =
  "flex size-12 items-center justify-center rounded-[8px] bg-lime text-forest shadow-lift transition-[background-color,transform] duration-300 hover:bg-lime-soft active:scale-95 lg:size-14";

export function ProgramsCarousel({ items }: ProgramsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const firstCard = cardRefs.current[0];
      const count = items.length;
      if (!track || !firstCard || count === 0) return;

      const nextIndex = ((index % count) + count) % count;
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

  const activeProgram = items[activeIndex] ?? items[0];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Program Yayasan Yuzarsif"
      className="relative mt-10 lg:mt-14"
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        tabIndex={0}
        aria-label="Daftar program, geser ke samping untuk melihat program lain"
        className="no-scrollbar relative -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
      >
        {items.map((program, index) => (
          <article
            key={program.id}
            ref={(node) => {
              cardRefs.current[index] = node;
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} dari ${items.length}: ${program.title}`}
            className="rounded-card bg-ink text-paper flex w-[90%] shrink-0 snap-start flex-col overflow-hidden sm:w-[84%] md:min-h-[318px] md:w-[78%] md:flex-row lg:w-[76%]"
          >
            <div className="bg-pine relative aspect-[4/3] w-full shrink-0 overflow-hidden md:aspect-auto md:min-h-[318px] md:w-[44%]">
              <Image
                src={program.image.src}
                alt={program.image.alt}
                width={program.image.width}
                height={program.image.height}
                sizes="(min-width: 768px) 390px, 90vw"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
              <div>
                <p className="text-lime/85 text-[12px] font-medium tracking-[0.08em] uppercase">
                  {program.meta}
                </p>
                <h3 className="text-card-title mt-3 font-medium">{program.title}</h3>
                <p className="text-paper/72 mt-3 max-w-[430px] text-[16px] leading-[1.45]">
                  {program.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="border-paper/20 text-paper/75 inline-flex min-h-9 items-center rounded-[4px] border px-3 py-2 text-[13px] leading-snug">
                  {program.focus}
                </span>
                <Button href={program.cta.href} size="sm">
                  {program.cta.label}
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {activeProgram
          ? `Program ${activeIndex + 1} dari ${items.length}: ${activeProgram.title}`
          : ""}
      </p>

      <button
        type="button"
        aria-label="Program sebelumnya"
        onClick={() => goTo(activeIndex - 1)}
        className={cn(ARROW_CLASS, "absolute top-1/2 left-0 z-10 hidden -translate-y-1/2 lg:flex")}
      >
        <Icon name="chevron-left" className="size-6" />
      </button>
      <button
        type="button"
        aria-label="Program berikutnya"
        onClick={() => goTo(activeIndex + 1)}
        className={cn(ARROW_CLASS, "absolute top-1/2 right-0 z-10 hidden -translate-y-1/2 lg:flex")}
      >
        <Icon name="chevron-right" className="size-6" />
      </button>

      <div className="mt-5 flex items-center justify-between lg:hidden">
        <p className="text-forest/65 text-[14px]">
          <span className="text-forest font-medium">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>{" "}
          / {String(items.length).padStart(2, "0")}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Program sebelumnya"
            onClick={() => goTo(activeIndex - 1)}
            className={ARROW_CLASS}
          >
            <Icon name="chevron-left" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Program berikutnya"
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
