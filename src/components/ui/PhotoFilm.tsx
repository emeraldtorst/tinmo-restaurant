"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { useLightbox, type LightboxItem } from "@/components/ui/Lightbox";
import { useLocaleText } from "@/components/ui/LocaleProvider";
import MediaImage from "@/components/ui/MediaImage";

/** How long each photograph rests in the middle before the strip glides on. */
const DWELL_MS = 5600;

/**
 * A film strip of photographs, not a slideshow: every photo is shown WHOLE in its own proportions, all at one height, in
 * one long row. The strip glides so that the current photo sits in the middle in full light while its neighbours wait on
 * either side, dimmed. It moves on its own, slowly, but only while it is on screen and untouched; it stops for hover,
 * focus, dragging, a hidden tab, "reduced motion", or when the visitor presses pause or uses the arrows. A tap on the
 * middle photo opens it large (the shared large view); a tap on a neighbour brings it to the middle.
 */
export default function PhotoFilm({ items }: { items: LightboxItem[] }) {
  const { ui } = useLocaleText();
  const { open } = useLightbox();
  const total = items.length;

  const [active, setActive] = useState(0);
  const [x, setX] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true); // the visitor's choice
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [reduced, setReduced] = useState(false);

  const root = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const slides = useRef<Array<HTMLLIElement | null>>([]);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  const running = playing && !hovered && !focused && !dragging && onScreen && tabVisible && !reduced && total > 1;

  /* Put the current photo in the middle of the viewport. */
  const measure = useCallback(() => {
    const vp = viewport.current;
    const el = slides.current[active];
    if (!vp || !el) return;
    setX(vp.clientWidth / 2 - (el.offsetLeft + el.offsetWidth / 2));
  }, [active]);

  useLayoutEffect(() => {
    measure();
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, [measure]);

  useEffect(() => {
    const vp = viewport.current;
    if (!vp) return;
    const observer = new ResizeObserver(measure);
    observer.observe(vp);
    slides.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [measure]);

  /* Quiet unless it is on screen, the tab is visible and motion is allowed. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(el);
    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setReduced(query.matches);
    onMotion();
    query.addEventListener("change", onMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      query.removeEventListener("change", onMotion);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive((a) => (a + 1) % total), DWELL_MS);
    return () => window.clearTimeout(timer);
  }, [running, active, total]);

  /* The visitor takes over: stop the autoplay (they can start it again with the play button). */
  const goTo = (index: number) => {
    setPlaying(false);
    setActive(((index % total) + total) % total);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") goTo(active + 1);
    if (event.key === "ArrowLeft") goTo(active - 1);
  };

  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    drag.current = { x: event.clientX, moved: false };
    setDragging(true);
  };
  const onPointerMove = (event: PointerEvent) => {
    if (drag.current && Math.abs(event.clientX - drag.current.x) > 8) drag.current.moved = true;
  };
  const endDrag = (event: PointerEvent) => {
    const start = drag.current;
    drag.current = null;
    setDragging(false);
    if (!start) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) > 48) goTo(active + (dx < 0 ? 1 : -1));
  };

  const onSlideClick = (index: number) => {
    if (drag.current?.moved) return;
    if (index === active) open(items, index);
    else goTo(index);
  };

  const pad = (n: number) => String(n).padStart(2, "0");
  const caption = items[active]?.caption;

  return (
    <div
      ref={root}
      role="group"
      aria-roledescription="carousel"
      aria-label={ui.filmLabel}
      className="tm-film"
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <div
        ref={viewport}
        className="tm-film__viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <ul className="tm-film__track" data-ready={ready} style={{ transform: `translate3d(${x}px, 0, 0)` }}>
          {items.map(({ image }, i) => (
            <li
              key={image.src}
              ref={(el) => {
                slides.current[i] = el;
              }}
              className="tm-film__slide"
              data-active={i === active}
              aria-hidden={i === active ? undefined : true}
              aria-label={`${i + 1} / ${total}`}
              style={{ "--r": image.width / image.height } as CSSProperties}
            >
              <button
                type="button"
                tabIndex={i === active ? 0 : -1}
                onClick={() => onSlideClick(i)}
                aria-haspopup={i === active ? "dialog" : undefined}
                aria-label={i === active ? `${ui.photoOpen}: ${image.alt}` : `${i + 1} / ${total}`}
                className="tm-film__hit"
              >
                <MediaImage asset={image} sizes="(min-width: 768px) 60vw, 88vw" ratio="fill" hover={false} reveal={false} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="tm-film__bar" aria-hidden={!running}>
        <span key={`${active}-${running}`} className="tm-film__progress" data-running={running} />
      </div>

      <div className="tm-film__meta">
        <p className="tm-film__caption" aria-live={running ? "off" : "polite"}>
          {caption ?? ""}
        </p>
        {total > 1 ? (
          <div className="tm-film__controls">
            <span className="tm-film__count tabular-nums">
              {pad(active + 1)} <span aria-hidden="true">/</span> {pad(total)}
            </span>
            <button type="button" className="tm-film__ctrl" aria-label={ui.photoPrev} onClick={() => goTo(active - 1)}>
              <svg width="14" height="22" viewBox="0 0 14 22" fill="none" aria-hidden="true">
                <path d="M12 1L2 11l10 10" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
            <button type="button" className="tm-film__ctrl" aria-label={ui.photoNext} onClick={() => goTo(active + 1)}>
              <svg width="14" height="22" viewBox="0 0 14 22" fill="none" aria-hidden="true">
                <path d="M2 1l10 10L2 21" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
            <button type="button" className="tm-film__ctrl" aria-label={playing ? ui.filmPause : ui.filmPlay} aria-pressed={!playing} onClick={() => setPlaying((p) => !p)}>
              {playing ? (
                <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
                  <rect x="1" y="0" width="3.2" height="14" />
                  <rect x="7.8" y="0" width="3.2" height="14" />
                </svg>
              ) : (
                <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
                  <path d="M1 0l10 7L1 14z" />
                </svg>
              )}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
