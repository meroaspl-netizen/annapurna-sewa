"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Info, Landmark, Search } from "lucide-react";
import {
  DESTINATION_REGIONS,
  DESTINATION_SOURCE,
  DESTINATION_TOTAL,
  matchesCountry,
  type DestinationCountry,
  type DestinationRegion,
} from "@/lib/destinations";
import { EMBASSIES } from "@/lib/embassies";
import { MISSION_WEBSITES } from "@/lib/mission-websites";
import { fill, PATHS } from "@/lib/i18n";
import { toNepaliDigits } from "@/lib/nepali-date";
import { cn } from "@/lib/cn";
import { useLang } from "@/components/ui/LangProvider";

type Tab = "all" | DestinationRegion["id"];

/**
 * The 114 labour-approval destinations, as small flag cards grouped by region. A row of region
 * tabs with counts keeps the phone view short (Asia first, the Gulf six on top); the search box
 * looks through every region at once. A card opens a detail page only where the site has real
 * information for that country (today: the embassy contacts); others are plain cards.
 */
export function DestinationFinder({ only }: { only?: DestinationRegion["id"] }) {
  const { lang, t } = useLang();
  // Stored as "Nepali / English"; each language shows its own half.
  const inLang = (text?: string | null) => text?.split(" / ")[lang === "ne" ? 0 : 1] ?? text;
  const [tab, setTab] = useState<Tab>(only ?? "asia");
  const [query, setQuery] = useState("");
  const num = (n: number) => (lang === "ne" ? toNepaliDigits(n) : String(n));
  const searching = query.trim() !== "";

  const regions = useMemo(
    () =>
      DESTINATION_REGIONS.filter((r) => searching || tab === "all" || r.id === tab)
        .map((r) => ({ ...r, countries: r.countries.filter((c) => matchesCountry(c, query)) }))
        .filter((r) => r.countries.length > 0),
    [tab, query, searching],
  );

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "all", label: t.destAll, count: DESTINATION_TOTAL },
    ...DESTINATION_REGIONS.map((r) => ({ id: r.id, label: r.name[lang], count: r.countries.length })),
  ];

  return (
    <div className={only ? undefined : "mx-auto max-w-5xl px-4 py-5 sm:px-6"}>
      <p className="text-sm font-semibold text-primary-dark">{fill(t.destTotal, { n: num(DESTINATION_TOTAL) })}</p>

      {!only && <div className="no-scrollbar -mx-4 mt-2 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist">
        {tabs.map((item) => {
          const active = !searching && tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setTab(item.id);
                setQuery("");
              }}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors",
                active ? "border-primary-dark bg-primary-dark text-white" : "border-black/10 bg-white text-dark hover:bg-black/5",
              )}
            >
              {item.label}
              <span className={cn("rounded-full px-1.5 text-xs", active ? "bg-white/20" : "bg-black/5 text-dark/70")}>
                {num(item.count)}
              </span>
            </button>
          );
        })}
      </div>}

      <label className="relative mt-3 block">
        <span className="sr-only">{t.destSearch}</span>
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-dark/50" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.destSearch}
          className="h-11 w-full rounded-xl border border-black/10 bg-white pr-3 pl-9 text-base text-dark placeholder:text-dark/50 focus:border-primary-dark focus:outline-none"
        />
      </label>

      <div className="mt-4 space-y-5">
        {regions.length === 0 && <p className="rounded-xl bg-black/5 p-4 text-sm text-dark/80">{t.destNoResult}</p>}
        {regions.map((region) => {
          const gcc = region.countries.filter((c) => c.gcc);
          const rest = region.countries.filter((c) => !c.gcc);
          const showHeading = searching || tab === "all";
          return (
            <section key={region.id} aria-label={region.name[lang]}>
              {showHeading && (
                <h2 className="mb-2 flex items-center gap-2 text-base font-bold text-dark">
                  {region.name[lang]}
                  <span className="text-sm font-semibold text-dark/60">({num(region.countries.length)})</span>
                </h2>
              )}
              {gcc.length > 0 && (
                <div className="mb-3 rounded-2xl bg-amber-50 p-2.5 ring-1 ring-amber-200 sm:p-3">
                  <p className="mb-2 px-0.5 text-sm font-bold text-amber-900">{t.destGcc}</p>
                  <CardGrid countries={gcc} wide />
                </div>
              )}
              {gcc.length > 0 && rest.length > 0 && (
                <p className="mb-2 px-0.5 text-sm font-bold text-dark/80">{t.destOtherAsia}</p>
              )}
              {rest.length > 0 && <CardGrid countries={rest} />}
            </section>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl border border-black/10 bg-white p-4 text-xs leading-relaxed text-dark/80 sm:text-sm">
        <p className="mb-1.5 flex items-center gap-1.5 font-bold text-dark">
          <Info className="size-4 text-primary-dark" aria-hidden="true" />
          {t.destSourceTitle}
        </p>
        <p>{fill(t.destSource, { source: DESTINATION_SOURCE[lang] })}</p>
        <p>{fill(t.destPeriod, { period: inLang(DESTINATION_SOURCE.period) ?? t.destPending })}</p>
        <p>{fill(t.destPublished, { date: inLang(DESTINATION_SOURCE.published) ?? t.destPending })}</p>
        <ul className="mt-2 list-disc space-y-1 pl-4">
          <li>{t.destNoteList}</li>
          <li>{t.destNoteGroups}</li>
          <li>{t.destNoteDetail}</li>
        </ul>
      </div>
    </div>
  );
}

function CardGrid({ countries, wide = false }: { countries: DestinationCountry[]; wide?: boolean }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-2 sm:grid-cols-3", wide ? "lg:grid-cols-6" : "lg:grid-cols-5")}>
      {countries.map((country) => (
        <li key={country.code}>
          <CountryCard country={country} />
        </li>
      ))}
    </ul>
  );
}

function CountryCard({ country }: { country: DestinationCountry }) {
  const { lang, t } = useLang();
  const main = lang === "ne" ? country.ne : country.en;
  const other = lang === "ne" ? country.en : null;
  const hasEmbassy = Boolean(EMBASSIES[country.code]);
  // Countries without our own embassy entry link straight to the official website of the Nepali
  // embassy or mission that covers them (lib/mission-websites.ts), opened in a new tab.
  const site = hasEmbassy ? undefined : MISSION_WEBSITES[country.code];
  const badgeText = site ? `${t.destEmbassySite}: ${site.name[lang]}` : t.destEmbassy;

  const body = (
    <>
      <Image
        src={`/flags/${country.code}.svg`}
        alt=""
        width={28}
        height={28}
        unoptimized
        loading="lazy"
        className="size-7 shrink-0 rounded-full object-cover ring-1 ring-black/10"
      />
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] leading-tight font-semibold text-dark">{main}</span>
        <span className="block truncate text-[11px] leading-tight text-dark/60">{other}</span>
      </span>
      {(hasEmbassy || site) && (
        <span className="absolute top-1.5 right-1.5 flex size-5 items-center justify-center rounded-full bg-primary/10 text-primary-dark" title={badgeText}>
          <Landmark className="size-3" aria-hidden="true" />
          <span className="sr-only">{badgeText}</span>
        </span>
      )}
    </>
  );

  const box = "relative flex h-full min-h-14 items-center gap-2 rounded-xl border border-black/10 bg-white py-2 pr-6 pl-2.5";
  const hover = "hover:border-primary-dark/40 hover:bg-primary/5";
  if (site) {
    return (
      <a href={site.url} target="_blank" rel="noopener noreferrer" title={badgeText} className={cn(box, hover)}>
        {body}
      </a>
    );
  }
  if (!hasEmbassy) return <div className={box}>{body}</div>;
  return (
    <Link href={`${PATHS.embassy[lang]}#${country.code}`} className={cn(box, hover)}>
      {body}
    </Link>
  );
}
