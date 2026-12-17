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

/** Short titles for the ☰ menu; each opens the same page as its button on the home page. */
export const MENU_GROUPS: MenuGroup[] = [
  {
    title: { ne: "⭐ मुख्य सेवा", en: "⭐ Main services" },
    items: [
      { page: "shram", icon: "📄", label: { ne: "श्रम नवीकरण र शुल्क", en: "Work permit renewal and fees" } },
      { page: "ssf", icon: "🛡️", label: { ne: "SSF KYC", en: "SSF KYC" } },
      { page: "ssf", hash: "#yogdan", icon: "🧮", label: { ne: "SSF योगदान क्याल्कुलेटर", en: "SSF contribution calculator" } },
      { page: "shramCheck", icon: "🔍", label: { ne: "श्रम भएको छ कि छैन? जाँच्नुहोस्", en: "Check your labour approval" } },
      { page: "police", icon: "👮", label: { ne: "प्रहरी रिपोर्ट", en: "Police report" } },
      { page: "ticket", icon: "✈️", label: { ne: "हवाई टिकट", en: "Flight tickets" } },
    ],
  },
  {
    title: { ne: "🧰 अन्य सेवा", en: "🧰 More services" },
    items: [
      { page: "ssfHospitals", icon: "🏥", label: { ne: "SSF आबद्ध अस्पताल", en: "SSF hospitals" } },
      { page: "embassy", icon: "🏛️", label: { ne: "दूतावासको सम्पर्क", en: "Embassy contacts" } },
      { page: "visa", icon: "🔍", label: { ne: "भिसा सक्कली हो? जाँच्नुहोस्", en: "Check a visa is genuine" } },
      { page: "app", icon: "📱", label: { ne: "वैदेशिक रोजगार एप", en: "Baideshik Rojgar app" } },
      { page: "newShram", icon: "💼", label: { ne: "नयाँ श्रम (पहिलो पटक)", en: "New labour approval" } },
      { page: "medical", icon: "🩺", label: { ne: "मेडिकल र ओरिएन्टेसन केन्द्र", en: "Medical and orientation centres" } },
      { page: "passport", icon: "📘", label: { ne: "पासपोर्ट", en: "Passport" } },
      { page: "licence", icon: "🚗", label: { ne: "ड्राइभिङ लाइसेन्स", en: "Driving licence" } },
    ],
  },
  {
    title: { ne: "📚 जानकारी केन्द्र", en: "📚 Learning centre" },
    items: [
      { page: "official", icon: "📰", label: { ne: "सरकारी सूचना, समाचार र IPO", en: "Government notices and IPOs" } },
      { page: "destinations", icon: "🌏", label: { ne: "श्रम स्वीकृति भएका ११४ गन्तव्य", en: "114 labour-approval destinations" } },
      { page: "notices", icon: "📢", label: { ne: "हाम्रा सूचनाहरू", en: "Our notices" } },
      { page: "reminder", icon: "⏰", label: { ne: "श्रमको म्याद सम्झाउने टुल", en: "Permit expiry reminder" } },
      { page: "ask", icon: "🔎", label: { ne: "प्रश्न खोज्नुहोस्", en: "Search answers" } },
      { page: "faq", icon: "❓", label: { ne: "बारम्बार सोधिने प्रश्न", en: "FAQ" } },
      { page: "fraud", icon: "⚠️", label: { ne: "ठगीबाट बच्नुहोस् र उजुरी", en: "Fraud and complaints" } },
      { page: "welfare", icon: "🤝", label: { ne: "बीमा र सहायता दाबी", en: "Insurance and welfare claims" } },
      { page: "documents", icon: "📜", label: { ne: "नेपालका कागजात", en: "Nepali documents" } },
      { page: "nid", icon: "🪪", label: { ne: "राष्ट्रिय परिचयपत्र", en: "National ID" } },
      { page: "refund", icon: "💰", label: { ne: "रिफन्ड नीति", en: "Refund policy" } },
    ],
  },
  {
    title: { ne: "🏢 अन्नपूर्ण सेवा", en: "🏢 Annapurna Sewa" },
    items: [{ page: "about", icon: "ℹ️", label: { ne: "हाम्रो बारेमा", en: "About us" } }],
  },
];
