import { describe, expect, it } from "vitest";
import { FESTIVALS, festivalNote, festivalNotes } from "./festivals";
import { toBikramSambat } from "./nepali-date";

describe("FESTIVALS", () => {
  it("each Gregorian date matches its B.S. date", () => {
    for (const f of FESTIVALS) {
      const [y, m, d] = f.date.split("-").map(Number) as [number, number, number];
      expect(toBikramSambat(y, m, d)).toEqual({ year: 2083, month: f.bs[0], day: f.bs[1] });
    }
  });

  it("is in date order", () => {
    const dates = FESTIVALS.map((f) => f.date);
    expect([...dates].sort()).toEqual(dates);
  });
});

describe("festivalNote", () => {
  it("names the next festival within a month", () => {
    expect(festivalNote(2026, 12, 13)).toBe("🎊 य:मरि पुन्हि · पुस ९");
  });
  it("names today's festival", () => {
    expect(festivalNote(2027, 1, 15)).toBe("🎉 आज: माघे सङ्क्रान्ति");
  });
  it("lists every festival within a month, in order", () => {
    expect(festivalNotes(2026, 12, 15)).toEqual([
      "🎊 य:मरि पुन्हि · पुस ९",
      "🎊 क्रिसमस · पुस १०",
      "🎊 तमु ल्होसार · पुस १५",
      "🎊 पृथ्वी जयन्ती · पुस २७",
    ]);
  });
  it("shows nothing after the list ends", () => {
    expect(festivalNote(2027, 4, 7)).toBeNull();
  });
});
