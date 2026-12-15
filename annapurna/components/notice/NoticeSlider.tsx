"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Megaphone } from "lucide-react";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { NOTICE_SLIDES } from "@/lib/notice-slides";
import { cn } from "@/lib/cn";

const INTERVAL_MS = 4500;
const TURN_MS = 850;

/** A page turn: forward turns the old page away, back turns the new page in over it. */
interface Turn {
  from: number;
  to: number;
  back: boolean;
}

/**
 * The notice box at the top of the home page. Each notice is one of the owner's 3:1 picture banners,
 * and every few seconds the box turns like the page of a book to the next one. It stops while the
 * visitor's finger or mouse is on it, can be swiped on a phone, and stays still for
 * people who ask their device for less motion.
 */
export function NoticeSlider({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [turn, setTurn] = useState<Turn | null>(null);
  const turnTimer = useRef<number | undefined>(undefined);
  const touchX = useRef<number | null>(null);
  const count = NOTICE_SLIDES.length;

  function goTo(next: number, back = false) {
    if (next === index) return;
    window.clearTimeout(turnTimer.current);
    setTurn({ from: index, to: next, back });
    setIndex(next);
    turnTimer.current = window.setTimeout(() => setTurn(null), TURN_MS);
  }

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => goTo((index + 1) % count), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  });

  useEffect(() => () => window.clearTimeout(turnTimer.current), []);

  return (
    <section
      aria-label={t.noticeStripLabel}
      aria-roledescription="carousel"
      className="mx-auto max-w-3xl px-3 pt-3 sm:px-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mb-1 flex items-center justify-between gap-3 text-[11px] font-semibold text-dark/70 sm:text-xs">
        <span className="flex items-center gap-1">
          <Megaphone className="size-3.5 text-accent" aria-hidden="true" />
          {t.noticeStripLabel}
        </span>
        <Link href={PATHS.notices[lang]} className="font-semibold text-primary-dark underline">
          {t.noticeAll}
        </Link>
      </div>

      <div
        className="grid [perspective:1400px]"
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
          if (moved < 0) goTo((index + 1) % count);
          else goTo((index + count - 1) % count, true);
        }}
      >
          {NOTICE_SLIDES.map((slide, i) => {
            const turning = turn !== null && i === (turn.back ? turn.to : turn.from);
            const under = turn !== null && i === (turn.back ? turn.from : turn.to);
            const shown = i === index || turning || under;
            return (
            <Link
              key={slide.page}
              href={PATHS[slide.page][lang]}
              aria-hidden={i !== index}
              tabIndex={i === index ? 0 : -1}
              aria-roledescription="slide"
              aria-label={slide.alt[lang]}
              className={cn(
                "block aspect-[3/1] w-full overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 [grid-area:1/1] sm:rounded-2xl",
                shown ? "visible" : "invisible",
                turning ? (turn?.back ? "page-turn-back z-20" : "page-turn z-20") : shown ? "z-10" : "z-0",
                under && "page-under",
              )}
            >
              <Image
                src={slide.image}
                alt={slide.alt[lang]}
                width={699}
                height={233}
                sizes="(min-width: 768px) 720px, 100vw"
                priority={i === 0}
                className="h-full w-full object-contain"
              />
            </Link>
            );
          })}
      </div>

      <div className="mt-2 flex justify-center gap-1.5">
        {NOTICE_SLIDES.map((slide, i) => (
          <button
            key={slide.page}
            type="button"
            onClick={() => goTo(i, i < index)}
            aria-label={`${i + 1} / ${count}`}
            aria-current={i === index ? "true" : undefined}
            className={cn("h-2 rounded-full transition-all", i === index ? "w-6 bg-primary-dark" : "w-2 bg-black/20")}
          />
        ))}
      </div>
    </section>
  );
}
