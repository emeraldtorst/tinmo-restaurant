import Container from "@/components/ui/Container";
import Ornament from "@/components/ui/Ornament";
import PhotoSpreads, { type Spread } from "@/components/ui/PhotoSpreads";

interface RoomProps {
  heading: string;
  /** The story, in paragraphs. The first one is set larger as the opening. */
  paragraphs: string[];
  /** The room, told as magazine spreads: one big photo each, with a title and a line. */
  spreads: Spread[];
}

/** The story, then the room as spreads. A tap on any photo opens it large. */
export default function AtmosphereGallery({ heading, paragraphs, spreads }: RoomProps) {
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

        <div className="mt-20 md:mt-32">
          <PhotoSpreads spreads={spreads} />
        </div>
      </Container>
    </section>
  );
}
