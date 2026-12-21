import type { HeroContent } from "@/content/types";
import { HeroCopy } from "./HeroCopy";
import { HeroImage } from "./HeroImage";
import { HeroStatCard } from "./HeroStatCard";

interface HeroFlowProps {
  content: HeroContent;
}

export function HeroFlow({ content }: HeroFlowProps) {
  return (
    <div className="pt-[50px] pb-16 sm:pt-14 sm:pb-20 xl:hidden">
      <HeroCopy content={content} animate />

      <div className="hero-rise hero-rise-4 rounded-media bg-pine relative mt-8 aspect-[350/330] w-full overflow-hidden sm:aspect-[16/11]">
        <HeroImage
          image={content.mainImage}
          sizes="(min-width: 1280px) 515px, (min-width: 640px) 704px, 100vw"
          eager
        />
        <div
          aria-hidden="true"
          className="from-forest/55 via-forest/5 absolute inset-0 bg-gradient-to-t to-transparent"
        />
        <HeroStatCard
          stat={content.stat}
          className="absolute right-4 bottom-4 w-[250px] max-w-[calc(100%-2rem)] sm:right-5 sm:bottom-5"
        />
      </div>

      <div className="hero-rise hero-rise-5 mt-4 flex flex-wrap items-center gap-2">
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

      <div className="hero-rise hero-rise-5 mt-8">
        <h2 className="text-card-title text-paper max-w-[350px] font-medium">
          {content.sideTitle}
        </h2>
        <p className="text-paper/72 mt-4 max-w-[440px] text-[16px] leading-[1.4]">
          {content.sideText}
        </p>
        <div className="rounded-card bg-pine relative mt-6 aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] md:max-w-[440px]">
          <HeroImage
            image={content.sideImage}
            sizes="(min-width: 768px) 440px, 100vw"
            className="object-[center_35%]"
          />
        </div>
      </div>
    </div>
  );
}
