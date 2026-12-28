import { getDictionary, type Lang } from "@/lib/i18n";
import { ShramCheckSteps } from "@/components/shram/ShramCheckSteps";
import { PageSlider } from "@/components/ui/PageSlider";
import { ServicePage } from "./ServicePage";

/** Sends the worker straight to the government site to see their last labour approval. */
export function ShramCheckPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage lang={lang} page="shramCheck" title={t.shramCheckTitle} intro={t.shramCheckIntro}>
      <PageSlider page="shramCheck" lang={lang} label={t.shramCheckTitle} />
      <section className="mx-auto max-w-3xl px-3 pt-6 sm:px-6">
        <ShramCheckSteps lang={lang} />
      </section>
    </ServicePage>
  );
}
