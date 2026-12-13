import { getDictionary, type Lang } from "@/lib/i18n";
import { OfficialLinks } from "@/components/official/OfficialLinks";
import { ServicePage } from "./ServicePage";

export function OfficialPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <ServicePage lang={lang} page="official" title={t.officialTitle} intro={t.officialPageIntro}>
      <OfficialLinks lang={lang} />
    </ServicePage>
  );
}
