// Services and FAQ, read from content/ and validated. A malformed file fails
// the build and the tests instead of reaching the live site.

import { z } from "zod";
import permitDocumentsJson from "@/content/permit-documents.json";
import processingTimeJson from "@/content/processing-time.json";
import documentsJson from "@/content/faq/documents.json";
import flightJson from "@/content/faq/flight.json";
import permitJson from "@/content/faq/permit.json";
import flightTicketJson from "@/content/services/flight-ticket.json";
import workPermitJson from "@/content/services/work-permit.json";
import { FEE_GROUPS, formatNpr, OUR_FEE_VALUES } from "./fees";
import { fill, getDictionary, type Lang } from "./i18n";

const text = z.object({ ne: z.string().min(1), en: z.string().min(1) });

const FaqFileSchema = z.array(z.object({ question: text, answer: text }));

const ServiceSchema = z.object({
  title: text,
  subtitle: text,
  button: text,
});

export interface FaqEntry {
  question: string;
  answer: string;
}

export const PROCESSING_TIME = z
  .object({ sameCompany: text, changedCompanyOrNew: text })
  .parse(processingTimeJson);

/** Documents to send for a renewal, by whether the company stays the same. */
export const PERMIT_DOCUMENTS = z
  .object({ sameCompany: z.array(text).min(1), changedCompany: z.array(text).min(1) })
  .parse(permitDocumentsJson);

export const SERVICES = {
  permit: ServiceSchema.parse(workPermitJson),
  flight: ServiceSchema.parse(flightTicketJson),
};

const FAQ_FILES = {
  documents: FaqFileSchema.parse(documentsJson),
  permit: FaqFileSchema.parse(permitJson),
  flight: FaqFileSchema.parse(flightJson),
};

/** One line per age group, for the fee question in the FAQ. */
function feeLines(lang: Lang): string {
  const t = getDictionary(lang);
  return FEE_GROUPS.map(
    (group) =>
      `• ${group.label[lang]}: ${t.calcSame} ${formatNpr(group.sameCompany, lang)}, ${t.calcChanged} ${formatNpr(group.changedCompany, lang)}`,
  ).join("\n");
}

export function getFaq(name: keyof typeof FAQ_FILES, lang: Lang): FaqEntry[] {
  const values = {
    fees: feeLines(lang),
    feeIncluded: fill(getDictionary(lang).feeIncluded, OUR_FEE_VALUES),
    sameCompany: PROCESSING_TIME.sameCompany[lang],
    changedCompanyOrNew: PROCESSING_TIME.changedCompanyOrNew[lang],
  };
  return FAQ_FILES[name].map((entry) => ({
    question: entry.question[lang],
    answer: fill(entry.answer[lang], values),
  }));
}
