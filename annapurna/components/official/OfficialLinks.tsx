import { ExternalLink, Info } from "lucide-react";
import { OFFICIAL_GROUPS, OFFICIAL_LINKS_CHECKED } from "@/lib/official-links";
import { fill, getDictionary, type Lang } from "@/lib/i18n";

/** Links to each government office's own notice page, so the news is always their latest, never our copy. */
export function OfficialLinks({ lang, only }: { lang: Lang; only?: number }) {
  const t = getDictionary(lang);

  return (
    <div className={only === undefined ? "mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6" : "space-y-4"}>
      <p className="flex gap-2 rounded-2xl border border-blue-200 bg-blue-50/90 p-4 text-sm text-dark">
        <Info className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
        {t.officialHowTo}
      </p>

      {OFFICIAL_GROUPS.filter((_, index) => only === undefined || index === only).map((group) => (
        <section key={group.title.en} className="rounded-2xl border border-black/10 bg-white/90 p-4 shadow-sm">
          <h2 className="text-lg font-bold text-dark">
            <span aria-hidden="true">{group.icon}</span> {group.title[lang]}
          </h2>
          <ul className="mt-3 space-y-2">
            {group.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-blue-100 bg-white px-3 py-2.5 hover:border-primary"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-primary-dark">{link.name[lang]}</span>
                    <span className="block text-sm text-dark/75">{link.what[lang]}</span>
                    <span className="block break-all text-xs text-muted">{link.url.replace(/^https:\/\//, "").replace(/\/$/, "")}</span>
                  </span>
                  <ExternalLink className="size-4 shrink-0 text-primary" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          {group.note && <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">{group.note[lang]}</p>}
        </section>
      ))}

      <p className="rounded-xl bg-amber-50 px-4 py-3 text-xs text-amber-900">{fill(t.officialChecked, { date: OFFICIAL_LINKS_CHECKED })}</p>
    </div>
  );
}
