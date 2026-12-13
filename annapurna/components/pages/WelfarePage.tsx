import { getDictionary, type Lang } from "@/lib/i18n";
import { WelfareGuide } from "@/components/welfare/WelfareGuide";
import { ServicePage } from "./ServicePage";

export function WelfarePage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <ServicePage lang={lang} page="welfare" title={t.welfareTitle} intro={t.welfarePageIntro}>
      <WelfareGuide />
    </ServicePage>
  );
}
