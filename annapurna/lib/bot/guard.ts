// Checks every reply before a customer sees it. The rules here do not depend on the AI:
// Nepali only, no amount or number the website does not have, no outside links.

const DIGITS = "०१२३४५६७८९";
export const latinDigits = (text: string) => text.replace(/[०-९]/g, (d) => String(DIGITS.indexOf(d)));

/** Everyday Hindi words that are not Nepali words. One is enough to stop a reply. */
const HINDI = new Set(
  "है हैं हूँ हूं था थे थी नहीं क्या क्यों कैसे कैसा कौन मैं मुझे मेरे हम हमें हमारे हमारी हमारा आप आपको आपका आपकी आपके में और लिए करें करेंगे करना करने होगा होगी होंगे सकते सकता सकती यह वह इसके उसके अपना अपने अपनी रुपये रुपए भेजें बताएं दें लें कृप्या अगर लेकिन बहुत".split(" "),
);

const URL_PATTERN = /(?:https?:\/\/|www\.)[^\s)*_]+|\b[a-z0-9.-]+\.(?:com|np|org|net|sa|ae|qa|my|app)\b[^\s)*_]*/gi;

export function hasHindi(text: string): boolean {
  return (text.normalize("NFC").match(/[\u0900-\u097F]+/g) ?? []).some((word) => HINDI.has(word));
}

/** The site writes everyday words such as Document and Visa in English letters, so a part may be Latin. */
export function isNepali(text: string): boolean {
  const plain = text.replace(URL_PATTERN, "");
  const devanagari = plain.match(/[\u0904-\u0939\u0958-\u0961]/g)?.length ?? 0;
  const latin = plain.match(/[a-z]/gi)?.length ?? 0;
  const other = plain.match(/[\u0600-\u06FF\u0980-\u0DFF\u4E00-\u9FFF]/g)?.length ?? 0;
  return devanagari > 0 && other === 0 && devanagari / (devanagari + latin) >= 0.25 && !hasHindi(text);
}

/** Every number as plain digits: "रु ८,२८४" and "8284" are the same number. */
export function numbersIn(text: string): string[] {
  return (latinDigits(text).match(/\d[\d,]*/g) ?? []).map((n) => n.replace(/,/g, ""));
}

const cleanUrl = (url: string) => url.toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/[.,।/]+$/, "");
const urlsIn = (text: string) => (text.match(URL_PATTERN) ?? []).map(cleanUrl);

export type Problem = "language" | "number" | "link" | "empty";

/**
 * What is wrong with a reply, or null when it may be sent. `known` is the website text;
 * `said` is what the customer wrote, so their own age or date can be repeated.
 */
export function findProblem(reply: string, known: string, said: string): Problem | null {
  if (!reply.trim()) return "empty";
  if (!isNepali(reply)) return "language";

  const links = urlsIn(reply);
  const knownLinks = urlsIn(known);
  if (links.some((link) => !knownLinks.some((k) => k === link || k.startsWith(`${link}/`)))) return "link";

  // A phone number may be written with or without its hyphen.
  const joined = (latinDigits(known).match(/\d+(?:-\d+)+/g) ?? []).map((n) => n.replace(/-/g, ""));
  const allowed = new Set([...numbersIn(known), ...joined, ...numbersIn(said)]);
  const numbers = numbersIn(reply.replace(URL_PATTERN, " "));
  if (numbers.some((n) => n.length >= 2 && !allowed.has(n))) return "number";
  return null;
}

/** Small wording rules of the owner that never need the AI to be asked again. */
export function tidy(reply: string): string {
  return reply
    .replace(/सेवा शुल्क/g, "सेवा सहजीकरण शुल्क")
    .replace(/\*\*(.+?)\*\*/g, "*$1*")
    .replace(/^#+\s*/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Passport, ID, bank and phone numbers never go to the AI. */
export function hidePrivateNumbers(text: string): string {
  return latinDigits(text)
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[Email]")
    .replace(/\b[A-Za-z]{1,2}\s?\d{6,9}\b/g, "[Passport Number]")
    .replace(/\+?\d(?:[\s-]?\d){6,}/g, (match) => (/^\d{4}-\d{1,2}-\d{1,2}$/.test(match) ? match : "[Number]"));
}
