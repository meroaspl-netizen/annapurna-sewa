// The free answers: fixed texts from the website, chosen by the customer's words or by a number.
// Used when no AI key is set, and as the safety net when the AI is unavailable or fails a check.

import { newShramDocuments, passportDocuments, policeDocuments } from "@/lib/document-services";
import { getDictionary } from "@/lib/i18n";
import { getKycDocuments } from "@/lib/ssf";
import { RETURN_POLICY } from "@/lib/content";
import { feeTable, officeInfo, ONLINE_SERVICE, PAYMENT_STEPS, pageUrl, processingTimes, renewalDocuments } from "./knowledge";
import { latinDigits } from "./guard";

const t = getDictionary("ne");
const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

interface Topic {
  name: string;
  words: RegExp;
  text: () => string;
}

export const TOPICS: Topic[] = [
  {
    name: "श्रम Renew लाई चाहिने Document",
    words: /कागज|डकुमेन्ट|डकुमेन्ट्स|के\s*के\s*(चाहि|लाग)|रिन्यु|नवीकरण|\b(documents?|docs?|kagaj\w*|kagjat|ke\s*ke\s*(chahi\w*|lag\w*)|renew\w*|rinew|nabikaran)\b/i,
    text: () => `*श्रम Renew: WhatsApp मा पठाउने Document*\n${renewalDocuments()}\n\n${pageUrl("shram")}`,
  },
  {
    name: "श्रम Renew को शुल्क",
    words: /शुल्क|पैसा|खर्च|रकम|कति\s*(लाग्छ|पर्छ|हो)|\b(fees?|price|cost|charge|paisa|kharcha|kharch|kati\s*(lagcha|lagchha|lagxa|parcha|parxa))\b/i,
    text: () => `*श्रम Renew को जम्मा शुल्क*\n${feeTable()}\n${t.permitTotalNote}\n\n${pageUrl("shram")}`,
  },
  {
    name: "श्रम Renew मा लाग्ने समय",
    words: /कति\s*(दिन|समय|घण्टा)|कहिले\s*(हुन्छ|आउँछ)|\b(how\s*long|time|kati\s*(din|samaya?|time|ghanta)|kahile)\b/i,
    text: () => `*श्रम Renew मा लाग्ने समय*\n${processingTimes()}`,
  },
  {
    name: "नयाँ श्रम स्वीकृति",
    words: /नयाँ\s*श्रम|पहिलो\s*पटक|देश\s*(परिवर्तन|फेर|बदल)|\b(naya\s*(shram|sram|labou?r)|new\s*(shram|labou?r|permit)|first\s*time)\b/i,
    text: () =>
      `*नयाँ श्रम स्वीकृति*\n${t.newShramFirst}:\n${list(newShramDocuments("firstTime", "ne"))}\n\n${t.newShramChanged}:\n${list(newShramDocuments("changedCountry", "ne"))}\n\n${pageUrl("newShram")}`,
  },
  {
    name: "सामाजिक सुरक्षा कोष (SSF) र KYC",
    words: /सामाजिक\s*सुरक्षा|केवाईसी|योगदान|\b(ssf|kyc|samajik\s*suraks?h?y?a|social\s*security)\b/i,
    text: () =>
      `*SSF KYC लाई चाहिने Document*\n${list(getKycDocuments("married", "ne").common)}\n\nविवाहित भए थप:\n${list(getKycDocuments("married", "ne").extra)}\n\nअविवाहित भए थप:\n${list(getKycDocuments("unmarried", "ne").extra)}\n\nयोगदान र अरू जानकारी: ${pageUrl("ssf")}`,
  },
  {
    name: "Flight Ticket",
    words: /टिकट|हवाई|फ्लाइट|जहाज|\b(tickets?|tikat|flights?)\b/i,
    text: () =>
      `*Flight Ticket*\nकहाँबाट, कहाँसम्म, कुन मिति र कति जना, WhatsApp मा लेखेर पठाउनुहोस्।\n${t.bookNote}\n\n${pageUrl("ticket")}`,
  },
  {
    name: "Police Report",
    words: /पुलिस|प्रहरी|\b(police|prahari|clearance|mofa)\b/i,
    text: () =>
      `*Police Report लाई चाहिने Document*\n${list(policeDocuments("married", "ne"))}\n(विवाह दर्ता विवाहित भए मात्र)\n\n${pageUrl("police")}`,
  },
  {
    name: "Passport",
    words: /पासपोर्ट\s*(बनाउ|रिन्यु|नयाँ)|राहदानी|नयाँ\s*(पासपोर्ट|passport)|\b(new|naya|renew)\s*passport|passport\s*(banau\w*|renew|form|date)\b/i,
    text: () => `*Passport Form र मिति Booking*\n${list(passportDocuments("renewal", "ne"))}\n\n${t.passportSelfHelp}\n\n${pageUrl("passport")}`,
  },
  {
    name: "Payment र काम सुरु गर्ने तरिका",
    words: /भुक्तानी|तिर्ने|खाता\s*नम्बर|कसरी\s*(सुरु|शुरु|पठाउ)|\b(payment|pay|qr|esewa|khalti|bank\s*account|khata|kasari\s*(suru|pathau\w*))\b/i,
    text: () => `*काम यसरी सुरु हुन्छ*\n${PAYMENT_STEPS}`,
  },
  {
    name: "Refund (रकम फिर्ता)",
    words: /फिर्ता|रिफन्ड|\b(refund|firta|phirta)\b/i,
    text: () => `*Refund Policy*\n${list(RETURN_POLICY.cards.map((c) => `${c.badge.ne}: ${c.text.ne}`))}\n\n${pageUrl("refund")}`,
  },
  {
    name: "Office को ठेगाना र समय",
    words: /ठेगाना|भेट्न|अफिस|कार्यालय|कहाँ\s*(छ|हो|पर्छ)|\b(office|offis|address|location|thegana|bhetna|kaha\s*(cha|chha|xa|ho))\b/i,
    text: () => `*Office आउनु पर्दैन, काम Online बाटै हुन्छ*\n${ONLINE_SERVICE}\n\n${officeInfo()}`,
  },
];

const nepaliNumber = (n: number) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९".charAt(Number(d)));

export const MENU = `कुन विषयमा जानकारी चाहियो? Number मात्र पठाउनुहोस्:\n${TOPICS.map((topic, i) => `${nepaliNumber(i + 1)}. ${topic.name}`).join("\n")}\n\nहाम्रो Team सँग कुरा गर्न *Team* लेख्नुहोस्।`;

/** The fixed answer for a message, or null when its topic is not clear. Later topics are more specific, so they win. */
/** A complaint, or the customer's own case or money: a list of fees would only make them angrier. */
export const OWN_CASE =
  /गुनासो|रिस\s*उठ|ठग|मेरो\s*काम|खबर\s*(छैन|आएन)|पैसा\s*(पठाए|पठाएँ|तिरे|तिरेँ|हाले)|\b(complain\w*|fraud|scam|angry|my\s+(case|application|status)|mero\s+ka+m|khabar\s+(chaina|xaina|aayena)|paisa\s+(pathako|pathaye\w*|tireko|tire|haleko))\b/iu;

export function topicAnswer(message: string): string | null {
  const number = Number(latinDigits(message).trim());
  if (Number.isInteger(number) && TOPICS[number - 1]) return TOPICS[number - 1]!.text();
  const named = TOPICS.find((topic) => topic.name === message.trim());
  if (named) return named.text();
  const found = TOPICS.filter((topic) => topic.words.test(message));
  return found.at(-1)?.text() ?? null;
}
