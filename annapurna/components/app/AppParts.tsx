import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { APP_LINKS } from "@/lib/constants";
import { getDictionary, type Lang } from "@/lib/i18n";

/** The app's store buttons. On the app page and in the three-step window. */
export function AppDownload({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const stores = [
    { url: APP_LINKS.android, label: t.appGetAndroid },
    { url: APP_LINKS.ios, label: t.appGetIos },
  ].filter((s): s is { url: string; label: string } => Boolean(s.url));

  return (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border-l-4 border-red-600 bg-white/95 px-4 py-3 shadow-sm">
          <Image src="/images/rojgar-app-logo.png" alt={t.appLogoAlt} width={48} height={48} priority className="size-12 shrink-0 rounded-full ring-2 ring-red-100" />
          <div className="min-w-0 flex-1">
            <p className="font-bold leading-snug text-dark">{t.appPromoTitle.replace("📱 ", "")}</p>
            <p className="text-sm text-dark/70">{t.appHeroText}</p>
          </div>
          {stores.length > 0 ? (
            <div className="flex w-full flex-wrap gap-2 sm:w-auto">
              {stores.map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-gradient-to-r from-red-600 to-blue-700 px-3 py-1.5 text-sm font-bold text-white shadow-sm">
                  {s.label}
                </a>
              ))}
            </div>
          ) : (
            <p className="w-full rounded-lg bg-amber-50 px-3 py-1.5 text-sm font-semibold text-amber-900">{t.appSearchHint}</p>
          )}
        </div>
  );
}

export function AppFeatures({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const features = [t.appFeature1, t.appFeature2, t.appFeature3, t.appFeature4, t.appFeature5, t.appFeature6, t.appFeature7];

  return (
        <section className="rounded-2xl border border-blue-200 bg-white/90 p-5 shadow-sm">
          <h2 className="text-lg font-bold text-dark">{t.appFeaturesTitle}</h2>
          <ul className="mt-3 space-y-2.5 text-dark/85">
            {features.map((f) => (
              <li key={f} className="flex gap-2">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-green-600" aria-hidden="true" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </section>
  );
}
