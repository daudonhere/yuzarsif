import { cn } from "@/lib/utils";

interface HandsLineArtProps {
  className?: string;
}

/** Ilustrasi garis tangan yang merawat hati, menggambarkan inti gerakan Yayasan Yuzarsif. */
export function HandsLineArt({ className }: HandsLineArtProps) {
  return (
    <svg
      viewBox="0 0 360 240"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("h-auto w-full", className)}
    >
      <path d="M180 92c9-24 38-32 57-15 19-17 48-9 57 15 12 33-31 64-57 86-26-22-69-53-57-86Z" />
      <path d="M27 168c34-8 59 1 86 21 21 15 44 21 77 13" />
      <path d="M333 168c-34-8-59 1-86 21-21 15-44 21-77 13" />
      <path d="M190 202c-8 2-15 6-21 13-4 5-1 12 6 12 14 0 28-4 40-12" />
      <path d="M170 202c8-2 15-6 21-13 4-5 1-12-6-12-14 0-28 4-40 12" />
      <path d="M56 157 36 204" />
      <path d="m304 157 20 47" />
      <path d="M34 204c9-3 17-3 26 0" />
      <path d="M326 204c-9-3-17-3-26 0" />
      <path d="M150 49c6-8 14-12 24-13" />
      <path d="M212 41c9 2 17 7 23 15" />
    </svg>
  );
}
