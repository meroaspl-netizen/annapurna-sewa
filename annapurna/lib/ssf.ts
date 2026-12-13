// Social Security Fund questions and KYC document lists, read from
// content/ssf.json and validated, so a broken file fails the build.

import { z } from "zod";
import ssfJson from "@/content/ssf.json";
import type { Lang } from "./i18n";

const text = z.object({ ne: z.string().min(1), en: z.string().min(1) });
const list = z.array(text).min(1);

const SsfSchema = z.object({
  faq: z.array(z.object({ question: text, answer: text })).min(1),
  kyc: z.object({ common: list, married: list, unmarried: list }),
});

export const SSF = SsfSchema.parse(ssfJson);

export type MaritalStatus = "married" | "unmarried";

export function getSsfFaq(lang: Lang) {
  return SSF.faq.map((entry) => ({ question: entry.question[lang], answer: entry.answer[lang] }));
}

/** Documents everyone needs, then the ones for this marital status. */
export function getKycDocuments(status: MaritalStatus, lang: Lang) {
  return { common: SSF.kyc.common.map((item) => item[lang]), extra: SSF.kyc[status].map((item) => item[lang]) };
}
