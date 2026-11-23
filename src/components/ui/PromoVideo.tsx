"use client";

import { useSyncExternalStore } from "react";
import { openingPromo } from "@/content/promo";

const subscribe = () => () => {};
// End of the last day of the offer, Vienna time.
const isExpired = () => Date.now() > new Date(`${openingPromo.endsOn}T23:59:59+01:00`).getTime();

/**
 * A small portrait video card for the opening offer. Nothing is downloaded until the visitor presses play
 * (`preload="none"`; the poster is a small image). After the last day of the offer it removes itself.
 */
export default function PromoVideo({ eyebrow, caption, label }: { eyebrow: string; caption: string; label: string }) {
  // Server render and first paint show the video; the browser then hides it once the last day of the offer is over.
  const expired = useSyncExternalStore(subscribe, isExpired, () => false);

  if (expired) return null;

  return (
    <figure className="m-0 w-full max-w-[17rem]">
      <div className="tm-frame bg-ink p-0">
        <video
          controls
          playsInline
          preload="none"
          poster={openingPromo.poster}
          width={openingPromo.width}
          height={openingPromo.height}
          aria-label={label}
          className="block h-auto w-full bg-ink"
        >
          <source src={openingPromo.video} type="video/mp4" />
        </video>
      </div>
      <figcaption className="mt-4">
        <p className="tm-label text-muted-strong">{eyebrow}</p>
        <p className="mt-1.5 font-display text-[1.125rem] leading-snug">{caption}</p>
      </figcaption>
    </figure>
  );
}
