import type { Guide } from "./guides";

const NBL = "https://nepalbank.com.np/digital/products/saving-account";
const CDSC = "https://cdsc.com.np";
const UAE_ATTESTATION = "https://www.mofa.gov.ae/en/Missions/Kathmandu/Services/Services-for-Individuals/Attestation-Information";

/**
 * Online forms we help Nepalis abroad with, in two places by subject (owner, 2027-01-02): bank, MeroShare and IPO have their own card,
 * the UAE papers sit with the police report. We prepare the papers and help fill the form; the customer does the video KYC, OTP, PIN
 * and the final "apply" alone, and the bank, DP or office decides. No investment advice, no handling of money.
 * Banks: Nepal Bank and ADBL product pages. Demat: Kathmandu Post, 2026-12-16. UAE: the UAE embassy's own page. That visit visas
 * need no police report is news only (Annapurna Express, 2026-10-15), so the page tells people to ask the embassy. Fees are left out.
 */
const ALERT: Guide["alert"] = {
  title: { ne: "OTP, PIN र Password कसैलाई नदिनुहोस्", en: "Never give anyone your OTP, PIN or password" },
  text: {
    ne: "हामीलाई पनि होइन। हामी Form भर्न सहजीकरण गर्छौँ, निर्णय बैंक वा सम्बन्धित कार्यालयले गर्छ।",
    en: "Not even us. We help you fill in the form. The bank or office decides.",
  },
};

const HELP: NonNullable<Guide["help"]> = {
  title: { ne: "हामी के गर्छौँ?", en: "What do we do?" },
  points: [
    { ne: "Document जाँच्छौँ र Online Form भर्न सहजीकरण गर्छौँ।", en: "We check your documents and help you fill in the online form." },
    { ne: "Video Call, OTP, PIN र पैसा तिर्ने काम तपाईं आफैँ गर्नुहुन्छ।", en: "You do the video call, OTP, PIN and payment yourself." },
    { ne: "सेवा सहजीकरण शुल्क काम सुरु गर्नुअघि WhatsApp मा सोध्नुहोस्।", en: "Ask us on WhatsApp for our facilitation fee before we start." },
  ],
  message: { ne: "नमस्कार, मलाई Online Form भर्न सहयोग चाहियो।", en: "Hello, I need help with an online form." },
};

export const BANK_GUIDE: Guide = {
  alert: ALERT,
  contactsTitle: { ne: "", en: "" },
  contacts: [],
  sections: [
    {
      title: { ne: "१. बैंक र Remittance खाता खोल्ने", en: "1. Open a bank or remittance account" },
      points: [
        { ne: "कसलाई: विदेशमा काम गर्ने नेपाली। धेरै बैंकमा Online Form भरेर Video Call (KYC) बाट खाता खुल्छ।", en: "For Nepalis working abroad. Many banks open an account with an online form and a video call (KYC)." },
        { ne: "चाहिने Document: Passport र Visa, श्रम स्वीकृति, नागरिकता वा राष्ट्रिय परिचयपत्र र Photo।", en: "Documents: passport and visa, labour approval, citizenship or national ID, and a photo." },
        { ne: "Remittance खातामा विदेशबाट पठाएको रकम मात्र जम्मा हुन्छ।", en: "Only money sent from abroad can go into a remittance account." },
        { ne: "Mobile Banking पनि यही खातासँगै माग्न मिल्छ।", en: "You can ask for mobile banking with the same account." },
      ],
      links: [
        { label: { ne: "उदाहरण: नेपाल बैंकको Remittance खाता", en: "Example: Nepal Bank remittance account" }, url: `${NBL}/remittance-saving-account` },
        { label: { ne: "उदाहरण: कृषि विकास बैंकको मातृभूमि खाता", en: "Example: ADBL Matribhumi account" }, url: "https://adbl.gov.np/en/products/deposit/saving-account/matribhumi-bachat-khata" },
      ],
      note: {
        ne: "नियम बैंकपिच्छे फरक हुन्छ। कुनै बैंकमा शाखा गएर KYC नगरेसम्म पैसा निकाल्न मिल्दैन। खाता खोल्नुअघि सोध्नुहोस्।",
        en: "Rules differ by bank. Some do not let you take money out until you visit a branch for KYC. Ask before you open the account.",
      },
    },
    {
      title: { ne: "२. Demat र MeroShare खाता खोल्ने", en: "2. Open a Demat and MeroShare account" },
      points: [
        { ne: "Demat मा तपाईंको सेयर रहन्छ। MeroShare बाट IPO भरिन्छ। दुवै एउटै बैंक वा Capital (DP) बाट खुल्छ।", en: "Demat holds your shares and MeroShare is where you apply for IPOs. The same bank or capital company (DP) opens both." },
        { ne: "चाहिने Document: नागरिकता, Passport, Visa, श्रम स्वीकृति, Photo र हस्ताक्षर।", en: "Documents: citizenship, passport, visa, labour approval, photo and signature." },
        { ne: "नेपालको बैंक खाता Number र विदेशको ठेगाना पनि चाहिन्छ।", en: "You also need a bank account number in Nepal and your address abroad." },
        { ne: "Form पछि DP ले Video Call बाट तपाईंलाई चिन्छ, अनि १६ अङ्कको Demat Number दिन्छ।", en: "After the form, the DP checks who you are by video call and gives you a 16-digit Demat number." },
      ],
      links: [{ label: { ne: "स्वीकृत DP को सूची (CDSC)", en: "List of approved DPs (CDSC)" }, url: `${CDSC}/listofdp`, main: true }],
      note: { ne: "खाता खोल्ने र वार्षिक शुल्क DP पिच्छे फरक हुन्छ।", en: "Opening and yearly fees differ by DP." },
    },
    {
      title: { ne: "३. IPO भर्ने तरिका", en: "3. How to apply for an IPO" },
      points: [
        { ne: "श्रम स्वीकृति लिई विदेशमा काम गर्नेलाई IPO मा १०% सेयर छुट्याइन्छ।", en: "10% of an IPO is set aside for Nepalis working abroad with a labour approval." },
        { ne: "त्यो कोटाका लागि आफ्नै नामको Remittance खाता, Demat, CRN र MeroShare चाहिन्छ।", en: "For that quota you need a remittance account in your own name, Demat, a CRN and MeroShare." },
        { ne: "आफू काम गर्ने देशबाट ६ महिनाभित्र कम्तीमा रु ५०,००० त्यो खातामा पठाएको हुनुपर्छ।", en: "You must have sent at least Rs 50,000 to that account within 6 months, from the country you work in." },
        { ne: "MeroShare मा Login गरी My ASBA खोल्नुहोस्, कम्पनी र कित्ता छान्नुहोस्, अनि आफ्नै PIN राखेर पठाउनुहोस्।", en: "Log in to MeroShare, open My ASBA, choose the company and number of shares, then submit with your own PIN." },
      ],
      links: [
        { label: { ne: "MeroShare खोल्नुहोस्", en: "Open MeroShare" }, url: "https://meroshare.cdsc.com.np/", main: true },
        { label: { ne: "IPO नतिजा हेर्नुहोस्", en: "See IPO results" }, url: "https://iporesult.cdsc.com.np/" },
      ],
      note: {
        ne: "यो तरिका मात्र हो, लगानीको सल्लाह होइन। हामी कसैको नामबाट IPO भर्दैनौँ। ६ महिना कसरी गनिन्छ, आफ्नो बैंकमा सोध्नुहोस्।",
        en: "This is how to do it, not investment advice. We do not apply for IPOs in anyone's name. Ask your bank how the 6 months are counted.",
      },
    },
  ],
  sources: [
    `${NBL}/remittance-saving-account`,
    `${NBL}/nbl-remittance-ipo-saving-account`,
    "https://adbl.gov.np/en/products/deposit/saving-account/matribhumi-bachat-khata",
    "https://kathmandupost.com/money/2026/12/16/how-nepalis-working-abroad-can-invest-in-nepal-s-stock-market",
  ],
  checked: "2027-01-02",
  help: HELP,
};

export const UAE_POLICE_GUIDE: Guide = {
  alert: ALERT,
  contactsTitle: { ne: "UAE को आधिकारिक सम्पर्क", en: "Official UAE contacts" },
  contacts: [
    { label: { ne: "UAE दूतावास, काठमाडौँ", en: "UAE Embassy, Kathmandu" }, value: "KathmanduEmb@mofa.gov.ae", href: "mailto:KathmanduEmb@mofa.gov.ae" },
    { label: { ne: "UAE MOFA Website सहायता", en: "UAE MOFA website help" }, value: "+971 800 44444", href: "tel:+97180044444" },
  ],
  sections: [
    {
      title: { ne: "१. नेपालको Police Report मा UAE MOFA", en: "1. UAE MOFA stamp on a Nepal police report" },
      points: [
        { ne: "पहिलो: नेपाल प्रहरीबाट Online Police Report लिने।", en: "First: get the police report online from Nepal Police." },
        { ne: "दोस्रो: नेपालको कन्सुलर सेवा विभागबाट Online प्रमाणीकरण गर्ने।", en: "Second: have it attested online by Nepal's Department of Consular Services." },
        { ne: "तेस्रो: UAE MOFA को Website मा UAE Pass बाट Login गरी Form भर्ने र शुल्क तिर्ने। यसमै UAE दूतावास र UAE MOFA दुवैको प्रमाणीकरण हुन्छ।", en: "Third: log in to the UAE MOFA website with UAE Pass, fill in the form and pay. This covers both the UAE embassy and UAE MOFA." },
        { ne: "Courier ले सक्कल Document लिन आउँछ। प्रमाणित Document Email मा आउँछ, सक्कल पनि फिर्ता हुन्छ।", en: "A courier collects the original. The attested document comes by email and the original is returned." },
      ],
      links: [
        { label: { ne: "UAE दूतावासको आधिकारिक जानकारी", en: "The UAE embassy's official page" }, url: UAE_ATTESTATION, main: true },
        { label: { ne: "Police Report का Document", en: "Police report documents" }, url: "/police" },
        { label: { ne: "कन्सुलर प्रमाणीकरण Form", en: "Consular attestation form" }, url: "https://att.nepalconsular.gov.np/" },
      ],
      note: {
        ne: "UAE Pass र शुल्क तिर्ने काम तपाईं आफैँले गर्नुपर्छ। आफ्नो Visa मा Police Report चाहिन्छ कि चाहिँदैन, Company वा UAE दूतावासमा सोध्नुहोस्।",
        en: "You use your own UAE Pass and make the payment yourself. Ask your company or the UAE embassy whether your visa needs a police report.",
      },
    },
    {
      title: { ne: "२. UAE को Police Report (UAE बसेकालाई)", en: "2. A UAE police report (if you lived in the UAE)" },
      points: [
        { ne: "UAE मा बसेको अवधिको Police Report UAE को प्रहरीले मात्र दिन्छ।", en: "Only the UAE police can give a report for the time you lived there." },
        { ne: "Dubai Police वा UAE को गृह मन्त्रालय (MOI) को Website बाट मात्र Form भरिन्छ। दूतावासले यो बनाउँदैन।", en: "You can apply only on the Dubai Police or UAE Ministry of Interior (MOI) website. The embassy does not issue it." },
        { ne: "तयार राख्नुहोस्: Passport, Photo, पुरानो UAE Visa र Emirates ID (भएमा)।", en: "Keep ready: passport, photo, old UAE visa and Emirates ID (if you have it)." },
        { ne: "नेपालबाट भर्दा औँठाछाप (Fingerprint) माग्न सक्छ।", en: "If you apply from Nepal, you may be asked for fingerprints." },
      ],
      links: [
        { label: { ne: "Dubai Police को Website", en: "Dubai Police website" }, url: "https://www.dubaipolice.gov.ae/", main: true },
        { label: { ne: "UAE MOI को Website", en: "UAE MOI website" }, url: "https://moi.gov.ae/" },
      ],
      note: { ne: "शुल्क र Document UAE ले बदल्न सक्छ। तिर्नुअघि आधिकारिक Website मा हेर्नुहोस्।", en: "The UAE can change the fee and documents. Check the official website before you pay." },
    },
  ],
  sources: [
    UAE_ATTESTATION,
    "https://att.nepalconsular.gov.np/",
    "https://www.mofa.gov.ae/en/missions/singapore/uae-relationships/obtaining-certificate-of-police-clearance-from-the-uae",
  ],
  checked: "2027-01-02",
  help: HELP,
};

/** One service in the three-step window: the WhatsApp message names it. */
export function namedGuide(guide: Guide, index: number): Guide {
  const name = guide.sections[index]!.title;
  const plain = (text: string) => text.replace(/^[\d०-९]+\.\s*/, "");
  return {
    ...guide,
    help: {
      ...guide.help!,
      message: {
        ne: `नमस्कार, मलाई यो काममा सहयोग चाहियो: ${plain(name.ne)}। के-के Document पठाऊँ?`,
        en: `Hello, I need help with this: ${plain(name.en)}. Which documents should I send?`,
      },
    },
  };
}
