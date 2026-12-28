import type { Localized } from "./i18n";

export interface PageSlide {
  src: string;
  alt: Localized;
}

/**
 * The owner's 16:9 pictures (1672 × 941) shown as a slider at the top of a page.
 * A page with no pictures listed shows no slider, so a place can be made before the pictures arrive.
 * Pictures only (owner, 2026-12-18): no picture is a link. The SSF page uses its banner's `moreImages`.
 * Blur any personal details on documents in the pictures before adding them here.
 */
export const PAGE_SLIDES = {
  // Space made 2026-12-18; the owner is sending three pictures (/images/banners/shram-janch-1..3.webp).
  // The owner's own designs (2026-12-19). Pictures 2 and 3 replaced the same day with the owner's corrected versions (spelling: जानुअघि, तपाईंको, अन्तिम, आधिकारिक).
  shramCheck: [
    {
      src: "/images/banners/shram-janch-1.webp",
      alt: {
        ne: "वैदेशिक रोजगारीसम्बन्धी आवश्यक जानकारी: मुख्य सरकारी Website foreignjob.dofe.gov.np मा आफैँले सहजै हेर्न सक्नुहुन्छ",
        en: "Foreign employment information: you can check it yourself on the official website foreignjob.dofe.gov.np",
      },
    },
    {
      src: "/images/banners/shram-janch-2-v2.webp",
      alt: {
        ne: "वैदेशिक रोजगारीमा जानुअघि तपाईंको श्रम स्वीकृति र Renew भएको छ कि छैन foreignjob.dofe.gov.np मा Passport Number राखेर जाँच्नुहोस्। ठगीबाट बच्न Official Website मात्र प्रयोग गर्नुहोस्",
        en: "Before going abroad, check on foreignjob.dofe.gov.np with your passport number whether your labour approval and renewal are done. Use only the official website to stay safe from fraud",
      },
    },
    {
      src: "/images/banners/shram-janch-3-v2.webp",
      alt: {
        ne: "वैदेशिक रोजगारीमा जानुअघि श्रम स्वीकृति भएको छ कि छैन वैदेशिक रोजगार विभागको Website foreignjob.dofe.gov.np मा आफैं जाँच्नुहोस्",
        en: "Before going abroad, check yourself on the Department of Foreign Employment website foreignjob.dofe.gov.np whether your labour approval is done",
      },
    },
  ] as PageSlide[],
  // The owner's three app pictures (2026-12-19). Fixed before adding: टिंकट→टिकट, श्रोत→स्रोत on picture 2;
  // the AI-made QR codes on pictures 1 and 3 were covered with "Play Store मा खोज्नुहोस्" because they were not real links.
  app: [
    {
      src: "/images/banners/rojgar-app-1.webp",
      alt: {
        ne: "विदेश जाने सोचमा हुनुहुन्छ? वैदेशिक रोजगार App: म्यानपावर कम्पनी खोजी, श्रम स्वीकृति, श्रम Renew, Flight Ticket, तालिम र CV सहयोग एउटै App मा",
        en: "Thinking of going abroad? The Baideshik Rojgar app: recruiting agency search, labour approval, renewal, air tickets, training and CV help in one app",
      },
    },
    {
      src: "/images/banners/rojgar-app-2.webp",
      alt: {
        ne: "वैदेशिक रोजगार App: सम्पूर्ण सेवा एउटै App मा। CV, म्यानपावर, श्रम स्वीकृति, Renew, Flight Ticket र सीप तालिम",
        en: "Baideshik Rojgar app: every service in one app. CV, recruiting agencies, labour approval, renewal, air tickets and skills training",
      },
    },
    {
      src: "/images/banners/rojgar-app-3.webp",
      alt: {
        ne: "वैदेशिक रोजगारीमा जान परे सही सूचना र जानकारी लिएर मात्रै जानुहोला। Official र भरपर्दो सूचनाका लागि वैदेशिक रोजगार App प्रयोग गर्नुहोस्",
        en: "If you go abroad for work, go only with correct information. Use the Baideshik Rojgar app for official, reliable information",
      },
    },
  ] as PageSlide[],
} as const;
