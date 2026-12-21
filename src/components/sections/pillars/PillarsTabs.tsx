"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import type { Pillar } from "@/content/types";
import { cn } from "@/lib/utils";

interface PillarsTabsProps {
  items: Pillar[];
}

export function PillarsTabs({ items }: PillarsTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = items[activeIndex] ?? items[0];

  if (!active) return null;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = items.length;
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex = (index + 1) % count;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
      nextIndex = (index - 1 + count) % count;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = count - 1;

    if (nextIndex === null) return;

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:items-start lg:gap-14 xl:gap-20">
      <figure
        id="pillar-panel"
        role="tabpanel"
        aria-labelledby={`pillar-tab-${active.id}`}
        className="rounded-card bg-pine relative order-1 aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:order-2 lg:aspect-square lg:max-w-[540px] lg:justify-self-end"
      >
        <Image
          key={active.id}
          src={active.image.src}
          alt={active.image.alt}
          width={active.image.width}
          height={active.image.height}
          sizes="(min-width: 1280px) 520px, (min-width: 1024px) 46vw, 100vw"
          className="animate-fade-in h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="from-forest/60 absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
        />
        <figcaption className="bg-forest/90 absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4 rounded-[6px] px-3 py-2">
          <span className="text-paper/75 text-[13px] font-medium tracking-[0.14em] uppercase">
            {active.index} / {String(items.length).padStart(2, "0")}
          </span>
          <span className="bg-lime text-forest inline-flex h-8 items-center rounded-[4px] px-3 text-[13px] leading-none font-medium">
            {active.title}
          </span>
        </figcaption>
      </figure>

      <div
        role="tablist"
        aria-label="Pilar program Yayasan Yuzarsif"
        aria-orientation="vertical"
        className="order-2 flex flex-col gap-3 lg:order-1"
      >
        {items.map((item, index) => {
          const selected = index === activeIndex;

          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`pillar-tab-${item.id}`}
              aria-label={item.title}
              aria-selected={selected}
              aria-controls="pillar-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={cn(
                "group w-full rounded-[8px] border p-5 text-left transition-colors duration-300 sm:p-6",
                selected
                  ? "border-lime/35 bg-[#103a2d]"
                  : "border-white/8 bg-white/[0.04] hover:border-white/15 hover:bg-white/[0.07]"
              )}
            >
              <span className="flex items-start justify-between gap-4">
                <span
                  className={cn(
                    "text-[22px] leading-tight font-medium tracking-[-0.03em] sm:text-[24px]",
                    selected ? "text-paper" : "text-paper/80"
                  )}
                >
                  {item.title}
                </span>
                <span
                  className={cn(
                    "mt-1 inline-flex shrink-0 items-center gap-2 text-[12px] font-medium tracking-[0.12em]",
                    selected ? "text-lime" : "text-paper/60"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn("size-1.5 rotate-45", selected ? "bg-lime" : "bg-paper/30")}
                  />
                  {item.index}
                </span>
              </span>
              <span
                className={cn(
                  "mt-2.5 block max-w-[460px] text-[16px] leading-[1.4] transition-colors duration-300",
                  selected ? "text-paper/75" : "text-paper/55"
                )}
              >
                {item.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
