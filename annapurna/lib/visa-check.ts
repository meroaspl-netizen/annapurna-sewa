import type { Localized } from "./i18n";
import type { Guide } from "./guides";

export interface VisaCheckLink {
  label: Localized;
  url: string;
  /** What the worker types into that official page. */
  needs: Localized;
  note?: Localized;
  /** The page needs an account (or a code from the application), so it shows only the person's own application. */
  login?: boolean;
}

/** Official government pages, read on VISA_CHECKED (Romania on 2026-12-13). Countries not listed here are sent to their Nepali embassy. */
export const VISA_CHECKS: Record<string, VisaCheckLink[]> = {
  sa: [
    {
      label: { ne: "साउदी विदेश मन्त्रालय: Visa सोधपुछ", en: "Saudi Ministry of Foreign Affairs: visa inquiry" },
      url: "https://visa.mofa.gov.sa/",
      needs: { ne: "Page को 'استعلام' (सोधपुछ) भागमा Visa Document Number वा Application Number, र ID Number", en: "In the 'استعلام' (inquiry) section: visa document or request number, and an ID number" },
    },
    {
      label: { ne: "Musaned: Visa स्थिति (घरेलु कामदार)", en: "Musaned: visa status (domestic workers)" },
      url: "https://musaned.gov.sa/ar/visa-status-inquiry",
      needs: { ne: "रोजगारदाताको ID वा Iqama Number, जन्म मिति वा Iqama सकिने मिति (हिजरी), र Request Number", en: "The employer's ID or Iqama number, date of birth or Iqama expiry (Hijri), and the request number" },
    },
  ],
  ae: [
    {
      label: { ne: "दुबई अध्यागमन (GDRFA): Visa स्थिति", en: "Dubai immigration (GDRFA): visa status" },
      url: "https://smart.gdrfad.gov.ae/Public_Th/StatusInquiry_New.aspx",
      needs: { ne: "Application वा File Number, Passport Number, राष्ट्रियता र जन्ममिति", en: "Application or file number, passport number, nationality and date of birth" },
      note: { ne: "यो दुबईबाट जारी Visa का लागि मात्र हो।", en: "For visas issued in Dubai only." },
    },
    {
      label: { ne: "UAE संघीय अध्यागमन (ICP): Visa को वैधता", en: "UAE federal immigration (ICP): visa validity" },
      url: "https://smartservices.icp.gov.ae/echannels/web/client/default.html#/fileValidity",
      needs: { ne: "'Passport Information' छानेर Passport Number, Passport सकिने मिति र राष्ट्रियता", en: "Choose 'Passport Information': passport number, passport expiry date and nationality" },
      note: { ne: "अबुधाबी, शारजाह, अजमान, उम्म अल क्वेन, रास अल खैमाह र फुजैराहको Visa का लागि।", en: "For visas from Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah." },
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
  qa: [
    {
      label: { ne: "कतार गृह मन्त्रालय (MOI): Visa हेर्ने र Print गर्ने", en: "Qatar Ministry of Interior (MOI): visa inquiry and printing" },
      url: "https://portal.moi.gov.qa/wps/portal/MOIInternet/services/inquiries/visaservices/enquiryandprinting",
      needs: { ne: "Visa Number वा Passport Number, राष्ट्रियता (Nepal) र देखिएको Code", en: "Visa number or passport number, nationality (Nepal) and the code shown" },
    },
  ],
  bh: [
    {
      label: { ne: "बहराइन eVisa: आवेदनको स्थिति", en: "Bahrain eVisa: application status" },
      url: "https://www.evisa.gov.bh/",
      needs: { ne: "Page मा 'Check Application Status' थिचेर त्यहाँ मागिएको आवेदनको विवरण", en: "Tap 'Check Application Status' and enter the application details it asks for" },
    },
  ],
  my: [
    {
      label: { ne: "मलेसिया अध्यागमन: eVISA सक्कली हो कि होइन", en: "Malaysia Immigration: check an eVISA is genuine" },
      url: "https://malaysiavisa.imi.gov.my/evisa/check-evisa",
      needs: { ne: "Passport Number, eVISA को Sticker Number र देखिएको Code", en: "Passport number, the eVISA sticker number and the code shown" },
    },
  ],
  kr: [
    {
      label: { ne: "कोरिया Visa Portal: आवेदनको स्थिति", en: "Korea Visa Portal: application status" },
      url: "https://www.visa.go.kr/",
      needs: { ne: "ENGLISH छानेर 'Check Application Status' मा Passport Number, Passport मा भएको अंग्रेजी नाम र जन्म मिति", en: "Choose ENGLISH, then 'Check Application Status': passport number, English name as in the passport, and date of birth" },
    },
  ],
  mv: [
    {
      label: { ne: "माल्दिभ्स Xpat: Work Permit जाँच", en: "Maldives Xpat: work permit verification" },
      url: "https://xpat.egov.mv/Home/WorkPermitVerify",
      needs: { ne: "Work Permit Number, र नाम वा Passport Number", en: "Work permit number, and the name or passport number" },
    },
  ],
  tr: [
    {
      label: { ne: "टर्की श्रम मन्त्रालय: Work Permit जाँच", en: "Turkish Ministry of Labour: work permit check" },
      url: "https://izinsorgula.csgb.gov.tr/",
      needs: { ne: "पहिलो कोठामा Foreigner ID वा Reference Number, दोस्रोमा Application वा Document Number, अनि Sorgula थिच्नुहोस्", en: "First box: foreigner ID or reference number. Second box: application or document number. Then tap Sorgula" },
      note: { ne: "यो Work Permit का लागि हो, Visa का लागि होइन।", en: "This is for work permits, not visas." },
    },
  ],
  gr: [
    {
      label: { ne: "ग्रीस आप्रवासन मन्त्रालय: फाइलको स्थिति", en: "Greek migration service: file status" },
      url: "https://pf.emigrants.ypes.gr/pf/",
      needs: { ne: "थर (अंग्रेजी अक्षरमा), Passport Number र देखिएको Code", en: "Surname (Latin letters), passport number and the code shown" },
      note: { ne: "यो Residence Permit को फाइलका लागि हो, Visa का लागि होइन।", en: "This is for a residence permit file, not a visa." },
    },
  ],
  pg: [
    {
      label: { ne: "पपुवा न्युगिनी eVisa: Visa स्थिति", en: "Papua New Guinea eVisa: visa status" },
      url: "https://evisa.ica.gov.pg/evisa/account/status",
      needs: { ne: "Passport Number र राष्ट्रियता", en: "Passport number and nationality" },
      note: { ne: "यो Website मर्मतमा भएर कहिलेकाहीँ नखुल्न सक्छ।", en: "This site is sometimes down for maintenance." },
    },
  ],
  kw: [
    {
      label: { ne: "Kuwait Visa: सरकारी Visa Portal", en: "Kuwait Visa: the government visa portal" },
      url: "https://kuwaitvisa.moi.gov.kw/",
      needs: { ne: "'Sign-in' थिचेर खाता बनाउने वा Login गर्ने", en: "Tap 'Sign-in' to create an account or log in" },
      login: true,
      note: { ne: "यहाँ Visit र अरू Visa देखिन्छन्। काम गर्ने Visa नदेखिए नेपाली दूतावासमा सोध्नुहोस्।", en: "It lists visit and similar visas. If your work visa is not there, ask the Nepali embassy." },
    },
  ],
  jo: [
    {
      label: { ne: "जोर्डन गृह मन्त्रालय: E-Services", en: "Jordan Ministry of Interior: e-services" },
      url: "https://eservices.moi.gov.jo/MOI_EVISA/",
      needs: { ne: "'Create New Account' बाट खाता बनाउने वा Login गर्ने। Menu मा 'Visas Search' पनि छ", en: "'Create New Account' or log in. The menu also has 'Visas Search'" },
      login: true,
    },
  ],
  pl: [
    {
      label: { ne: "पोल्यान्ड MOS: Residence Permit को आवेदन", en: "Poland MOS: residence permit application" },
      url: "https://mos.cudzoziemcy.gov.pl/",
      needs: { ne: "'Zaloguj' (Login) थिचेर खाता बनाउने वा Login गर्ने", en: "Tap 'Zaloguj' (log in) to create an account or log in" },
      login: true,
      note: { ne: "यो Residence Permit का लागि हो, Visa का लागि होइन।", en: "This is for residence permits, not visas." },
    },
  ],
  pt: [
    {
      label: { ne: "पोर्चुगल e-VISA: आवेदनको स्थिति", en: "Portugal e-VISA: application status" },
      url: "https://pedidodevistos.mne.gov.pt/VistosOnline/",
      needs: { ne: "आवेदन दिँदा पाएको Access Code वा खाता", en: "The access code or account from when you applied" },
      login: true,
    },
  ],
  rs: [
    {
      label: { ne: "सर्बिया eVisa: मेरो आवेदन", en: "Serbia eVisa: my requests" },
      url: "https://evisa.welcometoserbia.gov.rs/myrequests/index",
      needs: { ne: "सर्बियाको सरकारी eID खाता (Email र Password)", en: "A Serbian government eID account (email and password)" },
      login: true,
    },
  ],
  mt: [
    {
      label: { ne: "माल्टा Single Permit: आवेदनको स्थिति", en: "Malta Single Permit: application status" },
      url: "https://singlepermit.gov.mt/Home",
      needs: { ne: "कम्पनीले Login गरेर हेर्छ। कामदारले आफ्नो Email मा आएको Link बाट हेर्न सक्छ", en: "The employer logs in. The worker can use the link sent to their own email" },
      login: true,
    },
  ],
  nz: [
    {
      label: { ne: "न्युजिल्यान्ड अध्यागमन: Visa जाँच", en: "Immigration New Zealand: Visa Verification Service" },
      url: "https://www.immigration.govt.nz/process-to-apply/once-you-have-a-visa/manage-your-visa-and-passport/the-visa-verification-service/",
      needs: { ne: "RealMe खाता र Visa को विवरण", en: "A RealMe account and the visa details" },
      login: true,
    },
  ],
  ca: [
    {
      label: { ne: "क्यानडा (IRCC): आवेदनको स्थिति", en: "Canada (IRCC): application status" },
      url: "https://www.canada.ca/en/immigration-refugees-citizenship/services/application/check-status.html",
      needs: { ne: "'Temporary residence' छानेपछि आवेदनअनुसार खाता वा विवरण", en: "Choose 'Temporary residence'; then an account or details, depending on how you applied" },
      login: true,
    },
  ],
};

/** What a worker can do for a country: check by number, log in to the official site, or ask the embassy. */
export type VisaStatus = "open" | "login" | "embassy";
export const VISA_STATUSES: VisaStatus[] = ["open", "login", "embassy"];
export const visaStatus = (code: string): VisaStatus => {
  const checks = VISA_CHECKS[code];
  return !checks ? "embassy" : checks.every((c) => c.login) ? "login" : "open";
};

export const VISA_STATUS_LABEL: Record<VisaStatus, Localized> = {
  open: { ne: "जाँच मिल्छ", en: "Online check" },
  login: { ne: "Login गर्ने", en: "Log in" },
  embassy: { ne: "दूतावास", en: "Embassy" },
};

export const VISA_STATUS_TITLE: Record<VisaStatus, Localized> = {
  open: { ne: "Number हालेर Online जाँच्न मिल्छ", en: "Check online with a number" },
  login: { ne: "खाता बनाएर वा Login गरेर हेर्न मिल्छ", en: "Create an account or log in" },
  embassy: { ne: "Online जाँच भेटिएन, दूतावासमा सोध्नुहोस्", en: "No online check found: ask the embassy" },
};

export const VISA_CHECKED = "2027-01-02";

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
  sources: ["https://foreignjob.dofe.gov.np/", "https://visa.mofa.gov.sa/", "https://gdrfad.gov.ae/", "https://u.ae/", "https://portal.moi.gov.qa/", "https://www.evisa.gov.bh/", "https://www.mol.gov.om/", "https://malaysiavisa.imi.gov.my/", "https://www.visa.go.kr/", "https://xpat.egov.mv/", "https://izinsorgula.csgb.gov.tr/", "https://eviza.mae.ro/", "https://evisa.gov.md/"],
  checked: VISA_CHECKED,
};
