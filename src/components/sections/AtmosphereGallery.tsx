import Container from "@/components/ui/Container";
import Ornament from "@/components/ui/Ornament";
import PhotoFilm from "@/components/ui/PhotoFilm";
import type { ImageAsset } from "@/types/content";

interface RoomProps {
  heading: string;
  /** The story, in paragraphs. The first one is set larger as the opening. */
  paragraphs: string[];
  /** The photographs of the room, shown as one film strip: every photo whole, one height, current one in the middle. */
  images: ImageAsset[];
}

/** The story, then the room as a film strip. A tap on the middle photo opens it large. */
export default function AtmosphereGallery({ heading, paragraphs, images }: RoomProps) {
  const [opening, ...rest] = paragraphs;

  return (
    <section id="room" aria-labelledby="room-title" className="bg-paper py-section">
      <Container>
        <div className="tm-grid gap-y-10">
          <div className="col-span-6 md:col-span-5">
            <Ornament />
            <h2 id="room-title" className="text-display-lg" data-reveal="fade-up">
              {heading}
            </h2>
          </div>
          <div className="col-span-6 md:col-span-6 md:col-start-7 md:pt-3">
            <p className="font-display text-[1.375rem] leading-snug md:text-[1.75rem]" data-reveal="fade-up">{opening}</p>
            <div className="mt-8 grid gap-5 text-muted-strong md:mt-10" data-reveal="fade-up">
              {rest.map((p) => (
                <p key={p} className="max-w-[36rem]">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 md:mt-24" data-reveal="fade-up">
          <PhotoFilm items={images.map((image) => ({ image }))} />
        </div>
      </Container>
    </section>
  );
}
