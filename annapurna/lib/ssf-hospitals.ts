// Hospitals that treat Social Security Fund members, from the Fund's own list.
// Refresh with: node scripts/fetch-ssf-hospitals.mjs

import { z } from "zod";
import hospitalsJson from "@/content/ssf-hospitals.json";
import type { Lang } from "./i18n";

const HospitalsSchema = z.object({
  source: z.string().url(),
  fetched: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  provinces: z.array(z.object({ id: z.number().int(), ne: z.string().min(1), en: z.string().min(1) })).length(7),
  hospitals: z
    .array(
      z.object({
        name: z.string().min(1),
        province: z.number().int().min(1).max(7),
        district: z.string().min(1),
        address: z.string(),
        lat: z.number().optional(),
        lon: z.number().optional(),
      }),
    )
    .min(1),
});

export const SSF_HOSPITALS = HospitalsSchema.parse(hospitalsJson);

export interface HospitalView {
  name: string;
  provinceId: number;
  district: string;
  address: string;
  mapUrl?: string;
}

export function getHospitals(): HospitalView[] {
  return SSF_HOSPITALS.hospitals.map((h) => ({
    name: h.name,
    provinceId: h.province,
    district: h.district,
    address: h.address,
    mapUrl:
      h.lat !== undefined && h.lon !== undefined
        ? `https://www.google.com/maps/search/?api=1&query=${h.lat},${h.lon}`
        : undefined,
  }));
}

export function getProvinces(lang: Lang) {
  return SSF_HOSPITALS.provinces.map((p) => ({
    id: p.id,
    name: p[lang],
    count: SSF_HOSPITALS.hospitals.filter((h) => h.province === p.id).length,
  }));
}
