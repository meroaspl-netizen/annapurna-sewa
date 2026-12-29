// The fixed sentences that differ between WhatsApp and the website chat.

import { REGISTRATION_NUMBER } from "@/lib/constants";

export type Channel = "whatsapp" | "web";

export const TEAM_REPLY =
  "तपाईंको कुरा हाम्रो Team लाई हेर्न राखेका छौँ। Team ले यहीँ जवाफ दिनेछ। 🙏\nहतार भए Phone गर्नुहोस्: 986-1208179";

/** The website chat does not reach the team, so it never promises an answer here. */
export const WEB_TEAM_REPLY =
  "Team सँग कुरा गर्न तलको WhatsApp Button थिच्नुहोस् (986-1208179)।";

export const WEB_TEAM_REPLY_EN = "To talk to our team, tap the WhatsApp button below (986-1208179).";

/** "How can we trust you?": always the same checked facts, never left to the AI. */
export const TRUST_REPLY = [
  "तिर्नुअघि यी कुरा जाँच्नुहोस्:",
  `- दर्ता भएको कम्पनी: अन्नपूर्ण सेवा प्रा. लि., दर्ता नं. ${REGISTRATION_NUMBER}`,
  '- निजी "वैदेशिक रोजगार" App सँग जोडिएको संस्था (सरकारी निकाय होइन)',
  "- Payment कम्पनीको आधिकारिक Bank खातामा मात्र",
  "- Password, OTP वा PIN हामी कहिल्यै माग्दैनौँ",
].join("\n");

/** Before the team reply when the customer complains or asks about their own case. The AI kept promising a call back here. */
export const OWN_CASE_REPLY = "तपाईंलाई भएको असुविधाका लागि माफ गर्नुहोस्। तपाईंको आफ्नै काम वा Payment को विवरण यो AI ले हेर्न सक्दैन।";
export const OWN_CASE_REPLY_EN = "We are sorry for the trouble. This AI cannot see your own case or payment.";

/** After the last question of a chat (owner, 2026-12-29). The customer writes first: this chat does not reach the team. */
export const END_REPLY = "थप कुरा तलको Button थिचेर WhatsApp मा लेख्नुहोस्, हाम्रो Team ले तपाईंलाई जवाफ दिनुहुनेछ।\n\nहस्त, धन्यवाद 🙏";
export const END_REPLY_EN = "For anything more, tap the button below and write to us on WhatsApp. Our team will answer you there.\n\nThank you 🙏";

export const WEB_MENU = "कुन विषयमा जानकारी चाहियो? तलबाट एउटा छान्नुहोस्, वा WhatsApp मा हाम्रो Team लाई सोध्नुहोस्।";
