import data from "@/content/ssf-contributions.json";

/** One SSF contribution period, amounts in paisa, exactly as on the SSF Collection screen. Separate from the labour fees. */
export interface SsfContribution {
  months: number;
  total: number;
  extra: number;
  discount: number;
  dues: number;
  penalty: number;
  net: number;
}

export const SSF_CONTRIBUTIONS: readonly SsfContribution[] = data.options;
export const SSF_OFFICIAL_URL = data.officialUrl;

export function findSsfContribution(months: number): SsfContribution | undefined {
  return SSF_CONTRIBUTIONS.find((option) => option.months === months);
}

/** Paisa as rupees with two decimals: 1753381 → "रु. १७,५३३.८१" (Nepali) or "Rs. 17,533.81". */
export function formatPaisa(paisa: number, lang: "ne" | "en"): string {
  const rupees = Math.floor(paisa / 100).toLocaleString("en-IN");
  const text = `${rupees}.${String(paisa % 100).padStart(2, "0")}`;
  return lang === "ne" ? `रु. ${text.replace(/\d/g, (d) => "०१२३४५६७८९".charAt(Number(d)))}` : `Rs. ${text}`;
}
