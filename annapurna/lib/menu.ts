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
 * The ☰ menu, in the five parts of a worker's journey (owner, 2026-12-17), then the company.
 * Every page of the site is in it once; lib/menu.test.ts checks that nothing is left out.
 * Each item opens the same page as its button on the home page.
 */
export const MENU_GROUPS: MenuGroup[] = [
  {
    title: { ne: "✈️ विदेश जानुअघि", en: "✈️ Before going abroad" },
    items: [
      { page: "newShram", icon: "💼", label: { ne: "नयाँ श्रम (पहिलो पटक)", en: "New labour approval" } },
      { page: "passport", icon: "📘", label: { ne: "पासपोर्ट", en: "Passport" } },
      { page: "police", icon: "👮", label: { ne: "प्रहरी रिपोर्ट", en: "Police report" } },
      { page: "medical", icon: "🩺", label: { ne: "मेडिकल र ओरिएन्टेसन केन्द्र", en: "Medical and orientation centres" } },
      { page: "visa", icon: "🔍", label: { ne: "भिसा सक्कली हो? जाँच्नुहोस्", en: "Check a visa is genuine" } },
      { page: "fraud", icon: "⚠️", label: { ne: "ठगीबाट बच्नुहोस् र उजुरी", en: "Fraud and complaints" } },
      { page: "ticket", icon: "🎫", label: { ne: "हवाई टिकट", en: "Flight tickets" } },
    ],
  },
  {
    title: { ne: "🌍 विदेशमा हुँदा", en: "🌍 While abroad" },
    items: [
      { page: "shram", icon: "📄", label: { ne: "श्रम नवीकरण र शुल्क", en: "Work permit renewal and fees" } },
      { page: "shramCheck", icon: "🔎", label: { ne: "श्रम भएको छ कि छैन? जाँच्नुहोस्", en: "Check your labour approval" } },
      { page: "reminder", icon: "⏰", label: { ne: "श्रमको म्याद सम्झाउने टुल", en: "Permit expiry reminder" } },
      { page: "ssf", icon: "🛡️", label: { ne: "SSF KYC", en: "SSF KYC" } },
      { page: "embassy", icon: "🏛️", label: { ne: "दूतावासको सम्पर्क", en: "Embassy contacts" } },
      { page: "welfare", icon: "🤝", label: { ne: "बीमा र सहायता दाबी", en: "Insurance and welfare claims" } },
    ],
  },
  {
    title: { ne: "🏠 नेपाल फर्केपछि", en: "🏠 Back in Nepal" },
    items: [
      { page: "ssfHospitals", icon: "🏥", label: { ne: "SSF आबद्ध अस्पताल", en: "SSF hospitals" } },
      { page: "documents", icon: "📜", label: { ne: "नेपालका कागजात", en: "Nepali documents" } },
      { page: "nid", icon: "🪪", label: { ne: "राष्ट्रिय परिचयपत्र", en: "National ID" } },
      { page: "licence", icon: "🚗", label: { ne: "ड्राइभिङ लाइसेन्स", en: "Driving licence" } },
    ],
  },
  {
    title: { ne: "📱 डिजिटल सेवा", en: "📱 Digital services" },
    items: [
      { page: "shram", hash: "#shulka", icon: "🧮", label: { ne: "श्रम शुल्क क्याल्कुलेटर", en: "Labour fee calculator" } },
      { page: "ssf", hash: "#yogdan", icon: "🧮", label: { ne: "SSF योगदान क्याल्कुलेटर", en: "SSF contribution calculator" } },
      { page: "ask", icon: "💬", label: { ne: "प्रश्न खोज्नुहोस्", en: "Search answers" } },
      { page: "app", icon: "📲", label: { ne: "वैदेशिक रोजगार एप", en: "Baideshik Rojgar app" } },
    ],
  },
  {
    title: { ne: "📊 सूचना तथा तथ्याङ्क", en: "📊 Notices and data" },
    items: [
      { page: "notices", icon: "📢", label: { ne: "हाम्रा सूचनाहरू", en: "Our notices" } },
      { page: "official", icon: "📰", label: { ne: "सरकारी सूचना, समाचार र IPO", en: "Government notices and IPOs" } },
      { page: "destinations", icon: "🌏", label: { ne: "श्रम स्वीकृति भएका ११४ गन्तव्य", en: "114 labour-approval destinations" } },
      { page: "faq", icon: "❓", label: { ne: "बारम्बार सोधिने प्रश्न", en: "FAQ" } },
    ],
  },
  {
    title: { ne: "🏢 अन्नपूर्ण सेवा", en: "🏢 Annapurna Sewa" },
    items: [
      { page: "about", icon: "ℹ️", label: { ne: "हाम्रो बारेमा", en: "About us" } },
      { page: "refund", icon: "💰", label: { ne: "रिफन्ड नीति", en: "Refund policy" } },
      { page: "privacy", icon: "🔒", label: { ne: "गोपनीयता नीति", en: "Privacy policy" } },
    ],
  },
];
