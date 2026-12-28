"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ExternalLink, Landmark, ShieldCheck } from "lucide-react";
import { DESTINATIONS } from "@/lib/countries";
import { EMBASSIES } from "@/lib/embassies";
import { MISSION_WEBSITES } from "@/lib/mission-websites";
import { VISA_CHECKS } from "@/lib/visa-check";
import { PATHS } from "@/lib/i18n";
import { useLang } from "@/components/ui/LangProvider";

/** `only`: the country already chosen in the three-step window. */
export function VisaCountries({ only }: { only?: string }) {
  const { lang, t } = useLang();

  return (
    <section className="rounded-2xl border border-blue-200 bg-white/90 p-4 shadow-sm">
      {!only && (
        <>
          <h2 className="font-bold leading-snug text-dark">{t.visaStep2Title}</h2>
          <p className="mt-1 text-sm text-dark/80">{t.visaStep2Text}</p>
        </>
      )}
      <div className={only ? "space-y-2" : "mt-3 space-y-2"}>
        {DESTINATIONS.filter((country) => !only || country.code === only).map((country) => {
          // Countries without our own embassy entry go to the website of the mission that covers them.
          const site = EMBASSIES[country.code] ? undefined : MISSION_WEBSITES[country.code];
          const checks = VISA_CHECKS[country.code];
          return (
            <details key={country.code} open={only ? true : undefined} className="group overflow-hidden rounded-xl border border-black/10 bg-white">
              <summary className="flex cursor-pointer list-none items-center gap-3 p-2.5 [&::-webkit-details-marker]:hidden">
                <Image src={`/flags/${country.code}.svg`} alt="" width={32} height={32} unoptimized className="size-8 shrink-0 rounded-full border border-black/10" />
                <span className="flex-1 font-semibold text-dark">{country.name[lang]}</span>
                {checks && (
                  <span className="flex items-center gap-1 rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-800">
                    <ShieldCheck className="size-3.5" aria-hidden="true" />
                    {t.visaOnline}
                  </span>
                )}
                <ChevronDown className="size-5 shrink-0 text-primary-dark transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="space-y-3 border-t border-black/5 p-3 text-sm text-dark/85">
                {checks?.map((check) => (
                  <div key={check.url} className="rounded-lg bg-green-50 p-3">
                    <a href={check.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-bold text-primary-dark underline">
                      {check.label[lang]} <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                    <p className="mt-1">
                      <span className="font-semibold">{t.visaNeeds}</span> {check.needs[lang]}
                    </p>
                    {check.note && <p className="mt-1 text-xs text-amber-900">{check.note[lang]}</p>}
                  </div>
                ))}
                <p className="flex gap-2">
                  <Landmark className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{checks ? t.visaAlsoEmbassy : t.visaEmbassyOnly}</span>
                </p>
                {site ? (
                  <a href={site.url} target="_blank" rel="noopener noreferrer" className="inline-block rounded-lg bg-blue-50 px-3 py-1.5 font-semibold text-primary-dark">
                    {site.name[lang]} ↗
                  </a>
                ) : (
                  <Link href={`${PATHS.embassy[lang]}#${country.code}`} className="inline-block rounded-lg bg-blue-50 px-3 py-1.5 font-semibold text-primary-dark">
                    {t.visaEmbassyLink} →
                  </Link>
                )}
              </div>
            </details>
          );
        })}
      </div>
    </section>
  );
}
