import type { Localized, PATHS } from "./i18n";

/**
 * The picture notices at the top of the home page, in the owner's order (2026-12-15); full-size originals 2172×724 from the owner (2026-12-17).
 * Each picture is a 3:1 banner made by the owner. The pictures only slide; tapping one opens nothing (owner, 2026-12-28).
 */
export interface NoticeSlide {
  /** The page the picture is about. */
  page: keyof typeof PATHS;
  image: string;
  /** What the picture says, for screen readers and search engines. */
  alt: Localized;
}

export const NOTICE_SLIDES: NoticeSlide[] = [
  {
    page: "shram",
    image: "/images/notices/shram.webp",
    alt: {
      ne: "श्रम Renew गर्ने समय भयो? उमेर र कम्पनी छान्नुहोस्, जम्मा शुल्क, लाग्ने समय र Document हेर्नुहोस्",
      en: "Time to renew your labour approval? Choose your age and company to see the total fee, time and documents",
    },
  },
  {
    page: "newShram",
    image: "/images/notices/naya-shram.webp",
    alt: {
      ne: "नयाँ श्रम स्वीकृतिका लागि आवश्यक Document के-के छन्? पूरा विवरण यहाँ हेर्नुहोस्",
      en: "Which documents do you need for a new labour approval? See the full details here",
    },
  },
  {
    page: "fraud",
    image: "/images/notices/thagi.webp",
    alt: {
      ne: "वैदेशिक रोजगारीमा जानुअघि सबै कुरा बुझ्नुहोस्, ठगीबाट बच्नुहोस्, उजुरी गर्ने तरिका",
      en: "Before going abroad for work, understand everything, avoid fraud and know how to complain",
    },
  },
  {
    page: "passport",
    image: "/images/notices/passport.webp",
    alt: {
      ne: "Passport नयाँ वा Renew: तपाईं आफैँ गर्न सक्नुहुन्छ, सम्पूर्ण जानकारी यहाँ हेर्नुहोस्",
      en: "New or renewed passport: you can do it yourself, see all the information here",
    },
  },
  {
    page: "visa",
    image: "/images/notices/visa.webp",
    alt: {
      ne: "Visa सक्कली हो कि होइन? पैसा तिर्नुअघि आफैँ जाँच्नुहोस्",
      en: "Is the visa real? Check it yourself before you pay",
    },
  },
  {
    page: "embassy",
    image: "/images/notices/dutawas.webp",
    alt: {
      ne: "आफू काम गरिरहेको देशको नेपाली दूतावासको सम्पर्क Number र जानकारी",
      en: "Contact numbers and details of the Nepali embassy in the country where you work",
    },
  },
  {
    page: "police",
    image: "/images/notices/police.webp",
    alt: {
      ne: "नेपाल Police Report (Police Clearance Certificate) सम्बन्धी पूरा विवरण",
      en: "Everything about the Nepal Police Clearance Certificate",
    },
  },
  {
    page: "ticket",
    image: "/images/notices/ticket.webp",
    alt: {
      ne: "सस्तो Flight Ticket चाहिएको छ? Ticket आजै Book गर्नुहोस्",
      en: "Need a cheap flight ticket? Book today",
    },
  },
  {
    page: "ssf",
    image: "/images/notices/ssf-kyc.webp",
    alt: {
      ne: "SSF KYC Update गर्नुभयो? के-कुन फाइदा? KYC र फाइदा हेर्नुहोस्",
      en: "Updated your SSF KYC? See the KYC steps and benefits",
    },
  },
  {
    page: "ssfHospitals",
    image: "/images/notices/ssf-aspatal.webp",
    alt: {
      ne: "SSF मा आबद्ध अस्पताल कुन-कुन छन्? अहिले हेर्नुहोस्",
      en: "Which hospitals work with SSF? See them now",
    },
  },
];
