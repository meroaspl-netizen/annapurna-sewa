import { getDictionary, type Lang } from "@/lib/i18n";
import { RETURNING_GUIDE } from "@/lib/returning-home";
import { GuideView } from "@/components/guides/GuideView";
import { ServicePage } from "./ServicePage";

export function ReturningHomePage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <ServicePage lang={lang} page="returning" title={t.returningTitle} intro={t.returningPageIntro}>
      <GuideView guide={RETURNING_GUIDE} />
    </ServicePage>
  );
}
