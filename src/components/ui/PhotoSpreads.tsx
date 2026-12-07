import { Photo, type LightboxItem } from "@/components/ui/Lightbox";
import type { ImageAsset } from "@/types/content";

export interface Spread {
  /** The big photo of this spread. */
  image: ImageAsset;
  title: string;
  line?: string;
  /** Smaller photos that belong to it, shown under the text. */
  extras?: ImageAsset[];
}

/**
 * Photographs told like a magazine: each spread has one large photo (shown whole) and, beside it, a big numeral, a
 * title and a line of text, with a few small photos underneath. The spreads alternate left and right. Every photo opens
 * large, with arrows through the whole set.
 */
export default function PhotoSpreads({ spreads }: { spreads: Spread[] }) {
  const group: LightboxItem[] = [];
  const indexed = spreads.map((s) => {
    const lead = group.length;
    group.push({ image: s.image, caption: s.title });
    const extras = (s.extras ?? []).map((image) => {
      group.push({ image, caption: s.title });
      return { image, index: group.length - 1 };
    });
    return { ...s, lead, extras };
  });

  return (
    <div className="grid gap-20 md:gap-32">
      {indexed.map((s, i) => {
        const flip = i % 2 === 1;
        const r = s.image.width / s.image.height;
        return (
          <article key={s.image.src} className="grid items-center gap-8 md:grid-cols-12 md:gap-x-12">
            <div
              className={`mx-auto w-full md:row-start-1 md:mx-0 ${flip ? "md:col-span-7 md:col-start-6" : "md:col-span-7 md:col-start-1"}`}
              style={{ maxWidth: `min(100%, calc(80svh * ${r.toFixed(3)}))` }}
              data-reveal="fade-up"
            >
              <Photo group={group} index={s.lead} sizes="(min-width: 768px) 58vw, 92vw" />
            </div>

            <div className={`md:row-start-1 ${flip ? "md:col-span-4 md:col-start-1" : "md:col-span-4 md:col-start-9"}`}>
              <p className="font-display text-[3.5rem] font-light leading-none text-muted md:text-[5rem]" aria-hidden="true" data-reveal="fade-up">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-display-sm" data-reveal="fade-up">
                {s.title}
              </h3>
              {s.line ? (
                <p className="mt-4 max-w-[26rem] text-muted-strong" data-reveal="fade-up">
                  {s.line}
                </p>
              ) : null}
              {s.extras.length > 0 ? (
                <div className="mt-8 flex flex-wrap items-end gap-3" data-reveal="fade-up">
                  {s.extras.map(({ image, index }) => (
                    <div key={image.src} style={{ width: `${(5.25 * (image.width / image.height)).toFixed(2)}rem` }}>
                      <Photo group={group} index={index} sizes="160px" />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}
