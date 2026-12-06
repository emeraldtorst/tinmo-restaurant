"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Reveals elements marked `data-reveal` the first time they scroll into view (see "Motion" in globals.css).
 *  - Only runs when the visitor has not asked for reduced motion (`html.motion-ok`, set by an inline script in the layout);
 *    otherwise nothing is hidden and nothing moves.
 *  - Elements that come into view together get a small stagger, in reading order.
 *  - No scroll-linked effects: it is a one-time, time-based fade, so scrolling itself stays plain and easy.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("motion-ok")) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-in])"));
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.setAttribute("data-in", ""));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const shown = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
        shown.forEach((entry, i) => {
          const el = entry.target as HTMLElement;
          if (!el.style.getPropertyValue("--d")) el.style.setProperty("--d", `${Math.min(i * 90, 360)}ms`);
          el.setAttribute("data-in", "");
          observer.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    targets.forEach((el) => observer.observe(el));
    root.classList.add("motion-ready");
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
