/**
 * Today's date in Bikram Sambat (B.S.), for the date strip at the top of the site.
 *
 * Month lengths come from the nepali-date-converter table (v3.4.2) and were checked
 * against the published calendar: 1 Baisakh 2080 = 14 April 2023, 1 Baisakh 2081 =
 * 13 April 2024, 23 Mangsir 2083 = 9 December 2026, 1 Poush 2083 = 16 December 2026.
 * B.S. months are fixed by the calendar committee each year, so the table only covers
 * years already published; outside it we show nothing rather than a wrong date.
 */
const MONTH_DAYS: Record<number, number[]> = {
  2080: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2081: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2082: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2083: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
};
/**
 * Later years, from the same table. Their calendar is not published yet, so a date may be a day off:
 * only for dates shown with "करिब" (about), never for the date strip. Move a year up once it is published.
 */
const ESTIMATED_MONTH_DAYS: Record<number, number[]> = {
  2084: [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
  2085: [31, 32, 31, 32, 30, 31, 30, 30, 29, 30, 30, 30],
  2086: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
  2087: [31, 31, 32, 31, 31, 31, 30, 30, 29, 30, 30, 30],
  2088: [30, 31, 32, 32, 30, 31, 30, 30, 29, 30, 30, 30],
  2089: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
};
/** 1 Baisakh 2080, as a UTC day number. */
const START = Date.UTC(2023, 3, 14) / 86_400_000;
const FIRST_YEAR = 2080;

export const BS_MONTHS = ["बैशाख", "जेठ", "असार", "साउन", "भदौ", "असोज", "कात्तिक", "मंसिर", "पुस", "माघ", "फागुन", "चैत"];
export const BS_MONTHS_EN = ["Baisakh", "Jestha", "Ashadh", "Shrawan", "Bhadra", "Ashwin", "Kartik", "Mangsir", "Poush", "Magh", "Falgun", "Chaitra"];
export const BS_WEEKDAYS = ["आइतबार", "सोमबार", "मंगलबार", "बुधबार", "बिहीबार", "शुक्रबार", "शनिबार"];
const NEPALI_DIGITS = "०१२३४५६७८९";

export function toNepaliDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => NEPALI_DIGITS.charAt(Number(d)));
}

/** The B.S. date for a Gregorian date (month 1–12), or null outside the table. */
export function toBikramSambat(year: number, month: number, day: number, table = MONTH_DAYS): { year: number; month: number; day: number } | null {
  let left = Date.UTC(year, month - 1, day) / 86_400_000 - START;
  if (left < 0) return null;
  for (let bsYear = FIRST_YEAR; table[bsYear]; bsYear++) {
    const months = table[bsYear]!;
    for (let m = 0; m < 12; m++) {
      if (left < months[m]!) return { year: bsYear, month: m + 1, day: left + 1 };
      left -= months[m]!;
    }
  }
  return null;
}

/** An ISO date (YYYY-MM-DD) in B.S. words, "27 माघ 2083"; with "करिब" in years whose calendar is not published yet. */
export function bsDateText(iso: string, lang: "ne" | "en"): string | null {
  const [y, m, d] = iso.split("-").map(Number);
  const sure = toBikramSambat(y!, m!, d!);
  const bs = sure ?? toBikramSambat(y!, m!, d!, { ...MONTH_DAYS, ...ESTIMATED_MONTH_DAYS });
  if (!bs) return null;
  const text = `${bs.day} ${(lang === "ne" ? BS_MONTHS : BS_MONTHS_EN)[bs.month - 1]} ${bs.year}`;
  return sure ? text : `${lang === "ne" ? "करिब" : "about"} ${text}`;
}

/** Today's year, month, day and weekday in Kathmandu, whatever the visitor's own time zone. */
export function kathmanduToday(now = new Date()): { year: number; month: number; day: number; weekday: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kathmandu",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)!.value);
  const year = get("year");
  const month = get("month");
  const day = get("day");
  return { year, month, day, weekday: new Date(Date.UTC(year, month - 1, day)).getUTCDay() };
}
