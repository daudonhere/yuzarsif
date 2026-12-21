import Link from "next/link";
import { cn } from "@/lib/utils";
import { BrandMark } from "./BrandMark";

type LogoVariant = "dark" | "light";

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  onClick?: () => void;
}

export function Logo({ variant = "dark", className, onClick }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/#beranda"
      aria-label="Yayasan Yuzarsif, kembali ke beranda"
      onClick={onClick}
      className={cn("inline-flex w-fit items-center gap-2.5 rounded-[6px]", className)}
    >
      <span
        className={cn(
          "flex size-9 items-center justify-center rounded-[8px]",
          isLight ? "bg-lime text-forest" : "bg-forest text-lime"
        )}
      >
        <BrandMark className="size-6" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[9px] font-medium tracking-[0.22em] uppercase",
            isLight ? "text-paper/65" : "text-forest/60"
          )}
        >
          Yayasan
        </span>
        <span
          className={cn(
            "mt-1 text-[21px] font-semibold tracking-[-0.05em]",
            isLight ? "text-paper" : "text-forest"
          )}
        >
          Yuzarsif
        </span>
      </span>
    </Link>
  );
}
