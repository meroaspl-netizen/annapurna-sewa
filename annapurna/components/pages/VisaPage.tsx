import { getDictionary, type Lang } from "@/lib/i18n";
import { VISA_GUIDE } from "@/lib/visa-check";
import { GuideView } from "@/components/guides/GuideView";
import { VisaCountries } from "@/components/visa/VisaCountries";
import { ServicePage } from "./ServicePage";

export function VisaPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <ServicePage lang={lang} page="visa" title={t.visaTitle} intro={t.visaPageIntro}>
      <GuideView guide={VISA_GUIDE} after={{ 0: <VisaCountries /> }} />
    </ServicePage>
  );
}
