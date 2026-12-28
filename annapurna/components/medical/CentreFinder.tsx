"use client";

import { useMemo, useState } from "react";
import { BadgeCheck, Building2, ExternalLink, GraduationCap, MapPin, Phone, Search } from "lucide-react";
import { useLang } from "@/components/ui/LangProvider";
import {
  CENTRES_FETCHED,
  CENTRE_SOURCES,
  centreProvinces,
  districtName,
  getCentres,
  MEDICAL_NOTICE_URL,
  TRAINING_GROUPS,
  type CentreKind,
} from "@/lib/centres";
import { cn } from "@/lib/cn";
import { fill } from "@/lib/i18n";

/** Spelling swaps that should not hide a centre: व/ब, long and short vowels, "Gonggabu" and "Gongabu". */
const loose = (text: string) =>
  text
    .toLowerCase()
    .replace(/व/g, "ब")
    .replace(/ी/g, "ि")
    .replace(/ू/g, "ु")
    .replace(/[\u200c\u200d.]/g, "")
    .replace(/gg/g, "g");

/** The group of institutions whose address the government's list leaves empty. */
const NO_ADDRESS = 0;
/** Kathmandu alone has over 100 institutions, so a long list opens in two parts. */
const FIRST = 20;

/** The official medical or orientation centres by province and district, in the look of the SSF hospital finder. */
export function CentreFinder({ kind }: { kind: CentreKind }) {
  const { lang, t } = useLang();
  const [province, setProvince] = useState<number | null>(null);
  const [district, setDistrict] = useState("");
  const [group, setGroup] = useState("");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const all = useMemo(() => getCentres(kind, lang), [kind, lang]);
  // The numbers on the provinces follow the chosen country.
  const centres = useMemo(() => (group ? all.filter((c) => c.groups.includes(group)) : all), [all, group]);
  const provinces = centreProvinces(centres, lang);
  const noAddress = centres.filter((c) => c.provinceId === null).length;
  const inProvince = centres.filter((c) => province === null || (c.provinceId ?? NO_ADDRESS) === province);
  const districts = [...new Set(inProvince.map((c) => c.district).filter(Boolean))]
    .map((d) => ({ id: d, name: districtName(d, lang), count: inProvince.filter((c) => c.district === d).length }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, lang));

  const words = loose(query.trim()).split(/\s+/).filter(Boolean);
  const open = province !== null || words.length > 0;
  const shown = open
    ? inProvince.filter(
        (c) =>
          (!district || c.district === district) &&
          words.every((word) => loose(c.search).includes(word)),
      )
    : [];

  const tile = (active: boolean) =>
    cn(
      "flex min-h-14 w-full items-center justify-between gap-2 rounded-xl border-2 px-3 py-2 text-left text-sm font-bold leading-snug transition-colors",
      "outline-none focus-visible:ring-2 focus-visible:ring-primary-dark focus-visible:ring-offset-2 disabled:opacity-50",
      active ? "border-emerald-700 bg-emerald-700 text-white" : "border-emerald-200 bg-emerald-50/70 text-emerald-950 hover:border-emerald-400",
    );
  const count = (active: boolean) =>
    cn("shrink-0 rounded-full px-2 py-0.5 text-sm font-extrabold", active ? "bg-white text-emerald-800" : "bg-emerald-700 text-white");
  const chip = (active: boolean) =>
    cn(
      "min-h-10 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors",
      active ? "border-emerald-700 bg-emerald-700 text-white" : "border-emerald-200 bg-white text-emerald-900 hover:border-emerald-400",
    );
  const choose = (id: number) => {
    setProvince(province === id ? null : id);
    setDistrict("");
    setShowAll(false);
  };

  return (
    <section
      aria-label={kind === "medical" ? t.centresMedicalTitle : t.centresOrientationTitle}
      className="rounded-2xl border-2 border-emerald-200 bg-white p-4 shadow-sm"
    >
      <h3 className="flex items-center gap-2.5 text-lg font-extrabold leading-snug text-dark">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-800 text-white">
          {kind === "medical" ? <Building2 className="size-5" aria-hidden="true" /> : <GraduationCap className="size-5" aria-hidden="true" />}
        </span>
        <span>
          {kind === "medical" ? t.centresMedicalTitle : t.centresOrientationTitle}
          <span className="block text-xs font-semibold text-emerald-800">{fill(t.centresActive, { count: all.length })}</span>
        </span>
      </h3>

      {kind === "orientation" && (
        <div className="mt-4">
          <p className="text-xs font-semibold text-dark/70">{t.centresCountry}</p>
          <div className="mt-1.5 flex flex-wrap gap-2" role="group" aria-label={t.centresCountry}>
            {[{ id: "", name: { ne: t.hospitalsAll, en: t.hospitalsAll } }, ...TRAINING_GROUPS].map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={group === g.id}
                onClick={() => {
                  setGroup(g.id);
                  setDistrict("");
                  setShowAll(false);
                }}
                className={chip(group === g.id)}
              >
                {g.name[lang]} ({g.id ? all.filter((c) => c.groups.includes(g.id)).length : all.length})
              </button>
            ))}
          </div>
        </div>
      )}

      <p className="mt-4 text-xs font-semibold text-dark/70">{t.centresChooseProvince}</p>
      <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label={t.hospitalsProvince}>
        {provinces.map((p) => (
          <button key={p.id} type="button" aria-pressed={province === p.id} disabled={p.count === 0} onClick={() => choose(p.id)} className={tile(province === p.id)}>
            {p.name}
            <span className={count(province === p.id)}>{p.count}</span>
          </button>
        ))}
        {noAddress > 0 && (
          <button type="button" aria-pressed={province === NO_ADDRESS} onClick={() => choose(NO_ADDRESS)} className={tile(province === NO_ADDRESS)}>
            {t.centresNoAddress}
            <span className={count(province === NO_ADDRESS)}>{noAddress}</span>
          </button>
        )}
      </div>

      {province !== null && districts.length > 1 && (
        <div className="mt-4">
          <p className="text-xs font-semibold text-dark/70">{t.hospitalsDistrict}</p>
          <div className="mt-1.5 flex flex-wrap gap-2" role="group" aria-label={t.hospitalsDistrict}>
            <button type="button" aria-pressed={!district} onClick={() => setDistrict("")} className={chip(!district)}>
              {t.hospitalsAllDistricts}
            </button>
            {districts.map((d) => (
              <button key={d.id} type="button" aria-pressed={district === d.id} onClick={() => setDistrict(d.id)} className={chip(district === d.id)}>
                {d.name} ({d.count})
              </button>
            ))}
          </div>
        </div>
      )}

      <label className="relative mt-4 block">
        <span className="sr-only">{t.centresSearch}</span>
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-emerald-700" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={kind === "medical" ? t.centresSearch : t.centresSearchOrientation}
          autoComplete="off"
          maxLength={80}
          className="w-full rounded-xl border-2 border-emerald-200 bg-white py-2.5 pr-3 pl-9 text-base text-dark outline-none placeholder:text-dark/50 focus:border-emerald-600"
        />
      </label>

      {open && (
        <>
          <p aria-live="polite" className="mt-4 text-sm font-semibold text-dark/75">
            {shown.length > 0 ? fill(t.centresCount, { count: shown.length }) : t.centresNone}
          </p>
          <ul className="mt-2 grid gap-3 sm:grid-cols-2">
            {(showAll ? shown : shown.slice(0, FIRST)).map((c) => {
              const name = lang === "ne" && c.nameNe ? c.nameNe : c.name;
              return (
                <li key={c.id} className="flex flex-col gap-1.5 rounded-2xl border border-emerald-200 bg-white p-3.5 shadow-sm">
                  <p className="font-bold leading-snug break-words text-dark">
                    {name}
                    {name !== c.name && <span className="block text-xs font-semibold text-dark/65">{c.name}</span>}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([c.name, c.district, "Nepal"].filter(Boolean).join(", "))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-8 items-start gap-2 text-sm text-dark/85"
                  >
                    <MapPin className="mt-0.5 size-4 shrink-0 text-emerald-700" aria-hidden="true" />
                    <span>
                      {[c.place, districtName(c.district, lang)].filter(Boolean).join(", ") || t.centresAddressMissing}{" "}
                      <span className="font-semibold whitespace-nowrap text-primary-dark underline">{t.centresMap}</span>
                    </span>
                  </a>
                  {c.phones.length > 0 && (
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      <Phone className="size-4 shrink-0 text-emerald-700" aria-hidden="true" />
                      {c.phones.map((p) =>
                        p.href ? (
                          <a key={p.text} href={p.href} className="py-1 font-bold text-primary-dark underline">
                            {p.text}
                          </a>
                        ) : (
                          <span key={p.text}>{p.text}</span>
                        ),
                      )}
                    </p>
                  )}
                  {c.phoneArea && (
                    <p className={cn("rounded-lg px-2.5 py-1.5 text-xs", c.phoneArea.differs ? "bg-amber-50 text-amber-900" : "bg-slate-100 text-dark/80")}>
                      {fill(c.phoneArea.differs ? t.centresPhoneDiffers : t.centresPhoneArea, { area: c.phoneArea.name })}
                    </p>
                  )}
                  {c.website && (
                    <a href={c.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 self-start py-1 text-sm font-semibold text-primary-dark underline">
                      Website <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  )}
                  {c.inNotice && (
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                      <BadgeCheck className="size-4 shrink-0" aria-hidden="true" />
                      {t.centresInNotice}
                    </p>
                  )}
                  {c.groups.length > 0 && (
                    <p className="flex flex-wrap gap-1.5">
                      {TRAINING_GROUPS.filter((g) => c.groups.includes(g.id)).map((g) => (
                        <span key={g.id} className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-primary-dark">
                          {g.name[lang]}
                        </span>
                      ))}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
          {!showAll && shown.length > FIRST && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="mt-3 min-h-12 w-full rounded-xl border-2 border-emerald-700 bg-white px-4 py-2 font-bold text-emerald-800 hover:bg-emerald-50"
            >
              {fill(t.centresShowAll, { count: shown.length })}
            </button>
          )}
        </>
      )}

      <p className="mt-4 rounded-xl bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
        {fill(kind === "medical" ? t.centresSource : t.centresSourceOrientation, { date: CENTRES_FETCHED })}{" "}
        <a href={CENTRE_SOURCES[kind]} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
          {t.centresSourceLink} ↗
        </a>
        {kind === "medical" && (
          <>
            {" · "}
            <a href={MEDICAL_NOTICE_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
              {t.centresNoticeLink} ↗
            </a>
          </>
        )}
      </p>
    </section>
  );
}
