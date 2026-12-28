import { describe, expect, it } from "vitest";
import { birthFee, readNumber } from "./quick-fee";

describe("quick fee box", () => {
  const today = new Date(2026, 11, 28);
  const id = (y: string, m: string, d: string) => {
    const r = birthFee(y, m, d, today);
    return r.kind === "group" ? r.group.id : r.kind;
  };

  it("reads Nepali and English digits", () => {
    expect(readNumber("३०")).toBe(30);
    expect(readNumber(" 1990 ")).toBe(1990);
    expect(readNumber("abc")).toBeNull();
    expect(id("१९९०", "6", "१५")).toBe("second");
  });

  it("uses the day-exact age groups", () => {
    expect(id("2008", "12", "29")).toBe("outside"); // one day under 18
    expect(id("2008", "12", "28")).toBe("first");
    expect(id("1991", "7", "29")).toBe("first"); // one day under 35 years 5 months
    expect(id("1991", "7", "28")).toBe("second");
    expect(id("1976", "7", "29")).toBe("second"); // one day under 50 years 5 months
    expect(id("1976", "7", "28")).toBe("third");
    expect(id("1962", "12", "29")).toBe("third");
    expect(id("1962", "12", "28")).toBe("outside"); // 64
  });

  it("gives the age to check", () => {
    expect(birthFee("1990", "6", "15", today)).toMatchObject({ years: 36, months: 6 });
  });

  it("waits for a whole date, and notices a wrong or Nepali one", () => {
    expect(id("", "", "")).toBe("empty");
    expect(id("199", "6", "15")).toBe("empty");
    expect(id("1990", "", "15")).toBe("empty");
    expect(id("1990", "2", "31")).toBe("invalid");
    expect(id("1990", "6", "0")).toBe("invalid");
    expect(id("2047", "2", "31")).toBe("bs");
  });
});
