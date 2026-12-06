import { notFound } from "next/navigation";
import AtmosphereGallery from "@/components/sections/AtmosphereGallery";
import GuestsAndPress from "@/components/sections/GuestsAndPress";
import Hero from "@/components/sections/Hero";
import ReservationCTA from "@/components/sections/ReservationCTA";
import SignatureDishes from "@/components/sections/SignatureDishes";
import VisitSection from "@/components/sections/VisitSection";
import { getMedia } from "@/content/localized-media";
import { heroVideo } from "@/content/media";
import { getText } from "@/content/text";
import { hasLocale } from "@/i18n/config";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const text = getText(lang);
  const m = getMedia(lang);

  return (
    <>
      <Hero
        heading={text.meta.title}
        line={text.hero.line}
        menuLabel={text.hero.menuLabel}
        image={m.pines}
        video={{ videoLabel: text.alt.heroVideo, variants: heroVideo.variants }}
      />
      <AtmosphereGallery heading={text.gallery.heading} paragraphs={text.gallery.paragraphs} images={[m.corner, m.windowWall, m.barFlowers, m.stairs, m.sushi3]} />
      <SignatureDishes
        heading={text.dishes.heading}
        intro={text.dishes.intro}
        film={[
          { image: m.dishNigiriPlatter, caption: text.dishes.groups[0] },
          { image: m.dishNigiriPlate, caption: text.dishes.groups[0] },
          { image: m.dishRollsLong, caption: text.dishes.groups[0] },
          { image: m.dishDragonRoll, caption: text.dishes.groups[0] },
          { image: m.dishRollsTea, caption: text.dishes.groups[0] },
          { image: m.dishTeriyaki, caption: text.dishes.groups[1] },
          { image: m.dishDuck, caption: text.dishes.groups[1] },
          { image: m.dishChicken, caption: text.dishes.groups[1] },
          { image: m.dishBowlBeef, caption: text.dishes.groups[1] },
          { image: m.dishUdon, caption: text.dishes.groups[1] },
          { image: m.dishRamen, caption: text.dishes.groups[1] },
          { image: m.dishDimSum, caption: text.dishes.groups[2] },
          { image: m.dishBao, caption: text.dishes.groups[2] },
          { image: m.dishTartare, caption: text.dishes.groups[2] },
          { image: m.dishBowlSalmon, caption: text.dishes.groups[2] },
          { image: m.dishDessertPistachio, caption: text.dishes.groups[3] },
          { image: m.dishDessertClay, caption: text.dishes.groups[3] },
        ]}
      />
      <GuestsAndPress locale={lang} text={text.guests} />
      <VisitSection locale={lang} />
      <ReservationCTA heading={text.reserve.heading} line={text.reserve.line} image={m.pines} placeholders={text.placeholders} />
    </>
  );
}
