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
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={PATHS.home[lang]} className="flex min-w-0 items-center gap-3">
          <Image src="/logo.jpg" alt="" width={48} height={48} priority fetchPriority="high" className="rounded-full" />
          <div className="min-w-0">
            <p className="truncate text-lg font-bold text-dark sm:text-xl">{t.businessName}</p>
            <p className="hidden truncate text-xs text-muted sm:block">{t.headerTagline}</p>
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
            className="flex items-center gap-1 rounded-full border border-black/10 p-1 text-xs font-semibold sm:pl-2.5"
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
                  "flex h-8 min-w-9 items-center justify-center rounded-full px-2",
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
