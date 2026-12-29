import type { Localized } from "./i18n";

/**
 * The privacy policy, written from what the site really does (checked in the code, 2026-12-17):
 * no accounts, no forms that store data, no tracking cookies, anonymous visitor counts only,
 * customer details only through WhatsApp, and AI Support questions sent to Anthropic. Change this text whenever any of that changes.
 */
export const PRIVACY_UPDATED: Localized = { ne: "पुस १४, २०८३", en: "14 Poush 2083 (29 December 2026)" };

export const PRIVACY_SECTIONS: { title: Localized; points: Localized[] }[] = [
  {
    title: { ne: "Website ले तपाईंको विवरण राख्दैन", en: "This website does not keep your details" },
    points: [
      {
        ne: "यो Website मा खाता खोल्नु, Login गर्नु वा Form भरेर विवरण पठाउनु पर्दैन। तपाईंको नाम, Phone, Passport वा Document Website मा राखिँदैन।",
        en: "There are no accounts, logins or forms that store details. Your name, phone, passport or documents are not kept on this website.",
      },
      {
        ne: "हामी विज्ञापन वा पछ्याउने (tracking) कुकी प्रयोग गर्दैनौँ।",
        en: "We do not use advertising or tracking cookies.",
      },
    ],
  },
  {
    title: { ne: "Calculator र म्याद सम्झाउने टुल", en: "Calculators and the reminder tool" },
    points: [
      {
        ne: "श्रम शुल्क, SSF योगदान र अन्य हिसाब तपाईंकै Mobile वा Computer मा हुन्छन्। तपाईंले लेखेको उमेर, मिति वा अंक कतै पठाइँदैन।",
        en: "The labour fee, SSF contribution and other calculations run on your own phone or computer. The age, dates or numbers you type are not sent anywhere.",
      },
      {
        ne: "श्रमको म्याद सकिने मिति राख्नुभयो भने दिन गन्नका लागि त्यो मिति तपाईंकै Browser मा 1 महिनासम्म रहन्छ। हामीले त्यो देख्दैनौँ। Browser को Data मेटाए त्यो पनि मेटिन्छ।",
        en: "If you enter your permit's expiry date, it stays in your own browser for 1 month to count the days. We cannot see it. Clearing your browser data removes it.",
      },
      {
        ne: "म्याद सम्झाउने टुलले सम्झना तपाईंकै Calendar मा राख्छ। Google Calendar रोज्नुभयो भने त्यो जानकारी Google मा जान्छ, हामीकहाँ आउँदैन।",
        en: "The reminder tool puts the reminders in your own calendar. If you choose Google Calendar, that information goes to Google, not to us.",
      },
    ],
  },
  {
    title: { ne: "भ्रमण संख्या", en: "Visitor counts" },
    points: [
      {
        ne: "कति जनाले कुन Page हेरे भन्ने कुल संख्या मात्र हेर्न Vercel Web Analytics प्रयोग हुन्छ। यसले कुकी राख्दैन र तपाईंलाई व्यक्तिगत रूपमा चिनाउँदैन।",
        en: "We use Vercel Web Analytics only to see how many people visit each page in total. It sets no cookies and does not identify you.",
      },
      {
        ne: "स्वागत सन्देश एकपटक मात्र देखाउन ब्राउजरको अस्थायी मेमोरीमा एउटा सानो चिनो राखिन्छ। ब्राउजर बन्द गर्दा त्यो आफैँ मेटिन्छ।",
        en: "To show the welcome message only once, a small mark is kept in your browser's temporary memory. It is removed when you close the browser.",
      },
    ],
  },
  {
    title: { ne: "अन्नपूर्ण AI सपोर्ट", en: "Annapurna AI Support" },
    points: [
      {
        ne: "AI सपोर्टमा तपाईंले लेखेको कुरा जवाफ बनाउन AI सेवा (Anthropic) मा पठाइन्छ। Passport, Phone जस्ता Number र Email भेटिए पठाउनुअघि System ले लुकाउँछ, तर कृपया त्यस्ता विवरण नलेख्नुहोस्।",
        en: "What you type in AI Support is sent to an AI service (Anthropic) to write the answer. The system hides passport and phone numbers and email addresses it finds first, but please do not type such details.",
      },
      {
        ne: "कुराकानी हामी राख्दैनौँ। Page बन्द गर्दा तपाईंको Browser बाट पनि हट्छ। AI सेवाले आफ्नो नियमअनुसार केही समय राख्न सक्छ।",
        en: "We do not keep the chat. Closing the page removes it from your browser too. The AI service may keep it for some time under its own rules.",
      },
      {
        ne: "दुरुपयोग रोक्न एउटै Internet ठेगानाबाट कति प्रश्न आए भन्ने संख्या मात्र, ठेगाना नखुल्ने गरी, 1 घण्टा राखिन्छ।",
        en: "To prevent misuse, we keep only a count of questions per internet address for 1 hour, in a form that does not show the address.",
      },
    ],
  },
  {
    title: { ne: "WhatsApp र Document", en: "WhatsApp and documents" },
    points: [
      {
        ne: "WhatsApp Button थिच्दा तपाईंको सन्देश WhatsApp मार्फत हाम्रो Number मा आउँछ। त्यसमा WhatsApp (Meta) को आफ्नै Privacy Policy लागू हुन्छ।",
        en: "When you tap a WhatsApp button, your message reaches our number through WhatsApp. WhatsApp's (Meta's) own privacy policy applies to it.",
      },
      {
        ne: "सेवाका लागि पठाउनुभएका Document त्यही कामका लागि मात्र प्रयोग गर्छौँ। सम्बन्धित सरकारी System मा पेस गर्नुपर्ने बाहेक अरू कसैलाई दिँदैनौँ, र काम सकिएपछि मेटाउँछौँ।",
        en: "Documents you send for a service are used only for that work. We do not give them to anyone except the government system the work needs, and we delete them after the work is done.",
      },
      {
        ne: "हामी कहिल्यै Password, OTP Code वा Bank को PIN माग्दैनौँ। कसैले हाम्रो नाममा मागेमा नदिनुहोस्।",
        en: "We never ask for passwords, OTP codes or bank PINs. If anyone asks for them in our name, do not share them.",
      },
    ],
  },
  {
    title: { ne: "अरू Website का Link", en: "Links to other websites" },
    points: [
      {
        ne: "यो Website मा सरकारी र अन्य Official Website का Link छन्। ती Website मा तिनकै Privacy Policy लागू हुन्छ।",
        en: "This website links to government and other official websites. Their own privacy policies apply there.",
      },
    ],
  },
];
