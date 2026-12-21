import { describe, expect, it } from "vitest";
import { ageInMonths, FEE_GROUPS, feeBreakdown, findFeeGroup, formatNpr, governmentTotal, OUR_FEE } from "./fees";

const at = (years: number, months = 0) => findFeeGroup(years * 12 + months)?.sameCompany;

describe("fees", () => {
  it("has the amounts the owner gave", () => {
    expect(FEE_GROUPS.map((group) => [group.sameCompany, group.changedCompany])).toEqual([
      [8284, 8434],
      [9507, 9657],
      [14039, 14189],
    ]);
  });

  it("splits each total into the government amount and our fee", () => {
    expect(FEE_GROUPS.map(governmentTotal)).toEqual([7804, 9027, 13559]);
    expect(OUR_FEE).toEqual({ sameCompany: 460, changedCompany: 610 });
    expect(feeBreakdown(FEE_GROUPS[0]!, "sameCompany")).toEqual({
      total: 8284,
      government: 7804,
      online: 20,
      ours: 460,
      facilitation: 300,
      documentation: 160,
    });
    expect(feeBreakdown(FEE_GROUPS[2]!, "changedCompany").documentation).toBe(310);
  });

  it("changes group after 35 years 4 months and 50 years 4 months", () => {
    expect(at(18)).toBe(8284);
    expect(at(35, 4)).toBe(8284);
    expect(at(35, 5)).toBe(9507);
    expect(at(50, 4)).toBe(9507);
    expect(at(50, 5)).toBe(14039);
    expect(at(63, 11)).toBe(14039);
  });

  it("covers every month from 18 to 64 and nothing outside", () => {
    for (let months = 18 * 12; months < 64 * 12; months++) expect(findFeeGroup(months)).toBeDefined();
    expect(at(17, 11)).toBeUndefined();
    expect(at(64)).toBeUndefined();
  });

  it("uses the birth date down to the day", () => {
    const today = new Date(2026, 11, 10);
    const feeFor = (birthDate: string) => findFeeGroup(ageInMonths(birthDate, today))?.sameCompany;
    expect(feeFor("1991-07-11")).toBe(8284); // 35 years 4 months 29 days
    expect(feeFor("1991-07-10")).toBe(9507); // 35 years 5 months
    expect(feeFor("1976-07-11")).toBe(9507); // 50 years 4 months 29 days
    expect(feeFor("1976-07-10")).toBe(14039); // 50 years 5 months
  });
});

describe("ageInMonths", () => {
  it("counts only completed months", () => {
    expect(ageInMonths("1990-06-15", new Date(2026, 5, 15))).toBe(36 * 12);
    expect(ageInMonths("1990-06-15", new Date(2026, 5, 14))).toBe(36 * 12 - 1);
    expect(ageInMonths("1990-12-01", new Date(2026, 1, 1))).toBe(35 * 12 + 2);
  });
});

describe("formatNpr", () => {
  it("formats with the rupee prefix and thousands separators", () => {
    expect(formatNpr(14039)).toBe("रु 14,039");
  });
});
