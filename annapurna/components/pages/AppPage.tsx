import Image from "next/image";
import { CheckCircle2, Info, MessageCircle, Newspaper } from "lucide-react";
import { getDictionary, type Lang } from "@/lib/i18n";
import { APP_LINKS } from "@/lib/constants";
import { RadioStrip } from "@/components/app/RadioStrip";
import { PageSlider } from "@/components/ui/PageSlider";
import { ServicePage } from "./ServicePage";

export function AppPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const features = [t.appFeature1, t.appFeature2, t.appFeature3, t.appFeature4, t.appFeature5, t.appFeature6, t.appFeature7];
  const stats = [t.appStat1, t.appStat2, t.appStat3, t.appStat4];
  const stores = [
    { url: APP_LINKS.android, label: t.appGetAndroid },
    { url: APP_LINKS.ios, label: t.appGetIos },
  ].filter((s): s is { url: string; label: string } => Boolean(s.url));

  return (
    <ServicePage lang={lang} page="app" title={t.appTitle} intro={t.appPageIntro}>
      <PageSlider page="app" lang={lang} label={t.appTitle} />
      <div className="mx-auto max-w-3xl space-y-5 px-4 py-6 sm:px-6">
        {/* A small notice-style band (owner, 2026-12-19: the big card took too much room). */}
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

        <RadioStrip lang={lang} />

        <section className="rounded-2xl border border-blue-200 bg-white/90 p-5 shadow-sm">
          <h2 className="text-lg font-bold text-dark">{t.appAboutTitle}</h2>
          <p className="mt-2 text-dark/85">{t.appAboutText}</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {stats.map((s) => (
              <li key={s} className="rounded-xl bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-900">
                {s}
              </li>
            ))}
          </ul>
        </section>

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

        <section className="rounded-2xl border border-red-200 bg-white/90 p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-bold text-dark">
            <Newspaper className="size-5 text-red-600" aria-hidden="true" />
            {t.appFounderTitle}
          </h2>
          <p className="mt-2 text-dark/85">{t.appFounderText1}</p>
          <p className="mt-2 text-dark/85">{t.appFounderText2}</p>
          <p className="mt-2 font-semibold text-dark">{t.appFounderFollow}</p>
        </section>

        <section className="rounded-2xl border border-green-200 bg-green-50/90 p-5">
          <h2 className="flex items-center gap-2 text-lg font-bold text-dark">
            <MessageCircle className="size-5 text-green-700" aria-hidden="true" />
            {t.appWithUsTitle}
          </h2>
          <p className="mt-2 text-dark/85">{t.appWithUsText}</p>
        </section>

        <p className="flex gap-2 rounded-xl bg-amber-50 px-4 py-3 text-xs text-amber-900">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {t.partnerNote}
        </p>
      </div>
    </ServicePage>
  );
}
