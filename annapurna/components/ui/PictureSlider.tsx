"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface Slide {
  src: string;
  alt: string;
}

const INTERVAL_MS = 4500;

/**
 * 16:9 pictures that fade from one to the next every few seconds.
 * Stops while the mouse or a finger is on it, can be swiped on a phone, has arrows and dots,
 * and stays still for people who ask their device for less motion.
 * Pictures only: none is a link, and they cannot be dragged or selected.
 */
export function PictureSlider({
  slides,
  label,
  width,
  height,
  className,
  framed = true,
  sizes = "(min-width: 1024px) 480px, (min-width: 768px) 720px, 100vw",
}: {
  slides: readonly Slide[];
  label: string;
  width: number;
  height: number;
  className?: string;
  /** False when the slider already sits inside a card with its own border. */
  framed?: boolean;
  sizes?: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = slides.length;
  const go = (next: number) => setIndex((next + count) % count);

  useEffect(() => {
    if (paused || count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, count]);

  return (
    <section
      aria-label={label}
      aria-roledescription="carousel"
      className={cn("relative", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className={cn("relative overflow-hidden bg-white", framed && "rounded-2xl border border-sky-200 shadow-md")}
        style={{ aspectRatio: `${width} / ${height}` }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0]!.clientX;
          setPaused(true);
        }}
        onTouchEnd={(e) => {
          const start = touchX.current;
          touchX.current = null;
          setPaused(false);
          if (start === null) return;
          const moved = e.changedTouches[0]!.clientX - start;
          if (Math.abs(moved) >= 40) go(index + (moved < 0 ? 1 : -1));
        }}
      >
        {slides.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            width={width}
            height={height}
            sizes={sizes}
            priority={i === 0}
            loading={i === 0 ? undefined : "eager"}
            aria-hidden={i !== index}
            draggable={false}
            className={cn(
              "pointer-events-none absolute inset-0 h-full w-full select-none object-cover transition-opacity duration-700 motion-reduce:transition-none",
              i === index ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="←"
              className="absolute left-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-dark shadow hover:bg-white"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="→"
              className="absolute right-2 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-dark shadow hover:bg-white"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>
      {count > 1 && (
        <div className="mt-2 flex justify-center gap-1.5">
          {slides.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`${i + 1} / ${count}`}
              aria-current={i === index ? "true" : undefined}
              className={cn("h-2 rounded-full transition-all", i === index ? "w-6 bg-primary-dark" : "w-2 bg-black/20")}
            />
          ))}
        </div>
      )}
    </section>
  );
}
