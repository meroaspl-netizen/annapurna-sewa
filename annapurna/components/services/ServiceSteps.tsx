"use client";

import Image from "next/image";
import Link from "next/link";
import { createElement, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { NewShramChoice, PassportChoice, PoliceChoice } from "@/lib/document-services";
import type { DestinationRegion } from "@/lib/destinations";
import { DOCUMENTS_GUIDE, FRAUD_GUIDE, LICENCE_GUIDE, MEDICAL_GUIDE, NID_GUIDE } from "@/lib/guides";
import { HEALTH_INSURANCE_GUIDE } from "@/lib/health-insurance";
import { BANK_GUIDE, namedGuide, UAE_POLICE_GUIDE } from "@/lib/online-form";
import { RETURNING_GUIDE } from "@/lib/returning-home";
import { PATHS } from "@/lib/i18n";
import { isCurrent } from "@/lib/notice-date";
import type { NoticeView } from "@/lib/notices";
import { getSearchEntries } from "@/lib/search-index";
import { FLOWS, type FlowOption } from "@/lib/service-flows";
import { FORM_RESULT, isRenewalFee, POLICE_FOLDER, RENEWAL_FEE, sevaHash, type HubCard } from "@/lib/service-hub";
import { getFaq } from "@/lib/site-content";
import { getSsfFaq, type MaritalStatus } from "@/lib/ssf";
import { getHospitals, getProvinces, SSF_HOSPITALS } from "@/lib/ssf-hospitals";
import { VISA_GUIDE, VISA_STATUSES, VISA_STATUS_TITLE } from "@/lib/visa-check";
import { AboutCard } from "@/components/about/AboutCard";
import { AppDownload, AppFeatures } from "@/components/app/AppParts";
import { RadioStrip } from "@/components/app/RadioStrip";
import { FlightCard } from "@/components/booking/FlightCard";
import { DestinationFinder } from "@/components/destinations/DestinationFinder";
import { EmbassyFinder } from "@/components/embassy/EmbassyFinder";
import { GuideView } from "@/components/guides/GuideView";
import { CentreFinder } from "@/components/medical/CentreFinder";
import { NoticeBody } from "@/components/notice/NoticeBody";
import { OfficialLinks } from "@/components/official/OfficialLinks";
import { ReturnPolicy } from "@/components/policy/ReturnPolicy";
import { PermitReminder } from "@/components/reminder/PermitReminder";
import { AskSearch } from "@/components/search/AskSearch";
import { ShramCheckSteps } from "@/components/shram/ShramCheckSteps";
import { HospitalFinder } from "@/components/ssf/HospitalFinder";
import { KycCard } from "@/components/ssf/KycCard";
import { SsfContributionCalculator } from "@/components/ssf/SsfContributionCalculator";
import { SsfPayCard } from "@/components/ssf/SsfPayCard";
import { FaqAccordion } from "@/components/ui/Disclosure";
import { FeedbackCard } from "@/components/ui/FeedbackCard";
import { useLang } from "@/components/ui/LangProvider";
import { setHash } from "@/components/ui/useHash";
import { VisaCountries } from "@/components/visa/VisaCountries";
import { VISA_LOOK, VisaPill } from "@/components/visa/VisaPill";
import { WelfareGuide } from "@/components/welfare/WelfareGuide";
import { NewShramCard } from "./NewShramCard";
import { PassportCard } from "./PassportCard";
import { PoliceCard } from "./PoliceCard";
import { QuickFeeBox, RenewalNeeds } from "./QuickFeeBox";
import { optionIcon, withoutEmoji } from "./optionLook";
import { backSeva, openSeva } from "./seva";
import { toneOf } from "./serviceLook";

/** The saved date decides the step, so this replaces the step instead of adding one to go back through. */
const reminderStep = (step: "ask" | "result") =>
  setHash(sevaHash("shram-myad", step === "result" ? FORM_RESULT : undefined), "replace", window.history.state as object | null);

/** Step 2 (one question) and step 3 (its answer) of a service. Every answer is a part the site already had. */
export function ServiceSteps({ card, optionId, place, notices }: { card: HubCard; optionId?: string; place?: string; notices: NoticeView[] }) {
  const { lang, t } = useLang();
  const flow = FLOWS[card.id]!;
  const ask = <h3 className="mb-3 text-lg font-extrabold leading-snug text-dark">{flow.ask[lang]}</h3>;

  if (flow.form === "fee") {
    return isRenewalFee(optionId) ? (
      <>
        <h3 className="mb-2 text-base font-extrabold leading-snug text-dark sm:mb-3 sm:text-lg">{t.quickTitle}</h3>
        <QuickFeeBox inWindow className="max-w-none" />
        <FullPage card={card} />
      </>
    ) : (
      <>
        <h3 className="mb-2 text-base font-extrabold leading-snug text-dark sm:mb-3 sm:text-lg">{flow.ask[lang]}</h3>
        <RenewalNeeds onNext={() => openSeva(card.id, RENEWAL_FEE)} />
      </>
    );
  }
  if (flow.form) {
    const step = optionId === FORM_RESULT ? "result" : "ask";
    return (
      <>
        {step === "ask" && ask}
        <PermitReminder step={step} onStep={reminderStep} />
        {step === "result" && <FullPage card={card} />}
      </>
    );
  }

  const options: FlowOption[] =
    card.id === "suchana"
      ? notices.filter((n) => isCurrent(n)).map((n) => ({ id: n.slug, label: { ne: n.title, en: n.title }, hint: { ne: n.dateLabel, en: n.dateLabel } }))
      : flow.options!;
  const chosen = options.find((o) => o.id === optionId && !o.go);

  if (chosen) {
    return (
      <>
        {!place && (
          <p className="mb-4 flex items-center justify-between gap-3 rounded-xl bg-slate-100 px-3 py-1 text-sm text-dark">
            <span className="min-w-0">
              {t.stepChosen}: <b>{chosen.label[lang]}</b>
            </span>
            <button type="button" onClick={() => backSeva(card.id)} className="min-h-10 shrink-0 font-semibold text-primary-dark underline">
              {t.stepChange}
            </button>
          </p>
        )}
        <Answer card={card} id={chosen.id} place={place} notices={notices} />
        <FullPage card={card} optionId={chosen.id} />
      </>
    );
  }

  const tone = toneOf(card.id);
  // Separate boxes with a round picture, two in a row (owner, 2027-01-02). Countries are many, so three; news titles are long, so those lie down.
  const lying = card.id === "suchana";
  const flags = options.some((o) => o.flag);
  const many = flags || options.length > 4;
  const list = (items: FlowOption[]) => (
      <ul className={cn("grid gap-2.5 sm:gap-3", flow.columns === 3 ? "grid-cols-3" : lying ? "grid-cols-1" : flags ? "grid-cols-3 max-[359px]:grid-cols-2 sm:grid-cols-4" : "grid-cols-2", !flags && flow.columns === 2 && options.length > 2 && "sm:grid-cols-3")}>
        {items.map((option) => (
          <li key={option.id} className={cn(flags ? items.length === 1 && "col-span-full" : !lying && flow.columns !== 3 && "last:odd:col-span-2", !flags && !lying && flow.columns === 2 && "sm:last:odd:col-span-1")}>
            <button
              type="button"
              onClick={() => (option.go ? openSeva(option.go) : openSeva(card.id, option.id))}
              className={cn(
                "glow-border flex h-full w-full items-center rounded-2xl border-2 font-bold leading-snug text-dark shadow-sm transition hover:shadow-md active:scale-[0.98]",
                lying ? "min-h-14 gap-2.5 px-3 py-2 text-left" : cn("min-h-14 flex-col text-center text-balance", many ? "gap-1.5 py-2.5" : "gap-2 py-3", flags ? "px-1" : "px-2"),
                flow.columns === 3 && "justify-center",
                "outline-none focus-visible:ring-2 focus-visible:ring-primary-dark focus-visible:ring-offset-2",
                option.visa ? VISA_LOOK[option.visa].option : tone.option,
              )}
            >
              {!option.flag && flow.columns !== 3 && (
                <span className={cn("flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-white shadow-sm ring-4 ring-white", lying ? "size-9" : many ? "size-10" : "size-12", tone.badge)}>
                  {createElement(optionIcon(card, option), { className: lying ? "size-4.5" : many ? "size-5" : "size-6", "aria-hidden": true })}
                </span>
              )}
              {option.flag && (
                <Image src={`/flags/${option.flag}.svg`} alt="" width={40} height={40} unoptimized className="size-10 shrink-0 rounded-full border border-black/10 object-cover shadow-sm ring-3 ring-white" />
              )}
              <span className={cn("min-w-0 max-w-full break-words", many && !lying ? "text-[13px] sm:text-sm" : "text-sm sm:text-[15px]", lying && "flex-1")}>
                {withoutEmoji(option.label[lang])}
                {option.hint && <span className="mt-0.5 block text-xs font-semibold text-emerald-800">{option.hint[lang]}</span>}
                {option.visa && <VisaPill status={option.visa} lang={lang} className="mx-auto px-1.5 text-[10px] sm:text-[11px]" />}
              </span>
              {lying && <ChevronRight className="size-4 shrink-0 text-dark/50" aria-hidden="true" />}
            </button>
          </li>
        ))}
      </ul>
  );

  if (!options.some((o) => o.visa)) {
    return (
      <>
        {ask}
        {list(options)}
      </>
    );
  }
  return (
    <>
      {ask}
      {VISA_STATUSES.map((status) => (
        <section key={status} className="mb-5">
          <h4 className={cn("mb-2 rounded-lg px-3 py-1.5 text-sm font-bold leading-snug", VISA_LOOK[status].title)}>{VISA_STATUS_TITLE[status][lang]}</h4>
          {list(options.filter((o) => o.visa === status))}
        </section>
      ))}
      {list(options.filter((o) => !o.visa))}
    </>
  );
}

function Answer({ card, id, place, notices }: { card: HubCard; id: string; place?: string; notices: NoticeView[] }): ReactNode {
  const { lang, t } = useLang();
  const section = [Number(id) - 1];

  switch (card.id) {
    case "naya-shram":
      return <NewShramCard only={id as NewShramChoice} />;
    case "shram-janch":
      return <ShramCheckSteps lang={lang} />;
    case "visa":
      return id === "thagi" ? (
        <GuideView guide={VISA_GUIDE} only={[1]} />
      ) : (
        <div className="space-y-4">
          <VisaCountries only={id} />
          <GuideView guide={VISA_GUIDE} only={[0]} />
        </div>
      );
    case "medical":
      return (
        <div className="space-y-4">
          {id !== "3" && (
            <CentreFinder
              key={id}
              kind={id === "1" ? "medical" : "orientation"}
              place={place ?? ""}
              onPlace={(next) => openSeva(card.id, `${id}-${next}`)}
              onBack={(before) => backSeva(card.id, before ? `${id}-${before}` : id)}
            />
          )}
          {!place && <GuideView guide={MEDICAL_GUIDE} only={section} />}
        </div>
      );
    case "gantabya":
      return <DestinationFinder only={id as DestinationRegion["id"]} />;
    case "thagi":
      return <GuideView guide={FRAUD_GUIDE} only={section} />;
    case "ssf-kyc":
      return <KycCard only={id as MaritalStatus} />;
    case "ssf-calculator":
      return <SsfContributionCalculator only={Number(id)} className="max-w-none px-0" />;
    case "ssf-jamma":
      return <SsfPayCard lang={lang} />;
    case "ssf-aspatal":
      return (
        <HospitalFinder
          hospitals={getHospitals()}
          provinces={getProvinces(lang)}
          fetched={SSF_HOSPITALS.fetched}
          only={Number(id)}
        />
      );
    case "police":
      return <PoliceCard only={id as PoliceChoice} />;
    case "passport":
      return <PassportCard only={id as PassportChoice} />;
    case "nid":
      return <GuideView guide={NID_GUIDE} only={section} />;
    case "bank-ipo":
      return <GuideView guide={namedGuide(BANK_GUIDE, section[0]!)} only={section} />;
    case POLICE_FOLDER: {
      const index = id === "uae-mofa" ? 0 : 1;
      return <GuideView guide={namedGuide(UAE_POLICE_GUIDE, index)} only={[index]} />;
    }
    case "ghar-farkanda":
      return <GuideView guide={RETURNING_GUIDE} only={section} />;
    case "swasthya-bima":
      return <GuideView guide={HEALTH_INSURANCE_GUIDE} only={section} />;
    case "license":
      return <GuideView guide={id === "renew" ? LICENCE_GUIDE : { ...LICENCE_GUIDE, help: undefined }} only={id === "renew" ? [0, 1] : [2]} />;
    case "kagajat":
      return <GuideView guide={DOCUMENTS_GUIDE} only={section} />;
    case "sarkari-suchana":
      return <OfficialLinks lang={lang} only={section[0]} />;
    case "ticket":
      return <FlightCard only={id as "one-way" | "return"} />;
    case "dutawas":
      return <EmbassyFinder only={id} />;
    case "bima":
      return <WelfareGuide only={id} />;
    case "app":
      return id === "download" ? <AppDownload lang={lang} /> : id === "features" ? <AppFeatures lang={lang} /> : <RadioStrip />;
    case "suchana":
      return <NoticeBody notice={notices.find((n) => n.slug === id)!} details={t.noticeDetails} labels={{ todo: t.updateTodo, source: t.updateSource, date: t.updateDate, more: t.updateMore }} />;
    case "support":
      switch (id) {
        case "search":
          return <AskSearch entries={getSearchEntries(lang)} />;
        case "gunaso":
          return <FeedbackCard lang={lang} />;
        case "refund":
          return <ReturnPolicy lang={lang} />;
        case "about":
          return <AboutCard lang={lang} />;
        default:
          return (
            <FaqAccordion
              groupId={`step-${id}`}
              items={
                id === "faq-ssf"
                  ? getSsfFaq(lang)
                  : id === "faq-flight"
                    ? getFaq("flight", lang)
                    : [...getFaq("documents", lang), ...getFaq("permit", lang)]
              }
            />
          );
      }
  }
  return null;
}

/** The service's own page keeps everything: pictures, tables and all questions. */
function FullPage({ card, optionId }: { card: HubCard; optionId?: string }) {
  const { lang, t } = useLang();
  const page =
    card.id !== "support" ? card.page : optionId === "search" ? "ask" : optionId === "refund" ? "refund" : optionId?.startsWith("faq") ? "faq" : "about";
  return (
    <Link href={PATHS[page][lang]} data-full="" prefetch={false} className="mt-5 block py-2 text-center text-sm font-semibold text-primary-dark underline">
      {t.stepFullPage} →
    </Link>
  );
}
