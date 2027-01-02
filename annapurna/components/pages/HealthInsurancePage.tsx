import { getDictionary, type Lang } from "@/lib/i18n";
import { HEALTH_INSURANCE_GUIDE } from "@/lib/health-insurance";
import { GuideView } from "@/components/guides/GuideView";
import { ServicePage } from "./ServicePage";

export function HealthInsurancePage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <ServicePage lang={lang} page="healthInsurance" title={t.healthTitle} intro={t.healthPageIntro}>
      <GuideView guide={HEALTH_INSURANCE_GUIDE} />
    </ServicePage>
  );
}
