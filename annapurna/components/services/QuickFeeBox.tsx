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
    "w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-3 text-center text-lg text-dark outline-none placeholder:text-dark/40 focus:border-primary";

  return (
    <section className={cn("mx-auto w-full max-w-md px-3", className)} aria-labelledby="quick-fee-title">
      <div className="rounded-3xl bg-white p-4 shadow-md ring-1 ring-black/5 sm:p-5">
        <h2 id="quick-fee-title" className="text-center text-xl font-extrabold text-primary-dark sm:text-2xl">
          {t.quickTitle}
        </h2>

        <label htmlFor="quick-age" className="mt-4 block font-bold text-dark">
          {t.quickAgeLabel}
        </label>
        <div className="mt-2 grid grid-cols-[2fr_1fr] gap-2">
          <input
            id="quick-age"
            inputMode="numeric"
            autoComplete="off"
            maxLength={3}
            value={years}
            onChange={(event) => setYears(event.target.value)}
            placeholder={t.quickAgePlaceholder}
            aria-describedby="quick-age-hint"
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
        </div>
        <p id="quick-age-hint" className="mt-1 text-xs text-dark/60">
          {t.quickMonthsHint}
        </p>

        <p className="mt-4 font-bold text-dark">{t.quickCompanyLabel}</p>
        <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label={t.quickCompanyLabel}>
          {(["sameCompany", "changedCompany"] as const).map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={company === option}
              onClick={() => setCompany(option)}
              className={cn(
                "rounded-xl border-2 px-3 py-3 font-bold transition-colors",
                company === option
                  ? "border-primary-dark bg-blue-50 text-primary-dark"
                  : "border-slate-200 bg-white text-dark/80 hover:border-primary",
              )}
            >
              {option === "sameCompany" ? t.quickSame : t.quickChanged}
            </button>
          ))}
        </div>

        <div className="mt-4 rounded-2xl bg-blue-50 px-4 py-4 text-center" aria-live="polite">
          {age.kind === "empty" && <p className="py-3 text-dark/60">👆 {t.quickEmpty}</p>}
          {age.kind === "outside" && <p className="py-3 text-dark/80">{t.quickOutside}</p>}
          {age.kind === "group" && (
            <>
              <p className="text-sm font-semibold text-dark/80">{t.permitTotalTitle}</p>
              <p className="mt-1 text-3xl font-extrabold text-primary-dark">{formatNprFor(age.group[company], lang)}</p>
              <p className="mt-1 text-xs text-dark/70">
                {fill(t.quickGroupLine, { range: age.group.short[lang] })} ·{" "}
                {fill(t.permitPackageSub, { amount: formatNprFor(age.group.insurance, lang) })}
              </p>
              <p className="mt-1 text-[11px] text-dark/60">{t.permitTotalNote}</p>
              {age.nearBoundary && (
                <p className="mt-2 rounded-lg bg-amber-50 px-2 py-1.5 text-xs font-semibold text-amber-800">
                  {fill(t.quickBoundary, { years: toLangDigits(age.years, lang) })}
                </p>
              )}
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleSend}
          className="mt-4 w-full rounded-xl bg-[#25D366] px-4 py-3.5 font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
        >
          💬 {t.quickWhatsApp}
        </button>
      </div>
    </section>
  );
}
