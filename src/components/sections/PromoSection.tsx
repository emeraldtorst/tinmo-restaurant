"use client";

import { useSyncExternalStore } from "react";
import Container from "@/components/ui/Container";
import Ornament from "@/components/ui/Ornament";
import PromoVideo from "@/components/ui/PromoVideo";
import ReserveButton from "@/components/ui/ReserveButton";
import { openingPromo } from "@/content/promo";

export interface PromoText {
  eyebrow: string;
  heading: string;
  dates: string;
  body: string;
  label: string;
}

const subscribe = () => () => {};
// End of the last day of the offer, Vienna time.
const isExpired = () => Date.now() > new Date(`${openingPromo.endsOn}T23:59:59+01:00`).getTime();

/**
 * A small band above "Unsere Story" that explains the opening offer, with the promo video beside it. After the last day
 * of the offer the whole band removes itself (server render and first paint show it; the browser then hides it).
 */
export default function PromoSection({ text }: { text: PromoText }) {
  const expired = useSyncExternalStore(subscribe, isExpired, () => false);
  if (expired) return null;

  return (
    <section id="promo" aria-labelledby="promo-title" className="bg-stone py-14 md:py-20">
      <Container>
        <div className="tm-grid items-center gap-y-10">
          <div className="col-span-6 md:col-span-7">
            <Ornament />
            <p className="tm-label text-muted-strong">{text.eyebrow}</p>
            <h2 id="promo-title" className="mt-3 text-display-md">
              {text.heading}
            </h2>
            <p className="mt-4 font-display text-lead text-accent-deep">{text.dates}</p>
            <p className="mt-5 max-w-[34rem] text-muted-strong">{text.body}</p>
            <div className="mt-8">
              <ReserveButton />
            </div>
          </div>
          <div className="col-span-6 flex md:col-span-4 md:col-start-9 md:justify-end">
            <PromoVideo label={text.label} />
          </div>
        </div>
      </Container>
    </section>
  );
}
