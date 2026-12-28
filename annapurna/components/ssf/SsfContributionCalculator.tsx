"use client";

import { useState } from "react";
import { ExternalLink, RotateCcw } from "lucide-react";
import { findSsfContribution, formatPaisa, SSF_CONTRIBUTIONS, SSF_OFFICIAL_URL } from "@/lib/ssf-contribution";
import { cn } from "@/lib/cn";
import { useLang } from "@/components/ui/LangProvider";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";

const TEXT = {
  title: { ne: "सामाजिक सुरक्षा कोष (SSF) योगदान रकम Calculator", en: "Social Security Fund (SSF) contribution calculator" },
  subtitle: { ne: "वैदेशिक रोजगारीमा रहेका नेपाली श्रमिकका लागि।", en: "For Nepali workers in foreign employment." },
  description: {
    ne: "कति महिनाको योगदान गर्दा कति रकम लाग्छ, कति छुट पाइन्छ र अन्तिममा कति तिर्नुपर्छ, यहीँ हेर्नुहोस्।",
    en: "See how much each period costs, the discount you get and the final amount to pay.",
  },
  pick: { ne: "कति महिनाको योगदान गर्ने?", en: "Choose the contribution period" },
  months: { ne: "महिना", en: "months" },
  month: { ne: "महिना", en: "month" },
  empty: { ne: "👆 महिना छान्नुहोस्, रकम यहाँ देखिन्छ", en: "👆 Choose a period to see the amounts" },
  period: { ne: "कति महिना", en: "Contribution period" },
  total: { ne: "जम्मा योगदान रकम", en: "Total amount" },
  extra: { ne: "थप रकम", en: "Total extra amount" },
  discount: { ne: "छुट रकम", en: "Discount amount" },
  dues: { ne: "बाँकी रकम", en: "Dues amount" },
  penalty: { ne: "जरिवाना", en: "Current penalty" },
  net: { ne: "अन्तिम तिर्नुपर्ने रकम", en: "Net pay" },
  reset: { ne: "फेरि गर्नुहोस्", en: "Reset" },
  whatsapp: { ne: "WhatsApp Support", en: "WhatsApp help" },
  official: { ne: "SSF Official Website", en: "Official SSF site" },
  message: {
    ne: "नमस्ते अन्नपूर्ण सेवा, मलाई सामाजिक सुरक्षा कोष (SSF) मा योगदान गर्न सहयोग चाहियो।",
    en: "Hello Annapurna Sewa, I need help paying my Social Security Fund (SSF) contribution.",
  },
  notice: {
    ne: "ध्यान दिनुहोस्: सामाजिक सुरक्षा कोषको अहिलेको नियमअनुसार ७ महिना वा त्योभन्दा बढीको योगदान पहिल्यै (Advance) तिर्दा छुट पाइन्छ। ६ महिनासम्मको योगदानमा यो छुट पाइँदैन। यहाँको छुट र तिर्नुपर्ने रकम कति महिना तिर्ने भन्ने र सरकारी Collection विवरणअनुसार देखाइएको हो।",
    en: "Important: under the SSF's current rules, paying 7 months or more in advance earns the set discount. Payments of up to 6 months get no advance discount. The discount and final amounts follow the period and the government Collection details.",
  },
} as const;

const digits = (value: number, lang: "ne" | "en") =>
  lang === "ne" ? String(value).replace(/\d/g, (d) => "०१२३४५६७८९".charAt(Number(d))) : String(value);

/** A small SSF contribution calculator: pick a period, see the Collection screen's amounts. Separate from the labour fees. */
export function SsfContributionCalculator({ className, only }: { className?: string; only?: number }) {
  const { lang } = useLang();
  const send = useSendWhatsApp();
  const [picked, setMonths] = useState<number | null>(null);
  // `only`: the period was already chosen in the three-step window.
  const months = only ?? picked;
  const chosen = months === null ? undefined : findSsfContribution(months);
  const periodText = (m: number) => `${digits(m, lang)} ${m === 1 ? TEXT.month[lang] : TEXT.months[lang]}`;

  function handleSend() {
    const lines: string[] = [TEXT.message[lang]];
    if (chosen) {
      lines.push(
        "",
        `• ${TEXT.period[lang]}: ${periodText(chosen.months)}`,
        `• ${TEXT.total[lang]}: ${formatPaisa(chosen.total, lang)}`,
        `• ${TEXT.discount[lang]}: ${formatPaisa(chosen.discount, lang)}`,
        `• ${TEXT.net[lang]}: ${formatPaisa(chosen.net, lang)}`,
      );
    }
    send(lines.join("\n"));
  }

  const rows = chosen
    ? ([
        ["period", periodText(chosen.months)],
        ["total", formatPaisa(chosen.total, lang)],
        ["extra", formatPaisa(chosen.extra, lang)],
        ["discount", formatPaisa(chosen.discount, lang)],
        ["dues", formatPaisa(chosen.dues, lang)],
        ["penalty", formatPaisa(chosen.penalty, lang)],
      ] as const)
    : [];

  return (
    <section
      id={only ? undefined : "yogdan"}
      aria-label={TEXT.title[lang]}
      className={cn("mx-auto w-full max-w-md scroll-mt-32 px-3", className)}
    >
      <div className={cn("flex h-full flex-col", !only && "@container rounded-2xl bg-white p-3 shadow-md ring-1 ring-black/5 lg:p-4")}>
        {!only && <>
        <p className="text-center text-[11px] font-bold tracking-wide text-emerald-700">{lang === "ne" ? "अन्नपूर्ण सेवा" : "Annapurna Sewa"}</p>
        <h2 className="text-center text-base font-extrabold leading-snug text-primary-dark sm:text-lg">
          {TEXT.title[lang]}
        </h2>
        <p className="text-center text-[11px] font-semibold text-dark/70">{TEXT.subtitle[lang]}</p>
        <p className="mt-1 text-center text-[11px] leading-snug text-dark/60">{TEXT.description[lang]}</p>

        <p className="mt-3 text-sm font-bold text-dark">{TEXT.pick[lang]}</p>
        </>}
        <div className="mt-1.5 grid flex-1 gap-2 @md:grid-cols-2 @md:gap-3">
        {!only && <div role="radiogroup" aria-label={TEXT.pick[lang]} className="grid grid-cols-3 content-start gap-1.5">
          {SSF_CONTRIBUTIONS.map((option) => {
            const active = option.months === months;
            return (
              <button
                key={option.months}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setMonths(option.months)}
                className={cn(
                  "rounded-lg border-2 px-1 py-1.5 text-sm font-bold transition-colors @md:py-2.5",
                  active
                    ? "border-primary-dark bg-primary-dark text-white shadow-sm"
                    : "border-slate-200 bg-white text-dark/80 hover:border-primary/50",
                )}
              >
                {periodText(option.months)}
                {option.discount > 0 && (
                  <span className={cn("block text-[10.5px] font-semibold", active ? "text-emerald-200" : "text-emerald-600")}>
                    {lang === "ne" ? "छुट" : "discount"}
                  </span>
                )}
              </button>
            );
          })}
        </div>}

        <div className="rounded-xl bg-blue-50 px-3 py-2 @md:flex @md:flex-col @md:justify-center" aria-live="polite">
          {!chosen && <p className="text-xs text-dark/60 @md:text-center">{TEXT.empty[lang]}</p>}
          {chosen && (
            <>
              <dl className={cn("grid grid-cols-[1fr_auto] gap-x-2 gap-y-0.5 text-xs", only && "gap-y-1.5 text-sm")}>
                {rows.map(([key, value]) => (
                  <div key={key} className="contents">
                    <dt className={cn("text-dark/65", key === "discount" && "font-semibold text-emerald-700")}>{TEXT[key][lang]}</dt>
                    <dd
                      className={cn(
                        "whitespace-nowrap text-right font-semibold tabular-nums text-dark",
                        key === "discount" && chosen.discount > 0 && "rounded bg-emerald-100 px-1 text-emerald-700",
                      )}
                    >
                      {key === "discount" && chosen.discount > 0 ? `− ${value}` : value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-2 border-t border-blue-200 pt-1.5">
                <span className="text-xs font-bold text-dark">{TEXT.net[lang]}</span>
                <span className="ml-auto whitespace-nowrap text-xl font-extrabold tabular-nums text-primary-dark">{formatPaisa(chosen.net, lang)}</span>
              </div>
            </>
          )}
        </div>
        </div>

        <div className={cn("mt-2 grid gap-1.5 text-xs font-bold", only ? "grid-cols-2" : "grid-cols-3")}>
          {!only && <button
            type="button"
            onClick={() => setMonths(null)}
            className="flex items-center justify-center gap-1 rounded-lg border-2 border-slate-200 px-1 py-2 text-dark/75 hover:bg-black/5"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            {TEXT.reset[lang]}
          </button>}
          <button type="button" onClick={handleSend} className="rounded-lg bg-[#25D366] px-1 py-2 text-white shadow-sm">
            💬 {TEXT.whatsapp[lang]}
          </button>
          <a
            href={SSF_OFFICIAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 rounded-lg border-2 border-emerald-300 px-1 py-2 text-center text-emerald-800 hover:bg-emerald-50"
          >
            {TEXT.official[lang]}
            <ExternalLink className="size-3 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-2 text-[11px] leading-relaxed text-dark/60">{TEXT.notice[lang]}</p>
      </div>
    </section>
  );
}
