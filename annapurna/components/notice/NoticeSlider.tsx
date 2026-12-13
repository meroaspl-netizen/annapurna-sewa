"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Megaphone } from "lucide-react";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { NOTICE_SLIDES } from "@/lib/notice-slides";
import { cn } from "@/lib/cn";

const INTERVAL_MS = 4000;

/**
 * The notice box at the top of the home page. Each notice is its own coloured box,
 * and the whole box slides to the next one every few seconds. It stops while the
 * visitor's finger or mouse is on it, can be swiped on a phone, and stays still for
 * people who ask their device for less motion.
 */
export function NoticeSlider({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = NOTICE_SLIDES.length;

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  return (
    <section
      aria-label={t.noticeStripLabel}
      aria-roledescription="carousel"
      className="mx-auto max-w-6xl px-4 pt-3 sm:px-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mb-1.5 flex items-center justify-between gap-3 text-xs font-bold text-dark sm:text-sm">
        <span className="flex items-center gap-1.5">
          <Megaphone className="size-4 text-accent" aria-hidden="true" />
          {t.noticeStripLabel}
        </span>
        <Link href={PATHS.notices[lang]} className="font-semibold text-primary-dark underline">
          {t.noticeAll}
        </Link>
      </div>

      <div
        className="overflow-hidden rounded-2xl"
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
          if (Math.abs(moved) < 40) return;
          setIndex((i) => (i + (moved < 0 ? 1 : count - 1)) % count);
        }}
      >
        <div
          className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {NOTICE_SLIDES.map((slide, i) => (
            <Link
              key={slide.page}
              href={PATHS[slide.page][lang]}
              aria-hidden={i !== index}
              tabIndex={i === index ? 0 : -1}
              aria-roledescription="slide"
              aria-label={`${slide.title[lang]} ${slide.action[lang]}`}
              className={cn(
                "flex min-h-[84px] w-full shrink-0 items-center gap-3 rounded-2xl border-2 px-3.5 py-3 sm:min-h-[92px] sm:gap-4 sm:px-5",
                slide.box,
              )}
            >
              <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-xl shadow-sm sm:size-14", slide.tile)}>
                <slide.Icon className="size-6 sm:size-7" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-base font-extrabold leading-snug sm:text-xl">{slide.title[lang]}</span>
                <span className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-2 sm:text-base">
                  {slide.action[lang]}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-2 flex justify-center gap-1.5">
        {NOTICE_SLIDES.map((slide, i) => (
          <button
            key={slide.page}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`${i + 1} / ${count}`}
            aria-current={i === index ? "true" : undefined}
            className={cn("h-2 rounded-full transition-all", i === index ? "w-6 bg-primary-dark" : "w-2 bg-black/20")}
          />
        ))}
      </div>
    </section>
  );
}
