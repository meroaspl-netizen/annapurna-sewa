import { describe, expect, it } from "vitest";
import { addDays, buildIcs, daysUntil } from "./permit-reminder";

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
});
