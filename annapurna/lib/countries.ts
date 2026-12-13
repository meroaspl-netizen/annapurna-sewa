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
      ne: "QID (कतार आइडी कार्ड) को दुवैतर्फको फोटो",
      en: "Both sides of your QID (Qatar ID card)",
    },
  },
  {
    name: { ne: "साउदी अरब", en: "Saudi Arabia" },
    code: "sa",
    card: {
      ne: "इकामा (Iqama) को दुवैतर्फको फोटो",
      en: "Both sides of your Iqama",
    },
  },
  {
    name: { ne: "यूएई (UAE)", en: "United Arab Emirates (UAE)" },
    code: "ae",
    card: {
      ne: "भिसा वा Emirates ID को दुवैतर्फको फोटो",
      en: "Your visa, or both sides of your Emirates ID",
    },
  },
  {
    name: { ne: "कुवेत", en: "Kuwait" },
    code: "kw",
    card: {
      ne: "Civil ID कार्डको दुवैतर्फको फोटो",
      en: "Both sides of your Civil ID card",
    },
  },
  {
    name: { ne: "बहराइन", en: "Bahrain" },
    code: "bh",
    card: {
      ne: "भिसा र CPR कार्डको दुवैतर्फको फोटो",
      en: "Your visa, and both sides of your CPR card",
    },
  },
  {
    name: { ne: "ओमान", en: "Oman" },
    code: "om",
    card: {
      ne: "भिसा वा रेसिडेन्ट कार्ड (Resident Card) को दुवैतर्फको फोटो",
      en: "Your visa, or both sides of your Resident Card",
    },
  },
  {
    name: { ne: "मलेसिया", en: "Malaysia" },
    code: "my",
    card: {
      ne: "पासपोर्टमा टाँसिएको भिसा स्टिकर (PLKS) को फोटो",
      en: "The visa sticker (PLKS) in your passport",
    },
  },
  {
    name: { ne: "जापान", en: "Japan" },
    code: "jp",
    card: {
      ne: "रेसिडेन्स कार्ड (Zairyu Card) को दुवैतर्फको फोटो",
      en: "Both sides of your Residence Card (Zairyu card)",
    },
  },
  {
    name: { ne: "दक्षिण कोरिया", en: "South Korea" },
    code: "kr",
    card: {
      ne: "ARC (Alien Registration Card) को दुवैतर्फको फोटो",
      en: "Both sides of your ARC (Alien Registration Card)",
    },
  },
  {
    name: { ne: "इजरायल", en: "Israel" },
    code: "il",
    card: {
      ne: "पासपोर्टमा भएको वर्क भिसा (B/1) को फोटो",
      en: "The work visa (B/1) in your passport",
    },
  },
  {
    name: { ne: "माल्दिभ्स", en: "Maldives" },
    code: "mv",
    card: {
      ne: "वर्क भिसा वा वर्क परमिट कार्डको फोटो",
      en: "Your work visa or work permit card",
    },
  },
  {
    name: { ne: "रोमानिया", en: "Romania" },
    code: "ro",
    card: {
      ne: "रेसिडेन्स परमिट कार्डको दुवैतर्फको फोटो",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "साइप्रस", en: "Cyprus" },
    code: "cy",
    card: {
      ne: "रेसिडेन्स परमिट कार्डको दुवैतर्फको फोटो",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "पोल्यान्ड", en: "Poland" },
    code: "pl",
    card: {
      ne: "रेसिडेन्स कार्ड (Karta Pobytu) वा भिसाको फोटो",
      en: "Your residence card (Karta Pobytu) or visa",
    },
  },
  {
    name: { ne: "पोर्चुगल", en: "Portugal" },
    code: "pt",
    card: {
      ne: "रेसिडेन्स कार्ड (Título de Residência) को दुवैतर्फको फोटो",
      en: "Both sides of your residence card (Título de Residência)",
    },
  },
  {
    name: { ne: "मरिसस", en: "Mauritius" },
    code: "mu",
    card: {
      ne: "वर्क परमिट वा अकुपेसन परमिटको फोटो",
      en: "Your work permit or occupation permit",
    },
  },
  {
    name: { ne: "सेसेल्स", en: "Seychelles" },
    code: "sc",
    card: {
      ne: "GOP (Gainful Occupation Permit) को फोटो",
      en: "Your GOP (Gainful Occupation Permit)",
    },
  },
  {
    name: { ne: "सर्बिया", en: "Serbia" },
    code: "rs",
    card: {
      ne: "रेसिडेन्स परमिट (बायोमेट्रिक कार्ड) को दुवैतर्फको फोटो",
      en: "Both sides of your residence permit (biometric card)",
    },
  },
  {
    name: { ne: "माल्टा", en: "Malta" },
    code: "mt",
    card: {
      ne: "Single Permit / रेसिडेन्स कार्डको दुवैतर्फको फोटो",
      en: "Both sides of your Single Permit / residence card",
    },
  },
  {
    name: { ne: "मोल्डोभा", en: "Moldova" },
    code: "md",
    card: {
      ne: "रेसिडेन्स परमिट कार्डको दुवैतर्फको फोटो",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "टर्की", en: "Türkiye (Turkey)" },
    code: "tr",
    card: {
      ne: "वर्क परमिट कार्डको दुवैतर्फको फोटो",
      en: "Both sides of your work permit card",
    },
  },
  {
    name: { ne: "न्यूजिल्याण्ड", en: "New Zealand" },
    code: "nz",
    card: {
      ne: "eVisa (भिसा पत्र) को फोटो वा PDF",
      en: "Your eVisa letter (photo or PDF)",
    },
  },
  {
    name: { ne: "मकाउ (चीन)", en: "Macau (China)" },
    code: "mo",
    card: {
      ne: "ब्लु कार्ड (Non-resident Worker ID Card) को दुवैतर्फको फोटो",
      en: "Both sides of your Blue Card (Non-resident Worker ID Card)",
    },
  },
  {
    name: { ne: "बुल्गेरिया", en: "Bulgaria" },
    code: "bg",
    card: {
      ne: "रेसिडेन्स परमिट कार्डको दुवैतर्फको फोटो",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "रुस", en: "Russia" },
    code: "ru",
    card: {
      ne: "वर्क भिसा र वर्क परमिट कार्डको फोटो",
      en: "Your work visa and work permit card",
    },
  },
  {
    name: { ne: "क्यानडा", en: "Canada" },
    code: "ca",
    card: {
      ne: "वर्क परमिट (Work Permit) पत्रको फोटो",
      en: "Your Work Permit document",
    },
  },
  {
    name: { ne: "स्लोभाकिया", en: "Slovakia" },
    code: "sk",
    card: {
      ne: "रेसिडेन्स परमिट कार्डको दुवैतर्फको फोटो",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "ब्रुनाई दारुस्सलाम", en: "Brunei Darussalam" },
    code: "bn",
    card: {
      ne: "वर्क भिसा वा रेसिडेन्ट आइडी कार्डको दुवैतर्फको फोटो",
      en: "Your work visa, or both sides of your resident ID card",
    },
  },
  {
    name: { ne: "जोर्डन", en: "Jordan" },
    code: "jo",
    card: {
      ne: "वर्क परमिट र रेसिडेन्स कार्ड (Iqama) को फोटो",
      en: "Your work permit and residence card (Iqama)",
    },
  },
  {
    name: { ne: "स्लोभेनिया", en: "Slovenia" },
    code: "si",
    card: {
      ne: "रेसिडेन्स परमिट कार्डको दुवैतर्फको फोटो",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "ग्रीस", en: "Greece" },
    code: "gr",
    card: {
      ne: "रेसिडेन्स परमिट कार्डको दुवैतर्फको फोटो",
      en: "Both sides of your residence permit card",
    },
  },
  {
    name: { ne: "बोस्निया र हर्जगोभिना", en: "Bosnia and Herzegovina" },
    code: "ba",
    card: {
      ne: "रेसिडेन्स परमिट वा वर्क परमिटको फोटो",
      en: "Your residence permit or work permit",
    },
  },
  {
    name: { ne: "पपुवा न्यू गिनी", en: "Papua New Guinea" },
    code: "pg",
    card: {
      ne: "वर्क परमिट र वर्क भिसाको फोटो",
      en: "Your work permit and work visa",
    },
  },
];
