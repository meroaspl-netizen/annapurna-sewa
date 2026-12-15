import { findFeeGroup, type FeeGroup } from "./fees";

/** Reads a number typed in Nepali or English digits; empty or invalid gives null. */
export function readNumber(text: string): number | null {
  const ascii = text.trim().replace(/[०-९]/g, (d) => String("०१२३४५६७८९".indexOf(d)));
  if (!/^\d{1,3}$/.test(ascii)) return null;
  return Number(ascii);
}

export type QuickAge =
  | { kind: "empty" }
  | { kind: "outside" }
  | { kind: "group"; group: FeeGroup; years: number; months: number; nearBoundary: boolean };

/** The fee group for an age in years and (optionally) months, by the same month-exact rule as the calculator. */
export function quickAgeGroup(yearsText: string, monthsText: string): QuickAge {
  const years = readNumber(yearsText);
  if (years === null) return { kind: "empty" };
  const monthsValue = readNumber(monthsText);
  const months = monthsValue !== null && monthsValue < 12 ? monthsValue : 0;
  const group = findFeeGroup(years * 12 + months);
  if (!group) return { kind: "outside" };
  // 35 and 50 change group at 5 months, so ask for the months when they were not given.
  const nearBoundary = monthsValue === null && (years === 35 || years === 50);
  return { kind: "group", group, years, months, nearBoundary };
}
