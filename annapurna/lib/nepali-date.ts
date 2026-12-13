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
/** 1 Baisakh 2080, as a UTC day number. */
const START = Date.UTC(2023, 3, 14) / 86_400_000;
const FIRST_YEAR = 2080;

export const BS_MONTHS = ["बैशाख", "जेठ", "असार", "साउन", "भदौ", "असोज", "कात्तिक", "मंसिर", "पुस", "माघ", "फागुन", "चैत"];
export const BS_WEEKDAYS = ["आइतबार", "सोमबार", "मंगलबार", "बुधबार", "बिहीबार", "शुक्रबार", "शनिबार"];
const NEPALI_DIGITS = "०१२३४५६७८९";

export function toNepaliDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => NEPALI_DIGITS.charAt(Number(d)));
}

/** The B.S. date for a Gregorian date (month 1–12), or null outside the table. */
export function toBikramSambat(year: number, month: number, day: number): { year: number; month: number; day: number } | null {
  let left = Date.UTC(year, month - 1, day) / 86_400_000 - START;
  if (left < 0) return null;
  for (let bsYear = FIRST_YEAR; MONTH_DAYS[bsYear]; bsYear++) {
    const months = MONTH_DAYS[bsYear]!;
    for (let m = 0; m < 12; m++) {
      if (left < months[m]!) return { year: bsYear, month: m + 1, day: left + 1 };
      left -= months[m]!;
    }
  }
  return null;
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
