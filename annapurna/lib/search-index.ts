// Everything the question search can find, gathered from the same content the
// site already shows. Change a question or a page and the search follows.

import { newShramDocuments, passportDocuments, policeDocuments } from "./document-services";
import { DESTINATIONS } from "./countries";
import { getDictionary, PATHS, type Lang } from "./i18n";
import type { SearchEntry } from "./search";
import { getFaq, PERMIT_DOCUMENTS } from "./site-content";
import { getKycDocuments, getSsfFaq } from "./ssf";
import { getHospitals } from "./ssf-hospitals";

/** A renewal question about the police report or refunds reads best next to that page. */
function pageFor(question: string, fallback: keyof typeof PATHS): keyof typeof PATHS {
  if (/पुलिस|प्रहरी|police/i.test(question)) return "police";
  if (/फिर्ता|refund/i.test(question)) return "refund";
  return fallback;
}

export function getSearchEntries(lang: Lang): SearchEntry[] {
  const t = getDictionary(lang);
  const lines = (items: string[]) => items.join(" · ");
  const faq = (
    items: { question: string; answer: string }[],
    topic: string,
    page: keyof typeof PATHS,
  ): SearchEntry[] =>
    items.map((item) => ({
      kind: "faq",
      title: item.question,
      body: item.answer,
      href: PATHS[page === "shram" ? pageFor(item.question, page) : page][lang],
      topic,
    }));
  const page = (pageKey: keyof typeof PATHS, title: string, body: string): SearchEntry => ({
    kind: "page",
    title,
    body,
    href: PATHS[pageKey][lang],
    topic: t.searchTopicPage,
  });
  const kyc = (status: "married" | "unmarried") => {
    const docs = getKycDocuments(status, lang);
    return [...docs.common, ...docs.extra];
  };

  return [
    ...faq([...getFaq("documents", lang), ...getFaq("permit", lang)], t.faqPermit, "shram"),
    ...faq(getFaq("flight", lang), t.faqFlight, "ticket"),
    ...faq(getSsfFaq(lang), t.faqSsf, "ssf"),
    page(
      "shram",
      t.tileShramTitle,
      `${t.shramPageIntro} ${lines(PERMIT_DOCUMENTS.sameCompany.map((d) => d[lang]))} ${lines(PERMIT_DOCUMENTS.changedCompany.map((d) => d[lang]))} ${DESTINATIONS.map((d) => `${d.name.ne} ${d.name.en}`).join(" ")}`,
    ),
    page(
      "newShram",
      t.tileNewShramTitle,
      `${t.newShramPageIntro} ${lines(newShramDocuments("firstTime", lang))} ${lines(newShramDocuments("changedCountry", lang))}`,
    ),
    page("ticket", t.tileTicketTitle, t.ticketPageIntro),
    page("ssf", t.tileSsfTitle, `${t.ssfPageIntro} ${lines(kyc("married"))} ${lines(kyc("unmarried"))}`),
    page(
      "police",
      t.tilePoliceTitle,
      `${t.policePageIntro} ${lines(policeDocuments("married", lang))} ${t.policeUaeTitle} यूएई दुबई Dubai MOFA मोफा attestation good conduct`,
    ),
    page(
      "passport",
      t.tilePassportTitle,
      `${t.passportPageIntro} ${lines(passportDocuments("renewal", lang))}`,
    ),
    page("refund", t.tileRefundTitle, `${t.refundPageIntro} ${t.tileRefundText}`),
    page("shramCheck", t.tileShramCheckTitle, `${t.shramCheckIntro} श्रम जाँच verify check भेरिफाई स्वीकृति भयो भएको छ कि छैन म्याद validity पासपोर्ट passport स्टिकर sticker`),
    page("reminder", t.tileReminderTitle, `${t.reminderPageIntro} म्याद expiry सकिने मिति कहिले सम्झना reminder`),
    page(
      "welfare",
      t.tileWelfareTitle,
      `${t.welfarePageIntro} ${t.welfareDeadlineText} बीमा insurance क्षतिपूर्ति compensation मृत्यु death दुर्घटना accident अङ्गभङ्ग injury छात्रवृत्ति scholarship शव body कल्याणकारी कोष welfare fund`,
    ),
    page("fraud", t.tileFraudTitle, `${t.fraudPageIntro} ${t.tileFraudText} ठगी fraud scam उजुरी complaint म्यानपावर manpower agency इजाजत licence`),
    page("documents", t.tileDocumentsTitle, `${t.documentsPageIntro} नाता प्रमाणित relationship विवाह दर्ता marriage जन्म दर्ता birth शैक्षिक प्रमाणपत्र certificate MOFA attestation प्रमाणीकरण अख्तियारनामा power of attorney वारेसनामा`),
    page("nid", t.tileNidTitle, `${t.nidPageIntro} राष्ट्रिय परिचयपत्र national ID NID NIN परिचय पत्र`),
    page("healthInsurance", t.healthTitle, `${t.healthPageIntro} स्वास्थ्य बीमा health insurance HIB eportal केवाइसी KYC नवीकरण renew premium अस्पताल hospital उपचार`),
    page("bankIpo", t.bankIpoTitle, `${t.bankIpoPageIntro} बैंक खाता bank account mobile banking मोबाइल बैंकिङ रेमिट्यान्स remittance डिम्याट demat मेरो सेयर mero share आइपिओ IPO`),
    page("returning", t.returningTitle, `${t.returningPageIntro} भन्सार customs महसुल duty सुन gold गहना jewellery मोबाइल mobile phone टिभी TV फर्कने returnee return home तालिम training छात्रवृत्ति scholarship withdraw`),
    page("licence", t.tileLicenceTitle, `${t.licencePageIntro} लाइसेन्स licence license driving ड्राइभिङ सवारी चालक नवीकरण renew`),
    page("medical", t.medicalTitle, `${t.medicalPageIntro} मेडिकल medical health स्वास्थ्य परीक्षण ओरिएन्टेसन orientation अभिमुखीकरण तालिम training जिल्ला district प्रदेश province संस्था institution सूची list`),
    page("about", t.aboutTitle, `${t.aboutPageIntro} ${t.aboutWhoText} about company कम्पनी दर्ता ठेगाना address सम्पर्क contact गुनासो सुझाव complaint suggestion feedback`),
    page("app", t.appTitle, `${t.appPageIntro} ${t.appPromoText} एप app mobile मोबाइल डाउनलोड download CV डिमान्ड demand`),
    page("official", t.tileOfficialTitle, `${t.officialPageIntro} सूचना notice समाचार news IPO आईपीओ सेयर share MeroShare मेरोसेयर विनिमय दर exchange rate रियाल riyal`),
    page("visa", t.tileVisaTitle, `${t.visaPageIntro} भिसा visa सक्कली नक्कली fake genuine check जाँच पूर्व स्वीकृति pre-approval डिमान्ड demand`),
    page("embassy", t.tileEmbassyTitle, `${t.embassyPageIntro} दूतावास embassy हटलाइन hotline राजदूतावास ${DESTINATIONS.map((d) => `${d.name.ne} ${d.name.en}`).join(" ")}`),
    page(
      "ssfHospitals",
      t.hospitalsTitle,
      `${t.hospitalsPageIntro} hospital अस्पताल उपचार ${[...new Set(getHospitals().map((h) => h.district))].join(" ")}`,
    ),
  ];
}
