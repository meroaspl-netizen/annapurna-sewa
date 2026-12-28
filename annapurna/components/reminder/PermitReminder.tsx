"use client";

import { useState } from "react";
import { CalendarClock, CalendarPlus, Download, MessageCircle } from "lucide-react";
import { fill } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { addDays, buildIcs, compactDate, daysUntil } from "@/lib/permit-reminder";
import { useLang } from "@/components/ui/LangProvider";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";

/**
 * The customer types the expiry date printed on their labour permit and sees
 * how long is left. Nothing is sent anywhere: the date stays in the browser,
 * and the reminders go into the customer's own calendar.
 */
export function PermitReminder() {
  const { t } = useLang();
  const send = useSendWhatsApp();
  const [expiry, setExpiry] = useState("");

  const valid = /^\d{4}-\d{2}-\d{2}$/.test(expiry);
  const days = valid ? daysUntil(expiry) : null;
  const startDate = valid ? addDays(expiry, -90) : "";
  const urgentDate = valid ? addDays(expiry, -30) : "";

  const status =
    days === null
      ? null
      : days < 0
        ? { tone: "border-red-300 bg-red-50 text-red-900", text: fill(t.reminderExpired, { days: -days }) }
        : days <= 30
          ? { tone: "border-red-300 bg-red-50 text-red-900", text: fill(t.reminderUrgent, { days }) }
          : days <= 90
            ? { tone: "border-amber-300 bg-amber-50 text-amber-900", text: fill(t.reminderSoon, { days }) }
            : { tone: "border-emerald-300 bg-emerald-50 text-emerald-900", text: fill(t.reminderOk, { days, start: startDate }) };

  const events = valid
    ? [
        { date: startDate, title: t.reminderEventStart },
        { date: urgentDate, title: t.reminderEventUrgent },
      ].filter((e) => daysUntil(e.date) >= 0)
    : [];

  const googleUrl = (e: { date: string; title: string }) =>
    `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(e.title)}&dates=${compactDate(e.date)}/${compactDate(addDays(e.date, 1))}&details=${encodeURIComponent(t.reminderEventDetails)}`;

  const download = () => {
    const blob = new Blob([buildIcs(compactDate(expiry), events, t.reminderEventDetails)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shram-reminder.ics";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
      <div className="rounded-3xl border border-blue-200 bg-white/90 p-5 shadow-md">
        <div className="flex items-center gap-3">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 text-white">
            <CalendarClock className="size-6" aria-hidden="true" />
          </span>
          <label htmlFor="permit-expiry" className="font-bold leading-snug text-dark">
            {t.reminderLabel}
          </label>
        </div>
        <input
          id="permit-expiry"
          type="date"
          value={expiry}
          onChange={(e) => setExpiry(e.target.value)}
          className="mt-4 w-full rounded-xl border-2 border-blue-200 bg-white px-4 py-3 text-lg text-dark outline-none focus:border-primary"
        />
        <p className="mt-2 text-xs text-muted">{t.reminderHint}</p>

        {status && (
          <div aria-live="polite" className="mt-5 space-y-4">
            <p className={cn("rounded-2xl border-2 p-4 font-semibold", status.tone)}>{status.text}</p>

            {events.length > 0 && (
              <div className="rounded-2xl border border-black/10 bg-sky-50/70 p-4">
                <p className="font-bold text-dark">{t.reminderCalendarTitle}</p>
                <ul className="mt-2 space-y-2 text-sm">
                  {events.map((e) => (
                    <li key={e.date} className="flex flex-wrap items-center justify-between gap-2">
                      <span>
                        <b>{e.date}</b> · {e.title}
                      </span>
                      <a href={googleUrl(e)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 font-semibold text-primary-dark shadow-sm">
                        <CalendarPlus className="size-4" aria-hidden="true" />
                        Google Calendar
                      </a>
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={download} className="mt-3 inline-flex items-center gap-2 rounded-xl border-2 border-primary px-4 py-2 text-sm font-bold text-primary-dark">
                  <Download className="size-4" aria-hidden="true" />
                  {t.reminderDownload}
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => send(fill(t.reminderMessage, { date: expiry }))}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-bold text-white shadow-md hover:bg-green-700"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              {t.reminderWhatsApp}
            </button>
          </div>
        )}
        <p className="mt-4 text-xs text-muted">{t.reminderPrivacy}</p>
      </div>
    </div>
  );
}
