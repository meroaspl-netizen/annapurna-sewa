import Link from "next/link";
import { Smartphone } from "lucide-react";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";

/** The home-page band that sends people to the Foreign Employment app page. */
export function AppPromo({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <Link
      href={PATHS.app[lang]}
      className="mt-6 flex items-center gap-4 rounded-2xl bg-gradient-to-r from-red-600 to-blue-700 p-4 text-white shadow-lg transition-transform hover:scale-[1.01] sm:p-5"
    >
      <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-2 ring-white/40">
        <Smartphone className="size-8" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-extrabold leading-snug sm:text-xl">{t.appPromoTitle}</span>
        <span className="mt-0.5 block text-sm text-white/90">{t.appPromoText}</span>
      </span>
      <span className="hidden shrink-0 rounded-xl bg-white px-4 py-2 font-bold text-red-700 sm:block">{t.appPromoButton} →</span>
    </Link>
  );
}
