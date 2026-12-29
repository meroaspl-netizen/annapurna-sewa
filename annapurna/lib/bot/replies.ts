// The fixed sentences that differ between WhatsApp and the website chat.

import { REGISTRATION_NUMBER } from "@/lib/constants";

export type Channel = "whatsapp" | "web";

export const TEAM_REPLY =
  "तपाईंको कुरा हाम्रो Team लाई हेर्न राखेका छौँ। Team ले यहीँ जवाफ दिनेछ। 🙏\nहतार भए Phone गर्नुहोस्: 986-1208179";

/** The website chat does not reach the team, so it never promises an answer here. */
export const WEB_TEAM_REPLY =
  "यो कुरा हाम्रो Team लाई सिधै सोध्नुहोस्। तलको WhatsApp Button थिच्नुहोस्, वा Phone गर्नुहोस्: 986-1208179";

export const WEB_TEAM_REPLY_EN = "Please ask our team directly: tap the WhatsApp button below, or call 986-1208179.";

/** "How can we trust you?": always the same checked facts, never left to the AI. */
export const TRUST_REPLY = [
  "तिर्नुअघि यी कुरा जाँच्नुहोस्:",
  `- दर्ता भएको कम्पनी: अन्नपूर्ण सेवा प्रा. लि., दर्ता नं. ${REGISTRATION_NUMBER}`,
  '- निजी "वैदेशिक रोजगार" App सँग जोडिएको संस्था (सरकारी निकाय होइन)',
  "- Payment कम्पनीको आधिकारिक Bank खातामा मात्र",
  "- Password, OTP वा PIN हामी कहिल्यै माग्दैनौँ",
].join("\n");

export const WEB_MENU = "कुन विषयमा जानकारी चाहियो? तलबाट एउटा छान्नुहोस्, वा WhatsApp मा हाम्रो Team लाई सोध्नुहोस्।";
