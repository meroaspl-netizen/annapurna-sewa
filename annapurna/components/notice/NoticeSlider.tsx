"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { WHATSAPP_CHANNEL_URL } from "@/lib/constants";
import { Megaphone } from "lucide-react";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { NOTICE_SLIDES } from "@/lib/notice-slides";
import { cn } from "@/lib/cn";

const INTERVAL_MS = 4500;
const SLIDE_MS = 700;

/**
 * The notice box at the top of the home page. Each notice is one of the owner's 3:1 picture banners,
 * and every few seconds the row of pictures slides smoothly to the next one, always forwards: after
 * the last notice a copy of the first slides in, then the row quietly jumps back to the real first.
 * It stops while the visitor's finger or mouse is on it, can be swiped on a phone, and stays still
 * for people who ask their device for less motion.
 */
export function NoticeSlider({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const count = NOTICE_SLIDES.length;
  /** Position in the row: 0..count-1 are the notices, count is the copy of the first one. */
  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const index = pos % count;

  function slideTo(next: number) {
    setAnimate(true);
    setPos(next);
  }

  function next() {
    if (pos < count) return slideTo(pos + 1);
    // Still on the copy (no slide happened, e.g. less motion): stand on the real first, then go on.
    setAnimate(false);
    setPos(0);
    requestAnimationFrame(() => requestAnimationFrame(() => slideTo(1)));
  }

  function prev() {
    if (pos > 0) return slideTo(pos - 1);
    // From the first notice, stand on the copy at the end without moving, then slide back one.
    setAnimate(false);
    setPos(count);
    requestAnimationFrame(() => requestAnimationFrame(() => slideTo(count - 1)));
  }

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(next, INTERVAL_MS);
    return () => window.clearTimeout(timer);
  });

  const slides = [...NOTICE_SLIDES, NOTICE_SLIDES[0]!];

  return (
    <section
      aria-label={t.noticeStripLabel}
      aria-roledescription="carousel"
      className="mx-auto max-w-3xl px-3 pt-3 sm:px-6"
      // A tap on a phone also counts as "mouse enter" and as focus, which would stop the slides for good.
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mb-1 flex items-center justify-between gap-3 text-[11px] font-semibold text-dark/70 sm:text-xs">
        <span className="flex items-center gap-1">
          <Megaphone className="size-3.5 text-accent" aria-hidden="true" />
          {t.noticeStripLabel}
        </span>
        <span className="flex items-center gap-3">
          <a
            href={WHATSAPP_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-green-600 px-2 py-0.5 font-bold text-white hover:bg-green-700"
          >
            📢 {t.channelShort}
          </a>
          <Link href={PATHS.notices[lang]} className="font-semibold text-primary-dark underline">
            {t.noticeAll}
          </Link>
        </span>
      </div>

      <div
        className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5 sm:rounded-2xl"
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
          if (moved < 0) next();
          else prev();
        }}
      >
        <div
          className={cn("flex", animate ? "motion-safe:transition-transform" : "transition-none")}
          style={{
            transform: `translateX(-${pos * 100}%)`,
            transitionDuration: `${SLIDE_MS}ms`,
            transitionTimingFunction: "cubic-bezier(0.22, 0.61, 0.36, 1)",
          }}
          onTransitionEnd={(e) => {
            if (e.target !== e.currentTarget || pos !== count) return;
            setAnimate(false);
            setPos(0);
          }}
        >
          {slides.map((slide, i) => {
            const current = i === pos;
            const copy = i === count;
            return (
              <Link
                key={copy ? "copy" : slide.page}
                href={PATHS[slide.page][lang]}
                aria-hidden={!current || copy}
                tabIndex={current && !copy ? 0 : -1}
                aria-roledescription="slide"
                aria-label={slide.alt[lang]}
                className="block aspect-[3/1] w-full shrink-0"
              >
                <Image
                  src={slide.image}
                  alt={copy ? "" : slide.alt[lang]}
                  width={2172}
                  height={724}
                  sizes="(min-width: 768px) 720px, 100vw"
                  priority={i === 0}
                  loading={i === 0 ? undefined : "eager"}
                  className="h-full w-full object-contain"
                />
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mt-2 flex justify-center gap-1.5">
        {NOTICE_SLIDES.map((slide, i) => (
          <button
            key={slide.page}
            type="button"
            onClick={() => slideTo(i)}
            aria-label={`${i + 1} / ${count}`}
            aria-current={i === index ? "true" : undefined}
            className={cn("h-2 rounded-full transition-all", i === index ? "w-6 bg-primary-dark" : "w-2 bg-black/20")}
          />
        ))}
      </div>
    </section>
  );
}
