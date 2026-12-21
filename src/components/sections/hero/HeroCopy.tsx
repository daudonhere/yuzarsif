import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { HeroContent } from "@/content/types";
import { cn } from "@/lib/utils";

interface HeroCopyProps {
  content: HeroContent;
  animate?: boolean;
  headingAs?: "h1" | "p";
}

export function HeroCopy({ content, animate = false, headingAs = "p" }: HeroCopyProps) {
  const rise = (step: 1 | 2 | 3 | 4 | 5, extra?: string) =>
    cn(animate && `hero-rise hero-rise-${step}`, extra);
  const Heading = headingAs;

  return (
    <div>
      <div className={rise(1)}>
        <Badge>{content.badge}</Badge>
      </div>

      <Heading
        aria-hidden={headingAs === "p" ? true : undefined}
        className={rise(2, "text-hero text-paper mt-3 font-medium")}
      >
        {content.titleLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </Heading>

      <ul
        aria-label="Tiga pilar program"
        className={rise(3, "mt-8 flex items-center gap-10 xl:mt-10")}
      >
        {content.pillars.map((pillar) => (
          <li key={pillar.label} className="flex items-center">
            <span
              title={pillar.label}
              className="bg-paper text-forest ring-forest/10 ring-offset-paper flex size-8 items-center justify-center rounded-full ring-2 ring-offset-2"
            >
              <Icon name={pillar.icon} className="size-[18px]" strokeWidth={1.9} />
            </span>
            <span className="sr-only">{pillar.label}</span>
          </li>
        ))}
      </ul>

      <p className={rise(4, "text-lead text-paper/72 mt-10 max-w-[350px] xl:max-w-[330px]")}>
        {content.subtitle}
      </p>

      <div
        className={rise(5, "mt-9 flex flex-wrap items-center gap-2 sm:gap-4 xl:mt-12 xl:gap-2.5")}
      >
        <Button href={content.primaryCta.href}>{content.primaryCta.label}</Button>
        <Button href={content.secondaryCta.href} variant="outline-light" className="xl:px-5">
          {content.secondaryCta.label}
        </Button>
      </div>
    </div>
  );
}
