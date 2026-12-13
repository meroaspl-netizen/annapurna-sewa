"use client";

import { useEffect, useState } from "react";
import { BS_MONTHS, BS_WEEKDAYS, kathmanduToday, toBikramSambat, toNepaliDigits } from "@/lib/nepali-date";

interface Today {
  nepali: string;
  english: string;
}

function readToday(): Today | null {
  const today = kathmanduToday();
  const bs = toBikramSambat(today.year, today.month, today.day);
  if (!bs) return null;
  const english = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(Date.UTC(today.year, today.month - 1, today.day)));
  return {
    nepali: `${toNepaliDigits(bs.day)} ${BS_MONTHS[bs.month - 1]} ${toNepaliDigits(bs.year)}, ${BS_WEEKDAYS[today.weekday]}`,
    english,
  };
}

/**
 * Today's date at the very top of the site: Nepali (B.S.) large, English small.
 * It follows Kathmandu's clock, so a worker in Qatar sees Nepal's date, and it is
 * worked out in the browser so the static page never shows yesterday's date.
 */
export function DateStrip() {
  const [today, setToday] = useState<Today | null>(null);

  useEffect(() => {
    const update = () => setToday(readToday());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="border-b border-black/5 bg-white">
      <p className="mx-auto flex h-8 max-w-6xl items-center gap-2 overflow-hidden whitespace-nowrap px-4 sm:px-6">
        {today && (
          <>
            <span className="text-[13px] font-bold text-primary-dark sm:text-sm">📅 {today.nepali}</span>
            <span className="text-black/20" aria-hidden="true">|</span>
            <span className="truncate text-[11px] text-muted sm:text-xs">{today.english}</span>
          </>
        )}
      </p>
    </div>
  );
}
