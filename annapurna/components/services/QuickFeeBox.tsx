"use client";

import { useState } from "react";
import { fill } from "@/lib/i18n";
import { formatNprFor } from "@/lib/fees";
import { quickAgeGroup } from "@/lib/quick-fee";
import { cn } from "@/lib/cn";
import { useLang } from "@/components/ui/LangProvider";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";

type Company = "sameCompany" | "changedCompany";

const toLangDigits = (value: number, lang: "ne" | "en") =>
  lang === "ne" ? String(value).replace(/\d/g, (d) => "०१२३४५६७८९".charAt(Number(d))) : String(value);

/** A short fee box: type the age, pick the company, see the total at once. Same fees and month rules as the calculator. */
export function QuickFeeBox({ className }: { className?: string }) {
  const { lang, t } = useLang();
  const send = useSendWhatsApp();
  const [years, setYears] = useState("");
  const [months, setMonths] = useState("");
  const [company, setCompany] = useState<Company>("sameCompany");
  const age = quickAgeGroup(years, months);

  const ageText =
    age.kind === "group"
      ? age.months > 0
        ? fill(t.quickAgeYearsMonths, { years: toLangDigits(age.years, lang), months: toLangDigits(age.months, lang) })
        : fill(t.quickAgeYears, { years: toLangDigits(age.years, lang) })
      : "";

  function handleSend() {
    if (age.kind !== "group") {
      send(t.permitMessage);
      return;
    }
    send(
      [
        t.permitMessage,
        "",
        `• ${t.waMyAge}: ${ageText}`,
        `• ${t.permitCompany}: ${company === "sameCompany" ? t.quickSame : t.quickChanged}`,
        `• ${t.permitTotalTitle}: ${formatNprFor(age.group[company], lang)}`,
        `  (${t.permitTotalNote})`,
        "",
        t.permitMessageEnd,
      ].join("\n"),
    );
  }

  const field =
    "w-full min-w-0 rounded-lg border-2 border-slate-200 bg-white px-2 py-1.5 text-center text-base text-dark outline-none placeholder:text-sm placeholder:text-dark/40 focus:border-primary";

  return (
    <section className={cn("mx-auto w-full max-w-md px-3", className)} aria-labelledby="quick-fee-title">
      <div className="rounded-2xl bg-white p-3 shadow-md ring-1 ring-black/5">
        <h2 id="quick-fee-title" className="text-center text-base font-extrabold text-primary-dark sm:text-lg">
          {t.quickTitle}
        </h2>

        <div className="mt-2 grid grid-cols-[minmax(0,1fr)_3.75rem_auto] items-center gap-1.5">
          <input
            id="quick-age"
            aria-label={t.quickAgeLabel}
            inputMode="numeric"
            autoComplete="off"
            maxLength={3}
            value={years}
            onChange={(event) => setYears(event.target.value)}
            placeholder={t.quickAgePlaceholder}
            className={field}
          />
          <input
            aria-label={t.quickMonths}
            inputMode="numeric"
            autoComplete="off"
            maxLength={2}
            value={months}
            onChange={(event) => setMonths(event.target.value)}
            placeholder={t.quickMonths}
            className={cn(field, age.kind === "group" && age.nearBoundary && "border-amber-400")}
          />
          <div className="flex rounded-lg border-2 border-slate-200 p-0.5" role="radiogroup" aria-label={t.quickCompanyLabel}>
            {(["sameCompany", "changedCompany"] as const).map((option) => (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={company === option}
                onClick={() => setCompany(option)}
                className={cn(
                  "rounded-md px-2 py-1 text-xs font-bold transition-colors sm:text-sm",
                  company === option ? "bg-primary-dark text-white" : "text-dark/70 hover:bg-black/5",
                )}
              >
                {option === "sameCompany" ? t.quickSame : t.quickChanged}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-1 text-[10px] leading-snug text-dark/55">{t.quickCompanyHint}</p>

        <div className="mt-2 flex items-center gap-2 rounded-xl bg-blue-50 px-3 py-2" aria-live="polite">
          <div className="min-w-0 flex-1">
            {age.kind === "empty" && <p className="text-xs text-dark/60">👆 {t.quickEmpty}</p>}
            {age.kind === "outside" && <p className="text-xs text-dark/80">{t.quickOutside}</p>}
            {age.kind === "group" && (
              <>
                <p className="text-xl font-extrabold leading-tight text-primary-dark">{formatNprFor(age.group[company], lang)}</p>
                <p className="text-[10px] leading-snug text-dark/65">
                  {fill(t.quickGroupLine, { range: age.group.short[lang] })} · {t.quickAllIncluded}
                </p>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={handleSend}
            className="shrink-0 rounded-lg bg-[#25D366] px-3 py-2 text-sm font-bold text-white shadow-sm"
          >
            💬 WhatsApp
          </button>
        </div>
        {age.kind === "group" && age.nearBoundary && (
          <p className="mt-1.5 rounded-md bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-800">
            {fill(t.quickBoundary, { years: toLangDigits(age.years, lang) })}
          </p>
        )}
      </div>
    </section>
  );
}
