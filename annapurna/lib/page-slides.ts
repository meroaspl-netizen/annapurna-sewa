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
  // The owner's own designs (2026-12-19). Pictures 2 and 3 came at 1515 × 1038: fitted whole, sides filled with a blurred copy.
  shramCheck: [
    {
      src: "/images/banners/shram-janch-1.webp",
      alt: {
        ne: "वैदेशिक रोजगारीसम्बन्धी आवश्यक जानकारी: मुख्य सरकारी वेबसाइट foreignjob.dofe.gov.np मा आफैँले सहजै हेर्न सक्नुहुन्छ",
        en: "Foreign employment information: you can check it yourself on the official website foreignjob.dofe.gov.np",
      },
    },
    {
      src: "/images/banners/shram-janch-2.webp",
      alt: {
        ne: "तपाईंको श्रम स्वीकृति वा नवीकरण भएको छ कि छैन? पासपोर्ट नम्बर राखेर जाँच्नुहोस्। सधैँ आधिकारिक स्रोतबाट मात्र जानकारी लिनुहोस्",
        en: "Has your labour approval or renewal been done? Check with your passport number, and only trust the official source",
      },
    },
    {
      src: "/images/banners/shram-janch-3.webp",
      alt: {
        ne: "वैदेशिक रोजगारीमा जानुअघि श्रम स्वीकृति वा नवीकरण भएको छ कि छैन आफैँ पुष्टि गर्नुहोस्, झुक्याउने संस्था वा एजेन्टबाट सुरक्षित रहनुहोस्",
        en: "Before going abroad, confirm your labour approval or renewal yourself and stay safe from misleading agents",
      },
    },
  ] as PageSlide[],
  // Space made 2026-12-18 for the owner's 2–3 pictures (/images/banners/rojgar-app-1..3.webp).
  app: [] as PageSlide[],
} as const;
