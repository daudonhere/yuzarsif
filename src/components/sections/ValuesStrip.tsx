import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

interface ValuesStripProps {
  label: string;
  values: string[];
}

export function ValuesStrip({ label, values }: ValuesStripProps) {
  return (
    <div className="pb-16 lg:pb-[110px]">
      <Reveal>
        <p className="text-forest/80 px-5 text-center text-[15px] font-medium tracking-[0.08em] uppercase sm:text-[17px] lg:text-[18px]">
          {label}
        </p>
      </Reveal>

      <div className="bg-ink text-paper mt-6">
        <Container>
          <ul className="divide-paper/10 grid grid-cols-2 divide-x divide-y sm:grid-cols-3 lg:grid-cols-5 lg:divide-y-0">
            {values.map((value) => (
              <li
                key={value}
                className="flex min-h-[68px] items-center justify-center gap-2 px-2 py-5 sm:min-h-[84px] sm:gap-2.5 lg:min-h-[108px] lg:px-3"
              >
                <Icon name="rub" className="text-lime size-3 shrink-0 sm:size-3.5" />
                <span className="text-[15px] font-medium tracking-[-0.02em] sm:text-[18px] lg:text-[22px]">
                  {value}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </div>
  );
}
