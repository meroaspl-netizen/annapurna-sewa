import { describe, expect, it } from "vitest";
import { kathmanduToday, toBikramSambat, toNepaliDigits } from "./nepali-date";

describe("toBikramSambat", () => {
  it.each([
    [2023, 4, 14, 2080, 1, 1],
    [2024, 4, 13, 2081, 1, 1],
    [2025, 4, 14, 2082, 1, 1],
    [2026, 4, 14, 2083, 1, 1],
    [2026, 11, 17, 2083, 8, 1],
    [2026, 12, 9, 2083, 8, 23],
    [2026, 12, 15, 2083, 8, 29],
    [2026, 12, 16, 2083, 9, 1],
    [2026, 12, 24, 2083, 9, 9],
    [2027, 1, 11, 2083, 9, 27],
  ])("%i-%i-%i is %i/%i/%i", (y, m, d, by, bm, bd) => {
    expect(toBikramSambat(y, m, d)).toEqual({ year: by, month: bm, day: bd });
  });

  it("returns null outside the table", () => {
    expect(toBikramSambat(2020, 1, 1)).toBeNull();
    expect(toBikramSambat(2040, 1, 1)).toBeNull();
  });
});

describe("kathmanduToday", () => {
  it("uses Kathmandu's date, not the visitor's", () => {
    // 20:00 UTC on 12 December is 01:45 on 13 December in Kathmandu.
    expect(kathmanduToday(new Date(Date.UTC(2026, 11, 12, 20, 0)))).toEqual({ year: 2026, month: 12, day: 13, weekday: 0 });
  });
});

it("writes Nepali digits", () => {
  expect(toNepaliDigits(2083)).toBe("२०८३");
});
