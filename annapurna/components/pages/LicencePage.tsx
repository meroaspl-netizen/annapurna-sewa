import { getDictionary, type Lang } from "@/lib/i18n";
import { LICENCE_GUIDE } from "@/lib/guides";
import { GuideView } from "@/components/guides/GuideView";
import { ServicePage } from "./ServicePage";

export function LicencePage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <ServicePage lang={lang} page="licence" title={t.licenceTitle} intro={t.licencePageIntro}>
      <GuideView guide={LICENCE_GUIDE} />
    </ServicePage>
  );
}
