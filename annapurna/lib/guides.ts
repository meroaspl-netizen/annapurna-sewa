import type { Localized } from "./i18n";

/** A phone, email or SMS line shown as a tappable card. */
export interface GuideContact {
  label: Localized;
  value: string;
  href: string;
}

export interface GuideSection {
  title: Localized;
  points: Localized[];
  /** `main`: the one thing to do, as a full-width button. */
  links?: { label: Localized; url: string; main?: boolean }[];
  /** A small line under the buttons. */
  note?: Localized;
}

export interface Guide {
  alert: { title: Localized; text: Localized };
  contactsTitle: Localized;
  contacts: GuideContact[];
  sections: GuideSection[];
  /** Pages the facts were read from, and when. Kept for our own checks; only the date is shown (owner, 2027-01-02). */
  sources: string[];
  checked: string;
  /** Only for work we do ourselves: a WhatsApp button with this message. */
  help?: { title: Localized; points: Localized[]; message: Localized };
}

const CHECKED = "2026-12-13";

const tel = (n: string) => `tel:${n.replace(/[^\d+]/g, "")}`;

export const FRAUD_GUIDE: Guide = {
  alert: {
    title: { ne: "पैसा दिनुअघि नै जाँच्नुहोस्!", en: "Check before you pay anyone!" },
    text: {
      ne: "म्यानपावर कम्पनी सरकारबाट इजाजत पाएको हो कि होइन, श्रम स्वीकृति पाइन्छ कि पाइँदैन, र तिरेको हरेक पैसाको रसिद पाइन्छ कि पाइँदैन, पहिले नै पक्का गर्नुहोस्।",
      en: "Make sure the recruiting agency is licensed by the government, that you will get a labour approval, and that you get a receipt for every payment.",
    },
  },
  contactsTitle: { ne: "उजुरी र जानकारीका लागि सरकारी सम्पर्क", en: "Government contacts for complaints and information" },
  contacts: [
    { label: { ne: "वैदेशिक रोजगार विभाग (निःशुल्क)", en: "Department of Foreign Employment (toll-free)" }, value: "1140", href: tel("1140") },
    { label: { ne: "विभागको कार्यालय, ताहाचल", en: "Department office, Tahachal" }, value: "01-4792671", href: tel("+97714792671") },
    { label: { ne: "वैदेशिक रोजगार बोर्ड (निःशुल्क)", en: "Foreign Employment Board (toll-free)" }, value: "1141", href: tel("1141") },
    { label: { ne: "विभागको Email", en: "Department email" }, value: "info@dofe.gov.np", href: "mailto:info@dofe.gov.np" },
  ],
  sections: [
    {
      title: { ne: "१. म्यानपावर कम्पनी इजाजत पाएको हो? जाँच्नुहोस्", en: "1. Is the agency licensed? Check it" },
      points: [
        { ne: "वैदेशिक रोजगार विभागको Website मा इजाजत पाएका संस्थाहरूको सूची छ।", en: "The Department of Foreign Employment publishes the list of licensed agencies." },
        { ne: "कम्पनीको नाम र इजाजत Number त्यो सूचीसँग मिलाउनुहोस्।", en: "Match the agency's name and licence number with that list." },
        { ne: "सूचीमा नभएको व्यक्ति वा 'एजेन्ट' लाई पैसा नदिनुहोस्।", en: "Do not pay a person or 'agent' who is not on the list." },
      ],
      links: [{ label: { ne: "इजाजत पाएका संस्थाको सूची", en: "List of licensed agencies" }, url: "https://foreignjob.dofe.gov.np/Home/RecruitmentAgency" }],
    },
    {
      title: { ne: "२. विदेश जानुअघि हातमा हुनुपर्ने कुरा", en: "2. What you must have before you leave" },
      points: [
        { ne: "९० दिनभन्दा बढी म्याद बाँकी भएको Passport र मान्य Visa", en: "A passport valid for more than 90 days and a valid visa" },
        { ne: "रोजगारदातासँगको सम्झौता पत्र (Contract)", en: "The contract with your employer" },
        { ne: "श्रम स्वीकृति, जसका लागि बिमा र अभिमुखीकरण (Orientation) तालिम पहिले चाहिन्छ", en: "A labour approval, which first needs insurance and the orientation training" },
        { ne: "तिरेको हरेक पैसाको रसिद। रसिद नदिने ठाउँमा पैसा नतिर्नुहोस्।", en: "A receipt for every payment. Do not pay where no receipt is given." },
      ],
    },
    {
      title: { ne: "३. ठगीका सामान्य संकेत", en: "3. Common signs of fraud" },
      points: [
        { ne: "Visit Visa मा गएर काम गर्न पाइन्छ भन्ने", en: "Saying you can go on a visit visa and work there" },
        { ne: "श्रम स्वीकृतिबिनै पठाइदिन्छु भन्ने", en: "Offering to send you without a labour approval" },
        { ne: "सामान्यभन्दा धेरै तलबको लोभ देखाउने, तर सम्झौता पत्र नदेखाउने", en: "Promising unusually high pay but not showing the contract" },
        { ne: "पैसा लिएर रसिद नदिने, वा Passport आफूसँगै राखिराख्ने", en: "Taking money without a receipt, or keeping your passport" },
      ],
    },
    {
      title: { ne: "४. ठगिनुभयो भने उजुरी कहाँ गर्ने", en: "4. Where to complain if you were cheated" },
      points: [
        { ne: "विभागको Online उजुरी System मा दर्ता भएर उजुरी दिन सकिन्छ। यसमा वैदेशिक रोजगारीको ठगी र सम्झौता उल्लङ्घनको उजुरी पर्छ।", en: "You can register on the department's online complaint system. It covers foreign employment fraud and contract breaches." },
        { ne: "ताहाचलमा रहेको विभागको कार्यालयमा गएर पनि उजुरी दिन सकिन्छ।", en: "You can also complain in person at the department's office in Tahachal." },
        { ne: "विदेशमै हुनुहुन्छ भने त्यहाँको नेपाली दूतावासमा सम्पर्क गर्नुहोस्।", en: "If you are abroad, contact the Nepali embassy there." },
        { ne: "प्रमाण जोगाउनुहोस्: रसिद, सम्झौता पत्र, Message, Phone Record र Bank कारोबार।", en: "Keep the evidence: receipts, contract, messages, call records and bank transfers." },
      ],
      links: [
        { label: { ne: "Online उजुरी System", en: "Online complaint system" }, url: "https://ujuri.dofe.gov.np/" },
        { label: { ne: "दूतावासको सम्पर्क", en: "Embassy contacts" }, url: "/dutawas" },
      ],
    },
  ],
  sources: ["https://dofe.gov.np/faq/", "https://ujuri.dofe.gov.np/", "https://dofe.gov.np/contact-us/"],
  checked: CHECKED,
};

export const DOCUMENTS_GUIDE: Guide = {
  alert: {
    title: { ne: "प्रमाणीकरणको Application अब Online बाट मात्र", en: "Attestation applications are now online only" },
    text: {
      ne: "विदेशमा प्रयोग गर्ने Document प्रमाणित गर्ने सबै Application परराष्ट्र मन्त्रालयको कन्सुलर सेवा विभागको Online System बाट दिनुपर्छ।",
      en: "Every application to attest a document for use abroad must go through the Department of Consular Services' online system.",
    },
  },
  contactsTitle: { ne: "कन्सुलर सेवा विभाग, त्रिपुरेश्वर", en: "Department of Consular Services, Tripureshwor" },
  contacts: [
    { label: { ne: "निःशुल्क Phone", en: "Toll-free" }, value: "1152", href: tel("1152") },
    { label: { ne: "कार्यालयको Phone", en: "Office phone" }, value: "01-5360108", href: tel("+97715360108") },
    { label: { ne: "Email", en: "Email" }, value: "consularadmin@mofa.gov.np", href: "mailto:consularadmin@mofa.gov.np" },
  ],
  sections: [
    {
      title: { ne: "१. जन्म दर्ता, विवाह दर्ता र नाता प्रमाणित", en: "1. Birth, marriage and relationship certificates" },
      points: [
        { ne: "यी Document आफ्नो गाउँपालिका वा नगरपालिकाको वडा कार्यालयले दिन्छ।", en: "Your rural municipality or municipality ward office issues these." },
        { ne: "विदेशमा प्रयोग गर्न अंग्रेजी लेटरप्याडमा बनाउनुपर्छ, र पालिकाको प्रमुख प्रशासकीय अधिकृत (वा तोकिएको अधिकृत) को सही र छाप हुनुपर्छ।", en: "For use abroad they must be on English letterhead, signed and stamped by the municipality's chief administrative officer (or a designated officer)." },
        { ne: "नाता प्रमाणितका लागि परिवारका सदस्यको नागरिकता, जन्म वा विवाह दर्ताको प्रतिलिपि चाहिन्छ।", en: "A relationship certificate needs copies of family members' citizenship, birth or marriage registration." },
        { ne: "विवाह दर्ताका लागि श्रीमान् वा श्रीमतीको नागरिकता वा Passport को प्रतिलिपि चाहिन्छ।", en: "A marriage registration needs a copy of the spouse's citizenship or passport." },
        { ne: "तपाईं विदेशमा हुनुहुन्छ भने परिवारले बनाउन सक्छन् कि सक्दैनन्, पहिले वडामा सोध्नुहोस्। कतिपय काममा अख्तियारनामा चाहिन सक्छ।", en: "If you are abroad, first ask the ward whether your family can apply for you. Some cases may need a power of attorney." },
      ],
    },
    {
      title: { ne: "२. Document प्रमाणीकरण (Attestation)", en: "2. Attesting a document" },
      points: [
        { ne: "वडाबाट बनेको Document विदेशमा प्रयोग गर्न कन्सुलर सेवा विभागबाट प्रमाणित गराउनुपर्छ।", en: "A ward document used abroad must be attested by the Department of Consular Services." },
        { ne: "Application Online System बाट दिनुहोस्। सक्कल Document सक्कल लेटरप्याडमै हुनुपर्छ।", en: "Apply through the online system. Originals must be on the original letterhead." },
        { ne: "विभागको तालिकाअनुसार धेरैजसो Document को शुल्क रु ५०० छ। तिरेपछि रसिद राख्नुहोस्।", en: "By the department's table, most documents cost Rs 500. Keep the receipt after paying." },
      ],
      links: [{ label: { ne: "Online प्रमाणीकरण System", en: "Online attestation system" }, url: "https://doc.nepalconsular.gov.np/" }],
    },
    {
      title: { ne: "३. शैक्षिक Certificate (SLC, +2, डिग्री)", en: "3. Academic certificates" },
      points: [
        { ne: "पहिले शिक्षा मन्त्रालयको प्रमाणीकरण शाखा, सानोठिमीबाट प्रमाणित गराउनुपर्छ।", en: "First get them attested by the Education Ministry's attestation branch in Sanothimi." },
        { ne: "त्यसपछि कन्सुलर सेवा विभागमा Online Application दिनुहोस्।", en: "Then apply online to the Department of Consular Services." },
      ],
    },
    {
      title: { ne: "४. अख्तियारनामा (अधिकृत वारेसनामा)", en: "4. Power of attorney" },
      points: [
        { ne: "विदेशमा भएका बेला नेपालमा आफ्नो काम परिवार वा अरू कसैलाई गर्न दिन अख्तियारनामा बनाइन्छ।", en: "A power of attorney lets family or someone else do your work in Nepal while you are abroad." },
        { ne: "आफू बसेको देशको नेपाली दूतावासले बनाइदिन्छ। प्रक्रिया र शुल्क दूतावासको Website मा हेर्नुहोस्।", en: "The Nepali embassy in your country makes it. See the embassy's website for the steps and fee." },
        { ne: "अख्तियारनामा साँचो हो कि होइन, नेपालमा कन्सुलर सेवा विभागको Website मा जाँच्न सकिन्छ।", en: "In Nepal, it can be verified on the Department of Consular Services' website." },
      ],
      links: [
        { label: { ne: "दूतावासको सम्पर्क", en: "Embassy contacts" }, url: "/dutawas" },
        { label: { ne: "अख्तियारनामा जाँच्ने Page", en: "Verify a power of attorney" }, url: "https://legal.nepalconsular.gov.np/nominees" },
      ],
    },
    {
      title: { ne: "५. विदेशमा बनेको Document नेपालमा प्रयोग गर्न", en: "5. Using a foreign document in Nepal" },
      points: [
        { ne: "पहिले त्यो देशको परराष्ट्र मन्त्रालय, त्यसपछि त्यहाँको नेपाली दूतावासबाट प्रमाणित गराउनुपर्छ।", en: "Have it attested first by that country's foreign ministry, then by the Nepali embassy there." },
      ],
    },
  ],
  sources: [
    "https://nepalconsular.gov.np/pages/consular-authentication-9",
    "https://nepalconsular.gov.np/content/11/information-regarding-the-new-format-sample-of-documents/",
    "https://legal.nepalconsular.gov.np/nominees",
  ],
  checked: CHECKED,
};

export const NID_GUIDE: Guide = {
  alert: {
    title: { ne: "विदा आएको बेला नेपालमै दर्ता गर्नुहोस्", en: "Register in Nepal while you are home on leave" },
    text: {
      ne: "विभागको Website मा विदेशबाट वा दूतावासबाट दर्ता गर्ने व्यवस्था भेटिएन। Card लिन पनि दर्ता गरेकै ठाउँमा आफैँ जानुपर्छ।",
      en: "The department's website shows no way to register from abroad or at an embassy. You must also collect the card in person where you registered.",
    },
  },
  contactsTitle: { ne: "राष्ट्रिय परिचयपत्र विभाग", en: "Department of National ID" },
  contacts: [
    { label: { ne: "निःशुल्क Phone", en: "Toll-free" }, value: "1147", href: tel("1147") },
    { label: { ne: "कार्यालयको Phone", en: "Office phone" }, value: "01-4200014", href: tel("+97714200014") },
    { label: { ne: "NIN Number जान्न SMS", en: "SMS to get your NIN" }, value: "30001", href: "sms:30001" },
    { label: { ne: "Email", en: "Email" }, value: "nid@donidcr.gov.np", href: "mailto:nid@donidcr.gov.np" },
  ],
  sections: [
    {
      title: { ne: "१. यो के हो, किन चाहिन्छ?", en: "1. What it is and why you need it" },
      points: [
        { ne: "विद्युतीय चिप भएको Smart Card हो, जसमा तपाईंको विवरण र औँठाछाप जस्ता बायोमेट्रिक विवरण हुन्छ।", en: "It is a smart card with a chip that holds your details and biometrics such as fingerprints." },
        { ne: "विभागका अनुसार Passport, सामाजिक सुरक्षा भत्ता, Bank खाता, SIM Card, जग्गा कारोबार जस्ता सेवामा यो देखाउनुपर्ने हुन्छ।", en: "According to the department it will be needed for passports, social security allowances, bank accounts, SIM cards and property deals." },
        { ne: "कहिलेदेखि अनिवार्य हुने भन्ने मिति नेपाल राजपत्रमा सूचना निकालेर तोकिन्छ।", en: "The date it becomes compulsory is set by a notice in the Nepal Gazette." },
      ],
    },
    {
      title: { ne: "२. कसले बनाउन पाउँछ, के चाहिन्छ?", en: "2. Who can apply and what you need" },
      points: [
        { ne: "१६ वर्ष पूरा भएका नेपाली नागरिकताधारी", en: "Nepali citizens aged 16 or over" },
        { ne: "सक्कल नागरिकता Certificate (Photocopy मान्य हुँदैन)", en: "Your original citizenship certificate (photocopies are not accepted)" },
        { ne: "बसोबास ठेगाना फरक भए बसाइँसराइको सक्कल प्रमाण", en: "If you live elsewhere, the original migration certificate" },
        { ne: "विवाहित भए नागरिकतामा श्रीमान्/श्रीमतीको नाम, वा विवाह दर्ता", en: "If married, your spouse's name on the citizenship, or the marriage registration" },
        { ne: "नागरिकतामा जन्ममिति छैन भने जन्म दर्ता, शैक्षिक Certificate वा Passport", en: "If the citizenship has no birth date: birth registration, an academic certificate or passport" },
      ],
    },
    {
      title: { ne: "३. कसरी दर्ता गर्ने?", en: "3. How to register" },
      points: [
        { ne: "पहिले Online पूर्व-दर्तामा विवरण भरेर बायोमेट्रिक दिने दिन Book गर्नुहोस्। विदा आउनुअघि नै यो गर्दा समय बच्छ।", en: "Fill in the online pre-enrolment and book a day for biometrics. Doing this before your leave saves time." },
        { ne: "जिल्ला प्रशासन कार्यालय, इलाका प्रशासन कार्यालय वा वडामा चल्ने दर्ता अभियानमा गएर Photo र औँठाछाप दिनुहोस्।", en: "Give your photo and fingerprints at the District or Area Administration Office, or at a ward registration campaign." },
        { ne: "Card छापिएपछि SMS आउँछ। दर्ता गरेकै ठाउँमा आफैँ गएर लिनुपर्छ।", en: "You get an SMS when the card is printed. Collect it in person where you registered." },
      ],
      links: [{ label: { ne: "Online पूर्व-दर्ता", en: "Online pre-enrolment" }, url: "https://enrollment.donidcr.gov.np/PreEnrollment/" }],
    },
    {
      title: { ne: "४. आफ्नो परिचयपत्र Number (NIN) कसरी थाहा पाउने?", en: "4. How to find your ID number (NIN)" },
      points: [
        { ne: "NIN १० अङ्कको Number हो।", en: "The NIN is a 10-digit number." },
        { ne: "Mobile बाट N, खाली ठाउँ, अनि Application Number लेखेर 30001 मा SMS पठाउनुहोस्।", en: "Send N, a space and your application number by SMS to 30001." },
        { ne: "वा 9851316034 / 9851316035 मा Viber वा WhatsApp गर्नुहोस्।", en: "Or message 9851316034 / 9851316035 on Viber or WhatsApp." },
      ],
    },
    {
      title: { ne: "५. हराएमा वा विवरण सच्याउन", en: "5. If lost, or to correct details" },
      points: [
        { ne: "जिल्ला वा इलाका प्रशासन कार्यालयको दर्ता केन्द्रमा निवेदन दिनुहोस्।", en: "Apply at the registration station of the District or Area Administration Office." },
        { ne: "प्रतिलिपि लिन रु ५०० शुल्क लाग्छ।", en: "A replacement copy costs Rs 500." },
      ],
    },
  ],
  sources: ["https://donidcr.gov.np/pages/abboyed-asked-questions--rational-identity-10", "https://enrollment.donidcr.gov.np/PreEnrollment/"],
  checked: CHECKED,
};

const PROVINCES: [Localized, string][] = [
  [{ ne: "कोशी", en: "Koshi" }, "https://edlvrs.koshi.gov.np/edl"],
  [{ ne: "मधेश", en: "Madhesh" }, "https://edlvrs.madhesh.gov.np/edl"],
  [{ ne: "बागमती", en: "Bagmati" }, "https://edlvrs.bagamati.gov.np/edl"],
  [{ ne: "गण्डकी", en: "Gandaki" }, "https://edlvrs.gandaki.gov.np/edl"],
  [{ ne: "लुम्बिनी", en: "Lumbini" }, "https://edlvrs.lumbini.gov.np/edl"],
  [{ ne: "कर्णाली", en: "Karnali" }, "https://edlvrs.karnali.gov.np/edl"],
  [{ ne: "सुदूरपश्चिम", en: "Sudurpashchim" }, "https://edlvrs.sudurpashchim.gov.np/edl"],
];

export const LICENCE_GUIDE: Guide = {
  alert: {
    title: { ne: "License को काम अब आफ्नो प्रदेशको Online Portal बाट", en: "Licence services now run on your province's online portal" },
    text: {
      ne: "यातायात व्यवस्था विभागका अनुसार सवारी चालक अनुमतिपत्रका सेवा प्रदेशअनुसार छुट्टाछुट्टै Portal बाट दिइन्छ। पहिले आफ्नो प्रदेश छान्नुहोस्।",
      en: "According to the Department of Transport Management, driving licence services run on a separate portal for each province. Choose your province first.",
    },
  },
  contactsTitle: { ne: "यातायात व्यवस्था विभाग, मिनभवन", en: "Department of Transport Management, Minbhawan" },
  contacts: [
    { label: { ne: "विभागको सूचना अधिकारी", en: "Department information officer" }, value: "9851253135", href: tel("+9779851253135") },
    { label: { ne: "गुनासो Email", en: "Complaints email" }, value: "gunaso@dotm.gov.np", href: "mailto:gunaso@dotm.gov.np" },
    { label: { ne: "जानकारी Email", en: "Information email" }, value: "info@dotm.gov.np", href: "mailto:info@dotm.gov.np" },
  ],
  sections: [
    {
      title: { ne: "१. आफ्नो प्रदेशको License Portal", en: "1. Your province's licence portal" },
      points: [{ ne: "License मा लेखिएको कार्यालय कुन प्रदेशमा छ, त्यही प्रदेश छान्नुहोस्।", en: "Choose the province of the office named on your licence." }],
      links: PROVINCES.map(([label, url]) => ({ label, url })),
    },
    {
      title: { ne: "२. Renew गर्नुअघि", en: "2. Before you renew" },
      points: [
        { ne: "License को म्याद कहिले सकिन्छ, License मै हेर्नुहोस्। म्याद सकिनुअघि नै Renew गर्नु राम्रो हुन्छ।", en: "Check the expiry date on your licence. It is best to renew before it expires." },
        { ne: "Renew को शुल्क, ढिलो भए लाग्ने जरिवाना र आफैँ उपस्थित हुनुपर्छ कि पर्दैन भन्ने कुरा विभागको Website मा प्रस्ट भेटिएन। आफ्नो प्रदेशको Portal वा यातायात व्यवस्था कार्यालयमा पक्का गर्नुहोस्।", en: "The renewal fee, late fines and whether you must appear in person were not clear on the department's website. Confirm them on your province's portal or at a transport management office." },
      ],
    },
    {
      title: { ne: "३. विदेशमा गाडी चलाउने भए", en: "3. If you will drive abroad" },
      points: [
        { ne: "नेपाली License विदेशमा चल्छ कि चल्दैन, वा त्यहाँको License मा बदल्न मिल्छ कि मिल्दैन, त्यो देशको नियमअनुसार हुन्छ। त्यहाँको नेपाली दूतावासमा सोध्नुहोस्।", en: "Whether a Nepali licence is valid abroad or can be exchanged depends on that country's rules. Ask the Nepali embassy there." },
        { ne: "अन्तर्राष्ट्रिय ड्राइभिङ अनुमतिपत्र (IDP) बारे यातायात व्यवस्था कार्यालयमा सोध्नुहोस्।", en: "Ask a transport management office about an International Driving Permit (IDP)." },
      ],
      links: [{ label: { ne: "दूतावासको सम्पर्क", en: "Embassy contacts" }, url: "/dutawas" }],
    },
  ],
  sources: ["https://dotm.gov.np/", "https://edlvrs.dotm.gov.np/"],
  checked: CHECKED,
  help: {
    title: { ne: "Renew मा हामी सहयोग गर्छौँ", en: "We can help with the renewal" },
    points: [
      { ne: "Online Form भर्न र मिति लिन सहयोग", en: "Filling in the online form and booking a date" },
      { ne: "चाहिने Document मिलाउन सहयोग", en: "Getting the documents ready" },
      { ne: "सेवा सहजीकरण शुल्क काम सुरु गर्नुअघि नै बताइन्छ", en: "We tell you the service facilitation fee before we start" },
    ],
    message: { ne: "नमस्कार, मलाई Driving License Renew गर्नु छ।", en: "Hello, I want to renew my driving licence." },
  },
};

/** Links to the Department of Foreign Employment's own lists, which it keeps current. */
export const MEDICAL_GUIDE: Guide = {
  alert: {
    title: { ne: "पैसा तिर्नुअघि संस्था सूचीमा छ कि छैन हेर्नुहोस्", en: "Check the institution is on the list before you pay" },
    text: {
      ne: "Medical र Orientation वैदेशिक रोजगार विभागले सूचीकृत गरेका संस्थामा मात्र गराउनुहोस्। तलको Official सूचीमा संस्थाको नाम खोजेर पक्का गर्नुहोस्, र तिरेको पैसाको रसिद लिनुहोस्।",
      en: "Have your medical and orientation done only at institutions listed by the Department of Foreign Employment. Search the name in the official list below, and get a receipt for what you pay.",
    },
  },
  contactsTitle: { ne: "थप जानकारीका लागि सरकारी सम्पर्क", en: "Government contacts for more information" },
  contacts: [
    { label: { ne: "वैदेशिक रोजगार विभाग (निःशुल्क)", en: "Department of Foreign Employment (toll-free)" }, value: "1140", href: tel("1140") },
    { label: { ne: "विभागको कार्यालय, ताहाचल", en: "Department office, Tahachal" }, value: "01-4792671", href: tel("+97714792671") },
  ],
  sections: [
    {
      title: { ne: "🩺 Medical (स्वास्थ्य परीक्षण)", en: "🩺 Medical check-up" },
      points: [
        { ne: "नयाँ श्रम स्वीकृति र देश परिवर्तनमा Medical Report अनिवार्य हुन्छ।", en: "A medical report is required for a new labour approval and for a change of country." },
        { ne: "विभागको सूचीमा Active रहेका संस्था प्रदेश र जिल्लाअनुसार यहीँ हेर्नुहोस्। नाम, ठेगाना र Phone Number छ।", en: "See the institutions that are Active on the department's list right here, by province and district, with address and phone number." },
        { ne: "जानुअघि संस्थामा फोन गरेर ठेगाना र शुल्क पक्का गर्नुहोस्।", en: "Call the institution before you go to confirm the address and the fee." },
      ],
      links: [
        { label: { ne: "स्वास्थ्य संस्थाको Official सूची", en: "Official list of health institutions" }, url: "https://foreignjob.dofe.gov.np/Home/MedicalAgency" },
        { label: { ne: "विभागको सूचना: स्वास्थ्य परीक्षण गराउने संस्थाको सूचीकरण", en: "Department notice: listing of health check institutions" }, url: "https://dofe.gov.np/content/43/information-regarding-the-listing-of-organizations-that/" },
        { label: { ne: "विभागको सूचना: स्वास्थ्य परीक्षण सम्बन्धी", en: "Department notice on health checks" }, url: "https://dofe.gov.np/content/296/az/" },
      ],
    },
    {
      title: { ne: "🎓 Orientation (अभिमुखीकरण तालिम)", en: "🎓 Orientation training" },
      points: [
        { ne: "नयाँ श्रम स्वीकृति र देश परिवर्तनमा २ दिने Orientation तालिम लिनुपर्छ।", en: "A 2-day orientation training is needed for a new labour approval and for a change of country." },
        { ne: "हरेक संस्थाले तोकिएका देशका लागि मात्र तालिम दिन्छ: खाडी, मलेसिया, जापान र कोरिया, युरोप आदि।", en: "Each institute trains only for its set of countries: the Gulf, Malaysia, Japan and Korea, Europe and others." },
        { ne: "आफू जाने देशका लागि तालिम दिने संस्था छान्नुहोस्।", en: "Choose an institute that trains for the country you are going to." },
        { ne: "राष्ट्रिय परिचयपत्र (NID) Verify भएको छैन भने तालिममा भर्ना हुनुभन्दा कम्तीमा १ दिनअघि NID को कागज र Passport को स्पष्ट Photo it@dofe.gov.np मा Email गर्नुहोस्। यसको शुल्क लाग्दैन (विभागको २०८३-०६-२० को सूचना)।", en: "If your National ID (NID) is not verified yet, email your NID paper and a clear passport photo to it@dofe.gov.np at least 1 day before you enrol. It is free (department notice of 2083-06-20)." },
        { ne: "हाजिरीको समय: बिहान ८ देखि १० बजे र बेलुका ४ देखि ६ बजे। भर्ना बिहान ८ बजेसम्म (सोही सूचना)।", en: "Attendance times: 8 to 10 am and 4 to 6 pm. Enrol by 8 am (same notice)." },
      ],
      links: [
        { label: { ne: "Orientation संस्थाको Official सूची", en: "Official list of orientation institutes" }, url: "https://foreignjob.dofe.gov.np/Home/OrientationCenter" },
        { label: { ne: "विभागको सूचना: अभिमुखीकरण तालिम सम्बन्धी", en: "Department notice on orientation training" }, url: "https://dofe.gov.np/content/341/information-regarding-orientation-training-for-people-going/" },
        { label: { ne: "विभागको सूचना: २ दिने तालिमको हाजिरी प्रमाणीकरण", en: "Department notice: attendance check for the 2-day training" }, url: "https://dofe.gov.np/content/377/regarding-verification-of-attendance-of-2-day-orientation/" },
      ],
    },
    {
      title: { ne: "📋 त्यसपछि के गर्ने?", en: "📋 What next?" },
      points: [
        { ne: "Medical र Orientation सकेपछि नयाँ श्रम स्वीकृतिका अरू Document र प्रक्रिया हाम्रो नयाँ श्रम Page मा हेर्नुहोस्।", en: "After the medical and orientation, see the other documents and steps for a new labour approval on our new labour page." },
      ],
      links: [{ label: { ne: "नयाँ श्रमको पूरा प्रक्रिया", en: "The full new labour process" }, url: "/naya-shram" }],
    },
  ],
  sources: ["https://foreignjob.dofe.gov.np/Home/MedicalAgency", "https://foreignjob.dofe.gov.np/Home/OrientationCenter", "https://dofe.gov.np/"],
  checked: CHECKED,
};
