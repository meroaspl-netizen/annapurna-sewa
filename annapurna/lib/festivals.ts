import { BS_MONTHS, toNepaliDigits } from "./nepali-date";

/**
 * Public holidays and festivals for the rest of 2083 B.S., from Hamro Patro's list of
 * 2083 public holidays (hamropatro.com/nepali-public-holidays, read 2026-12-13). Each
 * Gregorian date agrees with lib/nepali-date.ts. Names are shortened to fit the date
 * strip. Add the 2084 list when its calendar is published, with the 2084 month table.
 */
interface Festival {
  /** Gregorian date, YYYY-MM-DD. */
  date: string;
  /** B.S. month (1–12) and day. */
  bs: [number, number];
  name: string;
}

export const FESTIVALS: Festival[] = [
  { date: "2026-12-24", bs: [9, 9], name: "य:मरि पुन्हि" },
  { date: "2026-12-25", bs: [9, 10], name: "क्रिसमस" },
  { date: "2026-12-30", bs: [9, 15], name: "तमु ल्होसार" },
  { date: "2027-01-11", bs: [9, 27], name: "पृथ्वी जयन्ती" },
  { date: "2027-01-15", bs: [10, 1], name: "माघे सङ्क्रान्ति" },
  { date: "2027-01-30", bs: [10, 16], name: "सहिद दिवस" },
  { date: "2027-02-07", bs: [10, 24], name: "सोनाम ल्होछार" },
  { date: "2027-02-11", bs: [10, 28], name: "सरस्वती पूजा" },
  { date: "2027-02-19", bs: [11, 7], name: "प्रजातन्त्र दिवस" },
  { date: "2027-03-06", bs: [11, 22], name: "महाशिवरात्रि" },
  { date: "2027-03-08", bs: [11, 24], name: "नारी दिवस" },
  { date: "2027-03-09", bs: [11, 25], name: "ग्याल्पो ल्होसार" },
  { date: "2027-03-21", bs: [12, 7], name: "फागु पूर्णिमा (पहाड)" },
  { date: "2027-03-22", bs: [12, 8], name: "फागु पूर्णिमा (तराई)" },
  { date: "2027-04-06", bs: [12, 23], name: "घोडेजात्रा" },
];

/** How far ahead an upcoming festival is still worth showing. */
const LOOKAHEAD_DAYS = 30;

/** "आज: …" on the day, "… · पुस ९" up to a month before, otherwise null. */
export function festivalNote(year: number, month: number, day: number): string | null {
  return festivalNotes(year, month, day)[0] ?? null;
}

/** Every festival from today up to a month ahead, in date order, for the date strip to rotate. */
export function festivalNotes(year: number, month: number, day: number): string[] {
  const today = Date.UTC(year, month - 1, day);
  const notes: string[] = [];
  for (const festival of FESTIVALS) {
    const [y, m, d] = festival.date.split("-").map(Number) as [number, number, number];
    const days = (Date.UTC(y, m - 1, d) - today) / 86_400_000;
    if (days < 0) continue;
    if (days > LOOKAHEAD_DAYS) break;
    notes.push(
      days === 0
        ? `🎉 आज: ${festival.name}`
        : `🎊 ${festival.name} · ${BS_MONTHS[festival.bs[0] - 1]} ${toNepaliDigits(festival.bs[1])}`,
    );
  }
  return notes;
}
