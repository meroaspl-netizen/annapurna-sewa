import type { Localized } from "./i18n";

/**
 * Photo banners at the top of the renewal, police and SSF pages.
 * All three use the owner's portrait (sent 2026-12-13). Government, police and SSF
 * emblems stay out: we are a private helper,
 * not a government office, so the site must not look like one.
 */
export interface ServiceBanner {
  image: string;
  /** More of the owner's 16:9 pictures, shown after `image` in a slider. */
  moreImages?: { src: string; alt: Localized }[];
  kicker: Localized;
  title: Localized;
  subtitle: Localized;
  pointsTitle: Localized;
  points: Localized[];
  button: Localized;
  message: Localized;
  slogan?: Localized;
}

export const BANNERS = {
  shram: {
    image: "/images/banners/shram.webp",
    // The owner's own designs (2026-12-18); on the sample passport only the face, name, personal number, birth date, machine-readable lines and emergency contact are lightly blurred (owner asked to keep the rest clear).
    moreImages: [
      {
        src: "/images/banners/shram-2.webp",
        alt: {
          ne: "श्रम स्वीकृति लिएर काम गर्दा के फाइदा पाइन्छ?",
          en: "What do you gain by working abroad with labour approval?",
        },
      },
      {
        src: "/images/banners/shram-3.webp",
        alt: {
          ne: "श्रम स्वीकृति नवीकरण (Renew): तपाईंको श्रम Renew हो वा नयाँ गर्नुपर्ने हो?",
          en: "Labour permit renewal: do you need a renewal or a new labour approval?",
        },
      },
    ],
    kicker: { ne: "श्रम Renew (Labour Permit Renewal)", en: "Labour permit renewal" },
    title: { ne: "श्रम Renew गर्ने समय भयो?", en: "Time to renew your labour permit?" },
    subtitle: { ne: "सहजीकरण सेवा, शुल्क पहिल्यै प्रस्ट", en: "Help with the process, fees made clear first" },
    pointsTitle: { ne: "हामीले गर्ने सेवाहरू", en: "What we do" },
    points: [
      { ne: "श्रम Renew को Application मा सहजीकरण", en: "Help with the renewal application" },
      { ne: "Document जाँच र कसरी गर्ने भन्ने जानकारी", en: "Document check and step-by-step guidance" },
      { ne: "Online Application (वैदेशिक रोजगार System)", en: "Online application (Foreign Employment system)" },
      { ne: "Reject भएको Application मिलाउन सहयोग", en: "Help when an application is rejected" },
      { ne: "उही वा नयाँ कम्पनी, दुवैका लागि सहयोग", en: "Same company or a new one" },
    ],
    button: { ne: "आजै WhatsApp गर्नुहोस्", en: "Message us on WhatsApp" },
    message: { ne: "नमस्कार, मलाई श्रम Renew गर्नु छ।", en: "Hello, I want to renew my labour permit." },
  },
  police: {
    image: "/images/banners/police.webp",
    kicker: { ne: "MOFA प्रमाणीकरणसहित", en: "With MOFA attestation" },
    title: { ne: "नेपाल प्रहरी क्लियरेन्स Report", en: "Nepal Police Clearance Report" },
    subtitle: {
      ne: "नेपाल प्रहरीबाट जारी हुने Certificate, जसले तपाईंको आपराधिक अभिलेख नभएको पुष्टि गर्छ।",
      en: "A certificate from Nepal Police confirming you have no criminal record.",
    },
    pointsTitle: { ne: "कहाँ-कहाँ चाहिन्छ?", en: "Where is it needed?" },
    points: [
      { ne: "विदेश अध्ययन (Study Visa)", en: "Study abroad (study visa)" },
      { ne: "वैदेशिक रोजगार (Work Visa)", en: "Foreign employment (work visa)" },
      { ne: "स्थायी बसोबास (Permanent Residence)", en: "Permanent residence" },
      { ne: "अन्य कानुनी तथा सरकारी प्रयोजन", en: "Other legal and official purposes" },
    ],
    button: { ne: "आजै Application गर्न WhatsApp गर्नुहोस्", en: "Apply today on WhatsApp" },
    message: { ne: "नमस्कार, मलाई Police Report (MOFA सहित) बनाउनु छ।", en: "Hello, I need a police report with MOFA attestation." },
  },
  ssf: {
    image: "/images/banners/ssf.webp",
    // The owner's own designs (2026-12-18). The 123 hospitals match content/ssf-hospitals.json (ssf.gov.np).
    moreImages: [
      {
        src: "/images/banners/ssf-2.webp",
        alt: {
          ne: "सामाजिक सुरक्षा Card बाट उपचार सुविधा सहजै पाइन्छ: आबद्ध अस्पतालमा जानुहोस्, Card देखाउनुहोस्, उपचार लिनुहोस्",
          en: "Treatment made easy with the Social Security card: go to an affiliated hospital, show your card, get treated",
        },
      },
      {
        src: "/images/banners/ssf-3.webp",
        alt: {
          ne: "सामाजिक सुरक्षा कोषमा देशभर १२३ वटा अस्पताल आबद्ध छन्",
          en: "123 hospitals across Nepal are affiliated with the Social Security Fund",
        },
      },
      {
        src: "/images/banners/ssf-4.webp",
        alt: {
          ne: "सामाजिक सुरक्षा कोष (SSF) KYC Update किन गर्नुपर्छ?",
          en: "Why update your Social Security Fund (SSF) KYC?",
        },
      },
    ],
    kicker: { ne: "सामाजिक सुरक्षा कोष (SSF)", en: "Social Security Fund (SSF)" },
    title: { ne: "आजै KYC Update गर्नुहोस्!", en: "Update your KYC today!" },
    subtitle: { ne: "KYC Update भएपछि यी सुविधा पाउन सजिलो हुन्छ", en: "With your KYC up to date, these benefits are easier to claim" },
    pointsTitle: { ne: "KYC Update पछि पाउनुहुने सुविधा", en: "Benefits after a KYC update" },
    points: [
      { ne: "औषधि उपचार र प्रसूति सुविधा", en: "Medical treatment and maternity" },
      { ne: "दुर्घटना सुरक्षा तथा उपचार खर्च", en: "Accident protection and treatment costs" },
      { ne: "अशक्त भए मासिक Pension", en: "Monthly pension if disabled" },
      { ne: "आश्रित परिवारका लागि सुरक्षा (बालबालिकाको शिक्षा भत्तासहित)", en: "Protection for dependants, including children's education allowance" },
      { ne: "६० वर्षपछि वृद्धावस्था सुरक्षा (Pension)", en: "Old-age protection (pension) after 60" },
    ],
    button: { ne: "KYC का लागि WhatsApp गर्नुहोस्", en: "Message us for KYC" },
    message: { ne: "नमस्कार, मलाई SSF KYC Update गर्नु छ।", en: "Hello, I want to update my SSF KYC." },
    slogan: { ne: "तपाईंको सामाजिक सुरक्षा, तपाईंको सुरक्षित भविष्य!", en: "Your social security, your secure future!" },
  },
} satisfies Record<string, ServiceBanner>;

export const DIRECTOR = {
  photo: "/images/team/suraj-adhikari-2026.webp",
  name: { ne: "सुरज अधिकारी", en: "Suraj Adhikari" },
  role: { ne: "सञ्चालक, अन्नपूर्ण सेवा प्रा. लि.", en: "Director, Annapurna Sewa Pvt. Ltd." },
  quote: {
    ne: "विदेशमा पसिना बगाउने हरेक नेपालीको काम सजिलो र पारदर्शी होस् भन्ने हाम्रो उद्देश्य हो।",
    en: "Our aim is simple: every Nepali working abroad deserves paperwork that is easy and honest.",
  },
  message: {
    ne: [
      "नमस्कार। म सुरज अधिकारी, अन्नपूर्ण सेवा प्रा. लि. को सञ्चालक।",
      "विदेशमा काम गर्ने धेरै दाजुभाइ दिदीबहिनीले सानो कामका लागि पनि धेरै पैसा र समय गुमाएको मैले नजिकबाट देखेको छु। त्यसैले हाम्रो नियम सरल छ: पहिले हामी सिकाउँछौँ। आफैँ गर्न सक्नुहुन्छ भने आफैँ गर्नुहोस्। नसक्नेलाई मात्र हामी सहयोग गर्छौँ, शुल्क पहिल्यै प्रस्ट भनेर।",
      "सरकारी रकम कति र डकुमेन्टेसन शुल्क कति भनेर छुट्टाछुट्टै देखाउँछौँ। कुनै प्रश्न छ भने WhatsApp मा सिधै सोध्नुहोस्।",
      "धन्यवाद। 🙏",
    ],
    en: [
      "Namaste. I am Suraj Adhikari, director of Annapurna Sewa Pvt. Ltd.",
      "I have seen many brothers and sisters working abroad lose money and time over small tasks. So our rule is simple: first we teach. If you can do it yourself, please do. We help only those who cannot, with the fee made clear first.",
      "We always show the government amount and the documentation fee separately. If you have a question, ask us directly on WhatsApp.",
      "Thank you. 🙏",
    ],
  },
} as const;
