import { getDictionary, type Lang } from "@/lib/i18n";
import { MEDICAL_GUIDE } from "@/lib/guides";
import { GuideView } from "@/components/guides/GuideView";
import { CentreFinder } from "@/components/medical/CentreFinder";
import { ServicePage } from "./ServicePage";

export function MedicalPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <ServicePage lang={lang} page="medical" title={t.medicalTitle} intro={t.medicalPageIntro}>
      <GuideView guide={MEDICAL_GUIDE} after={{ 0: <CentreFinder kind="medical" />, 1: <CentreFinder kind="orientation" /> }} />
    </ServicePage>
  );
}
