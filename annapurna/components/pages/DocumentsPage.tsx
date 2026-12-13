import { getDictionary, type Lang } from "@/lib/i18n";
import { DOCUMENTS_GUIDE } from "@/lib/guides";
import { GuideView } from "@/components/guides/GuideView";
import { ServicePage } from "./ServicePage";

export function DocumentsPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <ServicePage lang={lang} page="documents" title={t.documentsTitle} intro={t.documentsPageIntro}>
      <GuideView guide={DOCUMENTS_GUIDE} />
    </ServicePage>
  );
}
