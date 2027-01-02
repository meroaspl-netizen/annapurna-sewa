import type { Guide } from "./guides";

const PORTAL = "https://eportal.hib.gov.np";
const BOARD = "https://hib.gov.np";

/** The portal refused connections on 2027-01-02, for the owner too. True at any time, so it can stay when the portal is back. */
const PORTAL_DOWN = {
  ne: "सरकारी Portal कहिलेकाहीँ खुल्दैन। नखुले केही समयपछि फेरि प्रयास गर्नुहोस्, वा बोर्डमा निःशुल्क Phone गर्नुहोस्: 1660-01-11224",
  en: "The government portal is sometimes down. If it does not open, try again later or call the board toll-free: 1660-01-11224",
};

/**
 * The government health insurance programme (owner, 2027-01-02). Only what the Health Insurance Board itself has published.
 * People do it themselves on the board's portal; our WhatsApp is for those who get stuck. We never take an OTP or password.
 */
export const HEALTH_INSURANCE_GUIDE: Guide = {
  alert: {
    title: { ne: "राष्ट्रिय परिचयपत्र र KYC अनिवार्य", en: "National ID and KYC are compulsory" },
    text: {
      ne: "२०८३ पुस १ देखि १६ वर्ष पुगेकालाई नयाँ बिमा, Renew र उपचार तीनैमा राष्ट्रिय परिचयपत्र चाहिन्छ। पुराना बीमितले KYC Update गर्नुपर्छ।",
      en: "Since 16 December 2026 (Poush 1, 2083), everyone aged 16 or over needs a national ID to join, renew and get treatment. Existing members must update their KYC.",
    },
  },
  contactsTitle: { ne: "स्वास्थ्य बीमा बोर्ड (सरकारी कार्यालय)", en: "Health Insurance Board (government office)" },
  contacts: [
    { label: { ne: "निःशुल्क Phone (नेपालभित्र)", en: "Toll-free (inside Nepal)" }, value: "1660-01-11224", href: "tel:16600111224" },
    { label: { ne: "बोर्डको कार्यालय, बबरमहल", en: "Board office, Babarmahal" }, value: "01-4100223", href: "tel:+97714100223" },
    { label: { ne: "काठमाडौं जिल्ला कार्यालय", en: "Kathmandu district office" }, value: "01-5312326", href: "tel:+97715312326" },
    { label: { ne: "गुनासोको Email", en: "Email for complaints" }, value: "feedback@hib.gov.np", href: "mailto:feedback@hib.gov.np" },
  ],
  sections: [
    {
      title: { ne: "१. नयाँ बिमा गर्ने", en: "1. Join for the first time" },
      points: [
        { ne: "Official Portal मा परिवारमूलीको Mobile Number वा Email राखेर खाता बनाउनुहोस्।", en: "On the official portal, create an account with the family head's mobile number or email." },
        { ne: "परिवारका सबै सदस्यको विवरण राष्ट्रिय परिचयपत्र Number बाट भर्नुहोस्।", en: "Add every family member using their national ID number." },
        { ne: "eSewa, Khalti वा ConnectIPS बाट शुल्क तिर्नुहोस्।", en: "Pay with eSewa, Khalti or ConnectIPS." },
        { ne: "कार्यालयले स्वीकृत गरेपछि Digital Card आउँछ।", en: "You get a digital card once the office approves it." },
        { ne: "सेवा तुरुन्त सुरु हुँदैन। जस्तै, पुसमा जोडिए फागुन १ बाट सुरु हुन्छ।", en: "Cover does not start at once. For example, if you join in Poush it starts on Falgun 1." },
      ],
      links: [
        { label: { ne: "आफैँ Online गर्नुहोस्", en: "Do it yourself online" }, url: `${PORTAL}/register`, main: true },
        { label: { ne: "Official Video: नयाँ दर्ता", en: "Official video: joining" }, url: "https://youtu.be/Wtticvi1jDE" },
      ],
      note: PORTAL_DOWN,
    },
    {
      title: { ne: "२. KYC Update गर्ने", en: "2. Update your KYC" },
      points: [
        { ne: "परिवारमूली र अर्को कुनै एक सदस्यको बिमा Number तयार राख्नुहोस्।", en: "Have the insurance numbers of the family head and one other member ready." },
        { ne: "ती Number राखेर Phone प्रमाणित गर्नुहोस् र Password बनाउनुहोस्।", en: "Enter the numbers, verify your phone and create a password." },
        { ne: "'KYC Update' मा सबै सदस्यको विवरण मिलाएर Submit गर्नुहोस्।", en: "Under 'KYC Update', correct every member's details and submit." },
        { ne: "स्थायी ठेगानाको जिल्लाका दर्ता अधिकारीले रुजु गरेपछि Update हुन्छ।", en: "It is updated after the registration officer of your permanent district checks it." },
      ],
      links: [
        { label: { ne: "आफैँ KYC Update गर्नुहोस्", en: "Update your KYC yourself" }, url: `${PORTAL}/affiliation/sync`, main: true },
        { label: { ne: "Official Video: KYC Update", en: "Official video: KYC update" }, url: "https://youtu.be/3Deaj-11rUw" },
      ],
      note: PORTAL_DOWN,
    },
    {
      title: { ne: "३. बिमा Renew गर्ने", en: "3. Renew the insurance" },
      points: [
        { ne: "पहिले परिवारका सबै सदस्यको KYC Update हुनुपर्छ। नभए Renew हुँदैन।", en: "Every family member's KYC must be updated first, or you cannot renew." },
        { ne: "म्याद सकिनुभन्दा कम्तीमा एक महिनाअघि Renew गर्नुहोस्, नत्र सेवा रोकिन सक्छ।", en: "Renew at least a month before it ends, or your cover may stop." },
        { ne: "Official Portal मा Login गरेर शुल्क तिर्नुहोस्।", en: "Log in to the official portal and pay." },
        { ne: "म्याद कहिलेसम्म छ, नागरिक App वा 'HIB Profile' App मा हेर्न मिल्छ।", en: "The Nagarik app and the 'HIB Profile' app show when your cover ends." },
      ],
      links: [
        { label: { ne: "आफैँ Renew गर्नुहोस्", en: "Renew it yourself" }, url: `${PORTAL}/login`, main: true },
        { label: { ne: "Official Video: Renew", en: "Official video: renewal" }, url: "https://youtu.be/xHH9KbzgA_U" },
      ],
      note: PORTAL_DOWN,
    },
    {
      title: { ne: "४. शुल्क र सुविधा", en: "4. Cost and benefits" },
      points: [
        { ne: "५ जनासम्मको परिवार: वर्षको रु ३,५००, उपचार रु १ लाखसम्म।", en: "Family of up to 5: Rs 3,500 a year, treatment up to Rs 100,000." },
        { ne: "थप हरेक सदस्य: रु ७००, उपचार सीमा रु २० हजार थपिन्छ (बढीमा रु २ लाख)।", en: "Each extra member: Rs 700, and Rs 20,000 more cover (Rs 200,000 at most)." },
        { ne: "निःशुल्क: ७० वर्ष पुगेका, अति गरिब, अति अशक्त अपाङ्गता भएका, कुष्ठरोगी, HIV संक्रमित र MDR-TB का बिरामी।", en: "Free for: people aged 70 or over, the very poor, people with very severe disability, and leprosy, HIV and MDR-TB patients." },
        { ne: "क्यान्सर, मुटु, मृगौला, टाउको वा मेरुदण्डको चोट, सिकलसेल, पार्किन्सन र अल्जाइमरमा सिफारिस भए थप रु १ लाखसम्म।", en: "Up to Rs 100,000 more, with recommendations, for cancer, heart or kidney disease, head or spinal injury, sickle cell, Parkinson's and Alzheimer's." },
        { ne: "उपचार खर्चको १०% (सरकारी) वा २०% (अन्य) आफैँले तिर्नुपर्छ। आकस्मिक सेवा र लक्षित वर्गलाई लाग्दैन।", en: "You pay 10% of the cost (government hospitals) or 20% (others). Not for emergencies or the target groups." },
        { ne: "सीमा पूरै परिवारको साझा हो। नगद पाइँदैन, बाँकी रकम अर्को वर्ष सर्दैन।", en: "The limit is shared by the family. It is not paid in cash and does not carry over." },
      ],
      links: [{ label: { ne: "बोर्डको प्रश्नोत्तर हेर्नुहोस्", en: "See the board's questions and answers" }, url: `${BOARD}/faq/` }],
    },
    {
      title: { ne: "५. कुन अस्पताल जाने?", en: "5. Which hospital to go to" },
      points: [
        { ne: "पहिले: सूचीमा भएको नजिकको 'प्रथम सेवा विन्दु' मा जानुहोस्।", en: "First: go to a nearby 'first service point' on the list." },
        { ne: "त्यहाँ उपचार नभए: त्यहीँबाट प्रेषण पुर्जी (Refer Card) लिएर ठूलो अस्पताल जानुहोस्।", en: "If it cannot treat you: take a referral slip from there to a larger hospital." },
        { ne: "आकस्मिक अवस्थामा: सूचीमा भएको जुनसुकै अस्पताल।", en: "In an emergency: any hospital on the lists." },
        { ne: "निजी अस्पतालमा २०८३ जेठ १६ देखि आकस्मिकबाहेकका सेवा रोकिएका थिए। जानुअघि अस्पतालमा Phone गर्नुहोस्।", en: "Private hospitals were told to stop all but emergency services from Jestha 16, 2083 (30 May 2026). Phone the hospital before you go." },
        { ne: "बिमा Card (Digital वा Photocopy पनि चल्छ) र राष्ट्रिय परिचयपत्र लैजानुहोस्।", en: "Take your insurance card (digital or a photocopy is fine) and your national ID." },
      ],
      links: [
        { label: { ne: "प्रथम सेवा विन्दुको सूची", en: "List of first service points" }, url: `${BOARD}/content/247/the-details-of-the-first-service-points/`, main: true },
        { label: { ne: "ठूला (प्रेषण) अस्पतालको सूची", en: "List of referral hospitals" }, url: `${BOARD}/content/248/the-details-of-the-referral-center/`, main: true },
      ],
    },
    {
      title: { ne: "६. समस्या र उजुरी", en: "6. Problems and complaints" },
      points: [
        { ne: "Renew भएन: पहिले सबै सदस्यको KYC Update भयो कि भएन, हेर्नुहोस्।", en: "Cannot renew: check that every member's KYC is updated." },
        { ne: "Card हरायो: Digital Card चल्छ। नयाँ Card जिल्ला कार्यालयमा रु ५० मा बन्छ।", en: "Lost card: the digital card works. The district office makes a new one for Rs 50." },
        { ne: "सुविधाभित्रको औषधि नगदमा किन्न लगाए: यो नियमविपरीत हो, बोर्डमा उजुरी गर्नुहोस्।", en: "Told to buy covered medicine with cash: this is against the rules, complain to the board." },
        { ne: "नियमित औषधि: एकपटकमा ३ महिनासम्मको पाइन्छ।", en: "Regular medicine: you can get up to 3 months at a time." },
        { ne: "OTP र Password कसैलाई नदिनुहोस्, हामीलाई पनि होइन।", en: "Never give anyone your OTP or password, not even us." },
      ],
      links: [{ label: { ne: "बोर्डलाई निःशुल्क Phone गर्नुहोस्", en: "Call the board toll-free" }, url: "tel:16600111224", main: true }],
    },
  ],
  sources: [
    `${BOARD}/faq/`,
    `${BOARD}/content/365/notice-regarding-mandatory-kyc-update-for-old/`,
    `${BOARD}/content/363/notification-regarding-health-insurance-renewal-2083-05-24/`,
    `${BOARD}/content/369/press-note-regarding-the-major-decisions-regarding/`,
    `${BOARD}/content/315/notice-regarding-implementation-to-private-service-provider/`,
  ],
  checked: "2027-01-02",
  help: {
    title: { ne: "आफैँ गर्न गाह्रो भयो?", en: "Finding it hard?" },
    points: [
      { ne: "Form भर्ने तरिका र चाहिने विवरण हामी बताइदिन्छौँ।", en: "We show you how to fill in the form and what you need." },
      { ne: "OTP र Password तपाईं आफैँले हाल्नुहुन्छ। हामी माग्दैनौँ।", en: "You type the OTP and password yourself. We never ask for them." },
      { ne: "हामी निजी सहजीकरण संस्था हौँ, स्वास्थ्य बीमा बोर्ड होइनौँ।", en: "We are a private helper, not the Health Insurance Board." },
    ],
    message: { ne: "नमस्कार, मलाई स्वास्थ्य बिमा (KYC / Renew / नयाँ) को बारेमा सहयोग चाहियो।", en: "Hello, I need help with government health insurance (KYC / renewal / joining)." },
  },
};
