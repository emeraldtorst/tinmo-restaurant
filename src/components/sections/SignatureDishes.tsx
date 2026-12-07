import Container from "@/components/ui/Container";
import { MenuCards } from "@/components/ui/MenuViewer";
import Ornament from "@/components/ui/Ornament";
import PhotoSpreads, { type Spread } from "@/components/ui/PhotoSpreads";

interface FoodProps {
  heading: string;
  intro: string;
  /** The dishes, told as magazine spreads (Sushi, Warme Gerichte, ...). */
  spreads: Spread[];
}

/**
 * The food, on white. The menus come first (that is what guests look for), then the dishes as magazine spreads.
 */
export default function SignatureDishes({ heading, intro, spreads }: FoodProps) {
  return (
    <section id="menu" aria-labelledby="menu-title" className="border-t border-line bg-paper py-section text-ink">
      <Container>
        <Ornament />
        <h2 id="menu-title" className="text-display-lg" data-reveal="fade-up">
          {heading}
        </h2>
        <p className="mt-5 max-w-[44rem] font-display text-[1.0625rem] leading-snug md:text-lead text-muted-strong" data-reveal="fade-up">{intro}</p>

        <div id="menus" className="mt-10 md:mt-14">
          <MenuCards tone="light" />
        </div>

        <div className="mt-20 md:mt-32">
          <PhotoSpreads spreads={spreads} />
        </div>
      </Container>
    </section>
  );
}
