"use client";

import { useMemo, useState } from "react";
import { Building2, MapPin, MessageCircle, Search } from "lucide-react";
import { useLang } from "@/components/ui/LangProvider";
import { useSendWhatsApp } from "@/components/ui/useSendWhatsApp";
import { cn } from "@/lib/cn";
import { fill } from "@/lib/i18n";
import type { HospitalView } from "@/lib/ssf-hospitals";

interface Province {
  id: number;
  name: string;
  count: number;
}

interface HospitalFinderProps {
  hospitals: HospitalView[];
  provinces: Province[];
  source: string;
  fetched: string;
  /** The province already chosen in the three-step window. */
  only?: number;
}

/** Common spelling swaps (व/ब, long and short vowels) should not hide a hospital. */
function loose(text: string) {
  return text
    .toLowerCase()
    .replace(/व/g, "ब")
    .replace(/ी/g, "ि")
    .replace(/ू/g, "ु")
    .replace(/[\u200c\u200d]/g, "");
}

/** The SSF hospital list, narrowed by province, district and a name search. */
export function HospitalFinder({ hospitals, provinces, source, fetched, only }: HospitalFinderProps) {
  const { t } = useLang();
  const send = useSendWhatsApp();
  const [province, setProvince] = useState<number | null>(only ?? null);
  const [district, setDistrict] = useState("");
  const [query, setQuery] = useState("");

  const districts = useMemo(
    () =>
      [...new Set(hospitals.filter((h) => province === null || h.provinceId === province).map((h) => h.district))].sort(
        (a, b) => a.localeCompare(b, "ne"),
      ),
    [hospitals, province],
  );

  const shown = useMemo(() => {
    const words = loose(query.trim()).split(/\s+/).filter(Boolean);
    return hospitals.filter(
      (h) =>
        (province === null || h.provinceId === province) &&
        (!district || h.district === district) &&
        words.every((word) => loose(`${h.name} ${h.district} ${h.address}`).includes(word)),
    );
  }, [hospitals, province, district, query]);

  const provinceName = (id: number) => provinces.find((p) => p.id === id)?.name ?? "";
  const chip = (active: boolean) =>
    cn(
      "rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors",
      active
        ? "border-emerald-700 bg-emerald-700 text-white"
        : "border-emerald-200 bg-white text-emerald-900 hover:border-emerald-400",
    );

  return (
    <section className={only ? undefined : "mx-auto max-w-4xl px-4 pt-6 sm:px-6"}>
      {!only && <>
      <p className="text-xs font-semibold text-dark/60">{t.hospitalsProvince}</p>
      <div className="mt-1.5 flex flex-wrap gap-2" role="group" aria-label={t.hospitalsProvince}>
        <button
          type="button"
          aria-pressed={province === null}
          onClick={() => {
            setProvince(null);
            setDistrict("");
          }}
          className={chip(province === null)}
        >
          {t.hospitalsAll} ({hospitals.length})
        </button>
        {provinces.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={province === p.id}
            onClick={() => {
              setProvince(p.id);
              setDistrict("");
            }}
            className={chip(province === p.id)}
          >
            {p.name} ({p.count})
          </button>
        ))}
      </div>
      </>}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-dark/60">{t.hospitalsDistrict}</span>
          <select
            value={district}
            onChange={(event) => setDistrict(event.target.value)}
            className="w-full rounded-xl border-2 border-emerald-200 bg-white px-3 py-2.5 text-base text-dark outline-none focus:border-emerald-600"
          >
            <option value="">{t.hospitalsAllDistricts}</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-dark/60">{t.hospitalsSearch}</span>
          <span className="relative block">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-emerald-700"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.hospitalsSearchPlaceholder}
              autoComplete="off"
              maxLength={80}
              className="w-full rounded-xl border-2 border-emerald-200 bg-white py-2.5 pr-3 pl-9 text-base text-dark outline-none placeholder:text-dark/45 focus:border-emerald-600"
            />
          </span>
        </label>
      </div>

      <p aria-live="polite" className="mt-5 text-sm font-semibold text-dark/70">
        {shown.length > 0 ? fill(t.hospitalsCount, { count: shown.length }) : t.hospitalsNone}
      </p>

      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {shown.map((h) => (
          <li
            key={`${h.provinceId}-${h.district}-${h.name}`}
            className="flex flex-col rounded-2xl border border-emerald-100 bg-white/90 p-4 shadow-sm"
          >
            <span className="flex items-start gap-2.5">
              <Building2 className="mt-0.5 size-5 shrink-0 text-emerald-700" aria-hidden="true" />
              <span className="font-bold leading-snug text-dark">{h.name}</span>
            </span>
            <span className="mt-1.5 pl-7.5 text-sm text-dark/75">
              {h.address && !h.address.includes(h.district) ? `${h.address}, ${h.district}` : h.address || h.district}
              {province === null && <span className="text-dark/55"> · {provinceName(h.provinceId)}</span>}
            </span>
            {h.mapUrl && (
              <a
                href={h.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 self-start pl-7.5 text-sm font-semibold text-primary-dark underline"
              >
                <MapPin className="size-4" aria-hidden="true" />
                {t.hospitalsMap}
              </a>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50/90 p-4 text-sm leading-relaxed text-dark/80">
        <p>{fill(t.hospitalsSource, { date: fetched })}</p>
        {t.hospitalsNamesNote && <p className="mt-1.5">{t.hospitalsNamesNote}</p>}
        <a
          href={source}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block font-semibold text-primary-dark underline"
        >
          {t.hospitalsSourceLink}
        </a>
      </div>

      <div className="mt-6 rounded-2xl border border-green-200 bg-green-50/90 p-4 text-center">
        <p className="font-semibold text-dark">{t.hospitalsHelp}</p>
        <button
          type="button"
          onClick={() => send(t.hospitalsMessage)}
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-semibold text-white shadow-md transition-transform hover:scale-[1.02]"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          WhatsApp
        </button>
      </div>
    </section>
  );
}
