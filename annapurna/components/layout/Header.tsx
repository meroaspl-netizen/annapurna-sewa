import Image from "next/image";
import Link from "next/link";
import { Globe } from "lucide-react";
import { getDictionary, LANGS, PATHS, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { HEADER_HEIGHT_PX } from "./layoutConstants";
import { SiteMenu } from "./SiteMenu";
import { DateStrip } from "./DateStrip";

/** The brand block is the same Nepali text on both languages (owner, 2026-12-28). */
const BRAND_NAME = { ne: "अन्नपूर्ण सेवा", en: "Annapurna Sewa" } as const;
const TAGLINE = {
  ne: "सही सूचना, सत्य तथ्य र विश्वसनीय सेवाको प्रतिबद्धता।",
  en: "Correct information, true facts, reliable service.",
} as const;
/** Typed out letter by letter below the name; the CSS in globals.css counts its 17 letters. */
const DOMAIN = "annapurnasewa.com";

const LANG_LABELS = { ne: "ने", en: "EN" } as const;

export function Header({ lang, page }: { lang: Lang; page: keyof typeof PATHS }) {
  const t = getDictionary(lang);

  return (
    <>
    <DateStrip />
    <header
      className="sticky top-0 z-50 border-b border-black/5 bg-white/85 backdrop-blur-md"
      style={{ height: HEADER_HEIGHT_PX }}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:h-full sm:gap-4 sm:px-6">
        <Link href={PATHS.home[lang]} className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Image src="/logo.jpg" alt="" width={48} height={48} priority fetchPriority="high" className="size-11 rounded-full max-[359px]:size-9 sm:size-12" />
          <div className="min-w-0 leading-none">
            <p
              lang={lang}
              className={cn(
                "brand-flip whitespace-nowrap font-extrabold leading-[1.3] sm:text-2xl sm:leading-[1.3]",
                lang === "ne" ? "text-xl max-[359px]:text-lg" : "text-[17px] tracking-tight max-[389px]:text-[13px] max-[359px]:text-xs",
              )}
            >
              {BRAND_NAME[lang]}
            </p>
            <p
              className="type-domain text-xs font-semibold leading-4 text-primary-dark max-[359px]:text-[9px] sm:text-sm sm:leading-[15px]"
              aria-hidden="true"
            >
              <span>{DOMAIN}</span>
            </p>
            <p lang={lang} className="mt-0.5 hidden whitespace-nowrap text-[11px] font-medium leading-[1.4] text-slate-600 sm:block">
              {TAGLINE[lang]}
            </p>
          </div>
        </Link>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <Link
            href={PATHS.notices[lang]}
            className="hidden text-sm font-semibold text-dark hover:text-primary-dark md:inline"
          >
            {t.noticesTitle}
          </Link>
          <nav
            aria-label={lang === "ne" ? "भाषा (Language)" : "Language"}
            className="flex items-center gap-0.5 rounded-full border border-black/10 p-0.5 text-[11px] font-semibold sm:pl-2"
          >
            <Globe className="hidden size-3.5 text-muted sm:block" aria-hidden="true" />
            {LANGS.map((option) => (
              <Link
                key={option}
                href={PATHS[page][option]}
                hrefLang={option}
                lang={option}
                title={option === lang ? undefined : t.switchLanguage}
                aria-current={option === lang ? "true" : undefined}
                className={cn(
                  "flex h-6 min-w-7 items-center justify-center rounded-full px-1.5",
                  option === lang ? "bg-primary-dark text-white" : "text-muted hover:bg-black/5",
                )}
              >
                {LANG_LABELS[option]}
              </Link>
            ))}
          </nav>
          <SiteMenu lang={lang} />
        </div>
      </div>
      {/* On phones the tagline needs the full width, so it sits under the name and the menu button. */}
      <p lang={lang} className="truncate px-3 text-[10.5px] font-medium leading-[18px] text-slate-600 sm:hidden">{TAGLINE[lang]}</p>
    </header>
    </>
  );
}
