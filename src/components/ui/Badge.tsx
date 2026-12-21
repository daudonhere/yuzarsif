import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "lime" | "outline-light" | "outline-dark";

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  lime: "bg-lime text-forest",
  "outline-light": "border border-paper/25 text-paper",
  "outline-dark": "border border-forest/20 text-forest",
};

export function Badge({ children, tone = "lime", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-7 w-fit items-center gap-2 rounded-[4px] px-4 text-[13px] leading-none font-medium",
        TONE_CLASSES[tone],
        className
      )}
    >
      {tone === "lime" ? (
        <span aria-hidden="true" className="bg-forest size-1.5 rotate-45" />
      ) : null}
      {children}
    </span>
  );
}
