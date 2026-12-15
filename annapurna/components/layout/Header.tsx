import Image from "next/image";
import Link from "next/link";
import { Globe } from "lucide-react";
import { getDictionary, LANGS, PATHS, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { HEADER_HEIGHT_PX } from "./layoutConstants";
import { SiteMenu } from "./SiteMenu";
import { DateStrip } from "./DateStrip";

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
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
        <Link href={PATHS.home[lang]} className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Image src="/logo.jpg" alt="" width={48} height={48} priority fetchPriority="high" className="size-11 rounded-full sm:size-12" />
          <div className="min-w-0 leading-none">
            <p className="truncate text-xl font-extrabold leading-tight text-dark sm:text-2xl">{t.businessName}</p>
            <p className="mt-0.5 truncate text-[10px] font-semibold uppercase tracking-[0.1em] text-primary-dark/80 sm:text-xs">
              {t.headerSubName}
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
            aria-label="Language / भाषा"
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
    </header>
    </>
  );
}
