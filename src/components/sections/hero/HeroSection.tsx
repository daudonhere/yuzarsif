import { Container } from "@/components/ui/Container";
import { heroContent } from "@/content/home";
import { HeroCarousel } from "./HeroCarousel";

export function HeroSection() {
  const firstSlide = heroContent.slides[0];

  return (
    <section id="beranda" className="bg-forest text-paper relative overflow-hidden">
      <Container className="relative">
        <h1 className="sr-only">{firstSlide?.titleLines.join(" ") ?? ""}</h1>
        <HeroCarousel content={heroContent} />
      </Container>
    </section>
  );
}
