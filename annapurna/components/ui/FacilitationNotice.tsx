import { FACILITATION_NOTICE as N } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";

const toNe = (s: string) => s.replace(/\d/g, (d) => "०१२३४५६७८९".charAt(Number(d)));

/** The owner's facilitation notice (2026-12-20), with the government contact numbers. */
export function FacilitationNotice({ lang, className }: { lang: Lang; className?: string }) {
  return (
    <section
      role="note"
      aria-label={N.title[lang]}
      className={cn("rounded-xl border border-sky-300 bg-sky-50 px-3 py-3 text-xs leading-relaxed text-slate-800 sm:px-4 sm:text-sm", className)}
    >
      <p className="font-bold text-sky-900">{N.title[lang]}</p>
      <div className="mt-1.5 space-y-1">
        {N.points.map((point) => (
          <p key={point.en}>{point[lang]}</p>
        ))}
      </div>
      <p className="mt-2 font-semibold text-sky-900">{N.contactsTitle[lang]}</p>
      <ul className="mt-1 space-y-0.5">
        {N.contacts.map((c) => (
          <li key={c.value}>
            • {c.label[lang]}:{" "}
            <a href={`tel:${c.tel}`} className="font-bold text-sky-800 underline">
              {lang === "ne" ? toNe(c.value) : c.value}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-2 border-t border-sky-200 pt-2 font-semibold text-sky-900">
        {lang === "ne" ? "अन्नपूर्ण सेवा" : "Annapurna Sewa"}: <span className="font-normal italic">{N.tagline[lang]}</span>
      </p>
    </section>
  );
}
