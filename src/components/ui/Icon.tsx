import type { ReactNode, SVGProps } from "react";
import { cn } from "@/lib/utils";

export type IconName =
  | "arrow-right"
  | "arrow-up"
  | "chevron-left"
  | "chevron-right"
  | "menu"
  | "close"
  | "book"
  | "madrasah"
  | "hands"
  | "users"
  | "shield"
  | "check"
  | "heart"
  | "receipt"
  | "sprout"
  | "list"
  | "megaphone"
  | "play"
  | "pause"
  | "rub";

const ICON_PATHS: Record<IconName, ReactNode> = {
  "arrow-right": (
    <>
      <path d="M4.5 12h14" />
      <path d="m13 6.5 5.5 5.5L13 17.5" />
    </>
  ),
  "arrow-up": (
    <>
      <path d="M12 19.5v-15" />
      <path d="m6.5 11 5.5-6 5.5 6" />
    </>
  ),
  "chevron-left": <path d="m14.5 6-6 6 6 6" />,
  "chevron-right": <path d="m9.5 6 6 6-6 6" />,
  menu: (
    <>
      <path d="M4 8.5h16" />
      <path d="M4 15.5h16" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  book: (
    <>
      <path d="M12 7c-1.6-1.3-3.8-1.8-7.5-1.5v12c3.7-.3 5.9.2 7.5 1.5 1.6-1.3 3.8-1.8 7.5-1.5v-12C15.8 5.2 13.6 5.7 12 7Z" />
      <path d="M12 7v12" />
    </>
  ),
  madrasah: (
    <>
      <path d="M4 20.5h16" />
      <path d="M6.5 20.5v-8h11v8" />
      <path d="M10 20.5v-3.7a2 2 0 0 1 4 0v3.7" />
      <path d="M12 12.5V8.2" />
      <path d="M12 6.8a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Z" />
      <path d="M9.5 8.2h5" />
    </>
  ),
  hands: (
    <>
      <path d="M12 10.5c1-1.8 3.7-1.4 4.3.6.4 1.5-.6 2.7-4.3 5-3.7-2.3-4.7-3.5-4.3-5 .6-2 3.3-2.4 4.3-.6Z" />
      <path d="M3.5 14.5c2.2 3.3 5 4.9 8.5 4.9s6.3-1.6 8.5-4.9" />
      <path d="M3.5 12v4.5" />
      <path d="M20.5 12v4.5" />
    </>
  ),
  users: (
    <>
      <path d="M9.2 11.2a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
      <path d="M3.5 20c0-3 2.3-5 5.7-5s5.7 2 5.7 5" />
      <path d="M15.8 11.5a2.4 2.4 0 1 0 0-4.8" />
      <path d="M16.8 15.3c2.2.5 3.8 2.2 3.8 4.7" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.2 19 6v5.4c0 4.2-2.8 7.5-7 9.4-4.2-1.9-7-5.2-7-9.4V6l7-2.8Z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </>
  ),
  check: <path d="m5 12.7 4.3 4.3L19 7" />,
  heart: (
    <path d="M12 20.2S4.8 16 4.8 10.7A4.2 4.2 0 0 1 12 8a4.2 4.2 0 0 1 7.2 2.7c0 5.3-7.2 9.5-7.2 9.5Z" />
  ),
  receipt: (
    <>
      <path d="M6 3.5h12v17l-3-1.8-3 1.8-3-1.8-3 1.8v-17Z" />
      <path d="M9 8.5h6" />
      <path d="M9 12.5h6" />
      <path d="M9 16.5h3.5" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 21v-8.2" />
      <path d="M12 13.2c0-4 2.8-6.4 7-6.4 0 4-2.6 6.4-7 6.4Z" />
      <path d="M12 15.2c0-3-2.2-4.9-5.5-4.9 0 3 2 4.9 5.5 4.9Z" />
    </>
  ),
  list: (
    <>
      <path d="M8.5 4.5h7v3h-7z" />
      <path d="M8.5 6H5.5v14.5h13V6h-3" />
      <path d="M8.8 11.5h6.4" />
      <path d="M8.8 15.5h4.4" />
    </>
  ),
  megaphone: (
    <>
      <path d="M4 10.2v3.6l3 .6V9.6l-3 .6Z" />
      <path d="m7 9.6 10-4.1v12.6l-10-4" />
      <path d="M17 9.6c1.2.9 1.2 4 0 4.9" />
      <path d="m8.8 14.5.9 4.3" />
    </>
  ),
  play: <path d="M8 5.5 18 12 8 18.5V5.5Z" fill="currentColor" stroke="none" />,
  pause: (
    <>
      <path d="M8.5 5.5v13" />
      <path d="M15.5 5.5v13" />
    </>
  ),
  rub: (
    <path
      d="M12 2.2 14 6l3.8-2-1.8 4 4.2 2-4.2 2 1.8 4-3.8-2-2 3.8-2-3.8-3.8 2 1.8-4L3.8 12l4.2-2-1.8-4 3.8 2 2-3.8Z"
      fill="currentColor"
      stroke="none"
    />
  ),
};

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
  name: IconName;
  className?: string;
}

export function Icon({ name, className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("size-6 shrink-0", className)}
      {...props}
    >
      {ICON_PATHS[name]}
    </svg>
  );
}
