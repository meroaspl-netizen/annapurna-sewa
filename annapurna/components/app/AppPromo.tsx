import Link from "next/link";
import Image from "next/image";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";

/** The home-page band that sends people to the Foreign Employment app page. Small notice style (owner, 2026-12-19). */
export function AppPromo({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <Link
      href={PATHS.app[lang]}
      className="mt-6 flex items-center gap-3 rounded-2xl border-l-4 border-red-600 bg-white/95 px-4 py-3 text-dark shadow-sm transition-transform hover:scale-[1.01]"
    >
      <Image src="/images/rojgar-app-logo.png" alt={t.appLogoAlt} width={48} height={48} className="size-12 shrink-0 rounded-full ring-2 ring-red-100" />
      <span className="min-w-0 flex-1">
        <span className="block font-bold leading-snug">{t.appPromoTitle.replace("📱 ", "")}</span>
        <span className="mt-0.5 block text-sm text-dark/70">{t.appPromoText}</span>
      </span>
      <span className="hidden shrink-0 rounded-lg bg-gradient-to-r from-red-600 to-blue-700 px-3 py-1.5 text-sm font-bold text-white sm:block">{t.appPromoButton} →</span>
    </Link>
  );
}
