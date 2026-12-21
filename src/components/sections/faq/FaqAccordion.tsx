"use client";

import { useState } from "react";
import type { FaqItem } from "@/content/types";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="flex flex-col gap-3">
      {items.map((item, index) => {
        const open = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div
            key={item.question}
            className={cn(
              "rounded-card border transition-colors duration-300",
              open
                ? "border-forest/30 bg-white"
                : "border-forest/15 hover:border-forest/30 bg-transparent"
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
                className="rounded-card flex min-h-[68px] w-full items-center justify-between gap-5 px-5 py-4 text-left sm:px-6"
              >
                <span className="text-[18px] leading-[1.25] font-medium tracking-[-0.025em] sm:text-[21px]">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "bg-forest text-lime flex size-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300",
                    open && "rotate-45"
                  )}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
            </h3>

            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open}>
              {open ? (
                <p className="animate-fade-in text-forest/70 px-5 pb-5 text-[16px] leading-[1.55] sm:px-6 sm:pb-6">
                  {item.answer}
                </p>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
