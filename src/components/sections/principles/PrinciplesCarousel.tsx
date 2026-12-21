"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { Principle } from "@/content/types";
import { cn } from "@/lib/utils";

interface PrinciplesCarouselProps {
  items: Principle[];
}

const ARROW_CLASS =
  "flex size-12 items-center justify-center rounded-[8px] bg-lime text-forest transition-[background-color,transform] duration-300 hover:bg-lime-soft active:scale-95";

function PrinciplePreview({ principle, className }: { principle: Principle; className?: string }) {
  return (
    <article
      aria-hidden="true"
      className={cn(
        "rounded-card text-paper/75 flex min-h-[330px] w-full max-w-[300px] flex-col items-center bg-[#44534c] px-6 py-8 text-center",
        className
      )}
    >
      <span className="text-paper/85 flex size-14 items-center justify-center rounded-full bg-white/12">
        <Icon name={principle.icon} className="size-6" />
      </span>
      <h3 className="text-card-title text-paper/85 mt-5 font-medium">{principle.title}</h3>
      <p className="text-paper/45 mt-1 text-[12px] font-medium tracking-[0.1em] uppercase">
        {principle.label}
      </p>
      <p className="text-paper/60 mt-4 line-clamp-3 text-[15px] leading-[1.45]">
        {principle.description}
      </p>
    </article>
  );
}

export function PrinciplesCarousel({ items }: PrinciplesCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = items.length;
  const current = items[activeIndex];
  const previous = items[(activeIndex - 1 + count) % count];
  const next = items[(activeIndex + 1) % count];

  if (!current || !previous || !next) return null;

  const goTo = (index: number) => setActiveIndex(((index % count) + count) % count);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Prinsip pengelolaan Yayasan Yuzarsif"
      className="mt-12 lg:mt-16"
    >
      <div className="grid grid-cols-1 items-center justify-center gap-5 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.25fr)_minmax(0,0.72fr)] xl:grid-cols-[300px_440px_300px]">
        <PrinciplePreview principle={previous} className="hidden justify-self-end lg:flex" />

        <article
          key={current.title}
          aria-live="polite"
          className="animate-fade-in rounded-card bg-ink text-paper mx-auto flex min-h-[360px] w-full max-w-[520px] flex-col items-center px-6 py-9 text-center sm:px-10 lg:min-h-[410px] lg:max-w-none"
        >
          <span className="bg-pine text-lime ring-lime/15 flex size-16 items-center justify-center rounded-full ring-6">
            <Icon name={current.icon} className="size-7" />
          </span>
          <h3 className="text-card-title mt-6 font-medium">{current.title}</h3>
          <p className="text-paper/50 mt-1.5 text-[13px] font-medium tracking-[0.1em] uppercase">
            {current.label}
          </p>
          <p className="text-paper/75 mt-5 max-w-[350px] text-[16px] leading-[1.5]">
            {current.description}
          </p>
          <ul className="mt-auto flex items-center gap-2 pt-6" aria-hidden="true">
            {[0, 1, 2].map((index) => (
              <li key={index}>
                <Icon
                  name="rub"
                  className={cn("size-4", index === 1 ? "text-lime" : "text-lime/45")}
                />
              </li>
            ))}
          </ul>
        </article>

        <PrinciplePreview principle={next} className="hidden justify-self-start lg:flex" />
      </div>

      <div className="mt-7 flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Prinsip sebelumnya"
          onClick={() => goTo(activeIndex - 1)}
          className={ARROW_CLASS}
        >
          <Icon name="chevron-left" className="size-5" />
        </button>

        <div className="hidden items-center sm:flex">
          {items.map((item, index) => (
            <button
              key={item.title}
              type="button"
              aria-label={`Tampilkan prinsip ${item.title}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => goTo(index)}
              className="flex size-11 items-center justify-center rounded-full"
            >
              <span
                className={cn(
                  "block h-2 rounded-full transition-[width,background-color] duration-300",
                  index === activeIndex ? "bg-forest w-6" : "bg-forest/25 w-2"
                )}
              />
            </button>
          ))}
        </div>

        <p
          aria-live="polite"
          className="text-forest/65 min-w-[56px] text-center text-[13px] font-medium sm:hidden"
        >
          {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </p>

        <button
          type="button"
          aria-label="Prinsip berikutnya"
          onClick={() => goTo(activeIndex + 1)}
          className={ARROW_CLASS}
        >
          <Icon name="chevron-right" className="size-5" />
        </button>
      </div>
    </div>
  );
}
