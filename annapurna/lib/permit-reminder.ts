const DAY = 86_400_000;

/** Days from today (local date) to an ISO date (YYYY-MM-DD); negative once it has passed. */
export function daysUntil(iso: string, today = new Date()): number {
  const [y, m, d] = iso.split("-").map(Number);
  const target = Date.UTC(y!, m! - 1, d!);
  const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((target - now) / DAY);
}

export function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y!, m! - 1, d! + days)).toISOString().slice(0, 10);
}

export const compactDate = (iso: string) => iso.replaceAll("-", "");

/** Escape text for an iCalendar value. */
const icsText = (s: string) => s.replace(/\\/g, "\\\\").replace(/[,;]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");

/** A calendar file with all-day reminders, each with an alarm at 9 am that day. */
export function buildIcs(id: string, events: { date: string; title: string }[], details: string, now = new Date()): string {
  const stamp = now.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Annapurna Sewa//Permit reminder//NE", "CALSCALE:GREGORIAN"];
  for (const [i, e] of events.entries()) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:permit-${id}-${i}@annapurnasewa.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${compactDate(e.date)}`,
      `DTEND;VALUE=DATE:${compactDate(addDays(e.date, 1))}`,
      `SUMMARY:${icsText(e.title)}`,
      `DESCRIPTION:${icsText(details)}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${icsText(e.title)}`,
      "TRIGGER;RELATED=START:PT9H",
      "END:VALARM",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}

/** The date a customer saved on their own phone. Nothing is sent to us. */
export type SavedExpiry = { expiry: string; savedAt: number };
/** Owner, 2026-12-28: the countdown stays for a month; the date can be changed after 7 days. */
export const KEEP_DAYS = 30;
export const LOCK_DAYS = 7;

/** A real date within ten years of today, so a half-typed year is not accepted. */
export function isPermitDate(iso: string, today = new Date()): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(iso) && Math.abs(daysUntil(iso, today)) <= 3650;
}

/** Reads the saved text; null when there is none, it is damaged, or its month is over. */
export function parseSaved(raw: string, now = Date.now()): SavedExpiry | null {
  try {
    const { expiry, savedAt } = JSON.parse(raw) as SavedExpiry;
    if (typeof expiry !== "string" || typeof savedAt !== "number" || !isPermitDate(expiry, new Date(now))) return null;
    return now - savedAt < KEEP_DAYS * DAY ? { expiry, savedAt } : null;
  } catch {
    return null;
  }
}

/** Days until the date can be changed; 0 when it can be changed now. */
export function lockedDays(savedAt: number, now = Date.now()): number {
  return Math.max(0, Math.ceil((savedAt + LOCK_DAYS * DAY - now) / DAY));
}
