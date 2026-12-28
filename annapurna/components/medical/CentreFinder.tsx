"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, BadgeCheck, Building2, ExternalLink, GraduationCap, MapPin, Phone, Search } from "lucide-react";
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
const FIRST = 40;

interface Props {
  kind: CentreKind;
  /** The chosen province and district, "3" or "3-Kathmandu". In the service window it is in the address; on a page it is kept here. */
  place?: string;
  onPlace?: (place: string) => void;
  onBack?: (before: string) => void;
}

/** The official medical or orientation centres, one step at a time: province, district, institutions (owner, 2026-12-28). */
export function CentreFinder({ kind, place: placeGiven, onPlace, onBack }: Props) {
  const { lang, t } = useLang();
  const [ownPlace, setOwnPlace] = useState("");
  const place = placeGiven ?? ownPlace;
  const [group, setGroup] = useState("");
  // What was typed, and a list opened to its end, belong to the step they were done on.
  const [typed, setTyped] = useState({ place, query: "", showAll: false });
  const { query, showAll } = typed.place === place ? typed : { query: "", showAll: false };

  const root = useRef<HTMLElement>(null);
  const lastPlace = useRef(place);
  useEffect(() => {
    if (lastPlace.current === place) return;
    lastPlace.current = place;
    // The tapped button is gone, so the next step takes its place for the keyboard and the eye.
    root.current?.focus({ preventScroll: true });
    if (placeGiven === undefined) root.current?.scrollIntoView({ block: "start" });
  }, [place, placeGiven]);

  const all = useMemo(() => getCentres(kind, lang), [kind, lang]);
  // The numbers on the provinces follow the chosen country.
  const centres = useMemo(() => (group ? all.filter((c) => c.groups.includes(group)) : all), [all, group]);
  const provinces = centreProvinces(centres, lang);
  const noAddress = centres.filter((c) => c.provinceId === null).length;

  const [provinceText, districtText = ""] = place.split("-");
  const province = place === "" ? null : Number(provinceText);
  const inProvince = centres.filter((c) => province === null || (c.provinceId ?? NO_ADDRESS) === province);
  const district = all.some((c) => c.district === districtText && c.provinceId === province) ? districtText : "";
  const districts = [...new Set(inProvince.map((c) => c.district).filter(Boolean))]
    .map((d) => ({ id: d, name: districtName(d, lang), count: inProvince.filter((c) => c.district === d).length }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, lang));
  const step = province === null ? "province" : province === NO_ADDRESS || district ? "list" : "district";

  const words = loose(query.trim()).split(/\s+/).filter(Boolean);
  const open = step === "list" || (step === "province" && words.length > 0);
  const shown = open
    ? inProvince.filter((c) => (!district || c.district === district) && words.every((word) => loose(c.search).includes(word)))
    : [];

  const provinceName = province === NO_ADDRESS ? t.centresNoAddress : provinces.find((p) => p.id === province)?.name;
  const go = (next: string) => (onPlace ? onPlace(next) : setOwnPlace(next));
  const before = district ? String(province) : "";
  const back = () => (onBack ? onBack(before) : setOwnPlace(before));

  const tile = cn(
    "flex min-h-14 w-full items-center justify-between gap-2 rounded-xl border-2 border-emerald-200 bg-emerald-50/70 px-3 py-2 text-left text-sm font-bold leading-snug text-emerald-950 transition-colors hover:border-emerald-400",
    "outline-none focus-visible:ring-2 focus-visible:ring-primary-dark focus-visible:ring-offset-2 disabled:opacity-50",
  );
  const count = "shrink-0 rounded-full bg-emerald-700 px-2 py-0.5 text-sm font-extrabold text-white";
  const chip = (active: boolean) =>
    cn(
      "min-h-10 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors",
      active ? "border-emerald-700 bg-emerald-700 text-white" : "border-emerald-200 bg-white text-emerald-900 hover:border-emerald-400",
    );

  return (
    <section
      ref={root}
      tabIndex={-1}
      aria-label={kind === "medical" ? t.centresMedicalTitle : t.centresOrientationTitle}
      className="scroll-mt-32 rounded-2xl border-2 border-emerald-200 bg-white p-3.5 shadow-sm outline-none sm:p-4"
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

      {step !== "province" && (
        <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-emerald-50 px-3 py-1 text-sm text-dark">
          <p className="min-w-0 font-bold">
            {[provinceName, district && districtName(district, lang)].filter(Boolean).join(" › ")}
            {group && <span className="block text-xs font-semibold text-dark/70">{TRAINING_GROUPS.find((g) => g.id === group)?.name[lang]}</span>}
          </p>
          <button type="button" onClick={back} className="flex min-h-10 shrink-0 items-center gap-1 font-semibold text-primary-dark underline">
            <ArrowLeft className="size-4" aria-hidden="true" />
            {district ? t.centresChangeDistrict : t.centresChangeProvince}
          </button>
        </div>
      )}

      {step === "province" && kind === "orientation" && (
        <div className="mt-4">
          <p className="text-xs font-semibold text-dark/70">{t.centresCountry}</p>
          <div className="mt-1.5 flex flex-wrap gap-2" role="group" aria-label={t.centresCountry}>
            {[{ id: "", name: { ne: t.hospitalsAll, en: t.hospitalsAll } }, ...TRAINING_GROUPS].map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={group === g.id}
                onClick={() => setGroup(g.id)}
                className={chip(group === g.id)}
              >
                {g.name[lang]} ({g.id ? all.filter((c) => c.groups.includes(g.id)).length : all.length})
              </button>
            ))}
          </div>
        </div>
      )}

      {step === "province" && (
        <>
          <p className="mt-4 text-sm font-bold text-dark">{t.centresChooseProvince}</p>
          <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label={t.hospitalsProvince}>
            {provinces.map((p) => (
              <button key={p.id} type="button" disabled={p.count === 0} onClick={() => go(String(p.id))} className={tile}>
                {p.name}
                <span className={count}>{p.count}</span>
              </button>
            ))}
            {noAddress > 0 && (
              <button type="button" onClick={() => go(String(NO_ADDRESS))} className={tile}>
                {t.centresNoAddress}
                <span className={count}>{noAddress}</span>
              </button>
            )}
          </div>
        </>
      )}

      {step === "district" && (
        <>
          <p className="mt-4 text-sm font-bold text-dark">{districts.length > 0 ? t.centresChooseDistrict : t.centresNone}</p>
          <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-3" role="group" aria-label={t.hospitalsDistrict}>
            {districts.map((d) => (
              <button key={d.id} type="button" onClick={() => go(`${province}-${d.id}`)} className={tile}>
                {d.name}
                <span className={count}>{d.count}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {step !== "district" && (
        <label className="relative mt-3 block">
          <span className="sr-only">{t.centresSearch}</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-emerald-700" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setTyped({ place, query: event.target.value, showAll })}
            placeholder={kind === "medical" ? t.centresSearch : t.centresSearchOrientation}
            autoComplete="off"
            maxLength={80}
            className="w-full rounded-xl border-2 border-emerald-200 bg-white py-2 pr-3 pl-9 text-base text-dark outline-none placeholder:text-dark/50 focus:border-emerald-600"
          />
        </label>
      )}

      {open && (
        <>
          <p aria-live="polite" className="mt-3 text-xs font-semibold text-dark/75">
            {shown.length > 0 ? fill(t.centresCount, { count: shown.length }) : t.centresNone}
          </p>
          {/* Small, close rows, so many institutions fit on one screen (owner, 2026-12-28). */}
          <ul className="mt-1.5 grid gap-1.5 sm:grid-cols-2">
            {(showAll ? shown : shown.slice(0, FIRST)).map((c) => {
              const name = lang === "ne" && c.nameNe ? c.nameNe : c.name;
              return (
                <li key={c.id} className="rounded-lg border border-emerald-200 bg-white px-2.5 py-1.5 text-xs leading-snug text-dark/85">
                  <p className="text-[13px] font-bold break-words text-dark">
                    {name}
                    {c.inNotice && <BadgeCheck className="ml-1 inline size-3.5 text-emerald-700" role="img" aria-label={t.centresInNotice} />}
                  </p>
                  {name !== c.name && <p className="text-[11px] font-semibold break-words text-dark/65">{c.name}</p>}
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-3">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([c.name, c.district, "Nepal"].filter(Boolean).join(", "))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={t.centresMap}
                      className="inline-flex min-h-7 min-w-0 items-center gap-1"
                    >
                      <MapPin className="size-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
                      <span className="underline decoration-dark/30 underline-offset-2">
                        {[c.place, districtName(c.district, lang)].filter(Boolean).join(", ") || t.centresAddressMissing}
                      </span>
                      <span className="sr-only">{t.centresMap}</span>
                    </a>
                    {c.phones.map((p, i) => (
                      <span key={p.text} className="inline-flex min-h-7 items-center gap-1">
                        {i === 0 && <Phone className="size-3.5 shrink-0 text-emerald-700" aria-hidden="true" />}
                        {p.href ? (
                          <a href={p.href} className="py-1 text-[13px] font-bold text-primary-dark underline">
                            {p.text}
                          </a>
                        ) : (
                          p.text
                        )}
                      </span>
                    ))}
                    {c.website && (
                      <a href={c.website} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-7 items-center gap-1 font-semibold text-primary-dark underline">
                        Website <ExternalLink className="size-3" aria-hidden="true" />
                      </a>
                    )}
                  </p>
                  {c.phoneArea && (
                    <p className={cn("mt-0.5 rounded px-1.5 py-0.5 text-[11px]", c.phoneArea.differs ? "bg-amber-50 text-amber-900" : "bg-slate-100 text-dark/80")}>
                      {fill(c.phoneArea.differs ? t.centresPhoneDiffers : t.centresPhoneArea, { area: c.phoneArea.name })}
                    </p>
                  )}
                  {c.groups.length > 0 && (
                    <p className="text-[11px] font-semibold text-primary-dark">
                      {TRAINING_GROUPS.filter((g) => c.groups.includes(g.id)).map((g) => g.name[lang]).join(" · ")}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
          {shown.some((c) => c.inNotice) && (
            <p className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-emerald-800">
              <BadgeCheck className="size-3.5 shrink-0" aria-hidden="true" />= {t.centresInNotice}
            </p>
          )}
          {!showAll && shown.length > FIRST && (
            <button
              type="button"
              onClick={() => setTyped({ place, query, showAll: true })}
              className="mt-3 min-h-12 w-full rounded-xl border-2 border-emerald-700 bg-white px-4 py-2 font-bold text-emerald-800 hover:bg-emerald-50"
            >
              {fill(t.centresShowAll, { count: shown.length })}
            </button>
          )}
        </>
      )}

      <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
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
