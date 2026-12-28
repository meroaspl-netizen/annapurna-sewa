import type { Localized } from "./i18n";

export interface Destination {
  name: Localized;
  /** Two-letter country code; the round flag is public/flags/<code>.svg. */
  code: string;
  /** That country's visa or residence card, as the worker sends it for a renewal. */
  card: Localized;
}

export const DESTINATIONS: Destination[] = [
  {
    name: { ne: "कतार", en: "Qatar" },
    code: "qa",
    card: {
      ne: "QID (कतार ID Card) को दुवैतर्फको Photo",
      en: "Both sides of your QID (Qatar ID card)",
    },
  },
  {
    name: { ne: "साउदी अरब", en: "Saudi Arabia" },
    code: "sa",
    card: {
      ne: "इकामा (Iqama) को दुवैतर्फको Photo",
      en: "Both sides of your Iqama",
    },
  },
  {
    name: { ne: "यूएई (UAE)", en: "United Arab Emirates (UAE)" },
    code: "ae",
    card: {
      ne: "Visa वा Emirates ID को दुवैतर्फको Photo",
      en: "Your visa, or both sides of your Emirates ID",
    },
  },
  {
    name: { ne: "कुवेत", en: "Kuwait" },
    code: "kw",
    card: {
      ne: "Civil ID Card को दुवैतर्फको Photo",
      en: "Both sides of your Civil ID card",
    },
  },
  {
    name: { ne: "बहराइन", en: "Bahrain" },
    code: "bh",
    card: {
      ne: "Visa र CPR Card को दुवैतर्फको Photo",
      en: "Your visa, and both sides of your CPR card",
    },
  },
  {
    name: { ne: "ओमान", en: "Oman" },
    code: "om",
    card: {
      ne: "Visa वा Resident Card को दुवैतर्फको Photo",
      en: "Your visa, or both sides of your Resident Card",
    },
  },
  {
    name: { ne: "मलेसिया", en: "Malaysia" },
    code: "my",
    card: {
      ne: "Passport मा टाँसिएको Visa Sticker (PLKS) को Photo",
      en: "The visa sticker (PLKS) in your passport",
    },
  },
  {
    name: { ne: "जापान", en: "Japan" },
    code: "jp",
    card: {
      ne: "Residence Card (Zairyu Card) को दुवैतर्फको Photo",
      en: "Both sides of your Residence Card (Zairyu card)",
    },
  },
  {
    name: { ne: "दक्षिण कोरिया", en: "South Korea" },
    code: "kr",
    card: {
      ne: "ARC (Alien Registration Card) को दुवैतर्फको Photo",
      en: "Both sides of your ARC (Alien Registration Card)",
    },
  },
  {
    name: { ne: "इजरायल", en: "Israel" },
    code: "il",
    card: {
      ne: "Passport मा भएको Work Visa (B/1) को Photo",
      en: "The work visa (B/1) in your passport",
    },
  },
  {
    name: { ne: "माल्दिभ्स", en: "Maldives" },
    code: "mv",
    card: {
      ne: "Work Visa वा Work Permit Card को Photo",
      en: "Your work visa or work permit card",
    },
  },
  {
    name: { ne: "रोमानिया", en: "Romania" },
    code: "ro",
    card: {
      ne: "Residence Permit Card को दुवैतर्फको Photo",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "साइप्रस", en: "Cyprus" },
    code: "cy",
    card: {
      ne: "Residence Permit Card को दुवैतर्फको Photo",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "पोल्यान्ड", en: "Poland" },
    code: "pl",
    card: {
      ne: "Residence Card (Karta Pobytu) वा Visa को Photo",
      en: "Your residence card (Karta Pobytu) or visa",
    },
  },
  {
    name: { ne: "पोर्चुगल", en: "Portugal" },
    code: "pt",
    card: {
      ne: "Residence Card (Título de Residência) को दुवैतर्फको Photo",
      en: "Both sides of your residence card (Título de Residência)",
    },
  },
  {
    name: { ne: "मरिसस", en: "Mauritius" },
    code: "mu",
    card: {
      ne: "Work Permit वा Occupation Permit को Photo",
      en: "Your work permit or occupation permit",
    },
  },
  {
    name: { ne: "सेसेल्स", en: "Seychelles" },
    code: "sc",
    card: {
      ne: "GOP (Gainful Occupation Permit) को Photo",
      en: "Your GOP (Gainful Occupation Permit)",
    },
  },
  {
    name: { ne: "सर्बिया", en: "Serbia" },
    code: "rs",
    card: {
      ne: "Residence Permit (Biometric Card) को दुवैतर्फको Photo",
      en: "Both sides of your residence permit (biometric card)",
    },
  },
  {
    name: { ne: "माल्टा", en: "Malta" },
    code: "mt",
    card: {
      ne: "Single Permit / Residence Card को दुवैतर्फको Photo",
      en: "Both sides of your Single Permit / residence card",
    },
  },
  {
    name: { ne: "मोल्डोभा", en: "Moldova" },
    code: "md",
    card: {
      ne: "Residence Permit Card को दुवैतर्फको Photo",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "टर्की", en: "Türkiye (Turkey)" },
    code: "tr",
    card: {
      ne: "Work Permit Card को दुवैतर्फको Photo",
      en: "Both sides of your work permit card",
    },
  },
  {
    name: { ne: "न्यूजिल्याण्ड", en: "New Zealand" },
    code: "nz",
    card: {
      ne: "eVisa (Visa पत्र) को Photo वा PDF",
      en: "Your eVisa letter (photo or PDF)",
    },
  },
  {
    name: { ne: "मकाउ (चीन)", en: "Macau (China)" },
    code: "mo",
    card: {
      ne: "Blue Card (Non-resident Worker ID Card) को दुवैतर्फको Photo",
      en: "Both sides of your Blue Card (Non-resident Worker ID Card)",
    },
  },
  {
    name: { ne: "बुल्गेरिया", en: "Bulgaria" },
    code: "bg",
    card: {
      ne: "Residence Permit Card को दुवैतर्फको Photo",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "रुस", en: "Russia" },
    code: "ru",
    card: {
      ne: "Work Visa र Work Permit Card को Photo",
      en: "Your work visa and work permit card",
    },
  },
  {
    name: { ne: "क्यानडा", en: "Canada" },
    code: "ca",
    card: {
      ne: "Work Permit पत्रको Photo",
      en: "Your Work Permit document",
    },
  },
  {
    name: { ne: "स्लोभाकिया", en: "Slovakia" },
    code: "sk",
    card: {
      ne: "Residence Permit Card को दुवैतर्फको Photo",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "ब्रुनाई दारुस्सलाम", en: "Brunei Darussalam" },
    code: "bn",
    card: {
      ne: "Work Visa वा Resident ID Card को दुवैतर्फको Photo",
      en: "Your work visa, or both sides of your resident ID card",
    },
  },
  {
    name: { ne: "जोर्डन", en: "Jordan" },
    code: "jo",
    card: {
      ne: "Work Permit र Residence Card (Iqama) को Photo",
      en: "Your work permit and residence card (Iqama)",
    },
  },
  {
    name: { ne: "स्लोभेनिया", en: "Slovenia" },
    code: "si",
    card: {
      ne: "Residence Permit Card को दुवैतर्फको Photo",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "ग्रीस", en: "Greece" },
    code: "gr",
    card: {
      ne: "Residence Permit Card को दुवैतर्फको Photo",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "बोस्निया र हर्जगोभिना", en: "Bosnia and Herzegovina" },
    code: "ba",
    card: {
      ne: "Residence Permit वा Work Permit को Photo",
      en: "Your residence permit or work permit",
    },
  },
  {
    name: { ne: "पपुवा न्यू गिनी", en: "Papua New Guinea" },
    code: "pg",
    card: {
      ne: "Work Permit र Work Visa को Photo",
      en: "Your work permit and work visa",
    },
  },
];
