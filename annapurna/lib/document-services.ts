// Documents for the police report and passport pages, read from
// content/document-services.json and validated, so a broken file fails the build.

import { z } from "zod";
import json from "@/content/document-services.json";
import type { Lang } from "./i18n";

const text = z.object({ ne: z.string().min(1), en: z.string().min(1) });
const list = z.array(text);

const Schema = z.object({
  police: z.object({ common: list.min(1), married: list, unmarried: list }),
  passport: z.object({ common: list.min(1), new: list, renewal: list }),
  newShram: z.object({ firstTime: list.min(1), changedCountry: list.min(1) }),
});

export const DOCS = Schema.parse(json);

export type PoliceChoice = "married" | "unmarried";
export type PassportChoice = "new" | "renewal";
export type NewShramChoice = "firstTime" | "changedCountry";

export function policeDocuments(choice: PoliceChoice, lang: Lang): string[] {
  return [...DOCS.police.common, ...DOCS.police[choice]].map(
    (item) => item[lang],
  );
}

export function newShramDocuments(
  choice: NewShramChoice,
  lang: Lang,
): string[] {
  return DOCS.newShram[choice].map((item) => item[lang]);
}

export function passportDocuments(
  choice: PassportChoice,
  lang: Lang,
): string[] {
  return [...DOCS.passport.common, ...DOCS.passport[choice]].map(
    (item) => item[lang],
  );
}
