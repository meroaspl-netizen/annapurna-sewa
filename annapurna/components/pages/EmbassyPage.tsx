import { getDictionary, type Lang } from "@/lib/i18n";
import { EmbassyFinder } from "@/components/embassy/EmbassyFinder";
import { ServicePage } from "./ServicePage";

export function EmbassyPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <ServicePage lang={lang} page="embassy" title={t.embassyTitle} intro={t.embassyPageIntro}>
      <EmbassyFinder />
    </ServicePage>
  );
}
