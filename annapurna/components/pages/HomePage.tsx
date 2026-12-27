import type { Lang } from "@/lib/i18n";
import { buildJsonLd } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { RadioStrip } from "@/components/app/RadioStrip";
import { getNotices, getPopupNotice } from "@/lib/notices";
import { NoticePopup } from "@/components/notice/NoticePopup";
import { NoticeSlider } from "@/components/notice/NoticeSlider";
import { HomeCalculators } from "@/components/services/HomeCalculators";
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
  const popup = getPopupNotice(getNotices(), lang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(lang)) }}
      />
      <WelcomeOverlay />
      {popup && <NoticePopup notice={popup} />}
      <Header lang={lang} page="home" />
      <main>
        <FlagsMarquee />
        <NoticeSlider lang={lang} />
        <HomeCalculators lang={lang} />
        {/* Computers have the radio on the app badge at the right edge. */}
        <div className="mx-auto max-w-3xl px-3 pt-3 sm:px-6 lg:hidden">
          <RadioStrip />
        </div>
        <Hero lang={lang} />
        <PromiseBand lang={lang} />
        <ServiceTiles lang={lang} />
        <DirectorNote lang={lang} />
        <Stats />
        <Team lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
