import type { Localized } from "./i18n";

/** The owner's three 16:9 ticket pictures (2026-12-17). Booking numbers on the sample tickets are blurred. */
export const TICKET_SLIDES: { src: string; alt: Localized }[] = [
  {
    src: "/images/banners/ticket-1.webp",
    alt: {
      ne: "हवाई टिकट: कहाँबाट कहाँ जाने र कहिले जाने छान्नुहोस्, भाडा र सेवा सहजीकरण शुल्क टिकट काट्नुअघि नै बताउँछौँ",
      en: "Flight tickets: choose where and when you fly; we tell you the fare and fee before the ticket is issued",
    },
  },
  {
    src: "/images/banners/ticket-2.webp",
    alt: { ne: "काठमाडौँ–अकल्यान्ड हवाई टिकटको नमुना", en: "A sample Kathmandu–Auckland flight ticket" },
  },
  {
    src: "/images/banners/ticket-3.webp",
    alt: { ne: "हातमा हवाई टिकटको नमुना, www.annapurnasewa.com/ticket", en: "A sample flight ticket in hand, www.annapurnasewa.com/ticket" },
  },
];
