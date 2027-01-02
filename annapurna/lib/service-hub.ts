import { PATHS, type Localized } from "./i18n";

export interface HubCard {
  id: string;
  icon: string;
  title: Localized;
  /** One short line. */
  text: Localized;
  /** The service's own full page. Its address never changes. */
  page: keyof typeof PATHS;
}

export interface HubGroup {
  id: string;
  title: Localized;
  tone: "blue" | "emerald" | "indigo" | "orange";
  cards: HubCard[];
}

/**
 * Every service once, in four groups (owner, 2026-12-28). The home page cards and the ☰ menu both show this list,
 * and both open the same three-step window: the service, one question (lib/service-flows.ts), then the answer.
 */
export const SERVICE_HUB: HubGroup[] = [
  {
    id: "shram",
    title: { ne: "श्रम र वैदेशिक रोजगार", en: "Labour approval and foreign jobs" },
    tone: "blue",
    cards: [
      {
        id: "shram-calculator",
        icon: "calculator",
        title: { ne: "श्रम Renew Calculator", en: "Permit Renewal Calculator" },
        text: { ne: "कति समय र शुल्क लाग्छ?", en: "How long and how much?" },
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
    ],
  },
  {
    id: "ssf",
    title: { ne: "सामाजिक सुरक्षा कोष (SSF)", en: "Social Security Fund (SSF)" },
    tone: "emerald",
    cards: [
      {
        id: "ssf-kyc",
        icon: "kyc",
        title: { ne: "SSF KYC", en: "SSF KYC" },
        text: { ne: "KYC Update गर्नुहोस्", en: "Update your KYC" },
        page: "ssf",
      },
      {
        id: "ssf-calculator",
        icon: "ssf",
        title: { ne: "SSF Calculator", en: "SSF Calculator" },
        text: { ne: "कति महिनाको योगदान गर्ने हो?", en: "How many months to pay?" },
        page: "ssf",
      },
      {
        id: "ssf-jamma",
        icon: "pay",
        title: { ne: "SSF मा पैसा जम्मा", en: "Pay into SSF" },
        text: { ne: "कोषको Official Website बाट", en: "On the official website" },
        page: "ssf",
      },
      {
        id: "ssf-aspatal",
        icon: "hospital",
        title: { ne: "SSF अस्पताल खोज्नुहोस्", en: "Find an SSF hospital" },
        text: { ne: "जिल्लाअनुसार, नक्सासहित", en: "By district, with maps" },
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
        id: "police",
        icon: "police",
        title: { ne: "Police Report", en: "Police report" },
        text: { ne: "चाहिने Document हेर्नुहोस्", en: "See the documents" },
        page: "police",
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
        id: "suchana",
        icon: "notices",
        title: { ne: "हाम्रा सूचना", en: "Our notices" },
        text: { ne: "ताजा सूचना पढ्नुहोस्", en: "Read the latest" },
        page: "notices",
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

export const HUB_CARDS = SERVICE_HUB.flatMap((group) => group.cards);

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
  const found = HUB_CARDS.filter((c) => PATHS[c.page].ne === path || PATHS[c.page].en === path);
  return found.length === 1 ? found[0] : undefined;
}
