// Only two languages (owner, 2026-12-29): English for a customer who writes English, Nepali for everyone else.

import type { Lang } from "@/lib/i18n";

const ENGLISH = new Set(
  "the is are am was how what when where which who why do does did can could should will would i my me you your we our it this that a an and or of for to in on from with need want have has get take please much many long cost pay without same new if not after before".split(" "),
);
/** Nepali and Hindi words people type in English letters. */
const ROMAN = new Set(
  "ko ma mero malai hami hamro timi tapai tapaiko ho hoina cha chha xa chaina xaina chu xu huncha hunchha garne garna garnu garera gareko kati kasari kaha kahile kun kina ke k lagcha lagchha lagxa parcha parchha chahincha chahinchha milcha milchha paisa kaam bhayo bhaye bhako vayo dinus dinu pathaune pathauchu lai bata samma pani ra tara ani aba ki yo tyo kitna hai hain nahi kya kaise mera chahiye lagega karna bhai dai sir namaste namaskar".split(" "),
);
const ROMAN_ENDING = /(chha|cha|hos|eko|unu|aune|dinus)$/;

function languageOf(message: string): Lang | null {
  if (/[\u0900-\u097F]/.test(message)) return "ne";
  const words = message.toLowerCase().match(/[a-z]+/g) ?? [];
  if (words.some((word) => ROMAN.has(word) || ROMAN_ENDING.test(word))) return "ne";
  const english = words.filter((word) => ENGLISH.has(word)).length;
  return english >= 2 || (english === 1 && words.length <= 4) ? "en" : null;
}

/** The customer's newest message decides; one like "Passport?" follows the messages before it, then the page. */
export function replyLanguage(messages: string[], page: Lang = "ne"): Lang {
  for (const message of messages.toReversed()) {
    const lang = languageOf(message);
    if (lang) return lang;
  }
  return page;
}
