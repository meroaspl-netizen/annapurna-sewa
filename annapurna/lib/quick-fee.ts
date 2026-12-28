import { ageInMonths, findFeeGroup, type FeeGroup } from "./fees";

/** Reads a number typed in Nepali or English digits; empty or invalid gives null. */
export function readNumber(text: string): number | null {
  const ascii = text.trim().replace(/[०-९]/g, (d) => String("०१२३४५६७८९".indexOf(d)));
  if (!/^\d{1,4}$/.test(ascii)) return null;
  return Number(ascii);
}

export type BirthFee =
  /** "bs": a year still to come, so most likely the Nepali one. */
  | { kind: "empty" | "invalid" | "bs" | "outside" }
  | { kind: "group"; group: FeeGroup; years: number; months: number };

/** The fee group for the A.D. date of birth in the passport, exact to the day. */
export function birthFee(yearText: string, monthText: string, dayText: string, today = new Date()): BirthFee {
  const [year, month, day] = [yearText, monthText, dayText].map(readNumber) as [number | null, number | null, number | null];
  // A half-typed year is not a mistake yet.
  if (year === null || year < 1000 || month === null || day === null) return { kind: "empty" };
  if (year > today.getFullYear()) return { kind: "bs" };
  const date = new Date(year, month - 1, day);
  if (date.getMonth() !== month - 1 || date.getDate() !== day) return { kind: "invalid" };
  const total = ageInMonths(`${year}-${month}-${day}`, today);
  const group = findFeeGroup(total);
  return group ? { kind: "group", group, years: Math.floor(total / 12), months: total % 12 } : { kind: "outside" };
}
