import Container from "@/components/ui/Container";
import { OpenPhotosButton, Photo, type LightboxItem } from "@/components/ui/Lightbox";
import { MenuCards } from "@/components/ui/MenuViewer";
import Ornament from "@/components/ui/Ornament";
import type { ImageAsset } from "@/types/content";

interface DishGroup {
  /** Small heading above the group, e.g. "Sushi". */
  label: string;
  /** Photographs in rows; every photo is shown whole, and the photos in a row share one height. */
  rows: ImageAsset[][];
}

interface FoodProps {
  heading: string;
  intro: string;
  /** The photographs shown on the page, in groups. */
  groups: DishGroup[];
  /** More photographs that only open in the large view (after the ones above), via the "more photos" button. */
  more: ImageAsset[];
  moreLabel: string;
}

/**
 * The food on deep moss. The menus come first (that is what guests look for), then a short selection of photographs in
 * groups (sushi, hot dishes, dim sum, pâtisserie), each one whole in its own shape. A tap opens a photo large, with arrows
 * through the whole set; "more photos" opens the rest in the same large view.
 */
export default function SignatureDishes({ heading, intro, groups, more, moreLabel }: FoodProps) {
  const visible = groups.flatMap((g) => g.rows.flat());
  const all: LightboxItem[] = [...visible, ...more].map((image) => ({ image }));
  let next = 0;
  const indexed = groups.map((g) => ({
    label: g.label,
    rows: g.rows.map((row) => row.map((image) => ({ image, index: next++ }))),
  }));

  return (
    <section id="menu" aria-labelledby="menu-title" data-tone="dark" className="bg-ink py-section text-bone">
      <Container>
        <Ornament />
        <h2 id="menu-title" className="text-display-lg" data-reveal="fade-up">
          {heading}
        </h2>
        <p className="mt-5 max-w-[44rem] font-display text-[1.0625rem] leading-snug md:text-lead text-bone/80" data-reveal="fade-up">{intro}</p>

        <div id="menus" className="mt-10 md:mt-14">
          <MenuCards />
        </div>

        {indexed.map((group) => (
          <div key={group.label} className="mt-16 md:mt-24">
            <h3 className="flex items-center gap-5 font-display text-[1.5rem] leading-none md:text-[1.875rem]" data-reveal="fade-up">
              {group.label}
              <span aria-hidden="true" className="h-px flex-1 bg-line-dark" />
            </h3>
            <div className="mt-6 flex flex-col gap-2 md:mt-8 md:gap-4">
              {group.rows.map((row, r) => (
                <div key={r} className="flex gap-2 md:gap-4">
                  {row.map(({ image, index }) => (
                    <div key={image.src} className="min-w-0 [flex:var(--a)_1_0%]" style={{ ["--a" as string]: image.width / image.height }}>
                      <Photo group={all} index={index} sizes={`(min-width: 768px) ${Math.round(100 / row.length)}vw, ${Math.round(100 / row.length)}vw`} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}

        {more.length > 0 ? (
          <p className="mt-10 md:mt-14" data-reveal="fade-up">
            <OpenPhotosButton items={all} index={visible.length}>
              {moreLabel} ({more.length})
            </OpenPhotosButton>
          </p>
        ) : null}
      </Container>
    </section>
  );
}
