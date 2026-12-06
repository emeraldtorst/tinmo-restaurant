import Container from "@/components/ui/Container";
import { MenuCards } from "@/components/ui/MenuViewer";
import Ornament from "@/components/ui/Ornament";
import PhotoFilm from "@/components/ui/PhotoFilm";
import type { ImageAsset } from "@/types/content";

interface FoodProps {
  heading: string;
  intro: string;
  /** Every dish photograph in order, with its group name (Sushi, Warme Gerichte, ...) shown underneath. */
  film: Array<{ image: ImageAsset; caption: string }>;
}

/**
 * The food, on white. The menus come first (that is what guests look for), then every dish photograph as one film
 * strip: each photo whole, the current one in the middle, the group name underneath. A tap on the middle photo opens it
 * large, with arrows through the whole set.
 */
export default function SignatureDishes({ heading, intro, film }: FoodProps) {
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

        <div className="mt-16 md:mt-24" data-reveal="fade-up">
          <PhotoFilm items={film} />
        </div>
      </Container>
    </section>
  );
}
