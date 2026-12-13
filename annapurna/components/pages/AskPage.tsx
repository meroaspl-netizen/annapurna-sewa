import { getDictionary, type Lang } from "@/lib/i18n";
import { getSearchEntries } from "@/lib/search-index";
import { AskSearch } from "@/components/search/AskSearch";
import { ServicePage } from "./ServicePage";

export function AskPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage lang={lang} page="ask" title={t.askTitle} intro={t.askPageIntro}>
      <AskSearch entries={getSearchEntries(lang)} />
    </ServicePage>
  );
}
