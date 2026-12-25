// Single source of truth for business contact info. Every component that
// needs a phone number, WhatsApp link, email, or address must import from
// here — the legacy site had the phone number hardcoded in three different
// places, two of which disagreed with each other.

// The bare domain redirects to www, so canonical URLs must use www.
export const SITE_URL = "https://www.annapurnasewa.com";
export const BUSINESS_NAME = "Annapurna Sewa";

/** Company registration number, as the owner gave it on 2026-12-12. */
export const REGISTRATION_NUMBER = "356252/81/82";

/** Digits-only, no "+", for wa.me links. */
export const WHATSAPP_NUMBER = "9779861208179";
/** E.164 format, for tel: links and JSON-LD telephone. */
export const PHONE_E164 = "+9779861208179";
export const PHONE_DISPLAY = "+977 986-1208179";
/** Office landline, from the owner on 2026-12-13. Calls only, no WhatsApp. */
export const LANDLINE_E164 = "+97714516816";
export const LANDLINE_DISPLAY = "01-4516816";

/** The company page. facebook.com/annapurna.sewa belongs to another business. */
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61560812296686";
export const TIKTOK_URL = "https://www.tiktok.com/@annapurna.sewa";
/** The owner's official WhatsApp Business channel (2026-12-19): notices and updates, follow only. */
export const WHATSAPP_CHANNEL_URL = "https://whatsapp.com/channel/0029Vb6uXhrFHWq3tMOa0G0n";

export const EMAIL = "info@annapurnasewa.com";

export const ADDRESS = {
  streetAddress: "Near Sajha Sabal Media, Baluwatar",
  addressLocality: "Kathmandu",
  addressRegion: "Bagmati Pradesh",
  postalCode: "44600",
  addressCountry: "NP",
};
export const ADDRESS_DISPLAY = {
  ne: "बालुवाटार, काठमाडौँ, नेपाल (साझा सवाल मिडिया नजिक)",
  en: "Baluwatar, Kathmandu, Nepal (near Sajha Sabal Media)",
};
/** Opens the Sajha Sabal Media pin, the landmark next to the office. */
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Sajha+Sabal+Media+Pvt+Ltd+Baluwatar&query_place_id=ChIJK00UbFMY6zkRQ_3zf2tdgpU";

export const GEO = { latitude: 27.730336, longitude: 85.3305464 };

/** Office hours. Online help runs all seven days (see footerOnlineHours). */
export const OPENING_HOURS = {
  days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const,
  opens: "10:00",
  closes: "16:00",
};

export const WHATSAPP_MESSAGES = {
  general: "नमस्कार सर, म फ्लाइट र श्रम स्वीकृति नवीकरण सम्बन्धमा सम्पर्क गरेको हुँ।",
};

export const MAILTO_LINK = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Inquiry from Annapurna Sewa Website",
)}&body=${encodeURIComponent(
  "Hello Annapurna Sewa Team,\n\nI would like to inquire about your services.",
)}`;

/**
 * Store links of the Baideshik Rojgar app (Sajha Sabal Media), our partner app.
 * Sent by the owner on 2026-12-13; both store pages name Sajha Sabal Media Pvt. Ltd. as the publisher.
 */
export const APP_LINKS: { android: string | null; ios: string | null } = {
  android: "https://play.google.com/store/apps/details?id=com.sajhajobs.project",
  ios: "https://apps.apple.com/np/app/baideshik-rojgar/id1565707258",
};

/**
 * The same app's online radio, straight to the sound (owner, 2026-12-25). This is the station's permanent
 * address: the stream-NNN.zeno.fm links with "zs=" in them are made for one listener.
 */
export const APP_RADIO_URL = "https://stream.zeno.fm/8svn4n3v4yzuv";
