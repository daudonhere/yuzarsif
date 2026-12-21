import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { footerContent } from "@/content/site";

export function Footer() {
  const content = footerContent;

  return (
    <footer className="bg-ink text-paper">
      <Container className="pt-20 pb-8 lg:pt-[100px]">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal>
            <Logo variant="light" />
            <h2 className="mt-8 max-w-[480px] text-[28px] leading-[1.1] font-medium tracking-[-0.04em] sm:text-[34px] lg:text-[36px]">
              {content.title}
            </h2>
            <p className="text-paper/70 mt-4 max-w-[440px] text-[16px] leading-[1.5]">
              {content.description}
            </p>
            <div className="mt-6">
              <Button href={content.cta.href}>{content.cta.label}</Button>
            </div>
          </Reveal>

          <Reveal delay={120} className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:pt-2">
            {content.columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-paper/60 text-[13px] font-medium tracking-[0.12em] uppercase">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-paper/75 hover:text-lime rounded-[4px] text-[15px] leading-snug transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="mt-16 lg:mt-20">
          <Link
            href="/#beranda"
            aria-label="Yayasan Yuzarsif, kembali ke beranda"
            className="text-lime block rounded-[8px] transition-opacity duration-300 hover:opacity-85"
          >
            <svg
              viewBox="0 0 1120 160"
              aria-hidden="true"
              focusable="false"
              className="h-auto w-full overflow-visible"
            >
              <text
                x="0"
                y="148"
                textLength="1120"
                lengthAdjust="spacingAndGlyphs"
                fontSize="186"
                fontWeight="600"
                fill="currentColor"
                className="font-sans"
              >
                YUZARSIF
              </text>
            </svg>
          </Link>
        </div>

        <div className="border-paper/10 mt-8 flex flex-col gap-5 border-t pt-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-paper/60 max-w-[640px] text-[13px] leading-relaxed">
            {content.disclaimer}
          </p>
          <div className="text-paper/55 flex flex-wrap items-center gap-x-5 gap-y-3 text-[13px]">
            <p>{content.copyright}</p>
            <Link
              href="/#beranda"
              className="group text-paper/80 hover:text-lime inline-flex items-center gap-1.5 rounded-[4px] transition-colors duration-200"
            >
              <span>{content.backToTop}</span>
              <Icon
                name="arrow-up"
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
