"use client";

import { useEffect, useState } from "react";
import { festivalNotes } from "@/lib/festivals";
import { BS_MONTHS, BS_WEEKDAYS, kathmanduToday, toBikramSambat, toNepaliDigits } from "@/lib/nepali-date";

interface Today {
  nepali: string;
  english: string;
  englishShort: string;
  festivals: string[];
}

function readToday(): Today | null {
  const today = kathmanduToday();
  const bs = toBikramSambat(today.year, today.month, today.day);
  if (!bs) return null;
  const english = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(Date.UTC(today.year, today.month - 1, today.day)));
  return {
    nepali: `${toNepaliDigits(bs.day)} ${BS_MONTHS[bs.month - 1]} ${toNepaliDigits(bs.year)}, ${BS_WEEKDAYS[today.weekday]}`,
    english,
    englishShort: new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "short" }).format(
      new Date(Date.UTC(today.year, today.month - 1, today.day)),
    ),
    festivals: festivalNotes(today.year, today.month, today.day),
  };
}

/**
 * Today's date at the very top of the site: Nepali (B.S.) large, English small.
 * It follows Kathmandu's clock, so a worker in Qatar sees Nepal's date, and it is
 * worked out in the browser so the static page never shows yesterday's date.
 */
export function DateStrip() {
  const [today, setToday] = useState<Today | null>(null);
  const [turn, setTurn] = useState(0);
  const count = today?.festivals.length ?? 0;

  useEffect(() => {
    const update = () => setToday(readToday());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  // One festival at a time, the next every 4.5 seconds (still for people who ask for less motion).
  useEffect(() => {
    if (count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setTurn((n) => n + 1), 4500);
    return () => window.clearInterval(timer);
  }, [count]);

  const festival = count ? today!.festivals[turn % count] : null;

  return (
    <div className="border-b border-black/5 bg-white">
      <p className="mx-auto flex h-8 max-w-6xl items-center gap-1.5 overflow-hidden sm:gap-2 whitespace-nowrap px-4 sm:px-6">
        {today && (
          <>
            <span className="shrink-0 text-[13px] font-bold text-primary-dark sm:text-sm">📅 {today.nepali}</span>
            <span className="hidden text-black/20 sm:inline" aria-hidden="true">|</span>
            <span className="shrink-0 text-[11px] text-muted sm:hidden">{today.englishShort}</span>
            <span className="hidden shrink-0 text-xs text-muted sm:inline">{today.english}</span>
            {festival && (
              <span
                key={festival}
                className="festival-in ml-auto min-w-0 truncate rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900 sm:ml-0 sm:text-xs"
              >
                {festival}
              </span>
            )}
          </>
        )}
      </p>
    </div>
  );
}
