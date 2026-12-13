import { getDictionary, type Lang } from "@/lib/i18n";
import { NID_GUIDE } from "@/lib/guides";
import { GuideView } from "@/components/guides/GuideView";
import { ServicePage } from "./ServicePage";

export function NidPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <ServicePage lang={lang} page="nid" title={t.nidTitle} intro={t.nidPageIntro}>
      <GuideView guide={NID_GUIDE} />
    </ServicePage>
  );
}
