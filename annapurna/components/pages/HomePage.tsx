import type { Lang } from "@/lib/i18n";
import { buildJsonLd } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { NoticeSlider } from "@/components/notice/NoticeSlider";
import { QuickFeeBox } from "@/components/services/QuickFeeBox";
import { CalculatorLinks } from "@/components/services/CalculatorLinks";
import { WelcomeOverlay } from "@/components/welcome/WelcomeOverlay";
import { FlagsMarquee } from "@/components/marquee/FlagsMarquee";
import { PromiseBand } from "@/components/hero/PromiseBand";
import { Hero } from "@/components/hero/Hero";
import { ServiceTiles } from "@/components/services/ServiceTiles";
import { Stats } from "@/components/stats/Stats";
import { Team } from "@/components/team/Team";
import { DirectorNote } from "@/components/team/DirectorNote";
import { Footer } from "@/components/footer/Footer";

export function HomePage({ lang }: { lang: Lang }) {

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(lang)) }}
      />
      <WelcomeOverlay />
      <Header lang={lang} page="home" />
      <main>
        <PromiseBand lang={lang} />
        <NoticeSlider lang={lang} />
        <QuickFeeBox className="pt-4" />
        <CalculatorLinks lang={lang} className="pt-2" />
        <FlagsMarquee />
        <Hero lang={lang} />
        <ServiceTiles lang={lang} />
        <DirectorNote lang={lang} />
        <Stats />
        <Team lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
