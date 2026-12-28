// Health institutions and orientation institutes for people going abroad to work, from the Department of
// Foreign Employment's "Active" list. Refresh with: node scripts/fetch-dofe-centres.mjs
// The department's list often has no address, or a wrong one, so the address (and the Nepali name) of the
// ministry's signed notice of 2082-08-04 is used where the institution is in it.

import { z } from "zod";
import centresJson from "@/content/dofe-centres.json";
import noticeJson from "@/content/medical-notice-2082.json";
import type { Lang, Localized } from "./i18n";
import { SSF_HOSPITALS } from "./ssf-hospitals";

const text = z.string().min(1);
const Row = z.object({ id: z.number().int(), name: text, district: z.string(), address: z.string() });
const CENTRES = z
  .object({
    fetched: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    medical: z.array(Row.extend({ phone: z.string(), website: z.string() })).min(1),
    orientation: z.array(Row.extend({ groups: z.array(text).min(1) })).min(1),
  })
  .parse(centresJson);
const NOTICE = z
  .object({
    source: z.string().url(),
    date: text,
    total: z.number().int(),
    entries: z.array(z.object({ id: z.number().int(), no: z.number().int(), name: text, place: z.object({ ne: text, en: text }), district: text })),
  })
  .parse(noticeJson);

export type CentreKind = "medical" | "orientation";
export const CENTRES_FETCHED = CENTRES.fetched;
export const CENTRE_SOURCES: Record<CentreKind, string> = {
  medical: "https://foreignjob.dofe.gov.np/Home/MedicalAgency",
  orientation: "https://foreignjob.dofe.gov.np/Home/OrientationCenter",
};
export const MEDICAL_NOTICE_URL = NOTICE.source;

/** The province id and Nepali name of every district in the lists. */
const DISTRICTS: Record<string, [number, string]> = {
  Taplejung: [1, "ताप्लेजुङ"], Jhapa: [1, "झापा"], Morang: [1, "मोरङ"], Sunsari: [1, "सुनसरी"], Dhankuta: [1, "धनकुटा"], Khotang: [1, "खोटाङ"], Panchthar: [1, "पाँचथर"],
  Siraha: [2, "सिराहा"], Dhanusha: [2, "धनुषा"], Mahottari: [2, "महोत्तरी"], Rautahat: [2, "रौतहट"], Parsa: [2, "पर्सा"],
  Kathmandu: [3, "काठमाडौं"], Lalitpur: [3, "ललितपुर"], Chitwan: [3, "चितवन"],
  Gorkha: [4, "गोरखा"], Kaski: [4, "कास्की"],
  Nawalparasi: [5, "नवलपरासी"], Rupandehi: [5, "रुपन्देही"], Kapilvastu: [5, "कपिलवस्तु"], Banke: [5, "बाँके"], Dang: [5, "दाङ"],
  Achham: [7, "अछाम"],
};
export const districtName = (district: string, lang: Lang) => (lang === "en" ? district : (DISTRICTS[district]?.[1] ?? district));

/** The country groups the department licenses orientation institutes for. */
export const TRAINING_GROUPS: { id: string; source: string; name: Localized }[] = [
  { id: "gulf", source: "GULF COUNTRIES", name: { ne: "खाडी देश", en: "Gulf countries" } },
  { id: "malaysia", source: "MALAYSIA COUNTRY", name: { ne: "मलेसिया", en: "Malaysia" } },
  { id: "japan-korea", source: "JAPAN AND SOUTH KOREA", name: { ne: "जापान र कोरिया", en: "Japan and Korea" } },
  { id: "israel", source: "ISRAEL", name: { ne: "इजरायल", en: "Israel" } },
  { id: "middle-east", source: "MIDDLE EAST ASIA", name: { ne: "मध्यपूर्व (जोर्डन, लेबनान, साइप्रस…)", en: "Middle East (Jordan, Lebanon, Cyprus…)" } },
  { id: "others", source: "OTHERS / EUROPEAN COUNTRIES", name: { ne: "युरोप र अरू देश", en: "Europe and other countries" } },
];

/** Landline area codes seen in the list → province, and the area's name. */
const AREAS: Record<string, [number, Localized]> = {
  "01": [3, { ne: "काठमाडौं उपत्यका", en: "Kathmandu Valley" }],
  "023": [1, { ne: "झापा", en: "Jhapa" }],
  "025": [1, { ne: "सुनसरी", en: "Sunsari" }],
  "041": [2, { ne: "धनुषा, महोत्तरी", en: "Dhanusha, Mahottari" }],
  "056": [3, { ne: "चितवन", en: "Chitwan" }],
  "061": [4, { ne: "कास्की", en: "Kaski" }],
  "071": [5, { ne: "रुपन्देही", en: "Rupandehi" }],
  "081": [5, { ne: "बाँके", en: "Banke" }],
  "082": [5, { ne: "दाङ", en: "Dang" }],
};

export interface CentrePhone {
  text: string;
  /** Only for complete numbers, so a mistyped one in the list is shown but not dialled. */
  href?: string;
}

/** "01-4620833, 4489050" → two numbers; a second one without its area code takes the first one's. */
export function readPhones(raw: string): { phones: CentrePhone[]; area?: string } {
  let area: string | undefined;
  const phones: CentrePhone[] = [];
  for (const part of raw.split(/[,/;]|\.\s/).map((p) => p.trim()).filter(Boolean)) {
    let digits = part.replace(/^\+?977-?/, "").replace(/\D/g, "");
    if (part.startsWith("+977") && digits.startsWith("1")) digits = `0${digits}`;
    const range = part.match(/^(0\d-?\d{7})-\d$/);
    if (range) digits = range[1]!.replace(/\D/g, "");
    if (/^9[78]\d{8}$/.test(digits)) phones.push({ text: digits, href: `tel:+977${digits}` });
    else {
      if (area && digits.length === 9 - area.length) digits = area + digits;
      const own = Object.keys(AREAS).find((code) => digits.startsWith(code));
      if (own) area ??= own;
      const whole = own !== undefined && digits.length === 9;
      phones.push(whole ? { text: `${own}-${digits.slice(own.length)}`, href: `tel:+977${digits.slice(1)}` } : { text: part });
    }
  }
  return { phones, area };
}

export interface CentreView {
  id: number;
  name: string;
  /** The Nepali name in the ministry's notice. */
  nameNe?: string;
  provinceId: number | null;
  district: string;
  place: string;
  phones: CentrePhone[];
  website?: string;
  /** In the ministry's signed notice of 2082. */
  inNotice: boolean;
  /** The phone's area, when the list gives no address or the phone is from another province. */
  phoneArea?: { name: string; differs: boolean };
  groups: string[];
  /** Names and places in both languages, for the search. */
  search: string;
}

function website(raw: string): string | undefined {
  const url = /^https?:\/\//.test(raw) ? raw : raw && `http://${raw}`;
  return url && URL.canParse(url) && new URL(url).hostname.includes(".") ? url : undefined;
}

/** "Birtamod, Birtamod-1" → "Birtamod-1". */
const tidy = (address: string) => {
  const [first, ...rest] = address.split(", ");
  return rest.length > 0 && rest[0]!.replace(/-\d+$/, "") === first ? rest.join(", ") : address;
};

export function getCentres(kind: CentreKind, lang: Lang): CentreView[] {
  if (kind === "orientation") {
    return CENTRES.orientation.map((c) => ({
      id: c.id,
      name: c.name,
      provinceId: DISTRICTS[c.district]?.[0] ?? null,
      district: c.district,
      place: tidy(c.address),
      phones: [],
      inNotice: false,
      groups: TRAINING_GROUPS.filter((g) => c.groups.includes(g.source)).map((g) => g.id),
      search: [c.name, c.address, c.district, districtName(c.district, "ne")].join(" "),
    }));
  }
  return CENTRES.medical.map((c) => {
    const notice = NOTICE.entries.find((e) => e.id === c.id);
    const district = notice?.district ?? c.district;
    const provinceId = DISTRICTS[district]?.[0] ?? null;
    const { phones, area } = readPhones(c.phone);
    const known = area ? AREAS[area] : undefined;
    return {
      id: c.id,
      name: c.name,
      nameNe: notice?.name,
      provinceId,
      district,
      place: notice?.place[lang] ?? tidy(c.address),
      phones,
      website: website(c.website),
      inNotice: notice !== undefined,
      phoneArea: known && known[0] !== provinceId ? { name: known[1][lang], differs: provinceId !== null } : undefined,
      groups: [],
      search: [c.name, notice?.name, ...(notice ? [notice.place.ne, notice.place.en] : [c.address]), district, districtName(district, "ne")].join(" "),
    };
  });
}

/** All seven provinces with their number of centres; a province with none is shown as 0. */
export function centreProvinces(centres: CentreView[], lang: Lang) {
  return SSF_HOSPITALS.provinces.map((p) => ({ id: p.id, name: p[lang], count: centres.filter((c) => c.provinceId === p.id).length }));
}

export const CENTRE_COUNTS: Record<CentreKind, number> = { medical: CENTRES.medical.length, orientation: CENTRES.orientation.length };
export const KNOWN_DISTRICTS = Object.keys(DISTRICTS);
export const NOTICE_ENTRIES = NOTICE.entries;
export const RAW_CENTRES = CENTRES;
