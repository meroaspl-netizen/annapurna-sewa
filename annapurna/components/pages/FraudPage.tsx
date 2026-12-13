import { getDictionary, type Lang } from "@/lib/i18n";
import { FRAUD_GUIDE } from "@/lib/guides";
import { GuideView } from "@/components/guides/GuideView";
import { ServicePage } from "./ServicePage";

export function FraudPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <ServicePage lang={lang} page="fraud" title={t.fraudTitle} intro={t.fraudPageIntro}>
      <GuideView guide={FRAUD_GUIDE} />
    </ServicePage>
  );
}
