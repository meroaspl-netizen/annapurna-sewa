import type { Metadata } from "next";
import {
  ADDRESS,
  BUSINESS_NAME,
  EMAIL,
  FACEBOOK_URL,
  GEO,
  OPENING_HOURS,
  PHONE_DISPLAY,
  PHONE_E164,
  LANDLINE_E164,
  REGISTRATION_NUMBER,
  SITE_URL,
  TIKTOK_URL,
  WHATSAPP_NUMBER,
} from "./constants";
import { getDictionary, PATHS, type Lang } from "./i18n";
import { getFaq, PROCESSING_TIME } from "./site-content";

const HOME_META = {
  ne: {
    title:
      "श्रम स्वीकृति नवीकरण र हवाई टिकट | Work Permit Renewal Nepal – Annapurna Sewa",
    description: `श्रम स्वीकृति नवीकरण सहजीकरण: कम्पनी उही भए सामान्यतया ${PROCESSING_TIME.sameCompany.ne}, कम्पनी परिवर्तन वा नयाँ श्रम भए ${PROCESSING_TIME.changedCompanyOrNew.ne}। दुबई, दोहा र क्वालालम्पुरको हवाई टिकट पनि। फोन: ${PHONE_DISPLAY}`,
  },
  en: {
    title:
      "Work Permit Renewal & Flight Tickets Nepal | Annapurna Sewa Kathmandu",
    description: `Nepal work permit (Shram Swikriti) renewal help: usually ${PROCESSING_TIME.sameCompany.en} for the same company, ${PROCESSING_TIME.changedCompanyOrNew.en} for a company change. Flight tickets to Dubai, Doha & Kuala Lumpur. Call: ${PHONE_DISPLAY}`,
  },
} as const;

function pageMetadata(
  lang: Lang,
  page: keyof typeof PATHS,
  title: string,
  description: string,
): Metadata {
  const url = PATHS[page][lang];
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...PATHS[page], "x-default": PATHS[page].ne },
    },
    openGraph: {
      title,
      description,
      type: "website",
      url,
      siteName: BUSINESS_NAME,
      locale: lang === "ne" ? "ne_NP" : "en_US",
      images: [
        { url: "/logo.jpg", width: 200, height: 200, alt: BUSINESS_NAME },
      ],
    },
    twitter: { card: "summary", title, description, images: ["/logo.jpg"] },
  };
}

export function homeMetadata(lang: Lang): Metadata {
  return pageMetadata(
    lang,
    "home",
    HOME_META[lang].title,
    HOME_META[lang].description,
  );
}

export function noticesMetadata(lang: Lang): Metadata {
  const t = getDictionary(lang);
  return pageMetadata(
    lang,
    "notices",
    `${t.noticesTitle} | ${t.businessName}`,
    t.noticesIntro,
  );
}

export function servicePageMetadata(
  lang: Lang,
  page: "shram" | "newShram" | "ticket" | "ssf" | "police" | "passport" | "faq" | "refund" | "ask" | "ai" | "ssfHospitals" | "reminder" | "welfare" | "fraud" | "documents" | "nid" | "healthInsurance" | "returning" | "bankIpo" | "licence" | "embassy" | "visa" | "official" | "app" | "medical" | "about" | "shramCheck" | "destinations" | "privacy",
): Metadata {
  const t = getDictionary(lang);
  const text = {
    shram: [t.shramPageTitle, t.shramPageIntro],
    ticket: [t.ticketPageTitle, t.ticketPageIntro],
    ssf: [t.ssfTitle, t.ssfPageIntro],
    newShram: [t.newShramTitle, t.newShramPageIntro],
    police: [t.policeTitle, t.policePageIntro],
    passport: [t.passportTitle, t.passportPageIntro],
    faq: [t.faqTitle, t.faqPageIntro],
    refund: [t.refundPageTitle, t.refundPageIntro],
    ask: [t.askTitle, t.askPageIntro],
    ai: [t.aiTitle, t.aiPageIntro],
    ssfHospitals: [t.hospitalsTitle, t.hospitalsPageIntro],
    reminder: [t.reminderTitle, t.reminderPageIntro],
    welfare: [t.welfareTitle, t.welfarePageIntro],
    fraud: [t.fraudTitle, t.fraudPageIntro],
    documents: [t.documentsTitle, t.documentsPageIntro],
    nid: [t.nidTitle, t.nidPageIntro],
    healthInsurance: [t.healthTitle, t.healthPageIntro],
    returning: [t.returningTitle, t.returningPageIntro],
    bankIpo: [t.bankIpoTitle, t.bankIpoPageIntro],
    licence: [t.licenceTitle, t.licencePageIntro],
    embassy: [t.embassyTitle, t.embassyPageIntro],
    visa: [t.visaTitle, t.visaPageIntro],
    official: [t.officialTitle, t.officialPageIntro],
    app: [t.appTitle, t.appPageIntro],
    medical: [t.medicalTitle, t.medicalPageIntro],
    about: [t.aboutTitle, t.aboutPageIntro],
    shramCheck: [t.shramCheckTitle, t.shramCheckIntro],
    destinations: [t.destTitle, t.destPageIntro],
    privacy: [t.privacyTitle, t.privacyPageIntro],
  }[page];
  return pageMetadata(lang, page, `${text[0]} | ${t.businessName}`, text[1]!);
}

export function buildJsonLd(lang: Lang) {
  const organization = {
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/logo.jpg`,
    logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.jpg` },
    identifier: {
      "@type": "PropertyValue",
      name: "Company registration number",
      value: REGISTRATION_NUMBER,
    },
    telephone: [PHONE_E164, LANDLINE_E164],
    email: EMAIL,
    address: { "@type": "PostalAddress", ...ADDRESS },
    geo: { "@type": "GeoCoordinates", ...GEO },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: OPENING_HOURS.days,
      opens: OPENING_HOURS.opens,
      closes: OPENING_HOURS.closes,
    },
    priceRange: "$$",
    areaServed: [
      { "@type": "Country", name: "Nepal" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Qatar" },
      { "@type": "Country", name: "Malaysia" },
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Country", name: "Kuwait" },
      { "@type": "Country", name: "Oman" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Work Permit Renewal Support",
            alternateName: "Shram Swikriti Navikarana",
            description:
              "Professional Nepal work permit (Shram Swikriti) renewal assistance for migrant workers going to UAE, Qatar, Malaysia, and Saudi Arabia.",
            areaServed: ["Nepal", "UAE", "Qatar", "Malaysia", "Saudi Arabia"],
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "International Flight Ticket Booking",
            description:
              "Help with booking international flight tickets from Kathmandu (KTM) to Dubai, Doha, Kuala Lumpur, Riyadh and other destinations.",
            areaServed: "Worldwide",
          },
        },
      ],
    },
    sameAs: [`https://wa.me/${WHATSAPP_NUMBER}`, FACEBOOK_URL, TIKTOK_URL],
  };

  const faqPage = {
    "@type": "FAQPage",
    mainEntity: [...getFaq("permit", lang), ...getFaq("flight", lang)].map(
      (entry) => ({
        "@type": "Question",
        name: entry.question,
        acceptedAnswer: { "@type": "Answer", text: entry.answer },
      }),
    ),
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: `${BUSINESS_NAME} — Work Permit Renewal & Flight Ticket Booking Nepal`,
    description:
      "Nepal work permit renewal (Shram Swikriti navikarana) and international flight ticket booking service in Kathmandu.",
    inLanguage: ["en", "ne"],
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organization, faqPage, website],
  };
}
