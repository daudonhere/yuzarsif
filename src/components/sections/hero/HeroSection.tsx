import { Container } from "@/components/ui/Container";
import { heroContent } from "@/content/home";
import { HeroFlow } from "./HeroFlow";
import { HeroStage } from "./HeroStage";

export function HeroSection() {
  return (
    <section id="beranda" className="bg-forest text-paper relative overflow-hidden">
      <Container className="relative">
        <h1 className="sr-only">{heroContent.titleLines.join(" ")}</h1>
        <HeroFlow content={heroContent} />
        <HeroStage content={heroContent} />
      </Container>
    </section>
  );
}
