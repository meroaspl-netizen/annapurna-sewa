import { Info, MessageCircle, Newspaper } from "lucide-react";
import { getDictionary, type Lang } from "@/lib/i18n";
import { AppDownload, AppFeatures } from "@/components/app/AppParts";
import { RadioStrip } from "@/components/app/RadioStrip";
import { PageSlider } from "@/components/ui/PageSlider";
import { ServicePage } from "./ServicePage";

export function AppPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const stats = [t.appStat1, t.appStat2, t.appStat3, t.appStat4];
  return (
    <ServicePage lang={lang} page="app" title={t.appTitle} intro={t.appPageIntro}>
      <PageSlider page="app" lang={lang} label={t.appTitle} />
      <div className="mx-auto max-w-3xl space-y-5 px-4 py-6 sm:px-6">
        <AppDownload lang={lang} />

        <RadioStrip />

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

        <AppFeatures lang={lang} />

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
