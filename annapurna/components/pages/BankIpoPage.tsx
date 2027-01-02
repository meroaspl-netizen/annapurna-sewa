import { getDictionary, type Lang } from "@/lib/i18n";
import { BANK_GUIDE } from "@/lib/online-form";
import { GuideView } from "@/components/guides/GuideView";
import { ServicePage } from "./ServicePage";

export function BankIpoPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <ServicePage lang={lang} page="bankIpo" title={t.bankIpoTitle} intro={t.bankIpoPageIntro}>
      <GuideView guide={BANK_GUIDE} />
    </ServicePage>
  );
}
