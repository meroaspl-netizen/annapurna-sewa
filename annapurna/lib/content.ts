// Stats, team and refund policy. Notices, services and FAQ live in content/.

import type { Localized } from "./i18n";
import { DESTINATIONS } from "./countries";

// Only figures that a visitor can check. Countries: the destinations in the
// home page slider, so the number follows the list. App downloads: Google Play listing of
// Baideshik Rojgar. TikTok: followers of TIKTOK_URL. Both seen December 2026.
export const STATS = [
  { icon: "globe-americas", value: DESTINATIONS.length, suffix: "", label: "statCountries" },
  { icon: "download", value: 1000000, suffix: "+", label: "statAppDownloads" },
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
    role: { ne: "ग्राहक सम्बन्ध तथा कागजात प्रशोधन", en: "Client Relations & Document Processing" },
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

export const RETURN_POLICY: {
  title: Localized;
  subtitle: Localized;
  before: { title: Localized; text: Localized };
  cards: PolicyCard[];
  afterGovernmentPayment: { title: Localized; text: Localized };
  note: Localized;
} = {
  title: { ne: "रिफन्ड नीति — अन्नपूर्ण सेवा प्रा. लि.", en: "Refund Policy — Annapurna Sewa Pvt. Ltd." },
  subtitle: { ne: "पारदर्शी र निष्पक्ष रिफन्ड नीति", en: "Transparent and fair refund policy" },
  before: {
    title: { ne: "पैसा पठाउनुअघि", en: "Before you pay" },
    text: {
      ne: "हामी प्रक्रिया, समय र शुल्क पहिल्यै बुझाउँछौँ। तपाईंको काम नवीकरण हो कि नयाँ श्रम, हामीसँग पक्का गर्नुहोस्। सबै बुझेर सहमत भएपछि मात्र पैसा पठाउनुहोस्।",
      en: "We explain the process, the time and the fees first. Check with us whether you need a renewal or a new labour approval. Pay only after you understand and agree.",
    },
  },
  cards: [
    {
      tone: "success",
      badge: { ne: "हाम्रो गल्ती भएमा", en: "Our mistake" },
      text: {
        ne: "सेवा दिँदा हाम्रो टिमबाट कुनै गल्ती भएमा हाम्रो शुल्क (सहजीकरण, डकुमेन्टेसन र परामर्श) पूरै फिर्ता गर्छौं।",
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
      badge: { ne: "नवीकरण होइन, नयाँ श्रम रहेछ भने", en: "It is a new approval, not a renewal" },
      text: {
        ne: "नयाँ श्रममा सरकारी नियमअनुसार मेडिकल र ओरिएन्टेशन चाहिन्छ, र २ देखि ३ दिन लाग्न सक्छ। यो प्रक्रिया नगर्ने भए, वा गलत जानकारीका कारण काम नभए, रु ४५० काटेर बाँकी रकम फिर्ता हुन्छ।",
        en: "Government rules require a medical and orientation for a new approval, and it can take 2 to 3 days. If you choose not to go through this, or the work fails because of incorrect information, NPR 450 is deducted and the rest is refunded.",
      },
    },
    {
      tone: "info",
      badge: { ne: "फिर्ता गर्ने तरिका", en: "Refund method" },
      text: {
        ne: "रकम जुन खाताबाट भुक्तानी भएको हो, त्यही खातामा मात्र फिर्ता हुन्छ।",
        en: "The refund is only sent to the same account the payment came from.",
      },
    },
  ],
  afterGovernmentPayment: {
    title: { ne: "सरकारी प्रणालीमा रकम तिरिसकेपछि काम रोकेमा", en: "If you stop after the government payment is made" },
    text: {
      ne: "तपाईंका लागि सरकारी प्रणालीमा तिरिसकेको रकम हामीले फिर्ता गर्न सक्दैनौँ। त्यो रकम र रु ४५० काटेर बाँकी रहे मात्र फिर्ता हुन्छ। सरकारले त्यो रकम फिर्ता दियो भने हामी तपाईंलाई दिन्छौँ। त्यसैले काम रोक्ने भए सकेसम्म चाँडो WhatsApp मा भन्नुहोस्।",
      en: "We cannot refund money already paid into the government system for you. That amount and NPR 450 are deducted, and only what is left is refunded. If the government returns the money, we pass it on to you. So if you want to stop, tell us on WhatsApp as early as you can.",
    },
  },
  note: {
    ne: "रु ४५० परामर्श र सहजीकरणमा दिएको समयको शुल्क हो। हवाई टिकटको रिफन्ड एयरलाइन्सको नियमअनुसार हुन्छ।",
    en: "The NPR 450 covers the time we spend on advice and facilitation. Flight ticket refunds follow the airline’s rules.",
  },
};
