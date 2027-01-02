import { DESTINATIONS } from "./countries";
import { DESTINATION_REGIONS } from "./destinations";
import { EMBASSIES } from "./embassies";
import { DOCUMENTS_GUIDE, FRAUD_GUIDE, MEDICAL_GUIDE, NID_GUIDE, type Guide } from "./guides";
import { HEALTH_INSURANCE_GUIDE } from "./health-insurance";
import type { Localized } from "./i18n";
import { OFFICIAL_GROUPS } from "./official-links";
import { SSF_CONTRIBUTIONS } from "./ssf-contribution";
import { CENTRE_COUNTS } from "./centres";
import { SSF_HOSPITALS } from "./ssf-hospitals";
import { visaStatus, type VisaStatus } from "./visa-check";
import { WELFARE_BENEFITS } from "./welfare";

export interface FlowOption {
  id: string;
  label: Localized;
  /** A few small words under or beside the label. */
  hint?: Localized;
  flag?: string;
  /** Visa check: what is possible for this country. The list is grouped by it. */
  visa?: VisaStatus;
  /** Opens another service instead of an answer. */
  go?: string;
}

/** The question of a service, answered by tapping an option or filling in a small form. The fee form is one of its card's two options. */
export interface Flow {
  ask: Localized;
  options?: FlowOption[];
  form?: "fee" | "reminder";
  /** Options side by side. Long labels need one column. */
  columns?: 1 | 2 | 3;
}

/** The step 3 name of the small forms, in the address: #seva-shram-calculator-result. */
export const FORM_RESULT = "result";
/** The two titles of the renewal card (owner, 2026-12-30): the time is a notice, the fee opens the form. */
export const RENEWAL_TIME = "samaya";
export const RENEWAL_FEE = "shulka";

const digits = (n: number) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९".charAt(Number(d)));
const plain = (text: string) => text.replace(/^[\d०-९]+\.\s*/, "");
const sections = (guide: Guide): FlowOption[] =>
  guide.sections.map((s, i) => ({ id: String(i + 1), label: { ne: plain(s.title.ne), en: plain(s.title.en) } }));

const MARITAL: FlowOption[] = [
  { id: "married", label: { ne: "विवाहित", en: "Married" } },
  { id: "unmarried", label: { ne: "अविवाहित", en: "Unmarried" } },
];

/** The question of every card in lib/service-hub.ts. The options of "suchana" are the notices themselves, added on screen. */
export const FLOWS: Record<string, Flow> = {
  "shram-calculator": {
    ask: { ne: "के जान्न चाहनुहुन्छ?", en: "What do you want to know?" },
    columns: 1,
    form: "fee",
    options: [
      {
        id: RENEWAL_TIME,
        label: { ne: "⏱️ श्रमको काम हुन कति समय लाग्छ?", en: "⏱️ How long does the renewal take?" },
        hint: { ne: "सूचना हेर्नुहोस्", en: "See the notice" },
      },
      {
        id: RENEWAL_FEE,
        label: { ne: "💰 श्रम शुल्क कति लाग्छ?", en: "💰 What does the renewal cost?" },
        hint: { ne: "जन्म मिति र कम्पनी राखेर हेर्नुहोस्", en: "Enter your date of birth and company" },
      },
    ],
  },
  "naya-shram": {
    ask: { ne: "तपाईंको अवस्था कुन हो?", en: "Which one are you?" },
    columns: 1,
    options: [
      { id: "firstTime", label: { ne: "पहिलो पटक विदेश जाँदै", en: "First time abroad" } },
      { id: "changedCountry", label: { ne: "देश परिवर्तन वा Visit बाट फर्केको", en: "Changing country or back from a visit" } },
    ],
  },
  "shram-janch": {
    ask: { ne: "के थाहा पाउन चाहनुहुन्छ?", en: "What do you want to know?" },
    columns: 1,
    options: [
      { id: "done", label: { ne: "श्रम स्वीकृति भएको छ कि छैन", en: "Whether my labour approval is done" } },
      { id: "left", label: { ne: "म्याद कहिलेसम्म छ", en: "Until when it is valid" } },
      { id: "ssid", label: { ne: "मेरो सामाजिक सुरक्षा कोष ID Number", en: "My Social Security Fund ID number" } },
    ],
  },
  "shram-myad": { ask: { ne: "तपाईंको श्रमको म्याद कहिले सकिन्छ?", en: "When does your permit end?" }, form: "reminder" },
  visa: {
    ask: { ne: "कुन देशको Visa जाँच्ने?", en: "Which country's visa?" },
    columns: 2,
    options: [
      ...DESTINATIONS.map((c) => ({
        id: c.code,
        label: c.name,
        flag: c.code,
        visa: visaStatus(c.code),
      })),
      { id: "thagi", label: { ne: "Visa ठगीका संकेत", en: "Signs of a visa scam" } },
    ],
  },
  medical: { ask: { ne: "के को जानकारी चाहियो?", en: "What do you need?" }, columns: 1, options: sections(MEDICAL_GUIDE).map((option, i) => {
    const count = i === 0 ? CENTRE_COUNTS.medical : i === 1 ? CENTRE_COUNTS.orientation : 0;
    return count ? { ...option, hint: { ne: `${digits(count)} संस्था, प्रदेश र जिल्लाअनुसार`, en: `${count} institutions, by province and district` } } : option;
  }) },
  gantabya: {
    ask: { ne: "कुन महादेशका देश हेर्ने?", en: "Which part of the world?" },
    columns: 2,
    options: DESTINATION_REGIONS.map((r) => ({
      id: r.id,
      label: r.name,
      hint: { ne: `${digits(r.countries.length)} देश`, en: `${r.countries.length} countries` },
    })),
  },
  thagi: { ask: { ne: "के सहयोग चाहियो?", en: "What do you need?" }, columns: 1, options: sections(FRAUD_GUIDE) },
  "ssf-kyc": { ask: { ne: "तपाईंको वैवाहिक अवस्था?", en: "Your marital status?" }, columns: 2, options: MARITAL },
  "ssf-calculator": {
    ask: { ne: "कति महिनाको योगदान गर्ने?", en: "How many months will you pay?" },
    columns: 3,
    options: SSF_CONTRIBUTIONS.map((c) => ({
      id: String(c.months),
      label: { ne: `${digits(c.months)} महिना`, en: c.months === 1 ? "1 month" : `${c.months} months` },
      hint: c.discount > 0 ? { ne: "छुट", en: "discount" } : undefined,
    })),
  },
  "ssf-jamma": {
    ask: { ne: "के गर्न चाहनुहुन्छ?", en: "What do you want to do?" },
    columns: 1,
    options: [
      { id: "tirne", label: { ne: "पैसा जम्मा गर्ने", en: "Pay my contribution" } },
      { id: "herne", label: { ne: "जम्मा भएको रकम हेर्ने", en: "See my balance" } },
      { id: "kati", label: { ne: "कति तिर्ने, पहिले हिसाब गर्ने", en: "First work out how much" }, go: "ssf-calculator" },
      { id: "kyc", label: { ne: "KYC Update गर्न बाँकी छ", en: "My KYC is not updated yet" }, go: "ssf-kyc" },
    ],
  },
  "ssf-aspatal": {
    ask: { ne: "कुन प्रदेशको अस्पताल?", en: "Hospitals in which province?" },
    columns: 2,
    options: SSF_HOSPITALS.provinces.map((p) => {
      const count = SSF_HOSPITALS.hospitals.filter((h) => h.province === p.id).length;
      return { id: String(p.id), label: { ne: p.ne, en: p.en }, hint: { ne: `${digits(count)} अस्पताल`, en: `${count} hospitals` } };
    }),
  },
  police: { ask: { ne: "तपाईंको वैवाहिक अवस्था?", en: "Your marital status?" }, columns: 2, options: MARITAL },
  passport: {
    ask: { ne: "कस्तो Passport चाहियो?", en: "Which one do you need?" },
    columns: 2,
    options: [
      { id: "new", label: { ne: "नयाँ Passport", en: "New passport" } },
      { id: "renewal", label: { ne: "Passport Renew", en: "Renewal" } },
    ],
  },
  nid: { ask: { ne: "के जान्न चाहनुहुन्छ?", en: "What do you want to know?" }, columns: 1, options: sections(NID_GUIDE) },
  "swasthya-bima": { ask: { ne: "स्वास्थ्य बिमाको के काम छ?", en: "What do you need?" }, columns: 1, options: sections(HEALTH_INSURANCE_GUIDE) },
  license: {
    ask: { ne: "License को के काम छ?", en: "What do you need?" },
    columns: 1,
    options: [
      { id: "renew", label: { ne: "License Renew गर्ने", en: "Renew my licence" } },
      { id: "bidesh", label: { ne: "विदेशमा गाडी चलाउने", en: "Drive abroad" } },
    ],
  },
  kagajat: { ask: { ne: "कुन Document को काम हो?", en: "Which document?" }, columns: 1, options: sections(DOCUMENTS_GUIDE) },
  "sarkari-suchana": {
    ask: { ne: "कुन विषयको सूचना?", en: "News about what?" },
    columns: 1,
    options: OFFICIAL_GROUPS.map((g, i) => ({ id: String(i + 1), label: { ne: `${g.icon} ${g.title.ne}`, en: `${g.icon} ${g.title.en}` } })),
  },
  ticket: {
    ask: { ne: "कस्तो Ticket चाहियो?", en: "Which ticket do you need?" },
    columns: 2,
    options: [
      { id: "one-way", label: { ne: "एकतर्फी (One Way)", en: "One way" } },
      { id: "return", label: { ne: "दुईतर्फी (Return)", en: "Return" } },
    ],
  },
  dutawas: {
    ask: { ne: "तपाईं कुन देशमा हुनुहुन्छ?", en: "Which country are you in?" },
    columns: 2,
    options: [
      ...DESTINATIONS.filter((c) => EMBASSIES[c.code]).map((c) => ({ id: c.code, label: c.name, flag: c.code })),
      { id: "aru", label: { ne: "अरू देश", en: "Another country" }, go: "gantabya" },
    ],
  },
  bima: {
    ask: { ne: "के भएको हो?", en: "What happened?" },
    columns: 1,
    options: [
      ...WELFARE_BENEFITS.map((b) => ({ id: b.id, label: b.title })),
      { id: "other", label: { ne: "अरू सहायता", en: "Other support" } },
    ],
  },
  app: {
    ask: { ne: "के गर्न चाहनुहुन्छ?", en: "What do you want to do?" },
    columns: 1,
    options: [
      { id: "download", label: { ne: "App Download गर्ने", en: "Download the app" } },
      { id: "features", label: { ne: "App मा के-के पाइन्छ, हेर्ने", en: "See what the app does" } },
      { id: "radio", label: { ne: "Online Radio सुन्ने", en: "Listen to the online radio" } },
    ],
  },
  suchana: { ask: { ne: "कुन सूचना पढ्ने?", en: "Which notice?" }, columns: 1, options: [] },
  support: {
    ask: { ne: "के सहयोग चाहियो?", en: "How can we help?" },
    columns: 1,
    options: [
      { id: "search", label: { ne: "आफ्नो प्रश्नको उत्तर खोज्ने", en: "Search for an answer" } },
      { id: "faq-permit", label: { ne: "धेरैले सोध्ने प्रश्न: श्रम", en: "Common questions: labour approval" } },
      { id: "faq-flight", label: { ne: "धेरैले सोध्ने प्रश्न: Ticket", en: "Common questions: tickets" } },
      { id: "faq-ssf", label: { ne: "धेरैले सोध्ने प्रश्न: सामाजिक सुरक्षा कोष", en: "Common questions: Social Security Fund" } },
      { id: "gunaso", label: { ne: "गुनासो वा सुझाव दिने", en: "Send a complaint or suggestion" } },
      { id: "refund", label: { ne: "Refund Policy", en: "Refund policy" } },
      { id: "about", label: { ne: "हाम्रो बारेमा", en: "About us" } },
    ],
  },
};
