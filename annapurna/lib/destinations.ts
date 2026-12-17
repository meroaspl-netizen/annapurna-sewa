// Destinations for which Nepal has issued labour approvals, from the government report the owner
// supplied (2026-12-17). The list lives in content/destinations.json; this file checks it and
// gives the page what it needs. The grouping by region is the website's own, made only to
// make the list easier to browse; it is not a government classification.
//
// This list is separate from DESTINATIONS in lib/countries.ts: that one is the short list of
// countries in the moving strip on the home page (with the card to send for a renewal), and it
// stays as it is (owner, 2026-12-17).

import { z } from "zod";
import data from "@/content/destinations.json";
import type { Localized } from "./i18n";

const CountrySchema = z.object({
  /** Lower-case two-letter code; the round flag is public/flags/<code>.svg. */
  code: z.string().regex(/^[a-z]{2}$/),
  ne: z.string().min(1),
  /** The name as written in the source report. */
  en: z.string().min(1),
  /** One of the six Gulf (GCC) countries, shown first inside Asia. */
  gcc: z.boolean().optional(),
});

const RegionSchema = z.object({
  id: z.enum(["asia", "europe", "africa", "americas", "oceania"]),
  name: z.object({ ne: z.string().min(1), en: z.string().min(1) }),
  countries: z.array(CountrySchema).min(1),
});

const DestinationsSchema = z.object({
  source: z.object({
    ne: z.string().min(1),
    en: z.string().min(1),
    /** The report's period and publication date; null until the owner confirms them. */
    period: z.string().nullable(),
    published: z.string().nullable(),
  }),
  regions: z.array(RegionSchema).length(5),
});

export type DestinationCountry = z.infer<typeof CountrySchema>;
export type DestinationRegion = z.infer<typeof RegionSchema>;

const parsed = DestinationsSchema.parse(data);

export const DESTINATION_REGIONS: DestinationRegion[] = parsed.regions;
export const DESTINATION_SOURCE = parsed.source;
export const DESTINATION_TOTAL = DESTINATION_REGIONS.reduce((sum, r) => sum + r.countries.length, 0);

/** Everything a search box needs to find a country by its Nepali or English name, or its code. */
export function matchesCountry(country: DestinationCountry, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [country.ne, country.en, country.code].some((text) => text.toLowerCase().includes(q));
}

export function regionName(region: DestinationRegion, lang: keyof Localized): string {
  return region.name[lang];
}
