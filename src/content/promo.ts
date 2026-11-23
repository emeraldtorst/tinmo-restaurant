/**
 * The opening-offer video shown next to "Unsere Story" (self-hosted in public/media/promo, so nothing is requested from a
 * third party). It hides itself after `endsOn` (the last day of the offer), so an expired offer is never shown.
 * To change it: replace the files (use new names, optimised copies are cached) and update this object plus the texts in
 * text/en.ts + de.ts (`gallery.promo`).
 */
export const openingPromo = {
  video: "/media/promo/opening.mp4",
  poster: "/media/promo/opening-poster.webp",
  width: 720,
  height: 1280,
  /** Last day of the offer (Europe/Vienna). The video disappears the day after. */
  endsOn: "2026-11-29",
} as const;
