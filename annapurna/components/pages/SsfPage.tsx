import Link from "next/link";
import { ArrowRight, Hospital } from "lucide-react";
import { fill, getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { SSF_HOSPITALS } from "@/lib/ssf-hospitals";
import { SsfPayCard } from "@/components/ssf/SsfPayCard";
import { SsfSection } from "@/components/ssf/SsfSection";
import { ServiceBanner } from "@/components/services/ServiceBanner";
import { SsfContributionCalculator } from "@/components/ssf/SsfContributionCalculator";
import { ServicePage } from "./ServicePage";

export function SsfPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage
      lang={lang}
      page="ssf"
      title={t.ssfTitle}
      intro={t.ssfPageIntro}
    >
      <div className="mx-auto max-w-5xl lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:px-6 lg:pt-6">
        <ServiceBanner id="ssf" className="lg:max-w-none lg:px-0 lg:pt-0" />
        <SsfContributionCalculator className="pt-5 lg:max-w-none lg:px-0 lg:pt-0" />
      </div>
      <div className="mx-auto max-w-5xl space-y-5 px-4 pt-5 sm:px-6">
        <SsfPayCard lang={lang} />
        <Link
          href={PATHS.ssfHospitals[lang]}
          className="group flex items-center gap-4 rounded-2xl border-2 border-emerald-300 bg-emerald-50/90 p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md"
        >
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white shadow-md ring-4 ring-white">
            <Hospital className="size-6" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-bold leading-snug text-dark sm:text-lg">{t.hospitalsLinkTitle}</span>
            <span className="mt-0.5 block text-sm text-dark/75">
              {fill(t.hospitalsLinkText, { count: SSF_HOSPITALS.hospitals.length })}
            </span>
          </span>
          <ArrowRight
            className="size-5 shrink-0 text-emerald-800 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
      <SsfSection />
    </ServicePage>
  );
}
