"use client";

import {
  Children,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

export interface CarouselProps {
  children: ReactNode;
  mode?: "scroll" | "crossfade";
  autoplay?: boolean;
  intervalMs?: number;
  showControls?: boolean;
  pauseOnInteraction?: boolean;
  className?: string;
  trackClassName?: string;
  slideClassName?: string;
  ariaLabel: string;
  onActiveChange?: (index: number) => void;
}

export function Carousel({
  children,
  mode = "scroll",
  autoplay = false,
  intervalMs = 6000,
  showControls = true,
  pauseOnInteraction = true,
  className = "",
  trackClassName = "",
  slideClassName = "",
  ariaLabel,
  onActiveChange,
}: CarouselProps) {
  const slides = Children.toArray(children).filter(isValidElement);
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(autoplay);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touched, setTouched] = useState(false);
  const [inViewport, setInViewport] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInViewport(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateVisibility = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", updateVisibility);
    return () => document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    onActiveChange?.(active);
  }, [active, onActiveChange]);

  useEffect(() => {
    if (
      !autoplay ||
      !playing ||
      reducedMotion ||
      (pauseOnInteraction && (hovered || focused || touched)) ||
      !inViewport ||
      !tabVisible ||
      slides.length < 2
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [
    autoplay,
    focused,
    hovered,
    intervalMs,
    pauseOnInteraction,
    playing,
    reducedMotion,
    slides.length,
    touched,
    inViewport,
    tabVisible,
  ]);

  useEffect(() => {
    if (mode !== "scroll") return;
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[active];
    if (!slide) return;
    const left =
    track.scrollLeft +
    slide.getBoundingClientRect().left -
    track.getBoundingClientRect().left;
    track.scrollTo({ left, behavior: reducedMotion ? "auto" : "smooth" });
  }, [active, mode, reducedMotion]);

  function goTo(index: number) {
    const next = (index + slides.length) % slides.length;
    setActive(next);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  }

  function handleScroll() {
    if (mode !== "scroll") return;
    const track = trackRef.current;
    if (!track) return;
    const childrenList = Array.from(track.children);
    const trackLeft = track.getBoundingClientRect().left;
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;
    childrenList.forEach((child, index) => {
      const distance = Math.abs(child.getBoundingClientRect().left - trackLeft);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });
    if (nearestIndex !== active) setActive(nearestIndex);
  }

  return (
    <div
      ref={sectionRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setFocused(false);
      }}
      onTouchStart={() => {
        if (pauseOnInteraction) {
          setTouched(true);
          setPlaying(false);
        }
      }}
      className={className}
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className={
          mode === "crossfade"
            ? `relative h-full ${trackClassName}`
            : `flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain ${trackClassName}`
        }
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} / ${slides.length}`}
            aria-hidden={index !== active}
            inert={index !== active}
            className={
              mode === "crossfade"
                ? "absolute inset-0 transition-[opacity,transform] duration-[800ms] [ease:cubic-bezier(0.22,1,0.36,1)]"
                : `h-full shrink-0 snap-start ${slideClassName || "min-w-full"}`
            }
            style={
              mode === "crossfade"
                ? {
                    opacity: index === active ? 1 : 0,
                    pointerEvents: index === active ? "auto" : "none",
                    zIndex: index === active ? 2 : 1,
                  }
                : undefined
            }
          >
            {slide}
          </div>
        ))}
      </div>

      {showControls && slides.length > 1 && (
        <div className="carousel-controls absolute bottom-[calc(env(safe-area-inset-bottom)+16px)] left-1/2 z-30 flex -translate-x-1/2 items-center gap-gutter-xs">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label="Previous slide"
            className="flex h-11 w-11 items-center justify-center border border-pure-white/60 bg-pure-white/90 text-obsidian-black backdrop-blur"
          >
            <span aria-hidden="true">←</span>
          </button>
          <div className="flex items-center gap-2" aria-label="Slide navigation">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === active ? "true" : undefined}
                className="relative h-11 w-11 p-3"
              >
                {index === active ? (
                  <span
                    key={active}
                    className="carousel-progress-active block h-1 w-full origin-left bg-sky-cyan"
                    style={{
                      animationDuration: `${intervalMs}ms`,
                      animationPlayState: playing && !reducedMotion ? "running" : "paused",
                    }}
                  />
                ) : (
                  <span className="block h-1 w-full bg-pure-white/70" />
                )}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label="Next slide"
            className="flex h-11 w-11 items-center justify-center border border-pure-white/60 bg-pure-white/90 text-obsidian-black backdrop-blur"
          >
            <span aria-hidden="true">→</span>
          </button>
          {autoplay && !reducedMotion && (
            <button
              type="button"
              onClick={() => {
                setTouched(false);
                setPlaying((value) => !value);
              }}
              aria-label={playing ? "Pause carousel" : "Play carousel"}
              className="flex h-11 w-11 items-center justify-center border border-pure-white/60 bg-pure-white/90 text-obsidian-black backdrop-blur"
            >
              {playing ? "Ⅱ" : "▶"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
