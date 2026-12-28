"use client";

import Image from "next/image";
import { useEffect } from "react";
import { AlertTriangle, ChevronDown, ExternalLink, MapPin } from "lucide-react";
import { DESTINATIONS } from "@/lib/countries";
import { EMBASSIES, EMBASSIES_CHECKED, MOFA_ACCREDITATION, MOFA_LINES } from "@/lib/embassies";
import { fill } from "@/lib/i18n";
import { useLang } from "@/components/ui/LangProvider";
import { ContactCard } from "@/components/guides/GuideView";

/** `only`: the country already chosen in the three-step window. */
export function EmbassyFinder({ only }: { only?: string }) {
  const { lang, t } = useLang();

  // A link such as /dutawas#qa opens that country straight away.
  useEffect(() => {
    if (only) return;
    const code = window.location.hash.slice(1);
    const el = code ? document.getElementById(code) : null;
    if (el instanceof HTMLDetailsElement) {
      el.open = true;
      el.scrollIntoView({ block: "start" });
    }
  }, [only]);

  return (
    <div className={only ? "flex flex-col gap-4" : "mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6"}>
      <div className={`flex gap-3 rounded-2xl border-2 border-red-300 bg-red-50 p-4 text-dark ${only ? "order-1" : ""}`}>
        <AlertTriangle className="mt-0.5 size-6 shrink-0 text-red-600" aria-hidden="true" />
        <div>
          <p className="font-bold text-red-800">{t.embassyAlertTitle}</p>
          <p className="mt-1 text-sm">{t.embassyAlertText}</p>
        </div>
      </div>

      <div className="space-y-2">
        {DESTINATIONS.filter((country) => !only || country.code === only).map((country) => {
          const entry = EMBASSIES[country.code];
          if (!entry) return null;
          const mission = entry.mission;
          return (
            <details key={country.code} id={only ? undefined : country.code} open={only ? true : undefined} className="group overflow-hidden rounded-2xl border border-blue-200 bg-white/90 shadow-sm">
              <summary className="flex cursor-pointer list-none items-center gap-3 p-3 [&::-webkit-details-marker]:hidden">
                <Image src={`/flags/${country.code}.svg`} alt="" width={36} height={36} unoptimized className="size-9 shrink-0 rounded-full border border-black/10" />
                <span className="flex-1 font-bold text-dark">{country.name[lang]}</span>
                <ChevronDown className="size-5 shrink-0 text-primary-dark transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="space-y-3 border-t border-blue-100 p-4 text-sm text-dark/85">
                {entry.coveredFrom && <p className="rounded-lg bg-amber-50 px-3 py-2 font-semibold text-amber-900">{entry.coveredFrom[lang]}</p>}
                {mission && (
                  <>
                    <p className="font-bold text-dark">{mission.name[lang]}</p>
                    <p className="flex gap-2">
                      <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{mission.address}</span>
                    </p>
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {mission.lines.map((l) => (
                        <li key={l.value}>
                          <ContactCard contact={l} label={l.label[lang]} urgent={l.urgent} />
                        </li>
                      ))}
                    </ul>
                    <a href={mission.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-primary-dark underline">
                      {t.embassyWebsite} <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  </>
                )}
                {!mission && (
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {MOFA_LINES.map((l) => (
                      <li key={l.value}>
                        <ContactCard contact={l} label={l.label[lang]} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </details>
          );
        })}
      </div>

      <div className={`rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 ${only ? "order-2" : ""}`}>
        <p className="font-bold text-dark">{t.embassyMofaTitle}</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {MOFA_LINES.map((l) => (
            <li key={l.value}>
              <ContactCard contact={l} label={l.label[lang]} />
            </li>
          ))}
        </ul>
      </div>

      <div className={`rounded-xl bg-amber-50 px-4 py-3 text-xs text-amber-900 ${only ? "order-3" : ""}`}>
        <p>{fill(t.guideSources, { date: EMBASSIES_CHECKED })}</p>
        <p className="mt-1">
          <a href={MOFA_ACCREDITATION} target="_blank" rel="noopener noreferrer" className="break-all font-semibold underline">
            mofa.gov.np
          </a>{" "}
          · {lang === "ne" ? "हरेक दूतावासको आफ्नै Website (माथि)" : "each embassy's own website (above)"}
        </p>
      </div>
    </div>
  );
}
