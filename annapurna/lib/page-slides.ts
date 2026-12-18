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
  shramCheck: [] as PageSlide[],
  // Space made 2026-12-18 for the owner's 2–3 pictures (/images/banners/rojgar-app-1..3.webp).
  app: [] as PageSlide[],
} as const;
