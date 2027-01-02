import { PATHS, type Localized } from "./i18n";

export interface HubCard {
  id: string;
  icon: string;
  title: Localized;
  /** One short line. */
  text: Localized;
  /** The service's own full page. Its address never changes. */
  page: keyof typeof PATHS;
  /** Its own colour, when not the group's. */
  tone?: Tone;
  /** Leads to other services; its options are in lib/service-flows.ts. */
  folder?: boolean;
}

export type Tone = "blue" | "emerald" | "indigo" | "orange";

export interface HubGroup {
  id: string;
  title: Localized;
  tone: Tone;
  cards: HubCard[];
  /** Services opened from a folder card of this group. They keep their own links and pages, but have no card of their own. */
  inside?: HubCard[];
}

/** One card for the four labour approval services, one for the four SSF ones (owner, 2027-01-02). Not a start of their ids, so the links stay apart. */
export const SHRAM_FOLDER = "shram-sewa";
export const SSF_FOLDER = "ssf-sewa";
/** The police report and the two UAE papers about it. Its UAE options have their answers here; the Nepal one opens the police card. */
export const POLICE_FOLDER = "prahari-report";

/** The step 3 name of the small form, in the address: #seva-shram-myad-result. */
export const FORM_RESULT = "result";
/**
 * The renewal has two steps of its own (owner, 2027-01-02): the documents and time, then the birth date with the total at once.
 * Links already sent to customers still work: -samaya opens the first, -shulka and -result the second.
 */
export const RENEWAL_FEE = "shulka";
export const isRenewalFee = (optionId?: string) => optionId === RENEWAL_FEE || optionId === FORM_RESULT;

/**
 * Every service once, in three groups (owner, 2026-12-28; SSF joined the first on 2027-01-02). The home page cards and the ☰ menu both show this list,
 * and both open the same three-step window: the service, one question (lib/service-flows.ts), then the answer.
 */
export const SERVICE_HUB: HubGroup[] = [
  {
    id: "shram",
    title: { ne: "श्रम, SSF र वैदेशिक रोजगार", en: "Labour approval, SSF and foreign jobs" },
    tone: "blue",
    cards: [
      {
        id: SHRAM_FOLDER,
        icon: "newShram",
        title: { ne: "श्रम स्वीकृति: नयाँ वा नवीकरण", en: "Labour permit: new or renewal" },
        text: { ne: "Document, समय, शुल्क र म्याद", en: "Documents, time, fee and expiry" },
        page: "shram",
        folder: true,
      },
      {
        id: SSF_FOLDER,
        icon: "ssf",
        title: { ne: "सामाजिक सुरक्षा कोष (SSF)", en: "Social Security Fund (SSF)" },
        text: { ne: "KYC, पैसा जम्मा र अस्पताल", en: "KYC, payments and hospitals" },
        tone: "emerald",
        page: "ssf",
        folder: true,
      },
      {
        id: "suchana",
        icon: "notices",
        title: { ne: "वैदेशिक रोजगार अपडेट", en: "Foreign jobs update" },
        text: { ne: "जरुरी खबर र सूचना", en: "Important news and notices" },
        page: "notices",
      },
      {
        id: "visa",
        icon: "visa",
        title: { ne: "Visa जाँच", en: "Visa check" },
        text: { ne: "Visa सक्कली हो कि होइन?", en: "Is the visa genuine?" },
        page: "visa",
      },
      {
        id: "medical",
        icon: "medical",
        title: { ne: "Medical र Orientation", en: "Medical and orientation" },
        text: { ne: "प्रदेशअनुसार केन्द्र खोज्नुहोस्", en: "Find a centre by province" },
        page: "medical",
      },
      {
        id: "gantabya",
        icon: "destinations",
        title: { ne: "श्रम खुलेका देश", en: "Approved countries" },
        text: { ne: "११४ गन्तव्य देश हेर्नुहोस्", en: "See the 114 destinations" },
        page: "destinations",
      },
      {
        id: "thagi",
        icon: "fraud",
        title: { ne: "ठगी उजुरी", en: "Report fraud" },
        text: { ne: "उजुरी र बच्ने उपाय", en: "Complain and stay safe" },
        page: "fraud",
      },
      {
        id: "bank-ipo",
        icon: "bank",
        title: { ne: "बैंक खाता, MeroShare र IPO", en: "Bank, MeroShare and IPO" },
        text: { ne: "Online Form भर्न सहयोग", en: "Help with online forms" },
        page: "bankIpo",
      },
      {
        id: "ghar-farkanda",
        icon: "returning",
        title: { ne: "विदेशबाट घर फर्कँदा", en: "Coming home from abroad" },
        text: { ne: "भन्सार छुट, SSF को पैसा र छात्रवृत्ति", en: "Customs, SSF money and scholarships" },
        page: "returning",
      },
    ],
    inside: [
      {
        id: "shram-calculator",
        icon: "renew",
        title: { ne: "श्रम नवीकरण", en: "Labour permit renewal" },
        text: { ne: "Document, समय र शुल्क", en: "Documents, time and fee" },
        page: "shram",
      },
      {
        id: "naya-shram",
        icon: "newShram",
        title: { ne: "नयाँ श्रम स्वीकृति", en: "New labour approval" },
        text: { ne: "चाहिने Document हेर्नुहोस्", en: "See the documents" },
        page: "newShram",
      },
      {
        id: "shram-janch",
        icon: "check",
        title: { ne: "श्रम भएको छ कि छैन?", en: "Is your approval done?" },
        text: { ne: "Passport Number ले जाँच्नुहोस्", en: "Check by passport number" },
        page: "shramCheck",
      },
      {
        id: "shram-myad",
        icon: "reminder",
        title: { ne: "श्रमको म्याद सम्झना", en: "Permit expiry reminder" },
        text: { ne: "कति दिन बाँकी छ, हेर्नुहोस्", en: "See the days left" },
        page: "reminder",
      },
      {
        id: "ssf-kyc",
        icon: "kyc",
        title: { ne: "SSF KYC", en: "SSF KYC" },
        text: { ne: "KYC Update गर्नुहोस्", en: "Update your KYC" },
        tone: "emerald",
        page: "ssf",
      },
      {
        id: "ssf-calculator",
        icon: "ssf",
        title: { ne: "SSF Calculator", en: "SSF Calculator" },
        text: { ne: "कति महिनाको योगदान गर्ने हो?", en: "How many months to pay?" },
        tone: "emerald",
        page: "ssf",
      },
      {
        id: "ssf-jamma",
        icon: "pay",
        title: { ne: "SSF मा पैसा जम्मा", en: "Pay into SSF" },
        text: { ne: "कोषको Official Website बाट", en: "On the official website" },
        tone: "emerald",
        page: "ssf",
      },
      {
        id: "ssf-aspatal",
        icon: "hospital",
        title: { ne: "SSF अस्पताल खोज्नुहोस्", en: "Find an SSF hospital" },
        text: { ne: "जिल्लाअनुसार, नक्सासहित", en: "By district, with maps" },
        tone: "emerald",
        page: "ssfHospitals",
      },
    ],
  },
  {
    id: "sarkari",
    title: { ne: "Document र सरकारी सेवा", en: "Documents and government services" },
    tone: "indigo",
    cards: [
      {
        id: POLICE_FOLDER,
        icon: "police",
        title: { ne: "Police Report", en: "Police report" },
        text: { ne: "नेपाल र UAE को", en: "For Nepal and the UAE" },
        page: "police",
        folder: true,
      },
      {
        id: "passport",
        icon: "passport",
        title: { ne: "Passport", en: "Passport" },
        text: { ne: "नयाँ बनाउने वा Renew", en: "New or renewal" },
        page: "passport",
      },
      {
        id: "nid",
        icon: "nid",
        title: { ne: "राष्ट्रिय परिचयपत्र", en: "National ID" },
        text: { ne: "दर्ता र NIN Number", en: "Registration and NIN" },
        page: "nid",
      },
      {
        id: "license",
        icon: "licence",
        title: { ne: "Driving License", en: "Driving licence" },
        text: { ne: "License Renew गर्ने तरिका", en: "How to renew" },
        page: "licence",
      },
      {
        id: "kagajat",
        icon: "documents",
        title: { ne: "नाता, विवाह र अख्तियारनामा", en: "Family papers and attestation" },
        text: { ne: "MOFA प्रमाणीकरणसहित", en: "With MOFA attestation" },
        page: "documents",
      },
      {
        id: "sarkari-suchana",
        icon: "official",
        title: { ne: "सरकारी सूचना र IPO", en: "Government news and IPO" },
        text: { ne: "समाचार र विनिमय दर", en: "News and exchange rates" },
        page: "official",
      },
      {
        id: "swasthya-bima",
        icon: "health",
        title: { ne: "स्वास्थ्य बिमा (सरकारी)", en: "Health insurance (government)" },
        text: { ne: "नयाँ, KYC, Renew र अस्पताल", en: "Join, KYC, renew and hospitals" },
        page: "healthInsurance",
      },
    ],
    inside: [
      {
        id: "police",
        icon: "police",
        title: { ne: "नेपालको Police Report", en: "Nepal police report" },
        text: { ne: "चाहिने Document हेर्नुहोस्", en: "See the documents" },
        page: "police",
      },
    ],
  },
  {
    id: "anya",
    title: { ne: "Ticket र अन्य सेवा", en: "Tickets and other services" },
    tone: "orange",
    cards: [
      {
        id: "ticket",
        icon: "ticket",
        title: { ne: "Flight Ticket", en: "Flight ticket" },
        text: { ne: "नेपाली रुपैयाँमा Booking", en: "Book in Nepali rupees" },
        page: "ticket",
      },
      {
        id: "dutawas",
        icon: "embassy",
        title: { ne: "नेपाली दूतावास", en: "Nepali embassies" },
        text: { ne: "ठेगाना र Phone Number", en: "Addresses and phones" },
        page: "embassy",
      },
      {
        id: "bima",
        icon: "welfare",
        title: { ne: "बिमा र सहायता", en: "Insurance and support" },
        text: { ne: "दुर्घटना वा मृत्यु भएमा", en: "After accident or death" },
        page: "welfare",
      },
      {
        id: "app",
        icon: "app",
        title: { ne: "वैदेशिक रोजगार App", en: "Baideshik Rojgar app" },
        text: { ne: "App Download गर्नुहोस्", en: "Download the app" },
        page: "app",
      },
      {
        id: "support",
        icon: "support",
        title: { ne: "सोध्नुहोस् (FAQ / Support)", en: "Ask us (FAQ / Support)" },
        text: { ne: "उत्तर, गुनासो र Refund", en: "Answers, complaints, refunds" },
        page: "ask",
      },
    ],
  },
];

export const HUB_CARDS = SERVICE_HUB.flatMap((group) => [...group.cards, ...(group.inside ?? [])]);

/** The part of the address that opens a service at its question, or at one answer: #seva-police, #seva-police-married. */
export const sevaHash = (cardId: string, optionId?: string) => `#seva-${cardId}${optionId ? `-${optionId}` : ""}`;

/** "1-3-Kathmandu": the medical and orientation lists go on to a province (0 = no address listed) and a district. */
const PLACED = /^([12])-(0|[1-7](?:-[A-Za-z]+)?)$/;

export function parseSevaHash(hash: string): { card: HubCard; optionId?: string; place?: string } | null {
  if (!hash.startsWith("seva-")) return null;
  const rest = hash.slice(5);
  const card = HUB_CARDS.find((c) => rest === c.id || rest.startsWith(`${c.id}-`));
  if (!card) return null;
  const optionId = rest.slice(card.id.length + 1) || undefined;
  const placed = card.id === "medical" ? optionId?.match(PLACED) : null;
  return placed ? { card, optionId: placed[1], place: placed[2] } : { card, optionId };
}

/** The one service whose full page is at this path, so links inside the window stay in the window. */
export function cardForPath(path: string): HubCard | undefined {
  const found = HUB_CARDS.filter((c) => !c.folder && (PATHS[c.page].ne === path || PATHS[c.page].en === path));
  return found.length === 1 ? found[0] : undefined;
}
