import type { Lang } from "@/lib/i18n";
import { getHomeNotice, getNotices, toNoticeView } from "@/lib/notices";
import { buildJsonLd } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { NoticeBar } from "@/components/notice/NoticeBar";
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
  const notice = getHomeNotice(getNotices());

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
        {notice && <NoticeBar notice={toNoticeView(notice, lang)} lang={lang} />}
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
