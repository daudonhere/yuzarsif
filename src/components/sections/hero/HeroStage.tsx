import type { HeroContent } from "@/content/types";
import { HeroCopy } from "./HeroCopy";
import { HeroImage } from "./HeroImage";
import { HeroStatCard } from "./HeroStatCard";

interface HeroStageProps {
  content: HeroContent;
}

export function HeroStage({ content }: HeroStageProps) {
  return (
    <div className="relative hidden h-[808px] xl:block">
      <div className="absolute top-[184px] left-0 z-20 w-[392px]">
        <HeroCopy content={content} animate />
      </div>

      <div className="hero-rise hero-rise-5 rounded-media bg-pine absolute top-[152px] left-[392px] z-10 h-[588px] w-[484px] overflow-hidden">
        <HeroImage
          image={content.mainImage}
          sizes="(min-width: 1280px) 484px, 100vw"
          className="object-[72%_32%]"
          eager
        />
      </div>

      <div
        aria-hidden="true"
        className="hero-cutout bg-forest absolute top-[140px] left-[372px] z-[15] h-[260px] w-[210px]"
      />

      <HeroStatCard
        stat={content.stat}
        className="hero-rise hero-rise-5 absolute top-[540px] left-[594px] z-30 w-[260px]"
      />

      <div className="hero-rise hero-rise-5 absolute top-[760px] left-[570px] z-20 flex gap-2">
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

      <div className="hero-rise hero-rise-4 absolute top-[174px] left-[900px] z-20 w-[252px]">
        <h2 className="text-card-title text-paper font-medium">{content.sideTitle}</h2>
        <p className="text-paper/72 mt-4 text-[16px] leading-[1.4]">{content.sideText}</p>
        <div className="rounded-card bg-pine relative mt-8 h-[340px] w-[252px] overflow-hidden">
          <HeroImage
            image={content.sideImage}
            sizes="(min-width: 1280px) 252px, 100vw"
            className="object-[center_30%]"
            eager
          />
        </div>
      </div>
    </div>
  );
}
