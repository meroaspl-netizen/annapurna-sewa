// What the WhatsApp assistant knows: the Nepali text of this website, gathered from the same
// files the pages use. Change a fee, a notice or a question on the site and the assistant follows.

import { CENTRE_COUNTS } from "@/lib/centres";
import {
  ADDRESS_DISPLAY,
  APP_LINKS,
  BUSINESS_NAME,
  EMAIL,
  FACEBOOK_URL,
  LANDLINE_DISPLAY,
  MAPS_URL,
  PHONE_DISPLAY,
  REGISTRATION_NUMBER,
  SITE_URL,
  TIKTOK_URL,
  WHATSAPP_CHANNEL_URL,
} from "@/lib/constants";
import { RETURN_POLICY } from "@/lib/content";
import { DESTINATIONS } from "@/lib/countries";
import { newShramDocuments, passportDocuments, policeDocuments } from "@/lib/document-services";
import { feeBreakdown, FEE_GROUPS, formatNpr, GOVERNMENT, OUR_FEE_VALUES } from "@/lib/fees";
import { HEALTH_INSURANCE_GUIDE } from "@/lib/health-insurance";
import { BANK_GUIDE, UAE_POLICE_GUIDE } from "@/lib/online-form";
import { RETURNING_GUIDE } from "@/lib/returning-home";
import { DOCUMENTS_GUIDE, FRAUD_GUIDE, LICENCE_GUIDE, MEDICAL_GUIDE, NID_GUIDE, type Guide } from "@/lib/guides";
import { fill, getDictionary, PATHS } from "@/lib/i18n";
import { isCurrent } from "@/lib/notice-date";
import { getNotices } from "@/lib/notices";
import { getFaq, PERMIT_DOCUMENTS, PROCESSING_TIME } from "@/lib/site-content";
import { getKycDocuments, getSsfFaq } from "@/lib/ssf";
import { SSF_CONTRIBUTIONS } from "@/lib/ssf-contribution";
import { VISA_CHECKS, VISA_GUIDE } from "@/lib/visa-check";
import { WELFARE_BENEFITS, WELFARE_CONTACTS, WELFARE_OTHER } from "@/lib/welfare";

const t = getDictionary("ne");

export const pageUrl = (page: keyof typeof PATHS) => `${SITE_URL}${PATHS[page].ne}`;

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");
const qa = (items: { question: string; answer: string }[]) =>
  items.map((item) => `प्रश्न: ${item.question}\nउत्तर: ${item.answer}`).join("\n\n");
const section = (title: string, page: keyof typeof PATHS | null, ...parts: string[]) =>
  [`## ${title}`, page ? `Page: ${pageUrl(page)}` : "", ...parts].filter(Boolean).join("\n");

function guide(source: Guide): string {
  return [
    `${source.alert.title.ne} ${source.alert.text.ne}`,
    ...source.sections.map((s) =>
      [
        `### ${s.title.ne}`,
        list(s.points.map((p) => p.ne)),
        ...(s.links ?? []).map((link) => `- ${link.label.ne}: ${link.url}`),
      ].join("\n"),
    ),
    source.contacts.length ? `### ${source.contactsTitle.ne}\n${list(source.contacts.map((c) => `${c.label.ne}: ${c.value}`))}` : "",
    source.help ? `### ${source.help.title.ne}\n${list(source.help.points.map((p) => p.ne))}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

const rupees = (paisa: number) => `रु ${(paisa / 100).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;

/** Total to pay for a renewal, one line per age group. */
export function feeTable(): string {
  return FEE_GROUPS.map(
    (g) =>
      `- उमेर ${g.label.ne}: कम्पनी उही भए ${formatNpr(g.sameCompany)}, कम्पनी फरक भए ${formatNpr(g.changedCompany)}`,
  ).join("\n");
}

export function renewalDocuments(): string {
  const line = (items: { ne: string }[]) => list(items.map((d) => d.ne));
  return `कम्पनी उही भए:\n${line(PERMIT_DOCUMENTS.sameCompany)}\nकम्पनी फरक भए:\n${line(PERMIT_DOCUMENTS.changedCompany)}`;
}

export function processingTimes(): string {
  return `- कम्पनी उही भए: ${PROCESSING_TIME.sameCompany.ne}\n- कम्पनी फरक वा नयाँ श्रम भए: ${PROCESSING_TIME.changedCompanyOrNew.ne}\n${t.quickTimeForward}\n${t.permitTimeNote}`;
}

/** The owner's words (2026-12-29): everything is done online, customers are not called to the office. */
export const ONLINE_SERVICE = [
  "हाम्रो सेवा Online बाटै हुन्छ, Office आउनु पर्दैन। तपाईं जहाँ हुनुहुन्छ, घर बसेरै WhatsApp मा Document पठाएर काम गराउन सक्नुहुन्छ।",
  "अन्नपूर्ण सेवा निजी \"वैदेशिक रोजगार\" App सँग जोडिएको दर्ता भएको कम्पनी हो। Payment कम्पनीको आधिकारिक Bank खातामा मात्र लिन्छौँ।",
  "हाम्रो Team हरेक दिन बिहान ८ देखि बेलुका ६ बजेसम्म (नेपाली समय) Online हुन्छ। अरू बेला पनि WhatsApp मा सन्देश छोड्न सक्नुहुन्छ।",
  "यो AI सपोर्टबाट जानकारी २४ सै घण्टा पाइन्छ।",
].join("\n");

/** The owner's words (2026-12-29). The account number itself comes only from the team on WhatsApp. */
export const PAYMENT_STEPS = [
  "1. चाहिने Document WhatsApp मा पठाउनुहोस्।",
  "2. हाम्रो Team ले Document जाँचेर जम्मा रकम र कम्पनीको आधिकारिक Bank खाता WhatsApp मै दिन्छ।",
  "3. Payment गरेर रसिद पठाउनुहोस्। Payment भएपछि मात्र प्रक्रिया सुरु हुन्छ।",
  "4. सरकारी राजस्व तिरेपछि हामी तुरुन्तै तपाईंको काम अगाडि बढाउँछौँ।",
].join("\n");

export function officeInfo(): string {
  return [
    `ठेगाना: ${ADDRESS_DISPLAY.ne}`,
    t.footerOfficeHours,
    t.footerOnlineHours,
    `Phone / WhatsApp: ${PHONE_DISPLAY}`,
    `Office Landline (Phone मात्र): ${LANDLINE_DISPLAY}`,
    `Email: ${EMAIL}`,
    `नक्सा: ${MAPS_URL}`,
  ].join("\n");
}

function build(): string {
  const insurance = FEE_GROUPS.map((g) => {
    const same = feeBreakdown(g, "sameCompany");
    return `- ${g.label.ne}: बिमा ${formatNpr(g.insurance)}, सरकारी System मा जम्मा ${formatNpr(same.government)}`;
  }).join("\n");

  return [
    section(
      "हाम्रो परिचय र सम्पर्क",
      "about",
      `अन्नपूर्ण सेवा प्रा. लि. (${BUSINESS_NAME}), दर्ता नं. ${REGISTRATION_NUMBER}`,
      "### Office आउनु पर्छ कि पर्दैन? Online सेवा",
      ONLINE_SERVICE,
      "### काम कसरी सुरु हुन्छ? Payment को प्रक्रिया",
      PAYMENT_STEPS,
      "### ठेगाना र समय",
      officeInfo(),
      `Facebook: ${FACEBOOK_URL}`,
      `TikTok: ${TIKTOK_URL}`,
      `Official WhatsApp Channel: ${WHATSAPP_CHANNEL_URL}`,
      t.bannerNotGovernment,
      t.partnerNote,
      t.aboutWhoText,
      `${t.promiseTitle} ${t.promiseText}`,
    ),
    section(
      t.shramPageTitle,
      "shram",
      `### ${t.permitTotalTitle}: ${t.permitTotal}`,
      feeTable(),
      t.permitTotalNote,
      t.feeChangedMeaning,
      "### रकमको विवरण",
      t.splitIntro,
      insurance,
      fill(t.splitSameForAll, { welfare: GOVERNMENT.welfareFund, ssf: GOVERNMENT.socialSecurity }),
      fill(t.splitOursParts, OUR_FEE_VALUES),
      `${t.splitOnline}: रु ${OUR_FEE_VALUES.online}. ${t.splitOnlineNote}`,
      "### लाग्ने समय",
      processingTimes(),
      t.quickTimeNote,
      "### हामीलाई WhatsApp मा पठाउने Document",
      renewalDocuments(),
      t.shramHolidayNotice,
      qa([...getFaq("permit", "ne"), ...getFaq("documents", "ne")]),
    ),
    section(
      t.newShramTitle,
      "newShram",
      `### ${t.newShramFirst}`,
      t.newShramFirstBefore,
      list(newShramDocuments("firstTime", "ne")),
      `### ${t.newShramChanged}`,
      t.newShramChangedBefore,
      list(newShramDocuments("changedCountry", "ne")),
    ),
    section(t.shramCheckTitle, "shramCheck", t.shramCheckIntro, t.shramCheckStep2, t.shramCheckStep3, t.shramCheckNotice),
    section(t.reminderTitle, "reminder", t.reminderPageIntro),
    section(t.ticketPageTitle, "ticket", t.ticketPageIntro, t.bookNote, qa(getFaq("flight", "ne"))),
    section(t.ssfTitle, "ssf", qa(getSsfFaq("ne"))),
    section(
      t.kycTitle,
      "ssf",
      `### ${t.kycMarried}`,
      list([...getKycDocuments("married", "ne").common, ...getKycDocuments("married", "ne").extra]),
      `### ${t.kycUnmarried}`,
      list([...getKycDocuments("unmarried", "ne").common, ...getKycDocuments("unmarried", "ne").extra]),
      t.kycMatch,
      t.kycPrivacy,
    ),
    section(
      "SSF योगदान: महिनाअनुसार तिर्नुपर्ने रकम",
      "ssf",
      list(SSF_CONTRIBUTIONS.map((c) => `${c.months} महिना: ${rupees(c.net)}${c.discount ? ` (छुट ${rupees(c.discount)})` : ""}`)),
    ),
    section(t.hospitalsTitle, "ssfHospitals", t.hospitalsPageIntro),
    section(
      t.policeTitle,
      "police",
      t.policePageIntro,
      `### ${t.kycMarried}`,
      list(policeDocuments("married", "ne")),
      `### ${t.kycUnmarried}`,
      list(policeDocuments("unmarried", "ne")),
      t.policeSelfHelp,
      guide(UAE_POLICE_GUIDE),
    ),
    section(
      t.passportTitle,
      "passport",
      t.passportPageIntro,
      `### ${t.passportNew}`,
      list(passportDocuments("new", "ne")),
      `### ${t.passportRenewal}`,
      list(passportDocuments("renewal", "ne")),
      t.passportSelfHelp,
    ),
    section(
      RETURN_POLICY.title.ne,
      "refund",
      list([
        `${RETURN_POLICY.before.title.ne}: ${RETURN_POLICY.before.text.ne}`,
        ...RETURN_POLICY.cards.map((c) => `${c.badge.ne}: ${c.text.ne}`),
        `${RETURN_POLICY.afterGovernmentPayment.title.ne}: ${RETURN_POLICY.afterGovernmentPayment.text.ne}`,
        RETURN_POLICY.note.ne,
      ]),
    ),
    section(
      t.medicalTitle,
      "medical",
      t.medicalPageIntro,
      `सूचीमा Medical संस्था ${CENTRE_COUNTS.medical} र Orientation संस्था ${CENTRE_COUNTS.orientation} छन्।`,
      guide(MEDICAL_GUIDE),
    ),
    section(
      t.visaTitle,
      "visa",
      guide(VISA_GUIDE),
      list(
        Object.entries(VISA_CHECKS).flatMap(([code, links]) =>
          links.map((l) => `${DESTINATIONS.find((d) => d.code === code)?.name.ne ?? code}, ${l.label.ne}: ${l.url} (${l.needs.ne})`),
        ),
      ),
    ),
    section(t.fraudTitle, "fraud", guide(FRAUD_GUIDE)),
    section(t.documentsTitle, "documents", guide(DOCUMENTS_GUIDE)),
    section(t.nidTitle, "nid", guide(NID_GUIDE)),
    section(t.healthTitle, "healthInsurance", guide(HEALTH_INSURANCE_GUIDE)),
    section(t.bankIpoTitle, "bankIpo", guide(BANK_GUIDE)),
    section(t.returningTitle, "returning", guide(RETURNING_GUIDE)),
    section(t.licenceTitle, "licence", guide(LICENCE_GUIDE)),
    section(
      t.welfareTitle,
      "welfare",
      t.welfareDirect,
      t.welfareDeadlineText,
      ...WELFARE_BENEFITS.map((b) =>
        [`### ${b.title.ne}`, b.who.ne, b.deadline?.ne ?? "", list(b.documents.map((d) => d.ne))].filter(Boolean).join("\n"),
      ),
      `### ${t.welfareOtherTitle}`,
      list(WELFARE_OTHER.map((o) => o.ne)),
      `### ${t.welfareContactsTitle}`,
      list(WELFARE_CONTACTS.map((c) => `${c.label.ne}: ${c.value}`)),
    ),
    section(
      "नेपाली दूतावास",
      "embassy",
      t.embassyPageIntro,
      "देशअनुसार ठेगाना, Phone र Hotline यही Page मा छ। दूतावासको Number सोधे यो Page पठाउने।",
    ),
    section("गन्तव्य देश", "destinations", t.destPageIntro),
    section("सरकारी सूचना, विनिमय दर र IPO", "official", t.officialPageIntro),
    section(t.appTitle, "app", t.appPageIntro, t.appPromoText, `Android: ${APP_LINKS.android}`, `iPhone: ${APP_LINKS.ios}`),
    section(
      "सूचना",
      "notices",
      ...getNotices().filter((n) => isCurrent(n)).map((n) =>
        [`### ${n.title.ne} (${n.date})`, n.body.ne, list(n.items.ne), n.update ? `के गर्ने: ${n.update.todo.ne} (स्रोत: ${n.update.source.ne})` : "", n.external ? `${n.external.label.ne}: ${n.external.url}` : ""]
          .filter(Boolean)
          .join("\n"),
      ),
    ),
    section("गोपनीयता", "privacy", "हामी कहिल्यै Password, OTP Code वा Bank को PIN माग्दैनौँ। कसैले हाम्रो नाममा मागेमा नदिनुहोस्।"),
  ].join("\n\n");
}

let cached: string | undefined;

export function getKnowledge(): string {
  return (cached ??= build());
}
