"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { HeroContent } from "@/content/types";
import { HeroImage } from "./HeroImage";
import { HeroStatCard } from "./HeroStatCard";

interface HeroCarouselProps {
  content: HeroContent;
}

const ARROW_CLASS =
  "flex size-11 items-center justify-center rounded-[8px] bg-lime text-forest transition-[background-color,transform] duration-300 hover:bg-lime-soft active:scale-95";

const AUTOPLAY_DELAY = 4500;

function subscribeToReducedMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

export function HeroCarousel({ content }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const prefersReduced = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot
  );
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const activeIndexRef = useRef(0);
  const slides = content.slides;
  const isPaused = userPaused || prefersReduced;

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      const firstSlide = slideRefs.current[0];
      if (!track || !firstSlide || slides.length === 0) return;

      const nextIndex = ((index % slides.length) + slides.length) % slides.length;
      const target = slideRefs.current[nextIndex];
      if (!target) return;

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({
        left: target.offsetLeft - firstSlide.offsetLeft,
        behavior: prefersReduced ? "auto" : "smooth",
      });
      setActiveIndex(nextIndex);
    },
    [slides.length]
  );

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    if (isPaused || slides.length < 2) return;
    const timer = window.setInterval(() => goTo(activeIndexRef.current + 1), AUTOPLAY_DELAY);
    return () => window.clearInterval(timer);
  }, [goTo, isPaused, slides.length]);

  const handleScroll = () => {
    const track = trackRef.current;
    const firstSlide = slideRefs.current[0];
    const secondSlide = slideRefs.current[1];
    if (!track || !firstSlide) return;

    const step = secondSlide
      ? secondSlide.offsetLeft - firstSlide.offsetLeft
      : firstSlide.offsetWidth || 1;
    const index = Math.round(track.scrollLeft / step);
    const clamped = Math.min(Math.max(index, 0), slides.length - 1);
    setActiveIndex((current) => (current === clamped ? current : clamped));
  };

  const activeSlide = slides[activeIndex] ?? slides[0];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Cerita Yayasan Yuzarsif"
      className="pt-[50px] pb-14 sm:pt-14 sm:pb-20 xl:pt-28"
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        tabIndex={0}
        aria-label="Slide hero, geser ke samping untuk melihat cerita lain"
        className="no-scrollbar relative -mx-5 flex snap-x snap-mandatory overflow-x-auto scroll-smooth px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
      >
        {slides.map((slide, index) => (
          <article
            key={slide.id}
            ref={(node) => {
              slideRefs.current[index] = node;
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} dari ${slides.length}: ${slide.titleLines.join(" ")}`}
            className="w-full shrink-0 snap-start"
          >
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-10 xl:gap-16">
              <div className="hero-rise hero-rise-1">
                <Badge>{slide.badge}</Badge>

                <p className="text-hero text-paper hero-rise hero-rise-2 mt-3 font-medium">
                  {slide.titleLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>

                <ul
                  aria-label="Tiga pilar program"
                  className="hero-rise hero-rise-3 mt-8 flex items-center gap-10 lg:mt-10"
                >
                  {content.pillars.map((pillar) => (
                    <li key={pillar.label} className="flex items-center">
                      <span
                        title={pillar.label}
                        className="bg-paper text-forest ring-forest/10 ring-offset-paper flex size-8 items-center justify-center rounded-full ring-2 ring-offset-2"
                      >
                        <Icon name={pillar.icon} className="size-[18px]" strokeWidth={1.9} />
                      </span>
                      <span className="sr-only">{pillar.label}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-lead text-paper/80 hero-rise hero-rise-4 mt-10 max-w-[350px] lg:mt-10">
                  {slide.subtitle}
                </p>

                <div className="hero-rise hero-rise-5 mt-9 flex flex-wrap items-center gap-2 sm:gap-4 lg:mt-12 lg:gap-3">
                  <Button href={slide.primaryCta.href}>{slide.primaryCta.label}</Button>
                  <Button
                    href={slide.secondaryCta.href}
                    variant="outline-light"
                    className="lg:px-5"
                  >
                    {slide.secondaryCta.label}
                  </Button>
                </div>
              </div>

              <div className="hero-rise hero-rise-4">
                <div className="rounded-media bg-pine relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[16/10]">
                  <HeroImage
                    image={slide.mainImage}
                    sizes="(min-width: 1024px) 520px, (min-width: 640px) 704px, 100vw"
                    className="object-[72%_32%]"
                    eager={index === 0}
                  />
                  <HeroStatCard
                    stat={content.stat}
                    className="absolute right-3 bottom-3 w-[210px] max-w-[calc(100%-1.5rem)] sm:right-4 sm:bottom-4"
                  />
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {content.imageTags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-paper text-forest inline-flex h-7 items-center gap-2 rounded-[4px] px-3 text-[13px] leading-none font-medium"
                    >
                      <span aria-hidden="true" className="bg-forest size-1.5 rounded-full" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4 lg:mt-10">
        <p className="text-paper/80 text-[14px] font-medium tracking-[0.08em]">
          <span className="text-lime">{String(activeIndex + 1).padStart(2, "0")}</span> /{" "}
          {String(slides.length).padStart(2, "0")}
        </p>
        <p className="sr-only" aria-live="polite">
          {activeSlide
            ? `Slide ${activeIndex + 1} dari ${slides.length}: ${activeSlide.titleLines.join(" ")}`
            : ""}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={userPaused ? "Putar carousel hero" : "Jeda carousel hero"}
            aria-pressed={userPaused}
            onClick={() => setUserPaused((current) => !current)}
            className="border-paper/30 bg-forest/60 text-paper hover:bg-forest flex size-11 items-center justify-center rounded-[8px] border transition-colors duration-200"
          >
            <Icon name={userPaused ? "play" : "pause"} className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Slide hero sebelumnya"
            onClick={() => goTo(activeIndex - 1)}
            className={ARROW_CLASS}
          >
            <Icon name="chevron-left" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Slide hero berikutnya"
            onClick={() => goTo(activeIndex + 1)}
            className={ARROW_CLASS}
          >
            <Icon name="chevron-right" className="size-5" />
          </button>
        </div>
      </div>

      <div className="border-paper/15 mt-12 grid gap-6 border-t pt-10 lg:mt-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10 xl:gap-16">
        <div>
          <h2 className="text-card-title text-paper max-w-[380px] font-medium">
            {content.sideTitle}
          </h2>
          <p className="text-paper/80 mt-4 max-w-[440px] text-[16px] leading-[1.4]">
            {content.sideText}
          </p>
        </div>
        <div className="rounded-media bg-pine relative aspect-[16/10] w-full max-w-[420px] overflow-hidden">
          <Image
            src={content.sideImage.src}
            alt={content.sideImage.alt}
            width={content.sideImage.width}
            height={content.sideImage.height}
            sizes="(min-width: 1024px) 420px, 100vw"
            className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
          />
        </div>
      </div>
    </div>
  );
}
