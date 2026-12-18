import Image from "next/image";
import { CheckCircle2, Info, MessageCircle } from "lucide-react";
import { getDictionary, type Lang } from "@/lib/i18n";
import { APP_LINKS } from "@/lib/constants";
import { PageSlider } from "@/components/ui/PageSlider";
import { ServicePage } from "./ServicePage";

export function AppPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const features = [t.appFeature1, t.appFeature2, t.appFeature3, t.appFeature4, t.appFeature5];
  const stores = [
    { url: APP_LINKS.android, label: t.appGetAndroid },
    { url: APP_LINKS.ios, label: t.appGetIos },
  ].filter((s): s is { url: string; label: string } => Boolean(s.url));

  return (
    <ServicePage lang={lang} page="app" title={t.appTitle} intro={t.appPageIntro}>
      <PageSlider page="app" lang={lang} label={t.appTitle} />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-br from-red-600 to-blue-700 p-6 text-white shadow-lg">
          <div className="flex items-center gap-4">
            <Image src="/images/rojgar-app-logo.png" alt={t.appLogoAlt} width={96} height={96} priority className="size-20 shrink-0 rounded-full ring-4 ring-white/70 sm:size-24" />
            <p className="text-xl font-extrabold leading-snug sm:text-2xl">{t.appPromoTitle.replace("📱 ", "")}</p>
          </div>
          <p className="mt-3 text-white/90">{t.appHeroText}</p>
          {stores.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-3">
              {stores.map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-white px-5 py-2.5 font-bold text-red-700 shadow">
                  {s.label}
                </a>
              ))}
            </div>
          ) : (
            <p className="mt-4 inline-block rounded-xl bg-white/15 px-4 py-2 text-sm font-semibold">{t.appSearchHint}</p>
          )}
        </div>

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
