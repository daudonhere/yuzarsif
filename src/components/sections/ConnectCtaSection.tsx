import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { connectContent } from "@/content/home";

export function ConnectCtaSection() {
  const content = connectContent;

  return (
    <section className="bg-forest text-paper relative isolate overflow-hidden">
      <Image
        src={content.background.src}
        alt={content.background.alt}
        width={content.background.width}
        height={content.background.height}
        sizes="100vw"
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_55%]"
      />
      <div aria-hidden="true" className="bg-forest/80 absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="from-forest/25 via-forest/45 to-forest/85 absolute inset-0 -z-10 bg-gradient-to-b"
      />

      <Container className="flex min-h-[440px] flex-col items-center justify-center py-20 text-center sm:min-h-[500px] lg:min-h-[525px]">
        <Reveal className="flex flex-col items-center">
          <Badge>{content.badge}</Badge>
          <h2 className="text-section mt-4 max-w-[780px] font-medium text-balance">
            {content.title}
          </h2>
          <p className="text-lead text-paper/80 mt-5 max-w-[620px]">{content.description}</p>
          <div className="mt-7">
            <Button href={content.cta.href}>{content.cta.label}</Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
