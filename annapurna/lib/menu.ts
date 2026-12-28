import type { Localized, PATHS } from "./i18n";

export interface MenuItem {
  page: keyof typeof PATHS;
  icon: string;
  label: Localized;
  /** A spot on the page, e.g. "#yogdan" for the SSF calculator. */
  hash?: string;
}

export interface MenuGroup {
  title: Localized;
  items: MenuItem[];
}

/**
 * The five parts of a worker's journey (owner, 2026-12-17), in words workers use (owner, 2026-12-17).
 * Every page of the site is in them or in the company group once; lib/menu.test.ts checks that
 * nothing is left out. The home page shows these same groups, so the two never drift apart.
 */
export const JOURNEY_GROUPS: MenuGroup[] = [
  {
    title: { ne: "✈️ विदेश जाने तयारी", en: "✈️ Getting ready to go" },
    items: [
      { page: "newShram", icon: "💼", label: { ne: "पहिलो पटक श्रम स्वीकृति (Labour Approval)", en: "First labour approval" } },
      { page: "passport", icon: "📘", label: { ne: "Passport", en: "Passport" } },
      { page: "police", icon: "👮", label: { ne: "Police Report", en: "Police report" } },
      { page: "medical", icon: "🩺", label: { ne: "Medical र Orientation केन्द्र", en: "Medical and orientation centres" } },
      { page: "visa", icon: "🔍", label: { ne: "Visa सक्कली हो? जाँच्नुहोस्", en: "Check a visa is genuine" } },
      { page: "fraud", icon: "⚠️", label: { ne: "ठगी भयो? उजुरी र बच्ने उपाय", en: "Cheated? Complaints and how to stay safe" } },
      { page: "ticket", icon: "🎫", label: { ne: "Flight Ticket", en: "Flight tickets" } },
    ],
  },
  {
    title: { ne: "🌍 विदेशमा काम गर्दा", en: "🌍 While working abroad" },
    items: [
      { page: "shram", icon: "📄", label: { ne: "श्रम नवीकरण (Renew) र शुल्क", en: "Work permit renewal and fees" } },
      { page: "shramCheck", icon: "🔎", label: { ne: "श्रम भएको छ कि छैन? जाँच्नुहोस्", en: "Check your labour approval" } },
      { page: "reminder", icon: "⏰", label: { ne: "श्रमको म्याद नबिर्सनुहोस्: सम्झना राख्नुहोस्", en: "Never miss your permit expiry: set a reminder" } },
      { page: "ssf", icon: "🛡️", label: { ne: "सामाजिक सुरक्षा कोष (SSF) KYC", en: "Social Security Fund (SSF) KYC" } },
      { page: "embassy", icon: "🏛️", label: { ne: "दूतावासको सम्पर्क", en: "Embassy contacts" } },
      { page: "welfare", icon: "🤝", label: { ne: "दुर्घटना वा मृत्यु भए: बिमा र सहायता", en: "Accident or death: insurance and support" } },
    ],
  },
  {
    title: { ne: "🏠 घर फर्केपछि", en: "🏠 Back home" },
    items: [
      { page: "ssfHospitals", icon: "🏥", label: { ne: "सामाजिक सुरक्षा कोषबाट उपचार हुने अस्पताल", en: "Hospitals for Social Security Fund treatment" } },
      { page: "documents", icon: "📜", label: { ne: "नाता प्रमाणित, विवाह दर्ता र अख्तियारनामा", en: "Relationship, marriage and power of attorney papers" } },
      { page: "nid", icon: "🪪", label: { ne: "राष्ट्रिय परिचयपत्र", en: "National ID" } },
      { page: "licence", icon: "🚗", label: { ne: "Driving License", en: "Driving licence" } },
    ],
  },
  {
    title: { ne: "🧮 आफैँ हिसाब गर्नुहोस्", en: "🧮 Work it out yourself" },
    items: [
      { page: "shram", hash: "#shulka", icon: "🧮", label: { ne: "श्रम Renew गर्न कति खर्च? हिसाब गर्नुहोस्", en: "How much is renewal? Work it out" } },
      { page: "ssf", hash: "#yogdan", icon: "💰", label: { ne: "सामाजिक सुरक्षा कोषमा कति रकम? हिसाब गर्नुहोस्", en: "How much in your Social Security Fund? Work it out" } },
      { page: "ask", icon: "💬", label: { ne: "जे पनि सोध्नुहोस्: उत्तर खोज्नुहोस्", en: "Ask anything: find the answer" } },
      { page: "app", icon: "📲", label: { ne: "वैदेशिक रोजगार App", en: "Baideshik Rojgar app" } },
    ],
  },
  {
    title: { ne: "📢 सूचना र जानकारी", en: "📢 Notices and information" },
    items: [
      { page: "notices", icon: "📢", label: { ne: "हाम्रा सूचनाहरू", en: "Our notices" } },
      { page: "official", icon: "📰", label: { ne: "सरकारी सूचना, समाचार र IPO", en: "Government notices and IPOs" } },
      { page: "destinations", icon: "🌏", label: { ne: "श्रम स्वीकृति भएका ११४ गन्तव्य", en: "114 labour-approval destinations" } },
      { page: "faq", icon: "❓", label: { ne: "धेरैले सोध्ने प्रश्न", en: "Common questions" } },
    ],
  },
];

/** What most people come for, at the top of the ☰ menu so it is one tap away (owner, 2026-12-17). */
export const POPULAR_GROUP: MenuGroup = {
  title: { ne: "⭐ धेरैले खोज्ने", en: "⭐ Most searched" },
  items: [
    { page: "shram", icon: "📄", label: { ne: "श्रम नवीकरण (Renew) र शुल्क", en: "Work permit renewal and fees" } },
    { page: "ssf", icon: "🛡️", label: { ne: "सामाजिक सुरक्षा कोष (SSF) KYC", en: "Social Security Fund (SSF) KYC" } },
    { page: "shramCheck", icon: "🔎", label: { ne: "श्रम भएको छ कि छैन? जाँच्नुहोस्", en: "Check your labour approval" } },
    { page: "police", icon: "👮", label: { ne: "Police Report", en: "Police report" } },
    { page: "ticket", icon: "🎫", label: { ne: "Flight Ticket", en: "Flight tickets" } },
  ],
};

export const COMPANY_GROUP: MenuGroup = {
  title: { ne: "🏢 हाम्रो बारेमा र Policy", en: "🏢 About us and policies" },
  items: [
    { page: "about", icon: "ℹ️", label: { ne: "हाम्रो बारेमा", en: "About us" } },
    { page: "about", hash: "#gunaso", icon: "🗣️", label: { ne: "गुनासो र सुझाव", en: "Complaints and suggestions" } },
    { page: "refund", icon: "💰", label: { ne: "Refund Policy", en: "Refund policy" } },
    { page: "privacy", icon: "🔒", label: { ne: "Privacy Policy", en: "Privacy policy" } },
  ],
};

/** The ☰ menu: the most searched first, then the journey, then the company. */
export const MENU_GROUPS: MenuGroup[] = [POPULAR_GROUP, ...JOURNEY_GROUPS, COMPANY_GROUP];
