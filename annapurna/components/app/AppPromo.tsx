import Link from "next/link";
import Image from "next/image";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";

/** The home-page band that sends people to the Foreign Employment app page. */
export function AppPromo({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <Link
      href={PATHS.app[lang]}
      className="mt-6 flex items-center gap-4 rounded-2xl bg-gradient-to-r from-red-600 to-blue-700 p-4 text-white shadow-lg transition-transform hover:scale-[1.01] sm:p-5"
    >
      <Image src="/images/rojgar-app-logo.png" alt={t.appLogoAlt} width={64} height={64} className="size-16 shrink-0 rounded-full ring-2 ring-white/70" />
      <span className="min-w-0 flex-1">
        <span className="block text-lg font-extrabold leading-snug sm:text-xl">{t.appPromoTitle.replace("📱 ", "")}</span>
        <span className="mt-0.5 block text-sm text-white/90">{t.appPromoText}</span>
      </span>
      <span className="hidden shrink-0 rounded-xl bg-white px-4 py-2 font-bold text-red-700 sm:block">{t.appPromoButton} →</span>
    </Link>
  );
}
