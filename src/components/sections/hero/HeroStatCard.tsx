import type { HeroContent } from "@/content/types";
import { cn } from "@/lib/utils";

interface HeroStatCardProps {
  stat: HeroContent["stat"];
  className?: string;
}

/** Satu-satunya elemen glass di halaman: kartu metrik di atas foto hero. */
export function HeroStatCard({ stat, className }: HeroStatCardProps) {
  return (
    <div
      className={cn(
        "text-paper shadow-lift rounded-[8px] border border-white/10 bg-[#2c3a33]/88 p-4 backdrop-blur-md xl:p-5",
        className
      )}
    >
      <p className="text-[50px] leading-[0.85] font-medium tracking-[-0.05em] xl:text-[64px]">
        {stat.value}
      </p>
      <p className="mt-2.5 text-[19px] leading-none font-medium xl:mt-3 xl:text-[22px]">
        {stat.label}
      </p>
      <p className="text-paper/70 mt-2 text-[13px] leading-snug">{stat.description}</p>
    </div>
  );
}
