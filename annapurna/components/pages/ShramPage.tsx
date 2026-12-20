import Link from "next/link";
import { CalendarClock } from "lucide-react";
import { getDictionary, PATHS, type Lang } from "@/lib/i18n";
import { getFaq } from "@/lib/site-content";
import { FeeTable } from "@/components/calculator/FeeTable";
import { DocsResponsibilityNote } from "@/components/ui/DocsResponsibilityNote";
import { FacilitationNotice } from "@/components/ui/FacilitationNotice";
import { FaqAccordion } from "@/components/ui/Disclosure";
import { ServiceBanner } from "@/components/services/ServiceBanner";
import { QuickFeeBox } from "@/components/services/QuickFeeBox";
import { PermitBenefits } from "@/components/services/PermitBenefits";
import { ServicePage } from "./ServicePage";

export function ShramPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage
      lang={lang}
      page="shram"
      title={t.shramPageTitle}
      intro={t.shramPageIntro}
    >
      <div className="mx-auto max-w-5xl lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:px-6 lg:pt-6">
        <ServiceBanner id="shram" className="lg:max-w-none lg:px-0 lg:pt-0" />
        <div>
          <QuickFeeBox className="pt-5 lg:max-w-none lg:px-0 lg:pt-0" />
          <PermitBenefits lang={lang} className="lg:max-w-none lg:px-0 lg:pt-4" />
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-4 pt-4 sm:px-6">
        <Link
          href={PATHS.reminder[lang]}
          className="flex items-center gap-3 rounded-2xl border-2 border-indigo-200 bg-indigo-50/90 p-3 font-semibold text-dark shadow-sm hover:border-indigo-400"
        >
          <CalendarClock className="size-6 shrink-0 text-indigo-700" aria-hidden="true" />
          <span className="flex-1">{t.tileReminderTitle}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div className="mx-auto max-w-xl px-4 py-6 sm:px-6 lg:max-w-5xl">
        <FacilitationNotice lang={lang} />
        <DocsResponsibilityNote lang={lang} className="mt-3" />
      </div>
      <FeeTable lang={lang} />
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:max-w-5xl">
        <h2 className="text-xl font-bold text-dark sm:text-2xl">
          {t.faqTitle}
        </h2>
        <FaqAccordion
          items={[...getFaq("documents", lang), ...getFaq("permit", lang)]}
          groupId="faq-shram"
          className="mt-4"
        />
      </section>
    </ServicePage>
  );
}
