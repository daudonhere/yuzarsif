import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { rolesContent } from "@/content/home";

export function RolesSection() {
  const content = rolesContent;

  return (
    <section className="bg-paper text-forest">
      <Container className="pt-20 pb-16 sm:pt-24 lg:pt-[110px] lg:pb-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <Reveal>
            <Badge>{content.badge}</Badge>
            <SectionHeading className="mt-4 max-w-[580px]">{content.title}</SectionHeading>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-lead text-forest/70 max-w-[430px]">{content.description}</p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {content.items.map((role, index) => (
            <Reveal key={role.title} delay={index * 80}>
              <article className="group">
                <figure className="rounded-card bg-pine relative aspect-[217/246] w-full overflow-hidden">
                  <Image
                    src={role.image.src}
                    alt={role.image.alt}
                    width={role.image.width}
                    height={role.image.height}
                    sizes="(min-width: 1024px) 273px, 45vw"
                    className="ease-out-soft absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </figure>
                <h3 className="mt-4 text-[20px] leading-[1.12] font-medium tracking-[-0.03em] sm:text-[22px] lg:text-[24px]">
                  {role.title}
                </h3>
                <p className="text-forest/65 mt-1.5 text-[14px] lg:text-[15px]">{role.tag}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
