import type { Localized } from "./i18n";

export interface PageSlide {
  src: string;
  alt: Localized;
}

/**
 * The owner's 16:9 pictures (1672 × 941) shown as a slider at the top of a page.
 * A page with no pictures listed shows no slider, so a place can be made before the pictures arrive.
 * Blur any personal details on documents in the pictures before adding them here.
 */
export const PAGE_SLIDES = {
  // Space made 2026-12-18; the owner is sending three pictures (/images/banners/shram-janch-1..3.webp).
  shramCheck: [] as PageSlide[],
} as const;
