"use client";

import { useState, type ChangeEvent } from "react";
import { Check } from "lucide-react";
import { fill } from "@/lib/i18n";
import { formatNprFor, GOVERNMENT } from "@/lib/fees";
import { PERMIT_DOCUMENTS, PROCESSING_TIME } from "@/lib/site-content";
import { documentLines } from "@/lib/whatsapp";
import { birthFee } from "@/lib/quick-fee";
import { cn } from "@/lib/cn";
import { useLang } from "@/components/ui/LangProvider";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";

type Company = "sameCompany" | "changedCompany";

/** As printed in the passport. */
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

const toLangDigits = (value: number, lang: "ne" | "en") =>
  lang === "ne" ? String(value).replace(/\d/g, (d) => "०१२३४५६७८९".charAt(Number(d))) : String(value);

/**
 * How long a renewal takes. It is the most asked question, so it comes before the calculator's own questions
 * (owner, 2026-12-30). With `chosen` that company's line stands out.
 */
export function RenewalTime({ chosen, className }: { chosen?: Company; className?: string }) {
  const { lang, t } = useLang();
  return (
    <div className={cn("rounded-xl border border-amber-300 bg-amber-50 px-2.5 py-2 sm:px-3 sm:py-2.5", className)}>
      <p className="text-[13px] font-bold text-dark sm:text-base">⏱️ {t.quickTimeTitle}</p>
      <ul className="mt-1 space-y-1">
        {(
          [
            ["sameCompany", t.quickTimeSame, PROCESSING_TIME.sameCompany[lang]],
            ["changedCompany", t.quickTimeChanged, PROCESSING_TIME.changedCompanyOrNew[lang]],
          ] as const
        ).map(([option, name, time]) => (
          <li
            key={option}
            className={cn(
              "flex flex-wrap items-baseline justify-between gap-x-2 rounded-lg px-2 py-0.5 text-xs text-dark sm:py-1 sm:text-sm",
              (chosen === option || !chosen) && "bg-white ring-1",
              chosen ? "ring-amber-400" : "ring-amber-200",
            )}
          >
            <span>{name}</span>
            <span className="font-extrabold text-primary-dark">{time}</span>
          </li>
        ))}
      </ul>
      {/* The times hold only with the FEIMS password (owner, 2026-12-28). */}
      <p className="mt-1.5 text-[11px] font-semibold leading-snug text-dark sm:text-xs">{t.quickTimePassword}</p>
      <p className="mt-0.5 text-[10.5px] leading-snug text-dark/75 sm:text-[11px]">{t.quickTimeNote}</p>
    </div>
  );
}

/**
 * A short fee box: type the passport's date of birth, pick the company, see the total at once. Same fees and month rules as before.
 * With `step` (the three-step window) the birth date and company come first and the answer is a step of its own; it also
 * lists insurance, welfare fund, SSF and the documents, and sends them.
 */
export function QuickFeeBox({ className, step, onNext }: { className?: string; step?: "ask" | "result"; onNext?: () => void }) {
  const detailed = step !== undefined;
  const { lang, t } = useLang();
  const send = useSendWhatsApp();
  const [birth, setBirth] = useState({ day: "", month: "", year: "" });
  const [company, setCompany] = useState<Company>("sameCompany");
  const age = birthFee(birth.year, birth.month, birth.day);
  // An answer opened without a birth date (a shared link) asks first.
  const asking = step !== "result" || age.kind !== "group";
  const answering = step !== "ask";
  const [tried, setTried] = useState(false);

  const ageText =
    age.kind === "group"
      ? age.months > 0
        ? fill(t.quickAgeYearsMonths, { years: toLangDigits(age.years, lang), months: toLangDigits(age.months, lang) })
        : fill(t.quickAgeYears, { years: toLangDigits(age.years, lang) })
      : "";

  const problem = { empty: t.quickEmpty, invalid: t.quickBirthInvalid, bs: t.quickBirthBs, outside: t.quickOutside, group: "" }[age.kind];
  const part = (name: "day" | "month" | "year") => ({
    value: birth[name],
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setBirth({ ...birth, [name]: event.target.value }),
  });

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
        ...(detailed ? documentLines(t.waDocsTitle, PERMIT_DOCUMENTS[company].map((item) => item[lang])) : []),
        "",
        t.permitMessageEnd,
      ].join("\n"),
    );
  }

  // 16px on phones: with less, an iPhone zooms the page when a box is tapped.
  const field =
    "w-full min-w-0 rounded-xl border-2 border-slate-300 bg-white px-2 py-1.5 text-center text-base font-bold text-dark outline-none placeholder:text-sm sm:py-2.5 sm:text-lg sm:placeholder:text-base placeholder:font-normal placeholder:text-dark/40 focus:border-primary";
  const label = "block text-[13px] font-bold text-dark sm:text-base";

  return (
    <section
      id={detailed ? undefined : "shulka"}
      className={cn("mx-auto w-full max-w-lg scroll-mt-32", !detailed && "px-3", className)}
      aria-label={t.quickTitle}
    >
      <div className={cn(step === "result" && !asking && "flex flex-col", !detailed && "rounded-2xl bg-white p-3 shadow-md ring-1 ring-black/5 sm:p-5")}>
        {!detailed && (
          <h2 className="text-center text-lg font-extrabold text-primary-dark sm:text-xl">{t.quickTitle}</h2>
        )}

        {/* In the window's first step it stands above the question, in ServiceSteps. */}
        {asking && step !== "ask" && <RenewalTime className={detailed ? "mb-4" : "mt-3"} />}
        {asking && <>
        <div className={cn(!detailed && "mt-3")}>
          <label htmlFor={detailed ? "quick-birth-d" : "quick-birth"} className={label}>
            {t.quickBirthLabel}
          </label>
          {/* In the passport's own order, so it is copied as it stands (owner, 2026-12-28). */}
          <div className="mt-1.5 grid grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,4fr)] gap-2">
            <input
              id={detailed ? "quick-birth-d" : "quick-birth"}
              aria-label={t.quickDay}
              inputMode="numeric"
              autoComplete="bday-day"
              maxLength={2}
              placeholder={t.quickDay}
              className={field}
              {...part("day")}
            />
            <select
              aria-label={t.quickMonth}
              autoComplete="bday-month"
              className={cn(field, "h-full", !birth.month && "font-normal text-dark/40")}
              {...part("month")}
            >
              <option value="">{t.quickMonth}</option>
              {MONTHS.map((name, i) => (
                <option key={name} value={i + 1} className="text-dark">
                  {name}
                </option>
              ))}
            </select>
            <input
              aria-label={t.quickYear}
              inputMode="numeric"
              autoComplete="bday-year"
              maxLength={4}
              placeholder={t.quickYear}
              className={field}
              {...part("year")}
            />
          </div>
          <p className={cn("mt-0.5 text-[11px] leading-snug sm:text-xs", age.kind === "group" ? "font-semibold text-emerald-800" : "text-dark/60")} aria-live="polite">
            {age.kind === "group" ? `✓ ${t.permitAge}: ${ageText}` : t.quickBirthHint}
          </p>
        </div>

        <div className="mt-2.5 sm:mt-3">
          <p className={label} id={detailed ? "quick-company-d" : "quick-company"}>
            {t.quickCompanyLabel}
          </p>
          <div
            className="mt-1 grid gap-1.5 sm:mt-1.5 sm:grid-cols-2 sm:gap-2"
            role="radiogroup"
            aria-labelledby={detailed ? "quick-company-d" : "quick-company"}
          >
            {(["sameCompany", "changedCompany"] as const).map((option) => (
              <label
                key={option}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border-2 px-2.5 py-1.5 text-sm font-bold sm:min-h-12 sm:gap-3 sm:px-3 sm:py-2.5 sm:text-base leading-snug transition-colors",
                  "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary-dark has-[:focus-visible]:ring-offset-2",
                  company === option
                    ? "border-primary-dark bg-blue-50 text-primary-dark"
                    : "border-slate-300 bg-white text-dark/75 hover:bg-black/5",
                )}
              >
                <input
                  type="radio"
                  name={detailed ? "quick-company-option-d" : "quick-company-option"}
                  checked={company === option}
                  onChange={() => setCompany(option)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-5 shrink-0 sm:size-6 items-center justify-center rounded-md border-2",
                    company === option ? "border-primary-dark bg-primary-dark text-white" : "border-slate-400 bg-white",
                  )}
                >
                  {company === option && <Check className="size-3.5" strokeWidth={3.5} />}
                </span>
                <span>
                  {option === "sameCompany" ? t.quickSameOption : t.quickChangedOption}
                  {option === "changedCompany" && <span className="block text-[11px] font-semibold sm:text-xs">({t.quickChangedNote})</span>}
                </span>
              </label>
            ))}
          </div>
        </div>
        </>}

        {step === "ask" && (
          <>
            {tried && age.kind !== "group" && (
              <p role="alert" className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-900">
                {problem}
              </p>
            )}
            <button
              type="button"
              onClick={() => (age.kind === "group" ? onNext?.() : setTried(true))}
              className="mt-3 min-h-11 w-full rounded-xl bg-primary-dark px-4 py-2 text-[15px] font-bold text-white sm:mt-4 sm:min-h-12 sm:py-3 sm:text-base"
            >
              {t.stepNext}
            </button>
          </>
        )}

        {step === "result" && !asking && (
          <p className="-order-2 rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold text-dark">
            {ageText} · {company === "sameCompany" ? t.quickSameOption : t.quickChangedOption}
          </p>
        )}
        {answering && <>
        {!asking && <RenewalTime chosen={company} className="mt-3" />}

        <div className={cn("mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-blue-50 px-2 py-3 sm:px-4", step === "result" && !asking && "-order-1 px-4")} aria-live="polite">
          <div className="min-w-0 basis-full">
            {age.kind === "empty" && <p className="text-sm text-dark/70">👆 {t.quickEmpty}</p>}
            {age.kind !== "empty" && problem && <p className="text-sm text-dark/80">{problem}</p>}
            {age.kind === "group" && (
              <>
                <p className="text-2xl font-extrabold leading-tight text-primary-dark">{formatNprFor(age.group[company], lang)}</p>
                <p className="mt-0.5 text-xs leading-snug text-dark/70">
                  {fill(t.quickGroupLine, { range: age.group.short[lang] })} · {t.quickAllIncluded}
                </p>
                {detailed && (
                  <p className="mt-0.5 text-[11px] leading-snug text-dark/75">
                    {t.calcInsurance} {formatNprFor(age.group.insurance, lang)} · {t.calcWelfare}{" "}
                    {formatNprFor(GOVERNMENT.welfareFund, lang)} · {t.calcSsf} {formatNprFor(GOVERNMENT.socialSecurity, lang)}
                  </p>
                )}
              </>
            )}
          </div>
          {!detailed && (
            <button
              type="button"
              onClick={handleSend}
              className="w-full basis-full rounded-lg bg-[#25D366] px-1.5 py-1.5 text-[12.5px] font-bold leading-snug sm:text-sm text-white shadow-sm"
            >
              💬 {t.quickSendTap} <span className="whitespace-nowrap text-[10.5px] font-semibold text-white/90 sm:text-xs">(WhatsApp)</span>
            </button>
          )}
        </div>
        {step === "result" && !asking && (
          <div className="mt-3 rounded-xl border border-black/10 bg-white p-3">
            <p className="text-sm font-bold text-dark">{t.permitDocs}</p>
            <ul className="mt-1.5 space-y-1 text-sm text-dark/85">
              {PERMIT_DOCUMENTS[company].map((item) => (
                <li key={item.en} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  {item[lang]}
                </li>
              ))}
            </ul>
          </div>
        )}
        {detailed && (
          <button
            type="button"
            onClick={handleSend}
            className="mt-3 w-full rounded-xl bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-sm"
          >
            💬 {t.quickSendDocs}
          </button>
        )}
        </>}
      </div>
    </section>
  );
}
