// Checks every reply before a customer sees it. The rules here do not depend on the AI:
// the customer's language only, no amount or number the website does not have, no outside links.

import type { Lang } from "@/lib/i18n";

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
  // Names and terms such as "Passport Size Photo" start with capitals and do not count.
  const latin = plain.match(/\b[a-z]+/g)?.join("").length ?? 0;
  const other = plain.match(/[\u0600-\u06FF\u0980-\u0DFF\u4E00-\u9FFF]/g)?.length ?? 0;
  return devanagari > 0 && other === 0 && devanagari / (devanagari + latin) >= 0.25 && !hasHindi(text);
}

/** A whole sentence in English letters inside a Nepali reply, such as Roman Nepali. Names and terms start with capitals. */
export function hasLatinSentence(text: string): boolean {
  return text
    .replace(URL_PATTERN, "")
    .split(/[\n।?!]/)
    .some((part) => !/[\u0904-\u0939]/.test(part) && (part.match(/\b[a-z]{2,}\b/g)?.length ?? 0) >= 3);
}

/** The chat cannot pass anything on, so it must not say that it told or will tell the team. */
export function claimsHandover(text: string): boolean {
  if (/\b(i|we)('ve|'ll| have| will)?\s+(passed|pass|forward(ed)?|sent|send|told|tell|informed|inform|notified|notify)\b[^.\n]{0,40}\bteam\b/i.test(text)) return true;
  if (/\bteam\b[^.\n]{0,30}\b(will|'ll)\s+(\w+\s+)?(contact|call|message|get back to|reach out to)\s+you\b/i.test(text)) return true;
  if (/\b(complaint|request|message|issue)\b[^.\n]{0,20}\b(noted|recorded|registered|forwarded)\b/i.test(text)) return true;
  if (/\b(passing|forwarding|sending)\b[^.\n]{0,30}\bteam\b|\bwill\s+(follow\s+up|reply|respond)\b/i.test(text)) return true;
  if (/(हेरेर|छिट्टै|चाँडै|पछि)\s*(जवाफ|खबर)\s*(दिनेछ|दिनुहुनेछ|गर्नेछ)/u.test(text)) return true;
  if (/गुनासो[^।\n]{0,20}(दर्ता|टिपि|नोट|रेकर्ड)/u.test(text)) return true;
  // "They will contact you": nobody was told, so the customer would wait for nothing.
  if (/(सम्पर्क|फोन|कल|call|contact|phone)\s*(गर्नुहुनेछ|गर्नेछ|गर्नेछन्|गर्नेछौँ|गर्नेछौं|गर्छौँ|गर्छौं)/iu.test(text)) return true;
  return /(team|टिम|टीम)\s*(लाई|मा|सम्म)[^।\n]{0,40}(पठाइ|पठाएँ|पठाएको|पठाएका|पठाउँछु|पठाउनेछ|पुर्‍या|जानकारी\s*(दिएको|दिएँ|दिन्छु|गराएको)|खबर\s*(गरेको|गरेँ|गर्छु|गरिए|गरिने|गरिदि|गर्नेछ)|बुझाउँछु|बुझाउनेछ|भन्छु|भनिदि|सुनाउँछु)/iu.test(text);
}

/** An English reply may name a Nepali word, but it is not Nepali or any third language. */
export function isEnglish(text: string): boolean {
  const plain = text.replace(URL_PATTERN, "");
  const latin = plain.match(/[a-z]/gi)?.length ?? 0;
  const other = plain.match(/[\u0600-\u06FF\u0900-\u0DFF\u4E00-\u9FFF]/g)?.length ?? 0;
  return latin > 0 && other / (latin + other) < 0.1;
}

/** Lists of documents or fees may run on; the sentences around them may not. */
export function isLong(text: string): boolean {
  const lines = text.replace(URL_PATTERN, "").split("\n");
  const sentences = lines.filter((line) => !/^\s*(-|\d+\.)\s/.test(line)).join("").length;
  return sentences > 220 || lines.join("").length > 650;
}

/** Every number as plain digits: "रु ८,२८४" and "8284" are the same number. */
export function numbersIn(text: string): string[] {
  return (latinDigits(text).match(/\d[\d,]*/g) ?? []).map((n) => n.replace(/,/g, ""));
}

const cleanUrl = (url: string) => url.toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/[.,।/]+$/, "");
const urlsIn = (text: string) => (text.match(URL_PATTERN) ?? []).map(cleanUrl);

export type Problem = "language" | "number" | "link" | "empty" | "handover" | "long";

/**
 * What is wrong with a reply, or null when it may be sent. `known` is the website text;
 * `said` is what the customer wrote, so their own age or date can be repeated.
 */
export function findProblem(reply: string, known: string, said: string, lang: Lang = "ne"): Problem | null {
  if (!reply.trim()) return "empty";
  if (lang === "en" ? !isEnglish(reply) : !isNepali(reply) || hasLatinSentence(reply)) return "language";
  if (claimsHandover(reply)) return "handover";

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
    .replace(/\bservice (?:fee|charge)\b/gi, "service facilitation fee")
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
