import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
}

/** Lengkung mihrab: motif identitas yang diulang pada logo, ikon, dan ornamen. */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("size-7", className)}
    >
      <path
        d="M6 27V15.6C6 9.7 10.5 5 16 5s10 4.7 10 10.6V27h-5.3V15.9c0-2.8-2.1-5.1-4.7-5.1s-4.7 2.3-4.7 5.1V27H6Z"
        fill="currentColor"
      />
      <path
        d="M16 13.4c.9 2.1 1.7 2.9 3.8 3.8-2.1.9-2.9 1.7-3.8 3.8-.9-2.1-1.7-2.9-3.8-3.8 2.1-.9 2.9-1.7 3.8-3.8Z"
        fill="var(--color-forest)"
      />
    </svg>
  );
}
