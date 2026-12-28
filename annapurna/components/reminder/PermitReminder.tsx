"use client";

import { useEffect, useState } from "react";
import { CalendarClock, CalendarPlus, Download, MessageCircle } from "lucide-react";
import { fill } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { bsDateText } from "@/lib/nepali-date";
import { addDays, buildIcs, compactDate, daysUntil, isPermitDate, lockedDays } from "@/lib/permit-reminder";
import { useLang } from "@/components/ui/LangProvider";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";
import { saveExpiry, useSavedExpiry } from "./useSavedExpiry";

/**
 * The customer types the expiry date printed on their labour permit and sees how long is left.
 * The date is kept in their own browser for a month, so the countdown is there on the next visit,
 * and can be changed after 7 days (owner, 2026-12-28). Nothing is sent anywhere.
 *
 * `step`: in the three-step window the date and the answer are two steps; `onStep` moves the
 * window to the step that fits what is saved. The page shows one or the other in the same place.
 */
export function PermitReminder({ step, onStep }: { step?: "ask" | "result"; onStep?: (step: "ask" | "result") => void }) {
  const { lang, t } = useLang();
  const send = useSendWhatsApp();
  const [typed, setTyped] = useState("");
  const saved = useSavedExpiry();

  const right = saved ? "result" : "ask";
  useEffect(() => {
    if (step && step !== right) onStep?.(right);
  }, [step, right, onStep]);

  const valid = saved !== null;
  const expiry = saved?.expiry ?? "";
  const days = valid ? daysUntil(expiry) : null;
  const typedOk = isPermitDate(typed);
  const locked = saved ? lockedDays(saved.savedAt) : 0;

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
    <div className={step ? undefined : "mx-auto max-w-3xl px-4 py-6 sm:px-6"}>
      <div className={step ? undefined : "rounded-3xl border border-blue-200 bg-white/90 p-5 shadow-md"}>
        {!saved && (
          <>
            <div className={step ? "sr-only" : "mb-4 flex items-center gap-3"}>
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
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              className="w-full rounded-xl border-2 border-blue-200 bg-white px-4 py-3 text-lg text-dark outline-none focus:border-primary"
            />
            <p className="mt-2 text-xs text-muted">{t.reminderHint}</p>
            {typedOk && (
              <p aria-live="polite" className="mt-3 rounded-xl bg-blue-50 px-3 py-2 text-sm text-dark">
                {t.reminderBsDate}: <b>{bsDateText(typed, lang) ?? typed}</b>
                <span className="mt-0.5 block text-xs text-dark/70">{t.reminderCheckDate}</span>
              </p>
            )}
            <button
              type="button"
              disabled={!typedOk}
              onClick={() => saveExpiry(typed)}
              className="mt-4 min-h-12 w-full rounded-xl bg-primary-dark px-4 py-3 font-bold text-white disabled:opacity-50"
            >
              {t.stepNext}
            </button>
          </>
        )}

        {saved && status && days !== null && (
          <div aria-live="polite" className="space-y-4">
            <div>
              <div className={cn("rounded-2xl border-2 p-4", status.tone)}>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <p className="flex items-baseline gap-2 font-extrabold">
                    <span className="text-5xl leading-none">{Math.abs(days)}</span>
                    <span className="text-lg">{days < 0 ? t.reminderDaysOver : t.reminderDaysLeft}</span>
                  </p>
                  <p className="text-sm leading-snug">
                    {t.reminderBsDate}
                    <b className="block text-base">{bsDateText(expiry, lang) ?? expiry}</b>
                    <span className="text-xs">({expiry})</span>
                  </p>
                </div>
                <p className="mt-3 text-sm font-semibold">{status.text}</p>
              </div>
              <p className="mt-1.5 px-1 text-xs text-dark/70">
                {t.reminderKept} {locked > 0 ? fill(t.reminderLocked, { days: locked }) : (
                  <button
                    type="button"
                    onClick={() => {
                      setTyped(expiry);
                      saveExpiry(null);
                    }}
                    className="min-h-8 font-semibold text-primary-dark underline"
                  >
                    {t.reminderChange}
                  </button>
                )}
              </p>
            </div>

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
