import { getDictionary, type Lang } from "@/lib/i18n";
import { PassportCard } from "@/components/services/PassportCard";
import { ServicePage } from "./ServicePage";

export function PassportPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage
      lang={lang}
      page="passport"
      title={t.passportTitle}
      intro={t.passportPageIntro}
    >
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <PassportCard />
      </div>
    </ServicePage>
  );
}
