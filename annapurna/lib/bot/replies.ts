// The fixed sentences that differ between WhatsApp and the website chat.

export type Channel = "whatsapp" | "web";

export const TEAM_REPLY =
  "तपाईंको कुरा हाम्रो Team लाई हेर्न राखेका छौँ। Team ले यहीँ जवाफ दिनेछ। 🙏\nहतार भए Phone गर्नुहोस्: 986-1208179";

/** The website chat does not reach the team, so it never promises an answer here. */
export const WEB_TEAM_REPLY =
  "यो कुरा हाम्रो Team लाई सिधै सोध्नुहोस्। तलको WhatsApp Button थिच्नुहोस्, वा Phone गर्नुहोस्: 986-1208179";

export const WEB_TEAM_REPLY_EN = "Please ask our team directly: tap the WhatsApp button below, or call 986-1208179.";

export const WEB_MENU = "कुन विषयमा जानकारी चाहियो? तलबाट एउटा छान्नुहोस्, वा WhatsApp मा हाम्रो Team लाई सोध्नुहोस्।";
