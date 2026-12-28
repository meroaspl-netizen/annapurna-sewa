import type { Localized } from "./i18n";
import type { Guide } from "./guides";

export interface VisaCheckLink {
  label: Localized;
  url: string;
  /** What the worker types into that official page. */
  needs: Localized;
  note?: Localized;
}

/** Official government pages, read on VISA_CHECKED. Countries not listed here are sent to their Nepali embassy. */
export const VISA_CHECKS: Record<string, VisaCheckLink[]> = {
  sa: [
    {
      label: { ne: "साउदी विदेश मन्त्रालय: Visa सोधपुछ", en: "Saudi Ministry of Foreign Affairs: visa inquiry" },
      url: "https://visa.mofa.gov.sa/",
      needs: { ne: "Page को 'استعلام' (सोधपुछ) भागमा Visa Document Number वा Application Number, र ID Number", en: "In the 'استعلام' (inquiry) section: visa document or request number, and an ID number" },
    },
    {
      label: { ne: "Musaned: Visa स्थिति (घरेलु कामदार)", en: "Musaned: visa status (domestic workers)" },
      url: "https://musaned.gov.sa/",
      needs: { ne: "Page को 'الاستعلام عن حالة التأشيرة' (Visa स्थिति) थिच्नुहोस्", en: "Tap 'الاستعلام عن حالة التأشيرة' (visa status inquiry)" },
    },
  ],
  ae: [
    {
      label: { ne: "दुबई अध्यागमन (GDRFA): Visa स्थिति", en: "Dubai immigration (GDRFA): visa status" },
      url: "https://smart.gdrfad.gov.ae/Public_Th/StatusInquiry_New.aspx",
      needs: { ne: "Application वा File Number, Passport Number, राष्ट्रियता र जन्ममिति", en: "Application or file number, passport number, nationality and date of birth" },
      note: { ne: "यो दुबईबाट जारी Visa का लागि मात्र हो। अरू इमिरेट्सको Visa अबुधाबीस्थित नेपाली दूतावासमा जाँच गराउनुहोस्।", en: "For visas issued in Dubai only. For other emirates, ask the Nepali embassy in Abu Dhabi." },
    },
  ],
  om: [
    {
      label: { ne: "ओमान श्रम मन्त्रालय: वर्क परमिट विवरण", en: "Oman Ministry of Labour: work permit details" },
      url: "https://www.mol.gov.om/",
      needs: { ne: "'Quick inquiries' मा सिभिल Number, Passport Number र जन्ममिति", en: "Under 'Quick inquiries': civil number, passport number and date of birth" },
    },
  ],
  ro: [
    {
      label: { ne: "रोमानिया विदेश मन्त्रालय: Visa Sticker जाँच", en: "Romanian Foreign Ministry: visa sticker check" },
      url: "https://eviza.mae.ro/CheckVisaSticker",
      needs: { ne: "Visa Sticker को ९ अङ्कको Number र Passport Number", en: "The 9-digit visa sticker number and passport number" },
    },
  ],
  md: [
    {
      label: { ne: "मोल्डोभा eVisa: Visa जाँच", en: "Moldova eVisa: check a visa" },
      url: "https://evisa.gov.md/check-my-visa/",
      needs: { ne: "Visa Number (अनि देखिएको Code)", en: "The visa number (and the code shown)" },
    },
  ],
};

export const VISA_CHECKED = "2026-12-13";

export const VISA_GUIDE: Guide = {
  alert: {
    title: { ne: "पैसा तिर्नुअघि Visa र श्रम स्वीकृति दुवै जाँच्नुहोस्!", en: "Check the visa and the labour approval before you pay!" },
    text: {
      ne: "Visa को Photo वा PDF नक्कली पनि बनाउन सकिन्छ। तलका सरकारी Website मा आफैँ Number हालेर जाँच्नुहोस्। कसैले पठाएको Link मा होइन, यहाँको Official Link बाट मात्र जाँच्नुहोस्।",
      en: "A visa photo or PDF can be faked. Check it yourself on the government sites below, using these official links, not a link someone sent you.",
    },
  },
  contactsTitle: { ne: "शंका लागे सम्पर्क गर्नुहोस्", en: "If in doubt, contact" },
  contacts: [
    { label: { ne: "वैदेशिक रोजगार विभाग (निःशुल्क)", en: "Department of Foreign Employment (toll-free)" }, value: "1140", href: "tel:1140" },
    { label: { ne: "विभागको कार्यालय, ताहाचल", en: "Department office, Tahachal" }, value: "01-4792671", href: "tel:+97714792671" },
  ],
  sections: [
    {
      title: { ne: "चरण १: नेपालमा श्रम स्वीकृति जाँच्नुहोस् (सबैभन्दा महत्त्वपूर्ण)", en: "Step 1: check the labour approval in Nepal (most important)" },
      points: [
        { ne: "म्यानपावरमार्फत जाँदै हुनुहुन्छ भने त्यो कामको माग (Demand) विभागबाट पूर्व स्वीकृति पाएको हुनुपर्छ। विभागको Website को 'पूर्व श्रम स्वीकृतिको खोजी' मा जाँच्नुहोस्।", en: "If you go through an agency, the job demand must have pre-approval from the department. Check under 'Search Pre Permission Detail' on the department's site." },
        { ne: "श्रम स्वीकृति लिइसकेपछि 'अन्तिम श्रम स्वीकृतिको खोजी' (Passport Search) मा आफ्नो Passport Number हालेर जाँच्नुहोस्।", en: "After you get the labour approval, check it under 'Passport Search' with your passport number." },
        { ne: "पूर्व स्वीकृति नभएको कामका लागि कसैलाई पैसा नदिनुहोस्।", en: "Do not pay anyone for a job that has no pre-approval." },
      ],
      links: [{ label: { ne: "वैदेशिक रोजगार विभागको खोज Page", en: "Department of Foreign Employment search" }, url: "https://foreignjob.dofe.gov.np/" }],
    },
    {
      title: { ne: "Visa ठगीका संकेत", en: "Signs of a visa scam" },
      points: [
        { ne: "Visit वा टुरिस्ट Visa मा गएर काम खोज्न भन्ने", en: "Being told to go on a visit or tourist visa and find work there" },
        { ne: "Visa Number वा कम्पनीको नाम दिन आनाकानी गर्ने", en: "Refusing to give the visa number or the company name" },
        { ne: "Visa जाँच्न आफ्नै Link वा App पठाउने", en: "Sending their own link or app to 'check' the visa" },
        { ne: "युरोपको Visa 'छिटो र पक्का' भनेर ठूलो रकम अग्रिम माग्ने", en: "Asking for a large advance for a 'fast and guaranteed' European visa" },
      ],
      links: [{ label: { ne: "ठगीबाट बच्ने र उजुरी", en: "Avoid fraud and complain" }, url: "/thagi-ujuri" }],
    },
  ],
  sources: ["https://foreignjob.dofe.gov.np/", "https://visa.mofa.gov.sa/", "https://gdrfad.gov.ae/", "https://www.mol.gov.om/", "https://eviza.mae.ro/", "https://evisa.gov.md/"],
  checked: VISA_CHECKED,
};
