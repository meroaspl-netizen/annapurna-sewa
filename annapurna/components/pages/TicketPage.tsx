import { getDictionary, type Lang } from "@/lib/i18n";
import { getFaq } from "@/lib/site-content";
import { FlightCard } from "@/components/booking/FlightCard";
import { FaqAccordion } from "@/components/ui/Disclosure";
import { PictureSlider } from "@/components/ui/PictureSlider";
import { TICKET_SLIDES } from "@/lib/ticket-slides";
import { ServicePage } from "./ServicePage";

export function TicketPage({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);

  return (
    <ServicePage
      lang={lang}
      page="ticket"
      title={t.ticketPageTitle}
      intro={t.ticketPageIntro}
    >
      <div className="mx-auto max-w-xl px-4 pb-8 pt-4 sm:px-6 sm:pt-6 lg:grid lg:max-w-5xl lg:grid-cols-2 lg:items-start lg:gap-x-5">
        <PictureSlider
          slides={TICKET_SLIDES.map((slide) => ({ src: slide.src, alt: slide.alt[lang] }))}
          label={t.ticketPageTitle}
          width={1672}
          height={941}
        />
        <div className="pt-5 lg:row-span-2 lg:pt-0">
          <FlightCard />
        </div>
        <section className="pt-8 lg:col-start-1 lg:row-start-2 lg:pt-4">
          <h2 className="text-xl font-bold text-dark sm:text-2xl">
            {t.faqTitle}
          </h2>
          <FaqAccordion
            items={getFaq("flight", lang)}
            groupId="faq-ticket"
            className="mt-4"
          />
        </section>
      </div>
    </ServicePage>
  );
}
