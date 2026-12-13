// The free question search: no AI, no server. It matches the words a customer
// types against the site's own questions, answers and service pages, so every
// answer it shows is one the owner has already approved.

export interface SearchEntry {
  kind: "faq" | "page";
  /** The question, or the page's title. */
  title: string;
  /** The answer, or the page's short description. */
  body: string;
  /** Where to read more. */
  href: string;
  /** Short topic label shown on the result, such as "श्रम" or "SSF". */
  topic: string;
}

/**
 * Words that mean the same thing to a customer, in Nepali, English and
 * romanized Nepali. Typing any one of them also finds the others.
 */
const SYNONYMS: string[][] = [
  ["श्रम", "shram", "sram", "permit", "labour", "labor"],
  ["नवीकरण", "रिन्यु", "renew", "renewal", "nabikaran", "nawikaran", "re-entry", "reentry"],
  ["शुल्क", "fee", "fees", "price", "cost", "charge", "रकम", "पैसा", "paisa", "kharcha", "खर्च", "लाग्छ", "lagcha", "lagchha", "lagxa"],
  ["कागजात", "document", "documents", "docs", "kagjat", "kagajat", "पेपर", "paper"],
  ["टिकट", "ticket", "flight", "हवाई", "plane", "उडान"],
  ["सामाजिक", "सुरक्षा", "ssf", "social", "security", "kyc", "पेन्सन", "pension", "योगदान", "contribution"],
  ["प्रहरी", "पुलिस", "police", "prahari", "clearance", "रिपोर्ट", "report", "mofa"],
  ["पासपोर्ट", "राहदानी", "passport", "rahadani"],
  ["रिफन्ड", "फिर्ता", "refund", "firta", "return"],
  ["समय", "time", "दिन", "days", "din", "कहिले", "kahile", "छिटो", "fast"],
  ["भिसा", "visa", "कार्ड", "card"],
  ["मेडिकल", "medical", "ओरिएन्टेसन", "orientation"],
  ["कम्पनी", "company", "kampani"],
  ["परिवर्तन", "change", "changed", "badalnu", "बदल्नु"],
  ["उमेर", "age", "umer", "बर्ष", "वर्ष", "barsa", "years"],
  ["बीमा", "insurance", "bima"],
  ["नयाँ", "new", "naya", "पहिलो", "first"],
  ["देश", "country", "desh"],
  ["उपचार", "treatment", "medical", "upachar", "अस्पताल", "hospital"],
];

/** Words too common to tell results apart. */
const STOP_WORDS = new Set([
  "के", "को", "का", "की", "मा", "ले", "लाई", "हो", "छ", "र", "म", "मेरो", "मलाई", "हुन्छ", "गर्ने", "गर्नुपर्छ", "पनि", "कसरी", "कति", "पाइन्छ", "मिल्छ", "चाहिन्छ", "सकिन्छ", "गर्न",
  "the", "a", "an", "is", "are", "to", "for", "of", "in", "on", "i", "my", "me", "do", "does", "what", "how", "much", "can",
  "ke", "ko", "ma", "ho", "cha", "chha", "xa", "malai", "mero", "kasari", "kati", "garne",
]);

/** Lower case, punctuation (including the Devanagari danda) turned into spaces. */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[?？!.,;:।॥()[\]{}"'“”‘’/\\|*_+=<>@#%^&~`–—-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isDevanagari(word: string) {
  return /[ऀ-ॿ]/.test(word);
}

/** A word is long enough to search for if it would not match almost everything. */
function usable(word: string) {
  return isDevanagari(word) ? word.length >= 2 : word.length >= 3;
}

/**
 * Each searched word becomes a group of words to look for: itself plus its
 * synonyms. Nepali words are matched inside longer ones, so "श्रम" also finds
 * "श्रमको" and "श्रमिक".
 */
export function expandQuery(query: string): string[][] {
  const words = normalize(query)
    .split(" ")
    .filter((word) => usable(word) && !STOP_WORDS.has(word));

  const groups = new Map<string, string[]>();
  for (const word of new Set(words)) {
    const group = new Set([word]);
    for (const synonyms of SYNONYMS) {
      if (synonyms.some((s) => s === word || (s.length >= 3 && word.startsWith(s)))) {
        synonyms.forEach((s) => group.add(s));
      }
    }
    const list = [...group].filter(usable).sort();
    // "prahari report" is one idea, not two: words from the same synonym group count once.
    groups.set(list.join("|"), list);
  }
  return [...groups.values()];
}

/**
 * The best matches for a question, best first. A word found in a question or
 * title counts more than one found only in an answer; finding more of the
 * customer's words counts most.
 */
export function searchEntries(entries: SearchEntry[], query: string, limit = 8): SearchEntry[] {
  const groups = expandQuery(query);
  if (groups.length === 0) return [];
  const phrase = normalize(query);

  return entries
    .map((entry, index) => {
      // The topic counts like the title: an SSF answer is about SSF even if its question doesn't say so.
      const title = normalize(`${entry.title} ${entry.topic}`);
      const body = normalize(entry.body);
      let matched = 0;
      let score = 0;
      for (const group of groups) {
        if (group.some((word) => title.includes(word))) {
          matched += 1;
          score += 3;
        } else if (group.some((word) => body.includes(word))) {
          matched += 1;
          score += 1;
        }
      }
      if (phrase.length >= 4 && (title.includes(phrase) || body.includes(phrase))) score += 5;
      return { entry, index, matched, score };
    })
    .filter((result) => result.matched > 0)
    .sort((a, b) => b.matched - a.matched || b.score - a.score || a.index - b.index)
    .slice(0, limit)
    .map((result) => result.entry);
}
