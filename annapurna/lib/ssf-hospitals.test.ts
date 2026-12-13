import { describe, expect, it } from "vitest";
import { getHospitals, getProvinces, SSF_HOSPITALS } from "./ssf-hospitals";

describe("SSF hospital list", () => {
  it("has hospitals in all seven provinces and counts add up", () => {
    const provinces = getProvinces("ne");
    expect(provinces.map((p) => p.id)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(provinces.every((p) => p.count > 0)).toBe(true);
    expect(provinces.reduce((sum, p) => sum + p.count, 0)).toBe(SSF_HOSPITALS.hospitals.length);
  });

  it("only links maps inside Nepal", () => {
    for (const h of SSF_HOSPITALS.hospitals) {
      if (h.lat === undefined) continue;
      expect(h.lat).toBeGreaterThan(26);
      expect(h.lon).toBeLessThan(89);
    }
    expect(getHospitals().some((h) => h.mapUrl?.startsWith("https://www.google.com/maps/"))).toBe(true);
  });
});
