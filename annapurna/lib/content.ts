// Stats, team and refund policy. Notices, services and FAQ live in content/.

import type { Localized } from "./i18n";
import { DESTINATIONS } from "./countries";

// Only figures that a visitor can check. Countries: the destinations in the
// home page slider, so the number follows the list. App downloads: the same
// figure as the app page (appStat1), from the owner. TikTok: followers of TIKTOK_URL, seen December 2026.
export const STATS = [
  { icon: "globe-americas", value: DESTINATIONS.length, suffix: "", label: "statCountries" },
  { icon: "download", value: 1500000, suffix: "+", label: "statAppDownloads" },
  { icon: "award", value: 2, suffix: "+", label: "statYears" },
  { icon: "users", value: 19000, suffix: "+", label: "statTikTok" },
] as const;

interface TeamMember {
  name: Localized;
  role: Localized;
  initials: string;
  /** A square photo; without one the card shows the initials. */
  photo?: string;
  accent: "blue" | "teal" | "amber";
}

export const TEAM: TeamMember[] = [
  {
    name: { ne: "सुरज अधिकारी", en: "Suraj Adhikari" },
    role: { ne: "सह-संस्थापक तथा सञ्चालन", en: "Co-founder & Operations" },
    initials: "SA",
    photo: "/images/team/suraj-adhikari-2026.webp",
    accent: "blue",
  },
  {
    name: { ne: "सबिता अधिकारी", en: "Sabita Adhikari" },
    role: { ne: "ग्राहक सम्बन्ध तथा Document को काम", en: "Client Relations & Document Processing" },
    initials: "SA",
    photo: "/images/team/sabita.webp",
    accent: "teal",
  },
];

interface PolicyCard {
  tone: "success" | "warning" | "info";
  badge: Localized;
  text: Localized;
}

/** The owner's notice on documents (2026-12-15), shown by the renewal request and in the refund policy. */
export const DOCS_RESPONSIBILITY: { title: Localized; points: Localized[] } = {
  title: { ne: "महत्त्वपूर्ण सूचना", en: "Important notice" },
  points: [
    {
      ne: "WhatsApp बाट पठाइएका Visa, Agreement र अन्य Document सही र वैध हुनुपर्छ।",
      en: "The visa, agreement and other documents you send on WhatsApp must be correct and valid.",
    },
    {
      ne: "गलत विवरण वा नक्कली Document पठाइएमा त्यसको सम्पूर्ण जिम्मेवारी पठाउने व्यक्ति स्वयंको हुनेछ।",
      en: "If wrong details or fake documents are sent, the person who sent them is fully responsible.",
    },
    {
      ne: "हामी सहजीकरण गर्ने संस्था मात्र हौँ: तपाईंको Document राखेर Online Application गरिदिन्छौँ। स्वीकृति सम्बन्धित सरकारी निकायले दिन्छ।",
      en: "We only facilitate: we apply online with your documents. The approval is given by the government office concerned.",
    },
  ],
};

export const RETURN_POLICY: {
  title: Localized;
  subtitle: Localized;
  before: { title: Localized; text: Localized };
  cards: PolicyCard[];
  afterGovernmentPayment: { title: Localized; text: Localized };
  note: Localized;
} = {
  title: { ne: "Refund Policy — अन्नपूर्ण सेवा प्रा. लि.", en: "Refund Policy — Annapurna Sewa Pvt. Ltd." },
  subtitle: { ne: "पारदर्शी र निष्पक्ष Refund Policy", en: "Transparent and fair refund policy" },
  before: {
    title: { ne: "पैसा पठाउनुअघि", en: "Before you pay" },
    text: {
      ne: "हामी प्रक्रिया, समय र शुल्क पहिल्यै बुझाउँछौँ। तपाईंको काम Renew हो कि नयाँ श्रम, हामीसँग पक्का गर्नुहोस्। सबै बुझेर सहमत भएपछि मात्र पैसा पठाउनुहोस्।",
      en: "We explain the process, the time and the fees first. Check with us whether you need a renewal or a new labour approval. Pay only after you understand and agree.",
    },
  },
  cards: [
    {
      tone: "success",
      badge: { ne: "हाम्रो गल्ती भएमा", en: "Our mistake" },
      text: {
        ne: "सेवा दिँदा हाम्रो Team बाट कुनै गल्ती भएमा Documentation शुल्क (सहजीकरण र परामर्शसहित) पूरै फिर्ता गर्छौं।",
        en: "If our team makes an error while providing a service, we refund our full fee (facilitation, documentation and counselling).",
      },
    },
    {
      tone: "warning",
      badge: { ne: "तपाईं आफैँले काम रोकेमा", en: "You stop the work" },
      text: {
        ne: "पैसा पठाएपछि “पछि गर्छु”, “अन्तैबाट गरेँ” वा “अब गर्दिनँ” भन्नुभएमा रु ४५० काटेर बाँकी रकम फिर्ता हुन्छ।",
        en: "If you pay and then decide to do it later, do it elsewhere, or not do it at all, NPR 450 is deducted and the rest is refunded.",
      },
    },
    {
      tone: "warning",
      badge: { ne: "Renew होइन, नयाँ श्रम रहेछ भने", en: "It is a new approval, not a renewal" },
      text: {
        ne: "नयाँ श्रममा सरकारी नियमअनुसार Medical र Orientation चाहिन्छ, र २ देखि ३ दिन लाग्न सक्छ। यो प्रक्रिया नगर्ने भए, वा गलत जानकारीका कारण काम नभए, रु ४५० काटेर बाँकी रकम फिर्ता हुन्छ।",
        en: "Government rules require a medical and orientation for a new approval, and it can take 2 to 3 days. If you choose not to go through this, or the work fails because of incorrect information, NPR 450 is deducted and the rest is refunded.",
      },
    },
    {
      tone: "info",
      badge: { ne: "फिर्ता गर्ने तरिका", en: "Refund method" },
      text: {
        ne: "रकम जुन खाताबाट Payment भएको हो, त्यही खातामा मात्र फिर्ता हुन्छ।",
        en: "The refund is only sent to the same account the payment came from.",
      },
    },
  ],
  afterGovernmentPayment: {
    title: { ne: "सरकारी System मा रकम तिरिसकेपछि काम रोकेमा", en: "If you stop after the government payment is made" },
    text: {
      ne: "तपाईंका लागि सरकारी System मा तिरिसकेको रकम हामीले फिर्ता गर्न सक्दैनौँ। त्यो रकम र रु ४५० काटेर बाँकी रहे मात्र फिर्ता हुन्छ। सरकारले त्यो रकम फिर्ता दियो भने हामी तपाईंलाई दिन्छौँ। त्यसैले काम रोक्ने भए सकेसम्म चाँडो WhatsApp मा भन्नुहोस्।",
      en: "We cannot refund money already paid into the government system for you. That amount and NPR 450 are deducted, and only what is left is refunded. If the government returns the money, we pass it on to you. So if you want to stop, tell us on WhatsApp as early as you can.",
    },
  },
  note: {
    ne: "रु ४५० परामर्श र सहजीकरणमा दिएको समयको शुल्क हो। Flight Ticket को Refund Airline को नियमअनुसार हुन्छ।",
    en: "The NPR 450 covers the time we spend on advice and facilitation. Flight ticket refunds follow the airline’s rules.",
  },
};

/**
 * The owner's notice (2026-12-20): we only facilitate; the government decides.
 * Numbers checked on dofe.gov.np 2026-12-20: 01-5907659 and 9768998473 (श्रम स्वीकृति शाखा).
 * 1141 is the labour call centre number the site already uses.
 */
export const FACILITATION_NOTICE: {
  title: Localized;
  points: Localized[];
  contactsTitle: Localized;
  contacts: { label: Localized; value: string; tel: string }[];
  tagline: Localized;
} = {
  title: { ne: "📢 महत्त्वपूर्ण सूचना तथा अग्रिम जानकारी", en: "📢 Important notice" },
  points: [
    {
      ne: "अन्नपूर्ण सेवाले वैदेशिक रोजगारीका लागि श्रम स्वीकृति सहजीकरण सेवा मात्र प्रदान गर्दछ। सेवाग्राहीका आवश्यक Document सम्बन्धित निकायमा सोही दिन पठाइन्छ।",
      en: "Annapurna Sewa only provides a facilitation service for foreign employment labour approval. Your documents are sent to the relevant office the same day.",
    },
    {
      ne: "श्रम स्वीकृति जारी गर्ने अन्तिम निर्णय सम्बन्धित सरकारी निकायको हुने भएकाले विभागीय निर्णय, ढिलाइ वा प्राविधिक समस्याका कारण काम सम्पन्न नभएमा अन्नपूर्ण सेवा जिम्मेवार हुने छैन।",
      en: "The final decision to issue labour approval belongs to the government office, so Annapurna Sewa is not responsible if the work is not completed because of a department decision, delay or technical problem.",
    },
    {
      ne: "थप जानकारी, समस्या वा गुनासोका लागि सम्बन्धित निकायमा सम्पर्क गर्नुहोला।",
      en: "For more information, problems or complaints, please contact the relevant office.",
    },
  ],
  contactsTitle: { ne: "सम्पर्क Number:", en: "Contact numbers:" },
  contacts: [
    { label: { ne: "वैदेशिक रोजगार विभाग", en: "Department of Foreign Employment" }, value: "01-5907659", tel: "015907659" },
    { label: { ne: "विभाग, श्रम स्वीकृति शाखा", en: "Department, labour approval branch" }, value: "9768998473", tel: "9768998473" },
    { label: { ne: "श्रम कल सेन्टर", en: "Labour call centre" }, value: "1141", tel: "1141" },
  ],
  tagline: {
    ne: "हामी सहजीकरण गर्छौँ, अन्तिम निर्णय सम्बन्धित निकायको हुन्छ।",
    en: "We facilitate; the final decision belongs to the relevant office.",
  },
};
