import { getDictionary, type Lang } from "@/lib/i18n";
import { DestinationFinder } from "@/components/destinations/DestinationFinder";
import { ServicePage } from "./ServicePage";

export function DestinationsPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <ServicePage lang={lang} page="destinations" title={t.destTitle} intro={t.destPageIntro}>
      <DestinationFinder />
    </ServicePage>
  );
}
