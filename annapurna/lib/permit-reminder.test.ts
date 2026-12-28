import { describe, expect, it } from "vitest";
import { bsDateText, toBikramSambat } from "./nepali-date";
import { addDays, buildIcs, daysUntil, isPermitDate, lockedDays, parseSaved } from "./permit-reminder";

describe("permit reminder", () => {
  const today = new Date(2026, 11, 13);
  it("counts days to the expiry date", () => {
    expect(daysUntil("2026-12-13", today)).toBe(0);
    expect(daysUntil("2027-03-13", today)).toBe(90);
    expect(daysUntil("2026-12-01", today)).toBe(-12);
  });
  it("moves dates across months and years", () => {
    expect(addDays("2027-01-10", -90)).toBe("2026-10-12");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  });
  it("writes a valid calendar file", () => {
    const ics = buildIcs("20270310", [{ date: "2026-12-10", title: "तयारी, सुरु" }], "a;b", today);
    expect(ics).toContain("DTSTART;VALUE=DATE:20261210");
    expect(ics).toContain("DTEND;VALUE=DATE:20261211");
    expect(ics).toContain("SUMMARY:तयारी\\, सुरु");
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(1);
  });
  it("keeps the saved date for a month and unlocks it after 7 days", () => {
    const DAY = 86_400_000;
    const savedAt = today.getTime();
    const raw = JSON.stringify({ expiry: "2027-02-10", savedAt });
    expect(parseSaved(raw, savedAt + 29 * DAY)?.expiry).toBe("2027-02-10");
    expect(parseSaved(raw, savedAt + 30 * DAY)).toBeNull();
    for (const bad of ["", "x", "{}", "null"]) expect(parseSaved(bad, savedAt)).toBeNull();
    expect(lockedDays(savedAt, savedAt)).toBe(7);
    expect(lockedDays(savedAt, savedAt + 6.5 * DAY)).toBe(1);
    expect(lockedDays(savedAt, savedAt + 7 * DAY)).toBe(0);
    expect(isPermitDate("0002-01-01", today)).toBe(false);
  });
  it("writes the date in B.S., marked as about when the calendar is not published", () => {
    expect(bsDateText("2026-12-16", "ne")).toBe("1 पुस 2083");
    expect(bsDateText("2027-02-10", "en")).toBe("27 Magh 2083");
    expect(bsDateText("2028-06-01", "ne")).toMatch(/^करिब \d+ जेठ 2085$/);
    expect(toBikramSambat(2028, 6, 1)).toBeNull();
  });
});
