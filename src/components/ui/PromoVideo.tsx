"use client";

import { openingPromo } from "@/content/promo";

/**
 * A small portrait video for the opening offer. Nothing is downloaded until the visitor presses play
 * (`preload="none"`; the poster is a small image).
 */
export default function PromoVideo({ label }: { label: string }) {
  return (
    <div className="tm-frame w-full max-w-[16rem] bg-ink">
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
  );
}
