import Link from "next/link";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { MENU_GROUPS } from "@/lib/menu";

/**
 * Every service and guide on the home page, grouped by the five parts of a worker's journey
 * (the same groups and items as the ☰ menu, so the two never drift apart). Small link chips
 * keep it short on a phone: the whole site fits in about one and a half screens.
 */
export function JourneyGroups({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const journeys = MENU_GROUPS.slice(0, 5);

  return (
    <div className="mt-10">
      <h3 className="text-center text-lg font-bold text-dark">{t.journeyTitle}</h3>
      <p className="mx-auto mt-1 max-w-2xl text-center text-sm text-dark/70">{t.journeyIntro}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {journeys.map((group) => (
          <section
            key={group.title.en}
            aria-label={group.title[lang]}
            className="rounded-2xl border border-black/10 bg-white/90 p-3.5 shadow-sm sm:p-4"
          >
            <h4 className="text-base font-bold text-dark">{group.title[lang]}</h4>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <li key={item.page + (item.hash ?? "")}>
                  <Link
                    href={PATHS[item.page][lang] + (item.hash ?? "")}
                    className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1.5 text-[13px] leading-tight font-semibold text-primary-dark hover:border-primary hover:bg-primary/10"
                  >
                    <span aria-hidden="true">{item.icon}</span>
                    {item.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
