import type { Localized } from "./i18n";

export interface OfficialLink {
  name: Localized;
  /** What people find there, in plain words. */
  what: Localized;
  url: string;
}

export interface OfficialGroup {
  icon: string;
  title: Localized;
  links: OfficialLink[];
  note?: Localized;
}

/** Each link was opened on OFFICIAL_LINKS_CHECKED and showed that office's own latest notices or service. */
export const OFFICIAL_LINKS_CHECKED = "2026-12-13";

export const OFFICIAL_GROUPS: OfficialGroup[] = [
  {
    icon: "✈️",
    title: { ne: "वैदेशिक रोजगार", en: "Foreign employment" },
    links: [
      {
        name: { ne: "वैदेशिक रोजगार विभाग: सूचना", en: "Department of Foreign Employment: notices" },
        what: { ne: "श्रम स्वीकृति, नियम परिवर्तन, म्यानपावर र ठगीसम्बन्धी सूचना", en: "Labour approval, rule changes, agencies and fraud warnings" },
        url: "https://dofe.gov.np/category/notices",
      },
      {
        name: { ne: "वैदेशिक रोजगार बोर्ड: सूचना तथा समाचार", en: "Foreign Employment Board: notices and news" },
        what: { ne: "कल्याणकारी कोष, बिमा, क्षतिपूर्ति र छात्रवृत्तिका सूचना", en: "Welfare fund, insurance, compensation and scholarship notices" },
        url: "https://feb.gov.np/media",
      },
    ],
  },
  {
    icon: "🛡️",
    title: { ne: "सामाजिक सुरक्षा कोष (SSF)", en: "Social Security Fund (SSF)" },
    links: [
      {
        name: { ne: "सामाजिक सुरक्षा कोष: सूचना", en: "Social Security Fund: notices" },
        what: { ne: "योगदान, KYC, उपचार र Pension सम्बन्धी सूचना", en: "Contributions, KYC, treatment and pension notices" },
        url: "https://ssf.gov.np/list/Information",
      },
    ],
  },
  {
    icon: "📘",
    title: { ne: "Passport, Document र दूतावास", en: "Passports, documents and embassies" },
    links: [
      {
        name: { ne: "राहदानी विभाग", en: "Department of Passports" },
        what: { ne: "Passport बनाउने र Renew का नयाँ सूचना (गृहपृष्ठको 'समाचार र सूचना')", en: "New notices on passports and renewals (see 'news and notices' on the home page)" },
        url: "https://nepalpassport.gov.np/",
      },
      {
        name: { ne: "कन्सुलर सेवा विभाग", en: "Department of Consular Services" },
        what: { ne: "Document प्रमाणीकरण र विदेशमा रहेका नेपालीसम्बन्धी सूचना (गृहपृष्ठको 'हाइलाइटहरू')", en: "Document attestation and notices for Nepalis abroad (see 'highlights' on the home page)" },
        url: "https://nepalconsular.gov.np/",
      },
      {
        name: { ne: "परराष्ट्र मन्त्रालय: सूचना", en: "Ministry of Foreign Affairs: notices" },
        what: { ne: "दूतावास र विदेशमा रहेका नेपालीसम्बन्धी सूचना", en: "Notices on embassies and Nepalis abroad" },
        url: "https://mofa.gov.np/category/information/",
      },
    ],
  },
  {
    icon: "👮",
    title: { ne: "Police Report", en: "Police report" },
    links: [
      {
        name: { ne: "नेपाल प्रहरी", en: "Nepal Police" },
        what: { ne: "प्रहरीका ताजा सूचना (गृहपृष्ठको 'ताजा Update')", en: "Latest police notices (see 'latest updates' on the home page)" },
        url: "https://nepalpolice.gov.np/",
      },
      {
        name: { ne: "Police Report: Online Application", en: "Police clearance: online application" },
        what: { ne: "Police Report को Official Online Application System", en: "The official online police clearance system" },
        url: "https://opcr.nepalpolice.gov.np/",
      },
    ],
  },
  {
    icon: "🪪",
    title: { ne: "राष्ट्रिय परिचयपत्र र License", en: "National ID and licence" },
    links: [
      {
        name: { ne: "राष्ट्रिय परिचयपत्र विभाग: सूचना", en: "Department of National ID: notices" },
        what: { ne: "परिचयपत्र दर्ता अभियान र नयाँ नियमका सूचना", en: "Registration campaigns and new rules" },
        url: "https://donidcr.gov.np/category/notices",
      },
      {
        name: { ne: "यातायात व्यवस्था विभाग", en: "Department of Transport Management" },
        what: { ne: "License सम्बन्धी सूचना र प्रेस विज्ञप्ति (गृहपृष्ठको 'हाइलाइटहरू')", en: "Licence notices and press releases (see 'highlights' on the home page)" },
        url: "https://dotm.gov.np/",
      },
    ],
  },
  {
    icon: "💱",
    title: { ne: "विनिमय दर", en: "Exchange rates" },
    links: [
      {
        name: { ne: "नेपाल राष्ट्र बैंक: आजको विनिमय दर", en: "Nepal Rastra Bank: today's exchange rates" },
        what: { ne: "रियाल, रिङ्गिट, डलर लगायत विदेशी मुद्राको Official दर", en: "Official rates for riyal, ringgit, dollar and other currencies" },
        url: "https://www.nrb.org.np/forex/",
      },
    ],
  },
  {
    icon: "📈",
    title: { ne: "IPO (सेयर) सूचना", en: "IPO (share) information" },
    links: [
      {
        name: { ne: "धितोपत्र बोर्ड (SEBON): स्वीकृत IPO", en: "Securities Board (SEBON): approved IPOs" },
        what: { ne: "कुन कम्पनीको IPO स्वीकृत भयो भन्ने Official सूची", en: "The official list of approved IPOs" },
        url: "https://www.sebon.gov.np/ipo-approved",
      },
      {
        name: { ne: "धितोपत्र बोर्ड: IPO Application सूची", en: "SEBON: IPO applications in the pipeline" },
        what: { ne: "IPO का लागि Application दिएका कम्पनी", en: "Companies that have applied for an IPO" },
        url: "https://www.sebon.gov.np/ipo-pipeline",
      },
      {
        name: { ne: "MeroShare (CDSC)", en: "MeroShare (CDSC)" },
        what: { ne: "IPO मा Application दिने Official System", en: "The official system to apply for an IPO" },
        url: "https://meroshare.cdsc.com.np/",
      },
      {
        name: { ne: "IPO नतिजा (CDSC)", en: "IPO results (CDSC)" },
        what: { ne: "सेयर परेको छ कि छैन हेर्ने Official Page", en: "The official page to see whether you were allotted shares" },
        url: "https://iporesult.cdsc.com.np/",
      },
    ],
    note: {
      ne: "धितोपत्र बोर्डले कतिपय IPO मा वैदेशिक रोजगारीमा रहेका नेपालीका लागि छुट्टै सेयर छुट्याउँछ (विवरणपत्रमा 'Foreign Employment' लेखिएको हुन्छ)। यो जानकारी मात्र हो, लगानीको सल्लाह होइन। लगानीको निर्णय आफैँ सोचेर गर्नुहोस्।",
      en: "For some IPOs, SEBON sets aside shares for Nepalis in foreign employment (the prospectus says 'Foreign Employment'). This is information only, not investment advice. Make investment decisions yourself.",
    },
  },
];
